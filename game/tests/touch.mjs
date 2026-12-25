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
  await p.screenshot({ path: "reports/menu.png" });
  await p.tap("#new");
  await p.tap("#s4");
  await p.tap("#reverse");
  await p.touchscreen.tap(388, 217);
  await p.tap("#stop");
  await p.tap("#repair");
  await p.screenshot({ path: "reports/armor.png" });
  await p.tap("#s0");
  await p.tap("#group");
  await p.tap("#s1");
  assert.equal(await p.locator("#cards .active").count(), 2);
  await p.touchscreen.tap(373, 124);
  await p.tap("#pause");
  await p.tap("#resume");
  const session = await p.context().newCDPSession(p);
  const gesture = (type, xy) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: xy.map(([x, y], id) => ({ x, y, id })),
    });
  await gesture("touchStart", [
    [190, 184],
    [480, 185],
  ]);
  await gesture("touchMove", [
    [143, 174],
    [510, 226],
  ]);
  await gesture("touchEnd", []);
  await p.screenshot({ path: "reports/gesture.png" });
  await p.tap("#pause");
  await p.selectOption("#side", { index: 1 });
  await p.tap("#new");
  await p.waitForSelector("#s2");
  await p.tap("#s3");
  await p.waitForSelector("#s3.active");
  await p.tap("#group");
  await p.tap("#s2");
  await p.touchscreen.tap(394, 112);
  await p.screenshot({ path: "reports/germany.png" });
  console.log("Waiting for match end");
  await p.waitForSelector("#menu:not([hidden])", { timeout: 210000 });
  await p.screenshot({ path: "reports/result.png" });
  console.log(await p.locator("#menu").innerText());
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
