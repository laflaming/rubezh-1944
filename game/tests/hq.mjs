import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    isMobile: true,
    hasTouch: true,
  });
  let errors = [];
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") {
      console.error(m.text());
      errors.push(m.text());
    }
  });
  await p.goto("http://localhost:3000");
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#quality", { index: 0 });
  await p.tap("#new");
  await p.tap("#openHQ");
  await p.tap("#buy-infantry");
  await p.waitForFunction(() =>
    document.getElementById("limit").textContent.includes("23"),
  );
  await p.screenshot({ path: "reports/hq.png" });
  await p.tap("#buy-infantry");
  assert.match(await p.innerText("#why"), /занят|Лимит/);
  await p.tap("#go-2");
  await p.waitForSelector("#hq", { state: "hidden" });
  await p.touchscreen.tap(370, 180);
  await p.waitForFunction(
    () =>
      [...document.querySelectorAll("#cards button")].some((b) =>
        /^П[0-9]/.test(b.textContent),
      ),
    null,
    { timeout: 50000 },
  );
  await p.screenshot({ path: "reports/west.png" });
  await p.tap("#pause");
  await p.selectOption("#side", { index: 1 });
  await p.tap("#new");
  await p.waitForSelector("#s2");
  await p.tap("#openHQ");
  await p.tap("#buy-rally");
  await p.tap("#closeHQ");
  await p.screenshot({ path: "reports/north.png" });
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
