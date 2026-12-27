import { chromium } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() == "error") errors.push(m.text());
  });
  await p.goto("http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  p.setDefaultTimeout(55000);
  await p.tap("#new");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.evaluate(
    () =>
      new Promise((ok, fail) => {
        const req = indexedDB.open("pereprava", 1);
        req.onsuccess = () => {
          const db = req.result,
            tx = db.transaction("matches", "readwrite"),
            store = tx.objectStore("matches"),
            r = store.get("manual");
          r.onsuccess = () => {
            const data = r.result,
              g = data.state;
            g.time = 0;
            g.next = 1e6;
            g.revision = 0;
            g.shots = [];
            g.shells = [];
            g.blocks = [
              { x: 4, z: 15, w: 4, d: 0.3, kind: "fence", hp: 42 },
              { x: 4, z: 9, w: 1, d: 1, kind: "tree", hp: 65 },
            ];
            for (const s of g.squads)
              for (const m of s.men) {
                m.route = [];
                m.x = s.team ? 30 : -30;
                m.z = s.team ? -30 : 30;
              }
            const s = g.squads[4],
              m = s.men[0];
            Object.assign(m, { x: 4, z: 20, angle: Math.PI, walk: 0 });
            s.goal = { x: 4, z: 4 };
            s.vehicle.speed = 0;
            s.vehicle.turret = Math.PI;
            m.route = Array.from({ length: 16 }, (_, i) => ({
              x: 4,
              z: 19 - i,
            }));
            Object.assign(data.view, {
              x: 4,
              z: 13,
              yaw: 0,
              zoom: 25,
              selected: [4],
            });
            store.put(data, "manual");
          };
          tx.oncomplete = () => {
            db.close();
            ok(true);
          };
          tx.onerror = () => fail(tx.error);
        };
      }),
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForTimeout(6500);
  await p.screenshot({ path: "reports/crushing43.png" });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.getElementById("save").textContent === "Сохранено",
  );
  const state = await p.evaluate(
    () =>
      new Promise((ok, fail) => {
        const req = indexedDB.open("pereprava", 1);
        req.onsuccess = () => {
          const db = req.result,
            get = db
              .transaction("matches")
              .objectStore("matches")
              .get("manual");
          get.onsuccess = () => {
            ok({
              hp: get.result.state.blocks.map((b) => b.hp),
              revision: get.result.state.revision,
            });
            db.close();
          };
          get.onerror = () => fail(get.error);
        };
      }),
  );
  assert.deepEqual(state, { hp: [0, 0], revision: 2 });
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#s4");
  await p.screenshot({ path: "reports/crushingLoaded43.png" });
  assert.deepEqual(errors, []);
  console.log("collision, scene update and saved wreckage passed");
} finally {
  await b.close();
}
