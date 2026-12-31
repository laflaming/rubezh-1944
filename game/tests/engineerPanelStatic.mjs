import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright";
import assert from "node:assert/strict";

// Serve the published root under the same prefix as GitHub Pages.
const root = fileURLToPath(new URL("../../", import.meta.url));
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    if (!path.startsWith("/rubezh-1944/")) throw new Error("prefix");
    const file = resolve(
      root,
      path.slice("/rubezh-1944/".length) || "index.html",
    );
    if (!file.startsWith(root + sep) && !file.startsWith(root))
      throw new Error("path");
    const mime = {
      ".html": "text/html",
      ".js": "text/javascript",
      ".css": "text/css",
      ".json": "application/json",
      ".png": "image/png",
      ".svg": "image/svg+xml",
      ".webmanifest": "application/manifest+json",
    };
    res.setHeader(
      "Content-Type",
      mime[extname(file)] || "application/octet-stream",
    );
    res.end(await readFile(file));
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
try {
  await mkdir("reports", { recursive: true });
  for (const [width, height, world] of [
    [320, 568, "district"],
    [740, 360, "frontier"],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await page.goto(`http://127.0.0.1:${server.address().port}/rubezh-1944/`);
    await page.waitForSelector("#boot", { state: "detached" });
    const fixture = JSON.parse(
      await readFile("reports/engineer-roles-static-fixture.json", "utf8"),
    );
    await page.evaluate(async (data) => {
      data.view.fog = new Uint8Array(Object.values(data.view.fog));
      await new Promise((ok, fail) => {
        const r = indexedDB.open("pereprava", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("matches");
        r.onerror = () => fail(r.error);
        r.onsuccess = () => {
          const tx = r.result.transaction("matches", "readwrite");
          tx.objectStore("matches").put(data, "manual");
          tx.oncomplete = () => {
            r.result.close();
            ok();
          };
          tx.onerror = () => fail(tx.error);
        };
      });
    }, fixture);
    await page.reload();
    await page.tap("#manual");
    await page.tap("#s4");
    assert.equal(await page.locator("#repair").isVisible(), false);
    await page.tap("#s6");
    await page.tap("#engineerTools");
    await page.tap("#engineer-tab-mines");
    await page.tap("#tool-sweeper");
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    await page.reload();
    await page.tap("#manual");
    await page.tap("#engineerTools");
    assert(
      (await page.locator("#engineerEquipment").textContent()).includes(
        "Миноискатель",
      ),
    );
    await page.tap("#engineer-tab-mines");
    assert.equal(
      await page.locator("#tool-sweeper small").textContent(),
      "Установлен",
    );
    await page.locator("#tool-atMine").scrollIntoViewIfNeeded();
    assert(await page.locator("#tool-atMine").isVisible());
    await page.screenshot({
      path: `reports/engineer-panel-static-${width}.png`,
    });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    assert.deepEqual(errors, []);
    rows.push({
      width,
      height,
      staticRoot: true,
      exclusiveRepairButton: true,
      engineerMenu: true,
      equipmentSaveLoad: true,
      errors,
    });
    await page.close();
  }
  await writeFile(
    "reports/engineer-panel-static.json",
    JSON.stringify(rows, null, 2),
  );
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
