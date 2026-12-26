import { chromium } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = await chromium.launch({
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
  await p.goto("http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  p.setDefaultTimeout(15000);
  await p.tap("#new");
  await p.tap("#group");
  await p.tap("#s1");
  await p.screenshot({ path: "reports/assign36.png" });
  await p.tap("#squadKey1");
  await p.tap("#s4");
  await p.keyboard.press("Control+2");
  await p.tap("#squadKey1");
  const active = () =>
    p.locator("#cards .active").evaluateAll((bs) => bs.map((b) => b.id));
  await p.waitForSelector("#s1.active");
  assert.deepEqual(await active(), ["s0", "s1"]);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.tap("#new");
  await p.waitForSelector("#squadKey1", { state: "hidden" });
  await p.tap("#pause");
  await p.tap("#manual");
  await p.waitForSelector("#squadKey2");
  await p.keyboard.press("2");
  await p.waitForSelector("#s4.active");
  assert.deepEqual(await active(), ["s4"]);
  await p.tap("#squadKey1");
  await p.waitForSelector("#s1.active");
  await p.tap("#squadKey1");
  await p.screenshot({ path: "reports/groups36.png" });
  assert.deepEqual(await active(), ["s0", "s1"]);
  assert.deepEqual(errors, []);
  console.log("groups passed");
} finally {
  await b.close();
}
