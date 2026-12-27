import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const page = await browser.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      console.error(m.text());
      errors.push(m.text());
    }
  });
  page.setDefaultTimeout(60000);
  await page.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await page.waitForSelector("#new");
  assert.equal(
    await page.locator("#quality").evaluate((e) => e.selectedIndex),
    4,
  );
  await page.tap("#new");
  await page.tap("#s4");
  await page.tap("#reverse");
  await page.touchscreen.tap(425, 198);
  await page.waitForFunction(() =>
    document.querySelector("#fps").textContent.includes("· Авто"),
  );
  await page.tap("#pause");
  await page.tap("#save");
  await page.waitForSelector("#manual");
  await page.reload();
  await page.tap("#manual");
  await page.waitForSelector("#s4.active");
  await page.setViewportSize({ width: 740, height: 360 });
  await page.waitForFunction(
    () => document.querySelector("canvas").clientWidth === 740,
  );
  if (!wk) {
    await page.evaluate(() => {
      const c = document.querySelector("canvas");
      const ext = c.getContext("webgl2").getExtension("WEBGL_lose_context");
      c.addEventListener(
        "webglcontextlost",
        () => setTimeout(() => ext.restoreContext(), 500),
        { once: true },
      );
      c.addEventListener(
        "webglcontextrestored",
        () => (window.restored = true),
        { once: true },
      );
      ext.loseContext();
    });
    await page.waitForFunction(() => window.restored);
    await page.waitForSelector("#auto");
    await page.tap("#resume");
    await page.waitForSelector("#s4.active");
  }
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      value: true,
      configurable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForSelector("#auto");
  await page.tap("#auto");
  await page.waitForSelector("#s4.active");
  await page.tap("#s0");
  await page.waitForSelector("#s0.active");
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: "reports/recovery-" + browser.browserType().name() + ".png",
  });
  console.log(
    browser.browserType().name(),
    browser.version(),
    await page.textContent("#fps"),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
