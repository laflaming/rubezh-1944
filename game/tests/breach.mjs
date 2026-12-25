import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 960, height: 540 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("http://localhost:3000");
  await page.tap("#new");
  await page.tap("#s4");
  await page.tap("#bomb");
  await page.waitForSelector("#bomb.active");
  await page.touchscreen.tap(324, 316);
  await page.waitForSelector("#bomb:not(.active)");
  await page.waitForTimeout(1900);
  await page.screenshot({ path: "reports/breach.png" });
  await page.tap("#pause");
  await page.selectOption("#mode", { index: 1 });
  await page.tap("#new");
  await page.waitForSelector("#s0");
  assert.equal(await page.locator("#s4").count(), 0);
  await page.waitForSelector("#hint");
  const hint = await page.locator("#hint").boundingBox();
  const button = await page.locator("#bounds").boundingBox();
  assert.ok(hint && button && hint.y + hint.height <= button.y);
  await page.screenshot({ path: "reports/reset.png" });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
