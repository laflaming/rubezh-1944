import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { clear } from "../src/map.ts";
import { spec } from "../src/weapons.ts";
const wk = process.argv.includes("--webkit"),
  fixture = JSON.parse(await readFile("reports/resourceGuard84.json", "utf8"));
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
  await wait(30.5);
  const first = await save(),
    task = first.state.squads[2].fordTask;
  assert.equal(task?.index, 7);
  assert(Math.abs(first.state.squads[5].goal.z) > 40);
  await p.reload();
  await p.tap("#manual");
  const loaded = await save();
  assert.equal(loaded.state.squads[2].fordTask?.index, task.index);
  assert.equal(loaded.state.squads[2].fordTask?.until, task.until);
  await p.tap("#resume");
  await wait(38);
  await p.screenshot({ path: `reports/resourceGuard84-${Number(wk)}.png` });
  const last = await save();
  await writeFile(
    `reports/resourceGuard84-state-${Number(wk)}.json`,
    JSON.stringify(last),
  );
  const infantry = last.state.squads[2],
    enemyUnit = last.state.squads[4],
    enemy = last.state.squads[4].men[0],
    resource = last.state.supply.nodes[7];
  assert.equal(infantry.fordTask?.index, 7);
  assert(
    infantry.men
      .filter((m) => m.hp > 0)
      .every(
        (m) =>
          Math.hypot(m.x - enemy.x, m.z - enemy.z) >
            spec(enemyUnit.army, enemyUnit.vehicle.kind).range + 1 ||
          !clear(m, enemy, last.state.blocks),
      ),
  );
  assert(
    Math.hypot(
      last.state.squads[5].goal.x - resource.x,
      last.state.squads[5].goal.z - resource.z,
    ) < 12.5,
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: wk ? "webkit" : "chromium",
      time: last.state.time,
      task: infantry.fordTask,
      goal: infantry.goal,
      positions: infantry.men.map((m) => ({ x: m.x, z: m.z })),
      supportGoal: last.state.squads[5].goal,
      errors,
    }),
  );
} finally {
  await b.close();
}
