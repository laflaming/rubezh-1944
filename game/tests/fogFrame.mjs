import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium, webkit } from "playwright";

const useWebKit = process.argv.includes("--webkit");
const browser = useWebKit
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
const fixture = JSON.parse(await readFile("reports/fogFrame99.json", "utf8"));
const control = process.env.CONTROL_URL ?? "http://localhost:3099";
const current = process.env.GAME_URL ?? "http://localhost:3004";
assert.notEqual(control, current);
const rows = [];
try {
  for (const scenario of ["stationary", "moving"]) {
    for (const url of [control, current, current, control]) {
      const page = await browser.newPage({
        viewport: { width: 740, height: 360 },
        deviceScaleFactor: 1,
        hasTouch: true,
        isMobile: true,
      });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.addInitScript(() => {
        localStorage.setItem(
          "rubezh.preferences.v1",
          JSON.stringify({ quality: 0, muted: true }),
        );
        window.fogUploads = 0;
        const upload = WebGL2RenderingContext.prototype.texSubImage2D;
        WebGL2RenderingContext.prototype.texSubImage2D = function (...args) {
          if (args[4] === 384 && args[5] === 384 && args[6] === this.RED)
            window.fogUploads++;
          return upload.apply(this, args);
        };
      });
      await page.goto(url + "/?profile=1");
      await page.waitForSelector("#boot", {
        state: "detached",
        timeout: 90000,
      });
      await page.evaluate(
        (data) =>
          new Promise((resolve, reject) => {
            data.view.fog = Uint8Array.from(data.view.fog);
            const req = indexedDB.open("pereprava", 1);
            req.onerror = () => reject(req.error);
            req.onsuccess = () => {
              const db = req.result;
              const tx = db.transaction("matches", "readwrite");
              tx.objectStore("matches").put(data, "manual");
              tx.oncomplete = () => {
                db.close();
                resolve();
              };
              tx.onabort = () => reject(tx.error);
            };
          }),
        fixture[scenario],
      );
      await page.reload();
      await page.tap("#manual");
      await page.waitForFunction(
        () => window.frameCosts.at(-1)?.[5] >= 1.2,
        null,
        { timeout: 90000 },
      );
      const result = await page.evaluate(async () => {
        const start = window.frameCosts.at(-1)[5];
        const ingame = 4;
        const uploaded = window.fogUploads;
        const startIndex = window.frameCosts.length;
        const began = performance.now();
        do {
          await new Promise(requestAnimationFrame);
        } while (
          window.frameCosts.at(-1)?.[5] < start + ingame &&
          performance.now() - began < 90000
        );
        const frames = window.frameCosts.slice(startIndex);
        const times = frames.slice(1).map((f, i) => f[6] - frames[i][6]);
        const elapsed = times.reduce((a, b) => a + b, 0);
        times.sort((a, b) => a - b);
        return {
          fps: (1000 * times.length) / elapsed,
          p95: times[Math.ceil(times.length * 0.95) - 1],
          frames: frames.length,
          seconds: frames.at(-1)[5] - start,
          uploads: window.fogUploads - uploaded,
          updateMs:
            frames.reduce((total, row) => total + row[1], 0) / frames.length,
          buffer: [
            document.querySelector("canvas").width,
            document.querySelector("canvas").height,
          ],
        };
      });
      assert(result.seconds >= 4 && result.frames >= 3);
      assert.deepEqual(result.buffer, [429, 208]);
      assert.deepEqual(errors, []);
      assert.equal(
        await page.locator("#quality").evaluate((el) => el.selectedIndex),
        0,
      );
      const row = {
        scenario,
        version: url === control ? "0.20.64" : "0.20.65",
        ...result,
      };
      rows.push(row);
      console.log(JSON.stringify(row));
      await page.close();
    }
  }
  for (const version of ["0.20.64", "0.20.65"]) {
    const steady = rows.filter(
      (row) => row.version === version && row.scenario === "stationary",
    );
    const march = rows.filter(
      (row) => row.version === version && row.scenario === "moving",
    );
    assert(march.every((row) => row.uploads > 0));
    assert(
      steady.every((row) =>
        version === "0.20.64" ? row.uploads > 0 : row.uploads === 0,
      ),
    );
  }
} finally {
  await browser.close();
}
