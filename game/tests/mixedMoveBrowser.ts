import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { Battle } from "../src/combat";
import { village, pt, free, dist } from "../src/map";
import { tank } from "../src/armor";
import { snapshot, type Save } from "../src/save";
import { vehicleObstacles } from "../src/mobility";
import { hullRadius } from "../src/weapons";

await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit"),
  g = new Battle(village(), 0, 1, Math.random, true, true);
g.time = 20;
g.next = Infinity;
for (const [id, x, z] of [
  [0, 0, 9],
  [1, -15, 25],
  [2, -25, -25],
  [3, -30, -30],
]) {
  const s = g.squads[id],
    old = { ...s.men[0] };
  for (const m of s.men) {
    m.x += x - old.x;
    m.z += z - old.z;
  }
  s.goal = pt(x, z);
}
g.squads[4] = tank(0, 4, 0, 14);
g.squads[5] = tank(1, 5, 25, -25);
for (const s of g.squads) for (const m of s.men) m.cool = 999;
for (const t of g.supply!.teams) t.men = t.ammo = t.fuel = 0;
const save = snapshot(g, {
  x: 0,
  z: 0,
  zoom: 32,
  yaw: 0.27,
  selected: [0, 4],
  groups: [[0, 4], [], []],
  fog: new Uint8Array(9216),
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
    }),
    errors: string[] = [];
  p.setDefaultTimeout(60000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript("window.__name = fn => fn");
  await p.addInitScript(() =>
    localStorage.setItem(
      "rubezh.preferences.v1",
      JSON.stringify({ quality: 0, muted: true }),
    ),
  );
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3004");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#new");
  await p.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite");
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(9216) } },
            "manual",
          );
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
    save,
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#squadKey1.active");
  assert.deepEqual(
    await p.locator("#cards .active").evaluateAll((es) => es.map((e) => e.id)),
    ["s0", "s4"],
  );
  const retreat = process.argv.includes("--retreat");
  if (retreat) await p.tap("#back");
  else await p.touchscreen.tap(370, 180);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  async function readSave(): Promise<Save> {
    return p.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result,
              tx = db.transaction("matches"),
              q = tx.objectStore("matches").get("manual");
            q.onsuccess = () => resolve(q.result);
            tx.oncomplete = () => db.close();
            tx.onabort = () => reject(tx.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  }
  const commanded = await readSave(),
    s = commanded.state.squads[4];
  console.log(
    b.browserType().name(),
    JSON.stringify({
      goal: s.goal,
      routeEnd: s.men[0].route.at(-1),
      infantry: commanded.state.squads[0].men.map((m) => m.route.at(-1)),
    }),
  );
  if (retreat) {
    assert(s.forceMarch && commanded.state.squads[0].forceMarch);
    assert(s.goal.z < commanded.state.squads[0].goal.z);
  } else assert(dist(s.goal, pt(0, 0)) < 12, "terrain tap issued a new order");
  assert(
    free(
      s.goal,
      vehicleObstacles(commanded.state.blocks, s.vehicle!.kind),
      hullRadius(s.vehicle!.kind),
    ),
    "group vehicle goal must fit on dry ground",
  );
  assert(
    dist(s.goal, s.men[0].route.at(-1)!) < 1e-9,
    "goal matches the reachable destination",
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#squadKey1.active");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const loaded = await readSave();
  assert.deepEqual(loaded.state.squads[4].goal, s.goal);
  assert(dist(loaded.state.squads[4].men[0].route.at(-1)!, s.goal) < 1e-9);
  assert.deepEqual(loaded.view.selected, [0, 4]);
  await p.tap("#resume");
  const profile = await p.evaluate(async () => {
    const costs = (window as unknown as { frameCosts: number[][] }).frameCosts;
    costs.length = 0;
    const frames: number[] = [];
    let last = performance.now();
    for (let i = 0; i < 120; i++) {
      await new Promise(requestAnimationFrame);
      const now = performance.now();
      frames.push(now - last);
      last = now;
    }
    frames.sort((a, b) => a - b);
    return {
      frames: frames.length,
      fps: 120000 / frames.reduce((a, b) => a + b, 0),
      p95: frames[113],
      cpu: [0, 1, 2, 3].map(
        (i) => costs.reduce((a, row) => a + row[i], 0) / costs.length,
      ),
    };
  });
  console.log("moving group", JSON.stringify(profile));
  for (const [width, height] of [
    [568, 320],
    [740, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.screenshot({
      path: `reports/${retreat ? "retreat112" : "mixed66"}-${Number(wk)}-${width}.png`,
    });
  }
  await p.tap("#stop");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const stopped = await readSave();
  for (const id of [0, 4]) {
    assert(stopped.state.squads[id].men.every((m) => m.route.length === 0));
    assert.equal(stopped.state.squads[id].target, -1);
  }
  assert.deepEqual(errors, []);
  console.log("touch order and saved destination restored");
} finally {
  await b.close();
}
