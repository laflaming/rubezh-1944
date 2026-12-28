import { chromium, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const fixture = JSON.parse(await readFile("reports/engagement72.json", "utf8")),
  wk = process.argv.includes("--webkit");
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
  await p.tap("#manual");
  await p.waitForTimeout(4200);
  await p.screenshot({ path: `reports/engagement72-${Number(wk)}.png` });
  const profile = await p.evaluate(async () => {
    window.frameCosts.length = 0;
    const frames = [];
    let last = performance.now();
    for (let i = 0; i < 120; i++) {
      await new Promise(requestAnimationFrame);
      const n = performance.now();
      frames.push(n - last);
      last = n;
    }
    frames.sort((a, b) => a - b);
    const rows = window.frameCosts;
    return {
      fps: 120000 / frames.reduce((a, b) => a + b, 0),
      p95: frames[113],
      cpu: [0, 1, 2, 3].map(
        (i) => rows.reduce((n, r) => n + r[i], 0) / rows.length,
      ),
    };
  });
  await p.tap("#pause");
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
  const enemy = state.squads[5];
  assert(state.time > 2);
  assert.equal(enemy.target, 4);
  assert.equal(enemy.men[0].route.length, 0);
  assert(Math.abs(enemy.men[0].angle) < 0.02);
  assert(Math.hypot(enemy.men[0].x, enemy.men[0].z) < 0.1);
  assert.deepEqual(errors, []);
  await p.reload();
  await p.tap("#manual");
  await p.tap("#pause");
  assert.equal(await p.locator("#mapSelect").inputValue(), "forest");
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      time: state.time,
      angle: enemy.men[0].angle,
      target: enemy.target,
      route: enemy.men[0].route.length,
      errors,
      profile,
    }),
  );
} finally {
  await b.close();
}
