import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(55000);
  await p.goto("http://localhost:3000");
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#level", { index: 0 });
  await p.selectOption("#side", { index: wk ? 1 : 0 });
  await p.selectOption("#quality", { index: 1 });
  await p.tap("#new");
  await p.tap("#openHQ");
  await p.tap("#buy-mg");
  assert.match(await p.innerText("#why"), /принят/);
  await p.screenshot({ path: "reports/mgHQ" + Number(wk) + ".png" });
  await p.tap("#closeHQ");
  const card = p.locator("#cards button").filter({ hasText: "ПЛ" });
  await card.waitFor();
  await card.tap();
  await card.tap();
  await p.waitForFunction(() =>
    document.querySelector("#cards").textContent.includes("Готов"),
  );
  assert.match(await card.textContent(), /3\/3/);
  await p.waitForSelector("#fireArc.ready");
  if (!wk) {
    await p.mouse.move(422, 195);
    await p.mouse.wheel(0, -1600);
    for (let i = 0; i < 10; i++) await p.keyboard.press("q");
    await p.waitForTimeout(900);
    await p.screenshot({ path: "reports/bipod.png" });
    for (let i = 0; i < 10; i++) await p.keyboard.press("e");
    await p.mouse.wheel(0, Math.log(46 / 10) * 1000);
    await p.waitForTimeout(650);
  }
  const axis = await p.locator("#axis").getAttribute("d");
  await p.tap("#turn");
  await p.waitForSelector("#hint.direction");
  await p.tap("#stop");
  await p.waitForSelector("#hint.direction", { state: "hidden" });
  assert.equal(await p.locator("#axis").getAttribute("d"), axis);
  await p.tap("#turn");
  await p.touchscreen.tap(255, 144);
  await p.waitForSelector("#fireArc:not(.ready)");
  await p.waitForSelector("#fireArc.ready");
  assert.notEqual(await p.locator("#axis").getAttribute("d"), axis);
  await p.screenshot({ path: "reports/sector" + Number(wk) + ".png" });
  await p.tap(wk ? "#s2" : "#s0");
  await p.waitForSelector("#fireArc", { state: "hidden" });
  await card.tap();
  await p.waitForSelector("#fireArc.ready");
  if (!wk) {
    await p.mouse.move(422, 195);
    await p.mouse.wheel(0, -1400);
  }
  await p.waitForTimeout(650);
  await p.screenshot({ path: "reports/mg" + Number(wk) + ".png" });
  await p.touchscreen.tap(wk ? 307 : 440, wk ? 171 : 141);
  await p.waitForFunction(() =>
    document.querySelector("#cards").textContent.includes("Перенос"),
  );
  await p.tap("#stop");
  await p.waitForFunction(() =>
    document.querySelector("#cards").textContent.includes("Готов"),
  );
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), "crew OK");
} finally {
  await b.close();
}
