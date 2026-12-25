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
  await p.selectOption("#mode", { index: 4 });
  await p.selectOption("#side", { index: wk ? 1 : 0 });
  await p.selectOption("#quality", { index: 2 });
  await p.tap("#new");
  const id = wk ? "#s2" : "#s0";
  await p.tap(id);
  await p.tap("#stance");
  await p.waitForFunction(
    () => document.querySelector("#stance").textContent === "С колена",
  );
  await p.locator("canvas").first().dispatchEvent("wheel", { deltaY: -1500 });
  for (let i = 0; i < 8; i++) await p.keyboard.press("e");
  await p.waitForTimeout(1200);
  await p.screenshot({ path: "reports/kneel" + Number(wk) + ".png" });
  await p.tap("#stance");
  await p.waitForFunction(() =>
    document.querySelector("#stance").textContent.startsWith("Лёжа"),
  );
  await p.waitForTimeout(1100);
  await p.screenshot({ path: "reports/prone" + Number(wk) + ".png" });
  await p.tap("#house");
  await p.waitForFunction(
    () => document.querySelector("#house").textContent === "Выйти",
  );
  await p.tap(id);
  await p.waitForTimeout(900);
  await p.screenshot({ path: "reports/house" + Number(wk) + ".png" });
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.reload();
  await p.tap("#manual");
  await p.waitForFunction(
    () => document.querySelector("#house").textContent === "Выйти",
  );
  await p.tap("#house");
  await p.waitForSelector("#stance");
  assert.match(await p.innerText("#stance"), /^Лёжа/);
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), "ok");
} finally {
  await b.close();
}
