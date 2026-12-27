import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { recruit } from "../src/units";
import { tank } from "../src/armor";
import { population, popCap } from "../src/supply";
import { snapshot } from "../src/save";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit"),
  g = new Battle(village(), 0, 1, Math.random, true, true);
g.time = 20;
g.next = Infinity;
g.seed = 19441010;
for (const [id, x, z] of [
  [0, 0, 12],
  [1, -4, 12],
  [2, 0, -12],
  [3, 4, -12],
]) {
  const s = g.squads[id],
    old = { x: s.men[0].x, z: s.men[0].z };
  for (const m of s.men) {
    m.x += x - old.x;
    m.z += z - old.z;
  }
  s.goal = pt(x, z);
}
g.squads[4] = tank(0, 4, 4, 18, "scout");
g.squads[5] = tank(1, 5, -4, -18, "light");
g.squads.push(
  recruit(0, -9, 14, 6),
  recruit(1, 9, -14, 7),
  recruit(0, 2, 22, 8),
  recruit(1, -2, -22, 9),
  tank(0, 10, -4, 22, "carrier"),
  tank(1, 11, 4, -22, "scout"),
);
for (const s of g.squads) for (const m of s.men) m.cool = 999;
for (const t of [0, 1]) {
  assert(population(g, t) <= popCap);
  const b = g.supply!.teams[t];
  b.men = b.ammo = b.fuel = 0;
  g.shells.push({
    kind: "barrage",
    team: t,
    from: pt(0, 10),
    to: pt(0, 10),
    age: 1,
    duration: 120,
  });
}
const save = snapshot(g, {
  x: 12,
  z: -2,
  zoom: 30,
  yaw: 0.27,
  selected: [0],
  groups: [
    [0, 6, 4],
    [1, 8, 10],
    [4, 10],
  ],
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
      viewport: { width: 568, height: 320 },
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
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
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
            { ...data, view: { ...data.view, fog: new Uint8Array(9216) } },
            "manual",
          );
        };
        r.onerror = () => reject(r.error);
      }),
    save,
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#squadKey3:not([hidden])");
  async function checkGroups(expectedWarnings: number) {
    await p.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    const result = await p.evaluate(() => {
      const box = (e: Element) => {
        const r = e.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, text: e.textContent };
      };
      return {
        warnings: [...document.querySelectorAll(".incoming")].map(box),
        labels: [...document.querySelectorAll("#tags .tag")].map(box),
        groups: box(document.querySelector("#squadsBar")!),
      };
    });
    assert.equal(result.warnings.length, expectedWarnings);
    const c = result.groups;
    for (const a of [...result.warnings, ...result.labels])
      assert(
        !(
          a.x < c.x + c.w &&
          a.x + a.w > c.x &&
          a.y < c.y + c.h &&
          a.y + a.h > c.y
        ),
        JSON.stringify({ label: a, groups: c }),
      );
  }
  const layouts = [];
  for (const [width, height] of [
    [568, 320],
    [740, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    const result = await p.evaluate(() => {
      const box = (e: Element) => {
        const r = e.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, text: e.textContent };
      };
      return {
        warnings: [...document.querySelectorAll(".incoming")].map(box),
        groups: box(document.querySelector("#squadsBar")!),
        cards: [...document.querySelectorAll("#cards button")].map((e) => e.id),
      };
    });
    await p.screenshot({ path: `reports/army65-${Number(wk)}-${width}.png` });
    assert.equal(result.cards.length, 6);
    assert.equal(result.warnings.length, 2, JSON.stringify(result));
    for (const a of result.warnings) {
      const c = result.groups;
      assert(
        !(
          a.x < c.x + c.w &&
          a.x + a.w > c.x &&
          a.y < c.y + c.h &&
          a.y + a.h > c.y
        ),
        JSON.stringify({ width, height, warning: a, groups: c }),
      );
    }
    await checkGroups(2);
    layouts.push({ width, height, warnings: result.warnings });
  }
  await p.tap("#squadKey1");
  const active = () =>
    p.locator("#cards .active").evaluateAll((es) => es.map((e) => e.id));
  assert.deepEqual(await active(), ["s0", "s4", "s6"]);
  await p.evaluate(() => {
    const e = document.querySelector<HTMLElement>("#cards")!;
    e.scrollLeft = e.scrollWidth;
  });
  await p.tap("#squadKey2");
  assert.deepEqual(await active(), ["s1", "s8", "s10"]);
  await p.keyboard.press("e");
  await p.keyboard.press("e");
  await checkGroups(2);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#squadKey2.active");
  assert.deepEqual(await active(), ["s1", "s8", "s10"]);
  await p.tap("#pause");
  await p.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite"),
            store = tx.objectStore("matches"),
            q = store.get("manual");
          q.onsuccess = () => {
            q.result.state.shells = [];
            store.put(q.result, "manual");
          };
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#squadKey2.active");
  await checkGroups(0);
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    JSON.stringify({
      population: [population(g, 0), population(g, 1)],
      layouts,
      active: await active(),
    }),
  );
} finally {
  await b.close();
}
