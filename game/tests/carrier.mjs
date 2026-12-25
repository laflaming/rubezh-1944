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
  await p.tap("#buy-carrier");
  await p.screenshot({ path: "reports/carrier-hq.png" });
  assert.match(await p.innerText("#why"), /принят/);
  await p.tap("#closeHQ");
  const card = p
    .locator("#cards button")
    .filter({ hasText: wk ? "Sd 251" : "M3" });
  await card.waitFor();
  const squad = wk ? "#s2" : "#s0";
  await p.tap(squad);
  await p.tap("#bomb");
  await p.waitForFunction(
    () => document.querySelector("#bomb").textContent === "Высадить",
  );
  await card.tap();
  if (!wk) {
    await p.mouse.move(422, 195);
    await p.mouse.wheel(0, -1300);
    for (let i = 0; i < 6; i++) await p.keyboard.press("e");
  }
  await p.waitForTimeout(1000);
  await p.screenshot({
    path: "reports/carrier-" + b.browserType().name() + ".png",
  });
  assert.match(await card.textContent(), /\+ А/);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#bomb");
  assert.equal(await p.innerText("#bomb"), "Высадить");
  await p.tap("#bomb");
  await p.waitForSelector(squad + ".active");
  assert.doesNotMatch(await card.textContent(), /\+/);
  await p.screenshot({
    path: "reports/drop-" + b.browserType().name() + ".png",
  });
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    await card.textContent(),
    await p.innerText(squad),
  );
} finally {
  await b.close();
}
