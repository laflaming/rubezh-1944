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
  p.setDefaultTimeout(60000);
  await p.goto("http://localhost:3000");
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#level", { index: 0 });
  await p.selectOption("#quality", { index: wk ? 1 : 0 });
  await p.selectOption("#side", { index: wk ? 1 : 0 });
  await p.tap("#new");
  await p.tap("#openHQ");
  await p.tap(wk ? "#buy-light" : "#buy-scout");
  assert.match(await p.innerText("#why"), /принят/);
  await p.tap("#buy-barrage");
  await p.waitForSelector("#hint");
  await p.tap("#stop");
  await p.tap("#openHQ");
  await p.tap("#buy-barrage");
  await p.touchscreen.tap(422, 152);
  await p.waitForSelector(".incoming");
  await p.screenshot({
    path: "reports/battery-" + b.browserType().name() + ".png",
  });
  await p.waitForSelector(".incoming", { state: "hidden" });
  await p.tap("#openHQ");
  await p.tap("#buy-barrage");
  assert.match(await p.innerText("#why"), /заняты/);
  await p.tap("#closeHQ");
  const card = p
    .locator("#cards button")
    .filter({ hasText: wk ? "Luchs" : "M8" });
  await card.tap();
  await card.tap();
  await p.mouse.move(422, 195);
  if (!wk) await p.mouse.wheel(0, -1100);
  await p.waitForTimeout(1500);
  await p.screenshot({
    path: "reports/" + (wk ? "luchs" : "greyhound") + ".png",
  });
  await p.tap("#reverse");
  await p.touchscreen.tap(430, 210);
  await p.tap("#stop");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.reload();
  await p.tap("#manual");
  await card.waitFor();
  assert.equal(
    await card.evaluate((e) => e.classList.contains("active")),
    true,
  );
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), await card.textContent());
} finally {
  await b.close();
}
