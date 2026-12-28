import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const wk = process.argv.includes("--webkit"),
  fixture = JSON.parse(await readFile("reports/endurance71.json", "utf8"));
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
    }),
    errors = [];
  p.setDefaultTimeout(45000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript(() =>
    localStorage.setItem(
      "rubezh.preferences.v1",
      JSON.stringify({ quality: 0, muted: true }),
    ),
  );
  await p.goto(
    (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
  );
  await p.waitForSelector("#boot", { state: "detached" });
  await p.evaluate(
    (d) =>
      new Promise((resolve, reject) => {
        d.view.fog = new Uint8Array(d.view.fog);
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite");
          tx.objectStore("matches").put(d, "manual");
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
    fixture,
  );
  await p.reload();
  await p.locator("#manual:not([hidden])").waitFor();
  let rounds = 0;
  const startRound = async () => {
    await p.tap("#manual");
    await p.locator("#s7").waitFor();
    await p.tap("#group");
    for (const id of [1, 4, 6, 7]) await p.tap(`#s${id}`);
    const mini = await p.locator("#mini").boundingBox();
    await p.touchscreen.tap(
      mini.x + mini.width * 0.5,
      mini.y + mini.height * 0.5,
    );
    await p.touchscreen.tap(370, 170);
    rounds++;
  };
  await startRound();
  const begin = Date.now(),
    windows = [];
  while (Date.now() - begin < 120000) {
    await p.waitForTimeout(1000);
    if (await p.locator("#menu").isVisible()) await startRound();
    if (!windows.length || Date.now() - begin >= windows.length * 20000) {
      const sample = await p.evaluate(() => {
        const rows = window.frameCosts.splice(0);
        return {
          frames: rows.length,
          time: rows.at(-1)?.[5],
          simulationMean:
            rows.reduce((n, r) => n + r[0], 0) / (rows.length || 1),
          slowCPU: rows.filter(
            (r) => r.slice(0, 4).reduce((a, b) => a + b, 0) > 50,
          ).length,
        };
      });
      windows.push({ elapsedMs: Date.now() - begin, rounds, ...sample });
      console.log(
        JSON.stringify({
          kind: "window",
          engine: b.browserType().name(),
          ...windows.at(-1),
        }),
      );
      await p.keyboard.press("e");
      if (windows.length % 2 === 0) {
        await p.tap("#pause");
        await p.selectOption("#quality", {
          index: windows.length % 4 === 0 ? 0 : 1,
        });
        await p.tap("#resume");
      }
    }
  }
  if (!(await p.locator("#menu").isVisible())) await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const state = await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            q = db.transaction("matches").objectStore("matches").get("manual");
          q.onsuccess = () => {
            db.close();
            resolve(q.result.state);
          };
          q.onerror = () => reject(q.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  assert.equal(state.worldId, "forest");
  assert.deepEqual(state.armies, [2, 1]);
  assert(state.time > 0);
  await p.screenshot({ path: `reports/endurance71-${Number(wk)}.png` });
  assert(windows.some((w) => w.frames > 0));
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      kind: "summary",
      engine: b.browserType().name(),
      realMs: Date.now() - begin,
      rounds,
      windows: windows.length,
      savedSeconds: state.time,
      revision: state.revision,
      errors,
    }),
  );
} finally {
  await b.close();
}
