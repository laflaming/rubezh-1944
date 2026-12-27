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
  await p.addInitScript(() => localStorage.setItem("language", "en"));
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  assert.equal(await p.locator("html").getAttribute("lang"), "ru");
  assert.equal(await p.locator("#language").count(), 0);
  assert.equal(
    await p.evaluate(
      async () => (await (await fetch("./app.webmanifest")).json()).lang,
    ),
    "ru",
  );
  for (const id of ["mode", "side", "level", "lesson", "quality"]) {
    assert.ok(
      await p
        .locator("#" + id + " option")
        .evaluateAll((options) =>
          options.every((option) => /[А-Яа-яЁё]/.test(option.textContent)),
        ),
    );
  }
  assert.equal(await p.locator("#mode option").count(), 6);
  assert(await p.locator("#lesson").isHidden());
  await p.selectOption("#level", { index: 2 });
  await p.selectOption("#side", { index: 1 });
  await p.selectOption("#mode", { index: 4 });
  assert(await p.locator("#level").isHidden());
  assert(await p.locator("#lesson").isVisible());
  for (const [topic, text] of [
    ["infantry", "перебежки"],
    ["armor", "лобовой"],
    ["supply", "Закажите"],
    ["recovery", "Пополните"],
    ["transport", "БТР"],
  ]) {
    await p.selectOption("#lesson", topic);
    assert((await p.innerText("#brief")).includes(text));
  }
  await p.selectOption("#mode", { index: 0 });
  assert(await p.locator("#lesson").isHidden());
  assert.equal(await p.locator("#level").evaluate((e) => e.selectedIndex), 2);
  await p.selectOption("#mode", { index: 4 });
  assert.equal(await p.inputValue("#lesson"), "transport");
  assert.equal(await p.locator("#side").evaluate((e) => e.selectedIndex), 1);
  assert.equal(
    await p.locator("#lesson").getAttribute("aria-label"),
    "Тема обучения",
  );
  assert.match(await p.innerText("#brief"), /БТР/);
  await p.selectOption("#lesson", "recovery");
  for (const width of [640, 844, 740]) {
    await p.setViewportSize({ width, height: 360 });
    await p.waitForTimeout(150);
    for (const id of ["mode", "side", "lesson", "mute", "new"])
      assert.ok(
        await p.locator("#" + id).evaluate((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.top >= 0 &&
            r.bottom <= innerHeight &&
            r.left >= 0 &&
            r.right <= innerWidth &&
            document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) ===
              e
          );
        }),
        `${id} at ${width}`,
      );
  }
  await p.screenshot({ path: `reports/lessons57-${Number(wk)}.png` });
  await p.selectOption("#lesson", "transport");
  await p.tap("#new");
  await p.tap("#pause");
  assert.equal(await p.inputValue("#lesson"), "transport");
  assert(await p.locator("#level").isHidden());
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save").textContent === "Сохранено",
  );
  await p.reload();
  await p.waitForSelector("#manual:not([hidden])");
  await p.tap("#manual");
  await p.tap("#pause");
  assert.equal(await p.inputValue("#lesson"), "transport");
  assert.equal(await p.locator("#mode").evaluate((e) => e.selectedIndex), 4);
  assert.equal(await p.inputValue("#lesson"), "transport");
  assert.match(await p.innerText("#brief"), /БТР/);
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "grouped Russian training topics, descriptions, layout and saved lesson passed",
  );
} finally {
  await b.close();
}
