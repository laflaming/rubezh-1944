import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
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
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3000");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#boot", { state: "detached" });
  async function ready() {
    await p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  }
  async function loadManual(keys = false) {
    return p.evaluate(
      (keys) =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result,
              store = db.transaction("matches").objectStore("matches"),
              q = keys ? store.getAllKeys() : store.get("manual");
            q.onsuccess = () => {
              resolve(q.result);
              db.close();
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
      keys,
    );
  }
  async function save() {
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save").textContent === "Сохранено",
    );
    return loadManual();
  }
  let checked = 0;
  for (const side of [0, 1]) {
    await p.selectOption("#side", { index: side });
    for (const mode of [0, 1, 2, 3, 4, 5]) {
      await p.selectOption("#mode", { index: mode });
      for (const lesson of mode === 4
        ? ["infantry", "armor", "supply", "transport", "recovery"]
        : ["infantry"]) {
        if (mode === 4) await p.selectOption("#lesson", lesson);
        await ready();
        const brief = await p.locator("#brief").textContent();
        if (mode !== 4) {
          assert(brief.includes(side ? "Германия:" : "США:"));
          if (mode === 1)
            assert(!brief.includes("M4") && !brief.includes("Pz IV"));
          if (mode === 5) assert(brief.includes(side ? "Тигр I" : "M10"));
        } else assert(!brief.includes("США:") && !brief.includes("Германия:"));
        assert.equal(await p.locator("#menu").evaluate((e) => e.hidden), false);
        assert.equal(
          await p.getAttribute(`#s${side * 2}`, "aria-pressed"),
          "true",
        );
        assert.equal(await p.locator(`#s${(1 - side) * 2}`).count(), 0);
        assert.equal(
          await p
            .locator("#hud")
            .evaluate((e) => e.classList.contains("supply")),
          mode === 2 ||
            mode === 5 ||
            (mode === 4 && ["supply", "recovery"].includes(lesson)),
        );
        assert.equal(
          await p.locator("#lessonTarget").evaluate((e) => e.hidden),
          true,
        );
        checked++;
      }
    }
  }
  assert.equal(await p.evaluate(() => window.frameCosts.length), 0);
  assert.deepEqual(await loadManual(true), []);
  const layouts = [];
  for (const [width, height] of [[568,320], [740,360], [844,390]]) {
    await p.setViewportSize({width,height});
    await p.selectOption("#side", {index:1});
    await p.selectOption("#mode", {index:3});
    await ready();
    const layout = await p.evaluate(() => {
      const menu = document.querySelector("#menu"), button = document.querySelector("#new").getBoundingClientRect();
      return {scrollHeight:menu.scrollHeight, clientHeight:menu.clientHeight, newTop:button.top, newBottom:button.bottom};
    });
    await p.screenshot({path:`reports/menuArmy68-${Number(wk)}-${width}.png`});
    layouts.push({width,height,...layout});
    assert(layout.newTop >= 0 && layout.newBottom <= height, JSON.stringify(layout));
    assert(layout.scrollHeight <= layout.clientHeight + 1, JSON.stringify(layout));
  }
  await p.setViewportSize({width:740,height:360});
  await p.selectOption("#side", { index: 1 });
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#level", { index: 1 });
  await ready();
  await p.screenshot({ path: `reports/menuPreview64-${Number(wk)}.png` });
  await p.tap("#new");
  await p.waitForFunction(() => window.frameCosts.length >= 5);
  const first = await p.evaluate(() => window.frameCosts[0][8]);
  assert.equal(first, 0);
  const a = await save();
  assert.equal(a.state.player, 1);
  assert(a.state.supply);
  assert.equal(a.state.level, 1);
  assert.deepEqual(a.view.selected, [2]);
  assert.equal(a.view.z, -11);
  assert.equal(a.view.fog[48 + 96 * 78], 48);
  await p.selectOption("#side", { index: 0 });
  await p.selectOption("#mode", { index: 5 });
  await p.selectOption("#level", { index: 2 });
  assert(
    (await p.locator("#brief").textContent()).includes("Новый бой · США:"),
  );
  await p.tap("#resume");
  await ready();
  const c = await save();
  assert.equal(c.state.player, 1);
  assert.equal(c.state.breakthrough, false);
  assert.equal(c.state.level, 1);
  assert.deepEqual(c.view.selected, [2]);
  assert(c.state.time >= a.state.time);
  await p.selectOption("#side", { index: 0 });
  await p.selectOption("#mode", { index: 5 });
  await p.selectOption("#level", { index: 2 });
  await p.tap("#new");
  await ready();
  const d = await save();
  assert.equal(d.state.player, 0);
  assert.equal(d.state.breakthrough, true);
  assert.equal(d.state.level, 2);
  assert.equal(d.state.squads[4].vehicle.kind, "destroyer");
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    JSON.stringify({
      checked,
      layouts,
      firstLandscape: first,
      resumedPlayer: c.state.player,
      newPlayer: d.state.player,
      ru: await p.locator("html").getAttribute("lang"),
    }),
  );
} finally {
  await b.close();
}
