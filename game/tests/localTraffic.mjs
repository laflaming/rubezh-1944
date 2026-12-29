import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit");
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
const rows = [];
try {
  const p = await browser.newPage({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 1,
    }),
    errors = [];
  p.setDefaultTimeout(90000);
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
  const slot = async (data) =>
    p.evaluate(
      (d) =>
        new Promise((resolve, reject) => {
          const request = indexedDB.open("pereprava", 1);
          request.onerror = () => reject(request.error);
          request.onsuccess = () => {
            const db = request.result,
              tx = db.transaction("matches", d ? "readwrite" : "readonly"),
              store = tx.objectStore("matches");
            if (d) {
              d.view.fog = new Uint8Array(d.view.fog);
              store.put(d, "manual");
              tx.oncomplete = () => {
                db.close();
                resolve();
              };
            } else {
              const r = store.get("manual");
              r.onsuccess = () => {
                db.close();
                resolve({
                  ...r.result,
                  view: {
                    ...r.result.view,
                    fog: Array.from(r.result.view.fog),
                  },
                });
              };
              r.onerror = () => reject(r.error);
            }
            tx.onabort = () => reject(tx.error);
          };
        }),
      data,
    );
  const save = async () => {
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return slot();
  };
  const time = async (t) =>
    p.waitForFunction((t) => {
      const a = window.frameCosts;
      if (a.length > 600) a.splice(0, 300);
      return a.at(-1)?.[5] >= t;
    }, t);
  for (const army of [2]) {
    const fixture = JSON.parse(
      await readFile("reports/local88-fixture.json", "utf8"),
    );
    await p.goto(
      (process.env.GAME_URL ?? "http://localhost:3004") + "/?profile=1",
    );
    await p.waitForSelector("#boot", { state: "detached" });
    await slot(fixture);
    await p.reload();
    await p.tap("#manual");
    await p.waitForFunction(() =>
      document.getElementById("s6")?.textContent.includes("Уступает"),
    );
    const activationProfile = await p.evaluate(() => ({
      frames: window.frameCosts.length,
      maxSimulation: Math.max(...window.frameCosts.map((r) => r[0])),
    }));
    const middle = await save();
    assert(
      middle.state.squads.some(
        (s) =>
          s.team === 0 && s.vehicle && s.men[0].hp > 0 && s.men[0].route.length,
      ),
      `early save at ${middle.state.time}`,
    );
    await p.reload();
    await p.tap("#manual");
    await time(2.5);
    for (const id of [4, 6]) {
      await p.tap(`#s${id}`);
      await p.waitForFunction(
        (id) =>
          document.getElementById(`s${id}`)?.getAttribute("aria-pressed") ===
          "true",
        id,
      );
    }
    assert(middle.state.squads.some((s) => s.vehicle?.traffic?.frame));
    if (army === 2) {
      await p.tap("#s4");
      await p.screenshot({ path: `reports/local88-play-${Number(wk)}.png` });
    }
    await time(55);
    const profile = await p.evaluate(() => {
      const a = window.frameCosts;
      return {
        frames: a.length,
        cpu: [0, 1, 2, 3].map(
          (i) => a.reduce((n, r) => n + r[i], 0) / a.length,
        ),
      };
    });
    if (army === 2)
      await p.screenshot({
        path: `reports/local88-arrived-${Number(wk)}.png`,
      });
    const result = await save();
    const vehicles = result.state.squads.filter(
      (s) => s.team === 0 && s.vehicle && s.men[0].hp > 0,
    );
    for (const s of vehicles) {
      assert.equal(s.men[0].route.length, 0);
      assert(Math.hypot(s.men[0].x - s.goal.x, s.men[0].z - s.goal.z) < 0.75);
      assert(Math.abs(s.vehicle.speed) < 0.05);
    }
    assert.equal(vehicles.length, 2);
    assert(
      vehicles.every((s) => s.vehicle.kind === "armor" && !s.vehicle.traffic),
    );
    assert.equal(result.state.worldId, "railway");
    assert.deepEqual(result.state.armies, [army, 1]);
    assert.equal(
      await p.locator("#quality").evaluate((e) => e.selectedIndex),
      0,
    );
    await writeFile(
      `reports/local88-state-${Number(wk)}-${army}.json`,
      JSON.stringify(result),
    );
    if (army === 2)
      await p.screenshot({ path: `reports/local88-done-${Number(wk)}.png` });
    rows.push({
      army,
      activationProfile,
      time: result.state.time,
      vehicles: vehicles.map((s) => ({
        id: s.id,
        kind: s.vehicle.kind,
        distance: Math.hypot(s.men[0].x - s.goal.x, s.men[0].z - s.goal.z),
        reverse: s.vehicle.reverse,
      })),
      profile,
    });
  }
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/local88-browser-${Number(wk)}.json`,
    JSON.stringify(
      { engine: browser.browserType().name(), rows, errors },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify({ engine: browser.browserType().name(), rows, errors }),
  );
} finally {
  await browser.close();
}
