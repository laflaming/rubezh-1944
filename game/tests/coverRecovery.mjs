import { chromium, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  fixture = JSON.parse(await readFile("reports/coverRecovery82.json", "utf8"));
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
    errors = [],
    rows = [];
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
  const wait = (t) =>
    p.waitForFunction((t) => {
      if (window.frameCosts.length > 800) window.frameCosts.splice(0, 400);
      return window.frameCosts.at(-1)?.[5] >= t;
    }, t);
  const save = async () => {
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return p.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result,
              q = db
                .transaction("matches")
                .objectStore("matches")
                .get("manual");
            q.onsuccess = () => {
              db.close();
              resolve(q.result);
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  };
  await p.reload();
  await p.tap("#manual");
  await wait(10.7);
  await p.screenshot({
    path: `reports/coverRecovery82-start-${Number(wk)}.png`,
  });
  const first = await save();
  assert(first.state.squads[4].vehicle.coverMove?.service);
  await p.reload();
  await p.tap("#manual");
  const restored = await save();
  assert.deepEqual(
    restored.state.squads[4].vehicle.coverMove,
    first.state.squads[4].vehicle.coverMove,
  );
  let last = restored.state.time,
    repairing = false,
    complete = false;
  for (let i = 0; i < 16; i++) {
    await p.tap("#resume");
    await wait(last + 2.5);
    const data = await save(),
      s = data.state.squads[4],
      m = s.men[0],
      v = s.vehicle;
    last = data.state.time;
    rows.push({
      time: last,
      hp: m.hp,
      repair: v.repair,
      service: !!v.coverMove?.service,
      goal: s.goal,
      position: { x: m.x, z: m.z },
      fuel: data.state.supply.teams[0].fuel,
    });
    if (v.repair && !repairing) {
      repairing = true;
      await p.tap("#resume");
      await p.screenshot({
        path: `reports/coverRecovery82-repair-${Number(wk)}.png`,
      });
      await p.tap("#pause");
    }
    if (m.hp === 100 && !v.repair && s.goal.z < 30 && m.route.length) {
      complete = true;
      await p.tap("#resume");
      await p.screenshot({
        path: `reports/coverRecovery82-return-${Number(wk)}.png`,
      });
      await p.tap("#pause");
      break;
    }
  }
  assert(repairing);
  assert(complete);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({ engine: wk ? "webkit" : "chromium", rows, errors }),
  );
} finally {
  await b.close();
}
