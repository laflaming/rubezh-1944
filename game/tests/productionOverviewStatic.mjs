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
  const fixtures = JSON.parse(
    await readFile("reports/production-overview-static-fixtures.json", "utf8"),
  );
  for (const fixture of fixtures) {
    const { width, height } = fixture;
    if (process.argv.includes("--wide") && width < 568) continue;
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    page.setDefaultTimeout(45000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await page.goto(`http://127.0.0.1:${server.address().port}/rubezh-1944/`);
    await page.waitForSelector("#boot", { state: "detached" });
    await page.evaluate(async (data) => {
      data.view.fog = new Uint8Array(Object.values(data.view.fog));
      await new Promise((ok, fail) => {
        const r = indexedDB.open("pereprava", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("matches");
        r.onsuccess = () => {
          const t = r.result.transaction("matches", "readwrite");
          t.objectStore("matches").put(data, "manual");
          t.oncomplete = () => {
            r.result.close();
            ok();
          };
          t.onerror = () => fail(t.error);
        };
        r.onerror = () => fail(r.error);
      });
    }, fixture.save);
    await page.reload();
    await page.tap("#manual");
    await page.tap("#openHQ");
    await page.waitForFunction(
      () => document.querySelectorAll("#queue [data-queue]").length === 4,
    );
    assert.equal(await page.locator("#queue progress").count(), 4);
    await page.screenshot({
      path: `reports/production-overview-static-${width}.png`,
    });
    await page
      .locator("#queue [data-queue]")
      .filter({ hasText: "Бронеавтомобиль" })
      .tap();
    await page.waitForFunction(
      () =>
        document
          .getElementById("facility-motor")
          .getAttribute("aria-pressed") === "true",
    );
    await page.locator("#cancel-production").scrollIntoViewIfNeeded();
    await page.tap("#cancel-production");
    await page.waitForFunction(
      () => document.querySelectorAll("#queue [data-queue]").length === 3,
    );
    await page.tap("#closeHQ");
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const saved = await page.evaluate(
      async () =>
        new Promise((ok, fail) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const t = r.result.transaction("matches", "readonly"),
              q = t.objectStore("matches").get("manual");
            q.onsuccess = () => ok(q.result);
            q.onerror = () => fail(q.error);
            t.oncomplete = () => r.result.close();
          };
          r.onerror = () => fail(r.error);
        }),
    );
    const own = saved.state.base.facilities.filter(
      (f) => f.team === saved.state.player,
    );
    assert.equal(own.filter((f) => f.queue).length, 3);
    assert.equal(own.find((f) => f.kind === "motor").queue, null);
    await page.tap("#manual");
    await page.tap("#openHQ");
    await page.waitForFunction(
      () => document.querySelectorAll("#queue [data-queue]").length === 3,
    );
    assert.deepEqual(errors, []);
    rows.push({
      width,
      height,
      army: saved.state.armies[saved.state.player],
      cards: 4,
      cancelledMotor: true,
      remaining: 3,
      saveLoad: true,
      sourceImports: false,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await page.close();
  }
  await writeFile(
    process.argv.includes("--wide")
      ? "reports/production-overview-static-wide.json"
      : "reports/production-overview-static.json",
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
