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
  await p.selectOption("#mode", { index: 5 });
  await p.selectOption("#side", { index: wk ? 1 : 0 });
  await p.selectOption("#quality", { index: 2 });
  await p.selectOption("#level", { index: 1 });
  await p.tap("#new");
  const id = wk ? "#s5" : "#s4",
    name = wk ? "Tiger I" : "M10";
  assert.ok((await p.innerText(id)).includes(name));
  // Save the starting force before combat can destroy the selected vehicle.
  await p.tap("#pause");
  assert.equal(await p.locator("#mode").evaluate((e) => e.selectedIndex), 5);
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.reload();
  await p.tap("#manual");
  assert.ok((await p.innerText(id)).includes(name));
  await p.tap(id);
  await p.tap(id);
  if (wk)
    await p.locator("canvas").first().dispatchEvent("wheel", { deltaY: -1300 });
  else {
    await p.mouse.move(422, 195);
    await p.mouse.wheel(0, -1300);
  }
  for (let i = 0; i < 5; i++) await p.keyboard.press("e");
  await p.waitForTimeout(1400);
  await p.screenshot({ path: "reports/" + (wk ? "tiger" : "m10") + ".png" });
  await p.tap("#openHQ");
  const buy = wk ? "#buy-heavy" : "#buy-destroyer";
  assert.ok(await p.isHidden(wk ? "#buy-destroyer" : "#buy-heavy"));
  await p.tap(buy);
  assert.ok(await p.innerText("#why"));
  await p.screenshot({ path: "reports/armor" + Number(wk) + ".png" });
  await p.tap("#closeHQ");
  assert.deepEqual(errors, []);
  console.log(name, "ok");
} finally {
  await b.close();
}
