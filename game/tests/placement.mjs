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
  await p.selectOption("#mode", { index: 1 });
  await p.selectOption("#level", { index: 0 });
  await p.tap("#new");
  const session = await p.context().newCDPSession(p);
  const touch = (type, ...points) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
  await touch("touchStart", [320, 140]);
  await p.waitForSelector("#slotsPreview i");
  assert.equal(await p.locator("#slotsPreview .hard").count(), 5);
  await p.screenshot({ path: "reports/placement40.png" });
  await touch("touchMove", [380, 179]);
  await p.waitForSelector("#slotsPreview .open");
  await touch("touchStart", [380, 179], [500, 128]);
  await touch("touchEnd");
  await p.waitForSelector("#slotsPreview i", { state: "detached" });
  assert.ok(!(await p.innerText("#tags")).includes("⌖"));
  await touch("touchStart", [320, 140]);
  await p.waitForSelector("#slotsPreview i");
  await touch("touchEnd");
  await p.waitForFunction(() =>
    document.querySelector("#tags").innerText.includes("⌖"),
  );
  await p.waitForSelector("#slotsPreview i", { state: "detached" });
  const badge = await p
    .locator("#tags .tag")
    .filter({ hasText: "Б" })
    .first()
    .evaluate((el) => el.getBoundingClientRect().toJSON());
  await touch("touchStart", [
    badge.x + badge.width / 2,
    badge.y + badge.height / 2,
  ]);
  await p.waitForTimeout(600);
  assert.equal(await p.locator("#slotsPreview i").count(), 0);
  await touch("touchEnd");
  await p.waitForSelector("#s1.active");
  assert.deepEqual(errors, []);
  console.log("hold, drag, cancel and order passed");
} finally {
  await b.close();
}
