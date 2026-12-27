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
  await p.selectOption("#mode", { index: 5 });
  await p.selectOption("#side", { index: 1 });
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
            g.shots = [];
            g.shells = [];
            g.supply = undefined;
            g.breakthrough = false;
            for (const s of g.squads)
              for (const m of s.men) {
                m.route = [];
                m.x = s.team ? -30 : 30;
                m.z = s.team ? -30 : 30;
              }
            const front = g.squads[5],
              back = structuredClone(front);
            back.id = 6;
            g.squads.push(back);
            for (const [s, z, goal, angle] of [
              [front, 9, -15, Math.PI],
              [back, -9, 15, 0],
            ]) {
              Object.assign(s.men[0], { x: 0, z, angle, walk: 0 });
              s.goal = { x: 0, z: goal };
              Object.assign(s.vehicle, {
                speed: 0,
                reverse: false,
                turret: angle,
                traffic: undefined,
              });
              s.men[0].route = Array.from(
                { length: Math.abs(goal - z) },
                (_, i) => ({
                  x: 0,
                  z: z + (i + 1) * Math.sign(goal - z),
                }),
              );
            }
            const park = structuredClone(front);
            park.id = 7;
            Object.assign(park.men[0], { x: -5, z: -5, walk: 0, route: [] });
            park.goal = { x: -5, z: -5 };
            park.vehicle.speed = 0;
            g.squads.push(park);
            Object.assign(data.view, {
              x: 0,
              z: 0,
              yaw: 0,
              zoom: 32,
              selected: [6],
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
  await p.waitForFunction(() =>
    document.getElementById("s6")?.textContent.includes("Уступает"),
  );
  await p.screenshot({ path: "reports/queueYield45.png" });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.getElementById("save").textContent === "Сохранено",
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForFunction(() =>
    document.getElementById("s6")?.textContent.includes("Уступает"),
  );
  await p.waitForFunction(() =>
    document.getElementById("s6")?.textContent.includes("100%"),
  );
  await p.waitForTimeout(20000);
  await p.screenshot({ path: "reports/queuePassed45.png" });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.getElementById("save").textContent === "Сохранено",
  );
  const result = await p.evaluate(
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
            ok(
              get.result.state.squads.slice(5).map((s) => ({
                z: s.men[0].z,
                goal: s.goal.z,
                yielding: !!s.vehicle.traffic,
              })),
            );
            db.close();
          };
          get.onerror = () => fail(get.error);
        };
      }),
  );
  assert.ok(
    result.every((s) => Math.abs(s.z - s.goal) < 0.5 && !s.yielding),
    JSON.stringify(result),
  );
  assert.deepEqual(errors, []);
  console.log("occupied bay avoided, saved and completed both orders");
} finally {
  await b.close();
}
