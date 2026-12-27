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
  p.setDefaultTimeout(45000);
  await p.goto((process.env.GAME_URL ?? "http://localhost:3000") + "/?profile");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  const hint = (text) =>
    p.waitForFunction(
      (text) => document.querySelector("#hint").textContent.includes(text),
      text,
    );
  for (const side of [0, 1]) {
    await p.selectOption("#mode", { index: 4 });
    await p.selectOption("#lesson", "armor");
    await p.selectOption("#side", { index: side });
    if (side) await p.tap("#language");
    await p.tap("#new");
    await hint("1 / 5");
    await p.tap(side ? "#s5" : "#s4");
    await hint("2 / 5");
    await p.tap("#turn");
    await p.waitForSelector("#lessonTarget:not([hidden])");
    await p.tap("#stop");
    await p.waitForSelector("#lessonTarget", { state: "hidden" });
    await hint("2 / 5");
    await p.tap("#turn");
    await p.tap("#lessonTarget");
    await hint("3 / 5");
    await p.tap("#reverse");
    await p.waitForSelector("#lessonTarget:not([hidden])");
    assert.equal(
      await p.innerText("#lessonTarget"),
      side ? "Position" : "Позиция",
    );
    for (const width of [640, 844, 740]) {
      await p.setViewportSize({ width, height: 360 });
      await p.waitForTimeout(100);
      for (const id of ["lessonTarget", "turn", "reverse", "bomb", "stop"]) {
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
    }
    if (!side)
      console.log(
        "Training frame sample",
        await p.evaluate(async () => {
          window.frameCosts.length = 0;
          for (let i = 0; i < 120; i++)
            await new Promise(requestAnimationFrame);
          const rows = window.frameCosts;
          return Object.fromEntries(
            ["simulation", "hudFogMap", "modelsFx", "drawSubmit"].map(
              (name, i) => [
                name,
                Number(
                  (rows.reduce((n, r) => n + r[i], 0) / rows.length).toFixed(3),
                ),
              ],
            ),
          );
        }),
      );
    await p.screenshot({ path: `reports/course51-${Number(wk)}-${side}.png` });
    await p.tap("#lessonTarget");
    // Save while reversing and continue through the public manual slot.
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForSelector("#manual:not([hidden])");
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await p.tap("#manual");
    await hint("4 / 5");
    await p.tap("#bomb");
    await p.waitForSelector("#lessonTarget:not([hidden])");
    assert.equal(
      await p.innerText("#lessonTarget"),
      side ? "Target" : "Мишень",
    );
    await p.tap("#lessonTarget");
    await hint("5 / 5");
    await p.screenshot({
      path: `reports/course51-done-${Number(wk)}-${side}.png`,
    });
    await p.tap("#pause");
    assert.equal(await p.locator("#mode").evaluate((e) => e.selectedIndex), 4);
    assert.equal(await p.inputValue("#lesson"), "armor");
  }
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "tank training, cancellation and saved continuation passed",
  );
} finally {
  await b.close();
}
