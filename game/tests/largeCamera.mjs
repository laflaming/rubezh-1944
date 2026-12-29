import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { chromium, webkit } from "playwright";

const wk = process.argv.includes("--webkit"),
  fixture = JSON.parse(
    await readFile("reports/barrageSoak91.json", "utf8"),
  ).save,
  browser = wk
    ? await webkit.launch()
    : await chromium.launch({
        executablePath: "/usr/bin/chromium",
        args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
      });
try {
  const p = await browser.newPage({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 1,
    }),
    errors = [],
    rows = [];
  p.setDefaultTimeout(120000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript(() => {
    if (!localStorage.getItem("rubezh.preferences.v1"))
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      );
  });
  for (const quality of [0, 2, 2, 0]) {
    await p.goto(
      (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
    );
    await p.waitForSelector("#boot", { state: "detached" });
    await p.selectOption("#quality", { index: quality });
    await p.evaluate(
      (d) =>
        new Promise((resolve, reject) => {
          d.view.fog = new Uint8Array(d.view.fog);
          const req = indexedDB.open("pereprava", 1);
          req.onerror = () => reject(req.error);
          req.onsuccess = () => {
            const db = req.result,
              tx = db.transaction("matches", "readwrite");
            tx.objectStore("matches").put(d, "manual");
            tx.oncomplete = () => {
              db.close();
              resolve();
            };
            tx.onabort = () => reject(tx.error);
          };
        }),
      fixture,
    );
    await p.reload();
    await p.tap("#manual");
    const result = await p.evaluate(async () => {
      const canvas = document.querySelector("canvas"),
        size = [canvas.width, canvas.height],
        sample = async (count, orbit) => {
          const intervals = [];
          let last = performance.now();
          window.frameCosts.splice(0);
          for (let i = 0; i < count; i++) {
            if (orbit)
              window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
            await new Promise(requestAnimationFrame);
            const now = performance.now();
            intervals.push(now - last);
            last = now;
            if (canvas.width !== size[0] || canvas.height !== size[1])
              throw Error("Буфер меняется во время игры");
          }
          intervals.sort((a, b) => a - b);
          const costs = window.frameCosts.splice(0);
          return {
            frames: count,
            fps: (1000 * count) / intervals.reduce((a, b) => a + b, 0),
            p95: intervals[Math.ceil(count * 0.95) - 1],
            max: intervals.at(-1),
            simulationTime: costs.at(-1)?.[5],
            cpu: [0, 1, 2, 3].map(
              (i) => costs.reduce((n, r) => n + r[i], 0) / costs.length,
            ),
            maxSimulation: Math.max(...costs.map((r) => r[0])),
          };
        };
      await sample(10, false);
      return {
        buffer: size,
        idle: await sample(90, false),
        orbit: await sample(60, true),
      };
    });
    assert.equal(
      await p.locator("#quality").evaluate((e) => e.selectedIndex),
      quality,
    );
    assert(!(await p.locator("#menu").isVisible()));
    await p.tap("#pause");
    await p.screenshot({
      path: `reports/camera91-${Number(wk)}-${rows.length}.png`,
    });
    rows.push({ quality, ...result });
    console.log(
      JSON.stringify({ engine: browser.browserType().name(), ...rows.at(-1) }),
    );
  }
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/camera91-${Number(wk)}.json`,
    JSON.stringify(
      { engine: browser.browserType().name(), rows, errors },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
