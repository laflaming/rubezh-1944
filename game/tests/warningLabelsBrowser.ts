import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
import { request } from "../src/supply";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const g = new Battle(village(), 0, 1, Math.random, true, true);
g.time = 20;
g.next = Infinity;
g.seed = 19441001;
for (const s of g.squads) for (const m of s.men) m.cool = 999;
for (const m of g.squads[0].men) m.z -= 13;
g.squads[0].goal = pt(0, 6);
Object.assign(g.squads[5].men[0], pt(0, -15), { hp: 78 });
g.squads[5].goal = pt(0, -15);
g.squads[5].vehicle!.engine = true;
const bank = g.supply!.teams[1];
bank.men = 0;
bank.ammo = 45;
bank.fuel = 12;
assert.equal(request(g, 1, "repair", g.squads[5]), "");
assert.equal(request(g, 0, "barrage", undefined, pt(0, -15)), "");
assert.equal(request(g, 1, "barrage", undefined, pt(0, -15)), "");
// Keep the two visible warnings stationary for layout checks; this fixture
// extends their countdown, disables AI decisions and postpones weapons fire.
for (const f of g.shells) f.duration += 60;
g.step();
const save = snapshot(g, {
  x: 0,
  z: -15,
  yaw: 0.27,
  zoom: 38,
  selected: [0],
  fog: new Uint8Array(96 * 96),
});
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    hasTouch: true,
    isMobile: true,
  });
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(50000);
  await p.addInitScript("window.__name = fn => fn");
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3000");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  await p.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite");
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(96 * 96) } },
            "manual",
          );
        };
        r.onerror = () => reject(r.error);
      }),
    save,
  );
  await p.reload();
  await p.waitForSelector("#manual:not([hidden])");
  await p.tap("#manual");

  const samples = [];
  for (const [width, height] of [
    [568, 320],
    [640, 360],
    [740, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    for (const selected of [0, 4]) {
      if ((await p.getAttribute(`#s${selected}`, "aria-pressed")) !== "true")
        await p.tap(`#s${selected}`);
      await p.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const result = await p.evaluate(() => {
        const box = (e: Element) => {
          const r = e.getBoundingClientRect();
          return {
            x: r.x,
            y: r.y,
            w: r.width,
            h: r.height,
            text: e.textContent,
          };
        };
        return {
          warnings: [...document.querySelectorAll(".incoming")].map(box),
          labels: [...document.querySelectorAll("#tags .tag,#sites span")].map(
            box,
          ),
          hud: [
            ...document.querySelectorAll(
              "#score,#pause,#openHQ,#mini,#actions button:not([hidden]),#cards",
            ),
          ].map(box),
          ru: document.documentElement.lang,
        };
      });
      await p.screenshot({
        path: `reports/warnings62-${Number(wk)}-${width}-${selected}.png`,
      });
      assert.equal(result.ru, "ru");
      assert.equal(result.warnings.length, 2);
      assert(
        result.labels.some((r) => r.text?.includes("Pz IV")),
        JSON.stringify(result),
      );
      const overlap = (
        a: { x: number; y: number; w: number; h: number },
        b: { x: number; y: number; w: number; h: number },
      ) =>
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y;
      for (const a of result.warnings) {
        assert(
          a.x >= 0 && a.x + a.w <= width && a.y >= 0 && a.y + a.h <= height,
          JSON.stringify(a),
        );
        for (const b of [...result.labels, ...result.hud])
          if (b.w && b.h)
            assert(
              !overlap(a, b),
              JSON.stringify({ warning: a, obstacle: b, width, height }),
            );
      }
      assert(!overlap(result.warnings[0], result.warnings[1]));

      samples.push({
        width,
        height,
        warnings: result.warnings,
        labels: result.labels.length,
        selected,
      });
    }
  }
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), JSON.stringify(samples));
} finally {
  await b.close();
}
