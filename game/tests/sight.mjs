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
  p.setDefaultTimeout(55000);
  await p.tap("#new");
  await p.tap("#s4");
  await p.tap("#s4");
  await p.tap("#bomb");
  await p.waitForSelector("#sight");
  const session = await p.context().newCDPSession(p);
  const touch = (type, ...points) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
  const line = () => p.getAttribute("#sight .ray", "d");
  await touch("touchStart", [370, 180]);
  await p.waitForSelector('#sight[data-state="invalid"]');
  await touch("touchMove", [390, 105]);
  await p.waitForSelector('#sight:not([data-state="invalid"])');
  await touch("touchMove", [568, 118]);
  await p.waitForSelector('#sight[data-state="blocked"]');
  assert.ok(await p.getAttribute("#sight .blocked", "d"));
  await p.screenshot({ path: "reports/blocked38.png" });
  await touch("touchMove", [390, 105]);
  await p.waitForSelector('#sight[data-state="clear"]');
  const old = await line();
  assert.ok(old);
  await p.screenshot({ path: "reports/aim38.png" });
  await touch("touchMove", [288, 123]);
  await p.waitForFunction(
    (d) => document.querySelector("#sight .ray").getAttribute("d") !== d,
    old,
  );
  await touch("touchStart", [288, 123], [485, 164]);
  await touch("touchEnd");
  await p.waitForFunction(
    () => !document.querySelector("#sight .ray").getAttribute("d"),
  );
  assert.ok(await p.isVisible("#sight"));
  await touch("touchStart", [353, 125]);
  await touch("touchMove", [392, 117]);
  await touch("touchEnd");
  await p.waitForSelector("#sight", { state: "hidden" });
  await p.tap("#turn");
  await touch("touchStart", [198, 168]);
  await p.waitForFunction(() =>
    document.querySelector("#hint").textContent.includes("Отпустите"),
  );
  await p.screenshot({ path: "reports/pivot38.png" });
  await touch("touchEnd");
  await p.waitForSelector("#sight", { state: "hidden" });
  assert.deepEqual(errors, []);
  console.log("aim, multi-touch cancellation and pivot passed");
} finally {
  await b.close();
}
