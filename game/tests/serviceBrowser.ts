import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const g = new Battle(village(), 0, 1, Math.random, true, true);
g.time = 20;
g.next = 0;
for (const s of g.squads) for (const m of s.men) m.cool = 999;
for (const m of g.squads[0].men) m.z -= 13;
g.squads[0].goal = pt(0, 6);
Object.assign(g.squads[5].men[0], pt(0, -15), { hp: 78 });
g.squads[5].goal = pt(0, -15);
g.squads[5].vehicle!.engine = true;
const bank = g.supply!.teams[1];
bank.men = 0;
bank.ammo = 0;
bank.fuel = 12;
const save = snapshot(g, {
  x: 0,
  z: -15,
  yaw: 0.27,
  zoom: 38,
  selected: [0],
  fog: new Uint8Array(96 * 96),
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
  });
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(50000);
  await p.addInitScript("window.__name = fn => fn");
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3000");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  await p.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite");
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(96 * 96) } },
            "manual",
          );
        };
        r.onerror = () => reject(r.error);
      }),
    save,
  );
  await p.reload();
  await p.waitForSelector("#manual:not([hidden])");
  await p.tap("#manual");
  await p.waitForFunction(() =>
    [...document.querySelectorAll(".tag.enemy")].some(
      (e) => e.textContent?.includes("Pz IV") && e.textContent.includes("100%"),
    ),
  );
  // The label rounds hull strength up; allow another half simulated second
  // before asserting exact repair completion from the saved simulation state.
  const time = await p.evaluate(
    () =>
      (window as unknown as { frameCosts: number[][] }).frameCosts.at(-1)![5],
  );
  await p.waitForFunction(
    (start) =>
      (window as unknown as { frameCosts: number[][] }).frameCosts.at(-1)![5] >=
      start + 0.5,
    time,
  );
  const costs = await p.evaluate(() => {
    const rows = (
      window as unknown as { frameCosts: number[][] }
    ).frameCosts.slice(-120);
    return {
      frames: rows.length,
      means: [0, 1, 2, 3].map(
        (i) =>
          +(rows.reduce((sum, r) => sum + r[i], 0) / rows.length).toFixed(3),
      ),
    };
  });
  console.log(b.browserType().name(), JSON.stringify(costs));
  await p.screenshot({ path: `reports/service60-${Number(wk)}.png` });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const state = await p.evaluate(
    () =>
      new Promise<{
        squads: {
          men: { hp: number }[];
          vehicle?: { engine: boolean; repair: boolean };
        }[];
        supply: { teams: { fuel: number }[] };
      }>((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            q = db.transaction("matches").objectStore("matches").get("manual");
          q.onsuccess = () => {
            resolve(q.result.state);
            db.close();
          };
          q.onerror = () => reject(q.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  assert.equal(state.squads[5].men[0].hp, 100);
  assert.equal(state.squads[5].vehicle!.engine, false);
  assert.equal(state.squads[5].vehicle!.repair, false);
  assert(state.supply.teams[1].fuel < 12);
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "AI repairs an engine from 78% hull, pays fuel and completes in the actual game",
  );
} finally {
  await b.close();
}
