import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit");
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
  p.setDefaultTimeout(60000);
  const errors = [],
    profiles = [];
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
  const ready = () =>
    p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
  const read = () =>
    p.evaluate(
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
              resolve(q.result);
              db.close();
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  let previews = 0;
  const maps = process.argv.includes("--strategic")
    ? ["farmland", "railway"]
    : ["valley", "forest"];
  const edge = { valley: 144, forest: 192, farmland: 240, railway: 288 },
    fogSize = { valley: 192, forest: 256, farmland: 320, railway: 384 };
  for (const id of maps) {
    await p.selectOption("#side", { index: 2 });
    await p.selectOption("#mapSelect", id);
    for (const mode of [0, 1, 2, 3, 5]) {
      await p.selectOption("#mode", { index: mode });
      await ready();
      assert(
        (await p.locator("#brief").textContent()).includes(
          `${edge[id]} × ${edge[id]}`,
        ),
      );
      previews++;
    }
    await p.selectOption("#mode", { index: 2 });
    for (const [width, height] of [
      [568, 320],
      [740, 360],
      [844, 390],
    ]) {
      await p.setViewportSize({ width, height });
      await ready();
      const rect = await p.locator("#new").boundingBox();
      assert(
        rect && rect.y >= 0 && rect.y + rect.height <= height,
        JSON.stringify({ id, width, height, rect }),
      );
      await p.screenshot({
        path: `reports/world76-menu-${id}-${width}-${Number(wk)}.png`,
      });
    }
    await p.setViewportSize({ width: 740, height: 360 });
    await p.tap("#new");
    await ready();
    await p.screenshot({
      path: `reports/world76-home-${id}-${Number(wk)}.png`,
    });
    const profile = process.argv.includes("--no-profile")
      ? undefined
      : await p.evaluate(async () => {
          window.frameCosts.length = 0;
          const frames = [];
          let last = performance.now();
          for (let i = 0; i < 120; i++) {
            await new Promise(requestAnimationFrame);
            const n = performance.now();
            frames.push(n - last);
            last = n;
          }
          frames.sort((a, b) => a - b);
          const rows = window.frameCosts;
          return {
            fps: 120000 / frames.reduce((a, b) => a + b, 0),
            p95: frames[113],
            cpu: [0, 1, 2, 3].map(
              (i) => rows.reduce((n, r) => n + r[i], 0) / rows.length,
            ),
          };
        });
    if (profile) profiles.push({ id, ...profile });
    console.log("Измерена карта", id, JSON.stringify(profile));
    await p.tap("#s0");
    const mini = await p.locator("#mini").boundingBox();
    await p.touchscreen.tap(
      mini.x + mini.width * 0.82,
      mini.y + mini.height * 0.82,
    );
    await ready();
    await p.touchscreen.tap(370, 170);
    await ready();
    await p.screenshot({
      path: `reports/world76-outskirts-${id}-${Number(wk)}.png`,
    });
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    const saved = await read();
    assert.equal(saved.state.worldId, id);
    assert.deepEqual(saved.state.armies, [2, 1]);
    assert.equal(saved.view.fog.length, fogSize[id] ** 2);
    assert(saved.view.x > 35 && saved.view.z > 35, JSON.stringify(saved.view));
    assert(
      saved.state.squads[0].goal.x > 35 || saved.state.squads[0].goal.z > 35,
      JSON.stringify(saved.state.squads[0].goal),
    );
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await p.tap("#manual");
    await ready();
    await p.tap("#pause");
    assert.equal(await p.locator("#mapSelect").inputValue(), id);
    assert.equal(await p.locator("#side").evaluate((e) => e.selectedIndex), 2);
    for (const [width, height] of [
      [568, 320],
      [740, 360],
      [844, 390],
    ]) {
      await p.setViewportSize({ width, height });
      await ready();
      for (const selector of ["#new", "#resume", "#save", "#manual"]) {
        const rect = await p.locator(selector).boundingBox();
        assert(
          rect && rect.y >= 0 && rect.y + rect.height <= height,
          JSON.stringify({ id, width, height, selector, rect }),
        );
      }
      await p.screenshot({
        path: `reports/world76-pause-${id}-${width}-${Number(wk)}.png`,
      });
    }
    await p.setViewportSize({ width: 740, height: 360 });
    await p.tap("#resume");
    await p.tap("#pause");
    console.log("Восстановлена карта", id);
  }
  await p.selectOption("#side", { index: 1 });
  await p.selectOption("#mapSelect", "forest");
  await p.tap("#new");
  await ready();
  assert((await p.locator("#cards").textContent()).includes("Pz IV"));
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const german = await read();
  assert.equal(german.state.player, 1);
  assert.deepEqual(german.state.armies, [2, 1]);
  await p.selectOption("#mode", { index: 5 });
  assert((await p.locator("#brief").textContent()).includes("СУ-85"));
  await p.selectOption("#mode", { index: 4 });
  assert.equal(await p.locator("#mapSelect").inputValue(), "crossing");
  assert.equal(await p.locator("#mapSelect").isDisabled(), true);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      previews,
      profiles,
      errors,
    }),
  );
} finally {
  await b.close();
}
