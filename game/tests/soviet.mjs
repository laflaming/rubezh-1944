import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const reportPrefix = process.env.REPORT_PREFIX ?? "soviet69";
const wk = process.argv.includes("--webkit"),
  b = wk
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
    errors = [];
  p.setDefaultTimeout(60000);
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
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3004");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#boot", { state: "detached" });
  const ready = () =>
    p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
  await p.selectOption("#side", { index: 2 });
  let cases = 0;
  for (const mode of [0, 1, 2, 3, 4, 5]) {
    await p.selectOption("#mode", { index: mode });
    for (const lesson of mode === 4
      ? ["infantry", "armor", "supply", "transport", "recovery"]
      : ["infantry"]) {
      if (mode === 4) await p.selectOption("#lesson", lesson);
      await ready();
      assert.equal(await p.getAttribute("#s0", "aria-pressed"), "true");
      if (mode !== 1 && !(mode === 4 && lesson === "infantry"))
        assert(
          (await p.locator("#s4").textContent()).includes(
            mode === 5 ? "СУ-85" : "Т-34-76",
          ),
        );
      if (mode !== 4)
        assert((await p.locator("#brief").textContent()).includes("СССР:"));
      assert.equal(await p.locator("#side").inputValue(), "СССР");
      cases++;
    }
  }
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#level", { index: 1 });
  await p.screenshot({ path: `reports/${reportPrefix}-menu-${Number(wk)}.png` });
  await p.tap("#new");
  await p.tap("#openHQ");
  assert((await p.locator("#buy-heavy").textContent()).includes("ИС-2"));
  assert((await p.locator("#buy-destroyer").textContent()).includes("СУ-85"));
  assert.equal(await p.locator("#buy-heavy").evaluate((e) => e.hidden), false);
  assert.equal(
    await p.locator("#buy-destroyer").evaluate((e) => e.hidden),
    false,
  );
  await p.tap("#buy-scout");
  await p.tap("#closeHQ");
  const scout = p.locator("#cards button").filter({ hasText: "БА-64" });
  await scout.waitFor({ state: "attached" });
  await scout.tap();
  await ready();
  assert.equal(await p.locator("#bomb").evaluate((e) => e.hidden), true);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  const state = await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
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
  assert.equal(state.player, 0);
  assert.deepEqual(state.armies, [2, 1]);
  assert(state.squads.filter((s) => s.team === 0).every((s) => s.army === 2));
  assert(
    state.squads.some(
      (s) => s.team === 0 && s.army === 2 && s.vehicle?.kind === "scout",
    ),
  );
  await p.reload();
  await p.waitForSelector("#manual:not([hidden])");
  assert((await p.locator("#manual").textContent()).includes("СССР"));
  await p.tap("#manual");
  await p.locator("#cards button").filter({ hasText: "БА-64" }).waitFor();
  await p.locator("#cards button").filter({ hasText: "Т-34-76" }).tap();
  await p.locator("#cards button").filter({ hasText: "Т-34-76" }).tap();
  await p.mouse.move(370, 180);
  if (!wk) await p.mouse.wheel(0, -400);
  await ready();
  await p.screenshot({ path: `reports/${reportPrefix}-t34-${Number(wk)}.png` });
  const profile = await p.evaluate(async () => {
    window.frameCosts.length = 0;
    const frames = [];
    let last = performance.now();
    for (let i = 0; i < 120; i++) {
      await new Promise(requestAnimationFrame);
      const now = performance.now();
      frames.push(now - last);
      last = now;
    }
    frames.sort((a, b) => a - b);
    const rows = window.frameCosts;
    return {
      frames: frames.length,
      fps: 120000 / frames.reduce((a, b) => a + b, 0),
      p95: frames[113],
      cpu: [0, 1, 2, 3].map(
        (i) => rows.reduce((n, r) => n + r[i], 0) / rows.length,
      ),
    };
  });
  await p.tap("#pause");
  assert.equal(await p.locator("#side").evaluate((e) => e.selectedIndex), 2);
  assert.equal(await p.locator("html").getAttribute("lang"), "ru");
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    JSON.stringify({
      cases,
      profile,
      army: state.armies[0],
      player: state.player,
      time: state.time,
      scout: state.squads.find(
        (s) => s.team === 0 && s.vehicle?.kind === "scout",
      )?.id,
    }),
  );
} finally {
  await b.close();
}
