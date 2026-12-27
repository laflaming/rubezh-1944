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
  await p.waitForSelector('#slotsPreview i[data-unit="0"]');
  const first = await p
    .locator("#slotsPreview i")
    .evaluateAll((nodes) => nodes.map((n) => n.style.left + "/" + n.style.top));
  await touch("touchEnd");
  await p.waitForSelector("#slotsPreview i", { state: "detached" });
  await p.tap("#s1");
  await touch("touchStart", [320, 140]);
  await p.waitForSelector('#slotsPreview i[data-unit="1"]');
  const second = await p
    .locator("#slotsPreview i")
    .evaluateAll((nodes) => nodes.map((n) => n.style.left + "/" + n.style.top));
  assert.equal(new Set([...first, ...second]).size, 10);
  await p.screenshot({ path: "reports/separate42.png" });
  await touch("touchEnd");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  const ends = await p.evaluate(
    () =>
      new Promise((ok, fail) => {
        const req = indexedDB.open("pereprava", 1);
        req.onsuccess = () => {
          const db = req.result;
          const get = db
            .transaction("matches")
            .objectStore("matches")
            .get("manual");
          get.onsuccess = () =>
            ok(
              get.result.state.squads.slice(0, 2).flatMap((s) =>
                s.men.map((m) => {
                  const a = m.route.at(-1) ?? m;
                  return Math.round(a.x) + "/" + Math.round(a.z);
                }),
              ),
            );
          get.onerror = () => fail(get.error);
          db.close();
        };
      }),
  );
  assert.equal(new Set(ends).size, 10);
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#s1");
  assert.deepEqual(errors, []);
  console.log("separate squad orders use ten distinct saved positions");
} finally {
  await b.close();
}
