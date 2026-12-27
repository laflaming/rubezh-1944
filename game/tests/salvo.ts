import { chromium, webkit } from "playwright";
import { Battle } from "../src/combat";
import { recruit, order } from "../src/units";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const game = new Battle(village());
game.seed = 19440802;
game.next = 999;
game.squads = [];
for (const side of [0, 1, 0, 1]) {
  const sign = side ? -1 : 1;
  const rear = game.squads.length >= 6;
  for (let i = -1; i <= 1; i++) {
    const s = recruit(side, i * 4, sign * (rear ? 14 : 10), game.squads.length);
    game.squads.push(s);
    order(s, pt(i * 3, -sign * 5), game.blocks);
  }
}
game.squads = [0, 1, 3, 4, 5, 2, 6, 7, 8, 9, 10, 11].map((k, id) => ({
  ...game.squads[k],
  id,
}));
// Four dense waves. Synthetic schedule with the normal shell resolution and movement.
for (let wave = 0; wave < 4; wave++)
  for (const team of [0, 1])
    for (let i = 0; i < 8; i++) {
      const sign = team ? 1 : -1;
      game.shells.push({
        kind: "barrage",
        team,
        age: 0,
        duration: 1 + wave * 2.1,
        from: pt(0, sign * 6),
        to: pt((i - 3.5) * 1.6 + (i < 4 ? -5 : 5), sign * (4.5 + wave * 1.6)),
      });
    }
const save = snapshot(game, {
  x: 0,
  z: 0,
  zoom: 32,
  yaw: 0.27,
  selected: [0],
  fog: new Uint8Array(9216),
});
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript("window.__name = fn => fn");
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3000");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#new");
  await p.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const db = indexedDB.open("pereprava", 1);
        db.onsuccess = () => {
          const tx = db.result.transaction("matches", "readwrite");
          tx.oncomplete = () => resolve();
          tx.onabort = () => reject(tx.error);
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(9216) } },
            "manual",
          );
        };
      }),
    save,
  );
  await p.reload();
  await p.selectOption("#quality", { index: wk ? 1 : 0 });
  await p.tap("#manual");
  await p.waitForSelector("#s8");
  const sample = () =>
    p.evaluate(async () => {
      const costs = (window as unknown as { frameCosts: number[][] })
        .frameCosts;
      const offset = costs.length;
      let t = performance.now(),
        start = t;
      const frames = [];
      while (performance.now() - start < 2200 || frames.length < 10) {
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        frames.push(now - t);
        t = now;
      }
      frames.sort((a, b) => a - b);
      return {
        frames: frames.length,
        fps: (frames.length * 1000) / (t - start),
        p95: frames[Math.ceil(frames.length * 0.95) - 1],
        rebuilds: costs.flatMap(
          ([sim, hud, fx, draw, rebuild, time, now], i) =>
            rebuild < 0
              ? []
              : [
                  {
                    time,
                    rebuild,
                    sim,
                    hud: hud - rebuild,
                    fx,
                    draw,
                    next: costs[i + 1]?.[6] - now,
                  },
                ],
        ),
        cpu: costs[0]
          .slice(0, 4)
          .map(
            (_, i) =>
              costs.slice(offset).reduce((n, c) => n + c[i], 0) /
              (costs.length - offset),
          ),
      };
    });
  console.log("first", await sample());
  if (wk) {
    await p.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        value: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
      Reflect.deleteProperty(document, "hidden");
      document.dispatchEvent(new Event("visibilitychange"));
    });
  } else {
    // Headless Chromium does not deliver freeze for a visible target.
    await p.evaluate(() => document.dispatchEvent(new Event("freeze")));
    await p.waitForTimeout(800);
    await p.evaluate(() => document.dispatchEvent(new Event("resume")));
  }
  await p.waitForSelector("#resume", { timeout: 8000 });
  await p.waitForSelector("#auto");
  const state = async (slot: string) =>
    p.evaluate(
      (slot) =>
        new Promise<number[]>((ok, fail) => {
          const req = indexedDB.open("pereprava", 1);
          req.onsuccess = () => {
            const get = req.result
              .transaction("matches")
              .objectStore("matches")
              .get(slot);
            get.onerror = () => fail(get.error);
            get.onsuccess = () => {
              const g = get.result.state;
              ok([
                g.time,
                g.shells.length,
                g.craters.length,
                g.revision,
                g.squads
                  .flatMap((s: any) => s.men)
                  .filter((m: any) => m.walk > 0.1).length,
              ]);
            };
          };
        }),
      slot,
    );
  const paused = await state("auto");
  console.log("pause", paused);
  assert.ok(paused[1] > 0 && paused[1] < 64 && paused[2] > 0 && paused[4] > 0);
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  assert.deepEqual(await state("manual"), paused);
  await p.tap("#resume");
  await p.screenshot({ path: "reports/salvo" + Number(wk) + ".png" });
  console.log("second", await sample());
  await p.waitForTimeout(3200);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const end = await state("manual");
  console.log("end", end);
  assert.ok(end[0] > paused[0] && end[1] === 0 && end[2] > paused[2]);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
