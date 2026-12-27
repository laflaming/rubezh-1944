import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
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
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(65000);
  await p.goto((process.env.GAME_URL ?? "http://localhost:3000") + "/?profile");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  const saved = () =>
    p.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const q = r.result
              .transaction("matches")
              .objectStore("matches")
              .get("manual");
            q.onsuccess = () => resolve(q.result.state);
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  const save = async () => {
    if (await p.locator("#hq").isVisible()) await p.tap("#closeHQ");
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(() =>
      /Сохранено|Saved/.test(document.querySelector("#save").textContent),
    );
    return saved();
  };
  for (const side of [0, 1]) {
    await p.selectOption("#mode", { index: 4 });
    await p.selectOption("#lesson", "supply");
    await p.selectOption("#side", { index: side });
    if (side) await p.tap("#language");
    await p.tap("#new");
    await p.waitForSelector("#openHQ.lessonFocus");
    await p.tap("#openHQ");
    await p.waitForSelector("#buy-infantry.lessonFocus");
    for (const width of [640, 844, 740]) {
      await p.setViewportSize({ width, height: 360 });
      await p.waitForTimeout(150);
      for (const id of ["buy-infantry", "closeHQ"])
        assert.ok(
          await p.locator("#" + id).evaluate((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.top >= 0 &&
              r.bottom <= innerHeight &&
              r.left >= 0 &&
              r.right <= innerWidth &&
              document.elementFromPoint(
                r.x + r.width / 2,
                r.y + r.height / 2,
              ) === e
            );
          }),
          `${id} at ${width}`,
        );
    }
    await p.screenshot({
      path: `reports/supply52-hq-${Number(wk)}-${side}.png`,
    });
    await p.tap("#buy-infantry");
    await p.waitForFunction(() =>
      document.querySelector("#hqLesson").textContent.includes("3 / 6"),
    );
    const pending = await save();
    assert.equal(pending.supply.teams[side].queue?.unit, "infantry");
    assert(pending.supply.teams[side].men < 100);
    assert.equal(pending.supplyCourse.step, 2);
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await p.tap("#manual");
    if (!side)
      console.log(
        "Supply lesson frame sample",
        await p.evaluate(async () => {
          window.frameCosts.length = 0;
          for (let i = 0; i < 120; i++)
            await new Promise(requestAnimationFrame);
          const rows = window.frameCosts;
          return Object.fromEntries(
            ["simulation", "hudFogMap", "modelsFx", "drawSubmit"].map(
              (k, i) => [
                k,
                Number(
                  (rows.reduce((n, r) => n + r[i], 0) / rows.length).toFixed(3),
                ),
              ],
            ),
          );
        }),
      );
    const card = "#s" + pending.squads.length;
    await p.waitForSelector(card + ".lessonFocus");
    await p.tap(card);
    await p.waitForSelector("#lessonTarget:not([hidden])");
    assert.equal(await p.innerText("#lessonTarget"), side ? "Bridge" : "Мост");
    await p.screenshot({
      path: `reports/supply52-bridge-${Number(wk)}-${side}.png`,
    });
    await p.tap("#lessonTarget");
    const marching = await save();
    assert.equal(marching.tutorial, 0);
    assert([4, 5].includes(marching.supplyCourse.step));
    assert(
      marching.squads[marching.supplyCourse.unit].men.some(
        (m) => m.route.length,
      ),
    );
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await p.tap("#manual");
    await p.waitForFunction(() => {
      const h = document.querySelector("#hint").textContent;
      return h.includes("Урок пройден") || h.includes("Lesson complete");
    });
    await p.screenshot({
      path: `reports/supply52-done-${Number(wk)}-${side}.png`,
    });
    const done = await save();
    assert.equal(done.supplyCourse.step, 7);
    assert.equal(done.supply.nodes[3].owner, side);
    assert(done.score[1 - side] < 119);
    assert.equal(done.supply.teams[side].produced, 1);
    assert.equal(await p.locator("#mode").evaluate((e) => e.selectedIndex), 4);
    assert.equal(await p.inputValue("#lesson"), "supply");
  }
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "supply training, paid production, saved queue, capture and completion passed",
  );
} finally {
  await b.close();
}
