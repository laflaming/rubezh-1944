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
  p.setDefaultTimeout(60000);
  await p.goto((process.env.GAME_URL ?? "http://localhost:3000") + "/?profile");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  const hint = (text) =>
    p.waitForFunction(
      (text) => document.querySelector("#hint").textContent.includes(text),
      text,
    );
  const save = async () => {
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save").textContent === "Сохранено",
    );
    return p.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result;
            const q = db
              .transaction("matches")
              .objectStore("matches")
              .get("manual");
            q.onsuccess = () => {
              resolve(q.result.state);
              db.close();
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  };
  for (const side of [0, 1]) {
    await p.selectOption("#mode", { index: 4 });
    await p.selectOption("#lesson", "recovery");
    await p.selectOption("#side", { index: side });
    await p.tap("#new");
    await hint("1 / 6");
    const inf = "#s" + side * 2,
      car = "#s" + (4 + side);
    assert.match(await p.innerText(inf), /4\/5/);
    await p.tap(inf);
    await p.waitForSelector("#lessonTarget:not([hidden])");
    assert.equal(await p.innerText("#lessonTarget"), "К складу");
    await p.tap("#lessonTarget");
    await p.waitForSelector("#openHQ.lessonFocus");
    await p.tap("#openHQ");
    await p.waitForSelector("#buy-replace.lessonFocus");
    for (const width of [640, 844, 740]) {
      await p.setViewportSize({ width, height: 360 });
      await p.waitForTimeout(150);
      await p.locator("#buy-replace").scrollIntoViewIfNeeded();
      assert.ok(
        await p.locator("#buy-replace").evaluate((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.top >= 0 &&
            r.bottom <= innerHeight &&
            document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) ===
              e
          );
        }),
      );
    }
    await p.screenshot({
      path: `reports/recovery59-hq-${Number(wk)}-${side}.png`,
    });
    if (!side)
      console.log(
        "Recovery lesson frame sample",
        await p.evaluate(async () => {
          window.frameCosts.length = 0;
          for (let i = 0; i < 120; i++)
            await new Promise(requestAnimationFrame);
          const rows = window.frameCosts;
          return Object.fromEntries(
            ["simulation", "hudFogMap", "modelsFx", "drawSubmit"].map(
              (key, i) => [
                key,
                Number(
                  (rows.reduce((n, r) => n + r[i], 0) / rows.length).toFixed(3),
                ),
              ],
            ),
          );
        }),
      );
    await p.tap("#buy-replace");
    await p.waitForSelector(car + ".lessonFocus");
    assert.match(await p.innerText(inf), /5\/5/);
    await p.tap(car);
    await p.waitForSelector("#lessonTarget:not([hidden])");
    await p.tap("#lessonTarget");
    await p.waitForSelector("#repair.lessonFocus");
    await p.tap("#repair");
    await p.waitForFunction(() =>
      document.querySelector("#hint").textContent.includes("Дождитесь ремонта"),
    );
    const during = await save();
    assert.equal(during.recoveryCourse.step, 8);
    assert(during.squads[4 + side].men[0].hp < 100);
    assert(during.squads[4 + side].vehicle.repair);
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await p.tap("#manual");
    await p.tap("#repair");
    await p.waitForSelector("#repair.lessonFocus");
    await p.tap("#repair");
    await hint("6 / 6");
    await p.screenshot({
      path: `reports/recovery59-done-${Number(wk)}-${side}.png`,
    });
    const done = await save(),
      course = done.recoveryCourse;
    assert.equal(course.step, 9);
    assert.equal(
      done.squads[course.infantry].men.filter((m) => m.hp > 0).length,
      5,
    );
    assert.equal(done.squads[course.armor].men[0].hp, 100);
    assert.equal(done.squads[course.armor].vehicle.engine, false);
    assert.equal(done.supply.teams[side].replaced, 1);
    assert.equal(await p.inputValue("#lesson"), "recovery");
  }
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "recovery lesson reinforcement, repair cancellation, saved continuation and full restoration passed",
  );
} finally {
  await b.close();
}
