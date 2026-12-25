import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const tag = process.argv[2] || "current",
  data = [];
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
  await page.selectOption("#mode", { index: 2 });
  for (const index of [0, 1, 2, 3]) {
    await page.selectOption("#quality", { index });
    await page.tap("#new");
    await page.touchscreen.tap(510, 170);
    const result = await page.evaluate(async () => {
      const sample = async (count, orbit) => {
        const frames = [];
        let last = performance.now();
        for (let i = 0; i < count; i++) {
          if (orbit)
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
          await new Promise(requestAnimationFrame);
          const now = performance.now();
          frames.push(now - last);
          last = now;
        }
        frames.sort((a, b) => a - b);
        return {
          fps: +((count * 1000) / frames.reduce((s, v) => s + v, 0)).toFixed(2),
          p95: +frames[Math.ceil(0.95 * count) - 1].toFixed(1),
          max: +frames.at(-1).toFixed(1),
        };
      };
      await sample(10, false);
      const canvas = document.querySelector("canvas");
      return {
        w: canvas.width,
        h: canvas.height,
        idle: await sample(90, false),
        turn: await sample(20, true),
      };
    });
    console.log(index, JSON.stringify(result));
    data.push(result);
    await page.waitForTimeout(720);
    await page.screenshot({ path: "reports/" + tag + "-" + index + ".png" });
    await page.tap("#pause");
  }
  assert.deepEqual(errors, []);
  await writeFile("reports/" + tag + ".json", JSON.stringify(data, null, 2));
} finally {
  await browser.close();
}
