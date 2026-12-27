import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = process.argv.includes("--webkit")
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
    if (m.type() == "error") errors.push(m.text());
  });
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  p.setDefaultTimeout(55000);
  await p.tap("#help");
  await p.waitForSelector("#controlsGuide[open]");
  assert.equal(await p.innerText("#guideTitle"), "Управление");
  assert.equal(await p.locator("#controlsGuide dt").count(), 7);
  for (const width of [640, 844, 740]) {
    await p.setViewportSize({ width, height: 360 });
    await p.waitForTimeout(100);
    assert.ok(
      await p.locator("#controlsGuide").evaluate((e) => {
        const r = e.getBoundingClientRect();
        return (
          r.top >= 0 &&
          r.bottom <= innerHeight &&
          r.left >= 0 &&
          r.right <= innerWidth
        );
      }),
    );
  }
  await p
    .locator("#controlsGuide")
    .evaluate((e) => (e.scrollTop = e.scrollHeight));
  assert.ok(
    await p.locator("#controlsGuide button").evaluate((e) => {
      const r = e.getBoundingClientRect();
      return (
        document.elementFromPoint(
          r.left + r.width / 2,
          r.top + r.height / 2,
        ) === e
      );
    }),
  );
  await p.screenshot({ path: "reports/guide47.png" });
  await p.tap("#controlsGuide button");
  await p.waitForSelector("#controlsGuide", { state: "detached" });
  await p.tap("#language");
  await p.tap("#help");
  assert.equal(await p.innerText("#guideTitle"), "Controls");
  await p.keyboard.press("Escape");
  await p.waitForSelector("#controlsGuide", { state: "detached" });
  await p.tap("#new");
  await p.tap("#pause");
  await p.tap("#help");
  await p.tap("#controlsGuide button");
  await p.waitForSelector("#resume");
  assert.deepEqual(errors, []);
  console.log(
    "guide translations, scrolling, close, keyboard and paused match passed",
  );
} finally {
  await b.close();
}
