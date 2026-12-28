import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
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
    errors = [],
    rows = [];
  p.setDefaultTimeout(60000);
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() =>
    localStorage.setItem(
      "rubezh.preferences.v1",
      JSON.stringify({ quality: 1, muted: true }),
    ),
  );
  await p.goto(
    (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
  );
  await p.waitForSelector("#boot", { state: "detached" });
  for (const id of ["farmland", "railway"]) {
    await p.selectOption("#mapSelect", id);
    await p.selectOption("#side", { index: 2 });
    await p.selectOption("#mode", { index: 2 });
    await p.tap("#new");
    const sample = async (moving) =>
      p.evaluate(async (moving) => {
        const intervals = [];
        let last = performance.now();
        for (let i = 0; i < (moving ? 20 : 120); i++) {
          if (moving)
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
          await new Promise(requestAnimationFrame);
          const now = performance.now();
          intervals.push(now - last);
          last = now;
        }
        intervals.sort((a, b) => a - b);
        return {
          frames: intervals.length,
          fps: (intervals.length * 1000) / intervals.reduce((a, b) => a + b, 0),
          p95: intervals[Math.ceil(intervals.length * 0.95) - 1],
        };
      }, moving);
    const still = await sample(false),
      moving = await sample(true);
    rows.push({
      id,
      still,
      moving,
      buffer: await p
        .locator("canvas")
        .first()
        .evaluate((c) => [c.width, c.height]),
    });
    await p.tap("#pause");
  }
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      quality: 1,
      rows,
      errors,
    }),
  );
} finally {
  await b.close();
}
