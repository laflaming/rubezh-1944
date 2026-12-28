import { chromium, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const fixture = JSON.parse(await readFile("reports/armorCover73.json", "utf8")),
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
  await p.locator(".tag.enemy").filter({ hasText: "Т-34-76" }).waitFor();
  await p.screenshot({ path: `reports/armorCover74-start-${Number(wk)}.png` });
  await p.waitForFunction(() => window.frameCosts.at(-1)?.[5] >= 1.2);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const initial = await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            q = db.transaction("matches").objectStore("matches").get("manual");
          q.onsuccess = () => {
            db.close();
            resolve(q.result.state.squads[4].vehicle.coverMove);
          };
          q.onerror = () => reject(q.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  assert(initial);
  await p.tap("#resume");
  await p.waitForFunction((t) => {
    const rows = window.frameCosts;
    if (rows.length > 800) rows.splice(0, 400);
    return rows.at(-1)?.[5] >= t;
  }, initial.until - 1.5);
  await p.screenshot({ path: `reports/armorCover74-hidden-${Number(wk)}.png` });
  assert.equal(await p.locator(".tag.enemy").count(), 0);
  const profile = await p.evaluate(() => {
    const rows = window.frameCosts;
    return {
      frames: rows.length,
      cpu: [0, 1, 2, 3].map(
        (i) => rows.reduce((n, r) => n + r[i], 0) / rows.length,
      ),
      maxSimulation: Math.max(...rows.map((r) => r[0])),
    };
  });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const saved = await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            q = db.transaction("matches").objectStore("matches").get("manual");
          q.onsuccess = () => {
            db.close();
            resolve(q.result);
          };
          q.onerror = () => reject(q.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  const s = saved.state.squads[4],
    m = s.men[0],
    plan = s.vehicle.coverMove;
  assert(plan);
  assert(saved.state.time < plan.until);
  assert.equal(m.route.length, 0);
  assert(Math.hypot(m.x - plan.point.x, m.z - plan.point.z) < 0.2);
  assert(
    Math.hypot(
      m.x - fixture.state.squads[4].men[0].x,
      m.z - fixture.state.squads[4].men[0].z,
    ) > 2,
  );
  assert.equal(s.target, -1);
  await p.reload();
  await p.tap("#manual");
  await p.tap("#pause");
  assert.equal(await p.locator("#mapSelect").inputValue(), "forest");
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      time: saved.state.time,
      point: [m.x, m.z],
      until: plan.until,
      route: m.route.length,
      errors,
      profile,
    }),
  );
} finally {
  await b.close();
}
