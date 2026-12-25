import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
await mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({
    viewport: { width: 780, height: 360 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("http://localhost:3000");
  await page.selectOption("#mode", { index: 2 });
  await page.selectOption("#quality", { index: 0 });
  await page.tap("#new");
  await page.tap("#openHQ");
  await page.tap("#buy-infantry");
  assert.match(await page.innerText("#why"), /принят/);
  await page.tap("#closeHQ");
  await page.tap("#pause");
  await page.tap("#save");
  await page.waitForSelector("#manual");
  await page.screenshot({ path: "reports/saved.png" });
  await page.reload();
  await page.tap("#manual");
  await page.waitForSelector("#openHQ");
  await page.waitForSelector("#cards button");
  const initial = await page
    .locator("#cards button")
    .evaluateAll((nodes) => nodes.map((node) => node.id));
  assert.match(await page.innerText("#openHQ"), /ШТАБ · \d+ с/);
  // A starting squad may be lost before the new one arrives.
  await page.waitForFunction(
    (ids) =>
      Array.from(document.querySelectorAll("#cards button")).some(
        (b) => !ids.includes(b.id) && b.textContent.includes("Стрелки"),
      ),
    initial,
    { timeout: 45000 },
  );
  const deadline = Date.now() + 45000;
  let savedAt = 0;
  while (savedAt < 15 && Date.now() < deadline) {
    await page.waitForTimeout(500);
    savedAt = await page.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const req = indexedDB.open("pereprava", 1);
          req.onerror = () => reject(req.error);
          req.onsuccess = () => {
            const db = req.result;
            const read = db
              .transaction("matches")
              .objectStore("matches")
              .get("auto");
            read.onsuccess = () => resolve(read.result?.state.time ?? 0);
            read.onerror = () => reject(read.error);
            db.close();
          };
        }),
    );
  }
  assert.ok(savedAt >= 15);
  await page.tap("#pause");
  await page.waitForSelector("#auto");
  await page.selectOption("#mode", { index: 4 });
  await page.tap("#new");
  await page.waitForFunction(() =>
    document.getElementById("hint").innerText.includes("1 / 6"),
  );
  await page.tap("#s1");
  await page.waitForFunction(() =>
    document.getElementById("hint").innerText.includes("2 / 6"),
  );
  await page.touchscreen.tap(420, 110);
  await page.screenshot({ path: "reports/tutorial.png" });
  await page.tap("#pause");
  await page.selectOption("#mode", { index: 3 });
  await page.tap("#new");
  await page.waitForFunction(() =>
    document.getElementById("score").innerText.includes("ОТРЯДЫ"),
  );
  await page.screenshot({ path: "reports/hunt.png" });
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
