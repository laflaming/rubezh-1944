import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = process.argv.includes("--webkit")
  ? await webkit.launch()
  : await chromium.launch({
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
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.evaluate(
    () =>
      new Promise((ok, fail) => {
        const req = indexedDB.open("pereprava", 1);
        req.onsuccess = () => {
          const db = req.result,
            tx = db.transaction("matches", "readwrite"),
            store = tx.objectStore("matches"),
            r = store.get("manual");
          r.onsuccess = () => {
            const data = r.result;
            data.state.next = 1e6;
            for (let id = 6; id <= 11; id++) {
              const s = structuredClone(data.state.squads[0]);
              s.id = id;
              s.men.forEach((m) => {
                m.x = -25;
                m.z = 25;
                m.route = [];
              });
              data.state.squads.push(s);
            }
            data.view.selected = [11];
            store.put(data, "manual");
          };
          tx.oncomplete = () => {
            db.close();
            ok(true);
          };
          tx.onerror = () => fail(tx.error);
        };
      }),
  );
  await p.reload();
  await p.tap("#manual");
  const fits = () =>
    p.evaluate(() => {
      const rail = document.getElementById("cards").getBoundingClientRect(),
        card = document.getElementById("s11").getBoundingClientRect();
      return card.left >= rail.left - 0.5 && card.right <= rail.right + 0.5;
    });
  await p.waitForFunction(
    () =>
      document.getElementById("s11")?.getAttribute("aria-pressed") === "true",
  );
  assert.ok(await fits());
  await p.keyboard.press("Control+1");
  await p.tap("#s0");
  await p.keyboard.press("1");
  await p.waitForSelector("#s11.active");
  assert.ok(await fits());
  for (const width of [640, 844, 740]) {
    await p.setViewportSize({ width, height: 360 });
    await p.waitForTimeout(250);
    assert.ok(await fits(), String(width));
  }
  await p.screenshot({ path: "reports/cards46.png" });
  await p.locator("#cards").evaluate((e) => (e.scrollLeft = 0));
  await p.waitForTimeout(500);
  assert.equal(await p.locator("#cards").evaluate((e) => e.scrollLeft), 0);
  assert.deepEqual(errors, []);
  console.log(
    "saved selection, group recall, resize and manual scrolling passed",
  );
} finally {
  await b.close();
}
