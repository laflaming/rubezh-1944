import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const useWebKit = process.argv.includes("--webkit");
const miniCache = process.argv.includes("--mini-cache");
const browser = useWebKit
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  for (const [width, height] of [
    [640, 360],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 1,
    });
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    if (miniCache) {
      await page.addInitScript(() => {
        window.miniPaint = { frames: 0, rectangles: 0, backgrounds: 0 };
        const { drawImage, fillRect } = CanvasRenderingContext2D.prototype;
        CanvasRenderingContext2D.prototype.drawImage = function (...args) {
          if (this.canvas.id === "mini") window.miniPaint.frames++;
          return drawImage.apply(this, args);
        };
        CanvasRenderingContext2D.prototype.fillRect = function (...args) {
          if (this.canvas.id === "mini") window.miniPaint.rectangles++;
          else if (
            this.canvas.width === 216 &&
            this.canvas.height === 216 &&
            this.fillStyle === "#4b503e"
          )
            window.miniPaint.backgrounds++;
          return fillRect.apply(this, args);
        };
      });
    }
    await page.goto(process.env.GAME_URL ?? "http://localhost:3004", {
      waitUntil: "domcontentloaded",
    });
    await page.waitForSelector("#boot", { state: "detached" });
    console.log("Меню", width, height);
    await page.selectOption("#quality", { index: 0 });
    await page.selectOption("#mode", { index: 4 });
    assert(await page.locator("#lesson").isVisible());
    assert(!(await page.locator("#level").isVisible()));
    assert(await page.locator("#mapSelect").isDisabled());
    await page.selectOption("#mode", { index: 2 });
    await page.selectOption("#side", { index: 2 });
    await page.selectOption("#mapSelect", "railway");
    assert.equal(
      await page.locator("#menuTitle").textContent(),
      "Железнодорожный район",
    );
    assert.match(await page.locator("#mapBrief").textContent(), /288/);
    const menu = await page.locator("#menu").boundingBox();
    assert(menu.x >= 0 && menu.x + menu.width <= width);
    assert(menu.y >= 0 && menu.y + menu.height <= height);
    assert(
      await page
        .locator("#menu")
        .evaluate((e) => e.scrollWidth <= e.clientWidth),
    );
    console.log("Настройки", width, height);
    const prefix = `reports/interface${miniCache ? 94 : 92}-${browser.browserType().name()}-${width}`;
    await page.screenshot({ path: prefix + "-menu.png" });
    await page.tap("#new");
    await page.waitForSelector("#menu", { state: "hidden" });
    await page.tap("#s0");
    assert.equal(
      await page.locator("#s0").getAttribute("aria-pressed"),
      "true",
    );
    const score = await page.locator("#score").boundingBox();
    const headquarters = await page.locator("#openHQ").boundingBox();
    assert(score.x + score.width <= headquarters.x);
    await page.screenshot({ path: prefix + "-battle.png" });
    if (miniCache) {
      await page.waitForFunction(() => window.miniPaint.frames >= 4);
      const counts = await page.evaluate(() => window.miniPaint);
      assert.equal(counts.rectangles, 0);
      assert(counts.backgrounds < counts.frames);
      console.log(JSON.stringify({ width, ...counts }));
    }
    await page.tap("#stop");
    await page.tap("#pause");
    assert.equal(await page.locator("#menuTitle").textContent(), "Пауза");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    await page.reload();
    await page.tap("#manual");
    await page.waitForSelector("#menu", { state: "hidden" });
    await page.tap("#pause");
    assert.equal(await page.locator("#mapSelect").inputValue(), "railway");
    assert.equal(
      await page.locator("#side").evaluate((e) => e.selectedIndex),
      2,
    );
    assert.equal(
      await page.locator("#quality").evaluate((e) => e.selectedIndex),
      0,
    );
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        engine: browser.browserType().name(),
        width,
        height,
        errors,
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
