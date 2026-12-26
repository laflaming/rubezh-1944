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
  await p.selectOption("#mode", { index: 3 });
  await p.tap("#new");
  await p.waitForFunction(() =>
    document.getElementById("score").textContent.includes("видно 0"),
  );
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  // A fixed save fixture puts both last sightings outside friendly sight.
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
            const data = r.result;
            data.state.next = 1e6;
            for (const s of data.state.squads) {
              if (s.vehicle) s.vehicle.speed = 0;
              for (const [index, m] of s.men.entries()) {
                m.route = [];
                m.z = (s.team ? -1 : 1) * (21 + s.id + (index % 2));
              }
            }
            data.view.x = 0;
            data.view.z = -13;
            data.view.reports = [
              { id: 2, time: data.state.time, x: 6, z: -16, vehicle: false },
              { id: 5, time: data.state.time, x: -8, z: -14, vehicle: true },
            ];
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
  await p.waitForSelector(".memory.armoured");
  assert.equal(await p.locator(".memory").count(), 2);
  assert.equal(await p.locator(".tag.enemy").count(), 0);
  assert.match(await p.innerText("#score"), /видно 0/);
  await p.screenshot({ path: "reports/recon39.png" });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.getElementById("save").textContent === "Сохранено",
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector(".memory.armoured");
  await p.waitForSelector(".memory", { state: "detached" });
  assert.equal(await p.locator(".tag.enemy").count(), 0);
  assert.deepEqual(errors, []);
  console.log("recon save/load and expiry passed");
} finally {
  await b.close();
}
