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
  p.setDefaultTimeout(45000);
  await p.selectOption("#mode", { index: 5 });
  await p.selectOption("#side", { index: 1 });
  await p.tap("#new");
  await p.tap("#s5");
  await p.waitForSelector("#turn.hull");
  assert.equal(await p.innerText("#turn"), "Корпус");
  for (const [width, height] of [
    [740, 360],
    [640, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(350);
    for (const id of ["turn", "bomb", "reverse", "repair", "stop"]) {
      assert.ok(
        await p.locator("#" + id).evaluate((b) => {
          const r = b.getBoundingClientRect();
          return (
            document.elementFromPoint(
              r.left + r.width / 2,
              r.top + r.height / 2,
            ) === b
          );
        }),
        id + " " + width,
      );
    }
  }
  await p.tap("#turn");
  await p.waitForSelector("#turn.active");
  assert.match(await p.innerText("#hint"), /лобовой/);
  await p.screenshot({ path: "reports/hull37.png" });
  await p.touchscreen.tap(640, 185);
  await p.waitForFunction(() =>
    document.getElementById("hint").textContent.includes("Разворот"),
  );
  await p.tap("#stop");
  await p.waitForSelector("#turn.active", { state: "hidden" });
  assert.deepEqual(errors, []);
  console.log("hull passed");
} finally {
  await b.close();
}
