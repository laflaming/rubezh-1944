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
    await page.selectOption("#side", { index: 2 });
    await page.selectOption("#mode", { index: 2 });
    await page.selectOption("#mapSelect", world);
    await page.tap("#new");
    await page.tap("#openHQ");
    await page
      .locator("#jumps")
      .evaluate(
        (e) => (e.parentElement.scrollTop = e.parentElement.scrollHeight),
      );
    const layout = await page
      .locator("#hq")
      .evaluate((e) => ({
        width: e.clientWidth,
        scroll: e.scrollWidth,
        buttons: [...e.querySelectorAll("#jumps button")].map((b) => ({
          height: b.getBoundingClientRect().height,
          overflow: b.scrollWidth > b.clientWidth + 1,
        })),
      }));
    assert(layout.scroll <= layout.width + 1);
    assert(layout.buttons.every((b) => b.height >= 46 && !b.overflow));
    await page.screenshot({
      path: `reports/capture-distribution-static-${width}.png`,
    });
    await page.tap("#go-24");
    await page.waitForSelector("#hq", { state: "hidden" });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    await page.reload();
    await page.tap("#manual");
    await page.waitForSelector("#pause", { state: "visible" });
    await page.tap("#openHQ");
    assert.equal(await page.locator("#jumps button").count(), 26);
    assert.deepEqual(errors, []);
    rows.push({ width, height, world, layout, savedAndLoaded: true, errors });
    await page.close();
  }
  await writeFile(
    "reports/capture-distribution-static.json",
    JSON.stringify(rows, null, 2),
  );
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
