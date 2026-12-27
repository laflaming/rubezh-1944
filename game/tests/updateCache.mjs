import { createServer } from "node:http";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { serviceWorker } from "../scripts/service-worker.mjs";
let version = 1,
  broken = false;
const requests = [];
const bodies = () => ({
  "index.html": "<title>Version " + version + "</title>",
  "same.txt": "unchanged",
  "changed.txt": "version " + version,
});
const server = createServer((req, res) => {
  const file =
    new URL(req.url, "http://localhost").pathname.split("/").at(-1) ||
    "index.html";
  res.setHeader("Cache-Control", "no-store");
  if (file === "sw.js") {
    res.setHeader("Content-Type", "application/javascript");
    res.end(
      serviceWorker(
        "test-" + version,
        Object.entries(bodies()).map(([file, body]) => ["/" + file, body]),
      ),
    );
  } else if (file in bodies()) {
    requests.push([version, file]);
    if (broken && file === "changed.txt") {
      res.writeHead(503);
      res.end("failed");
    } else res.end(bodies()[file]);
  } else res.end("<title>Outside scope</title>");
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = "http://localhost:" + server.address().port;
const browser = process.argv.includes("--webkit")
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox"],
    });
try {
  const context = await browser.newContext();
  let page = await context.newPage();
  await page.goto(base + "/game/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("./sw.js");
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  requests.length = 0;
  version = 2;
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    await registration.update();
  });
  await page.waitForFunction(async () => {
    const r = await navigator.serviceWorker.getRegistration();
    const record = await (
      await caches.open("rubezh:/game/:test-2")
    ).match("/game/.rubezh-cache");
    return r.waiting?.state === "installed" && !!record;
  });
  assert.equal(
    requests.filter(([v, file]) => v === 2 && file === "same.txt").length,
    0,
  );
  assert.equal(
    await page.evaluate(async () => {
      const cache = await caches.open("rubezh:/game/:test-2");
      return await (await cache.match("/game/changed.txt")).text();
    }),
    "version 2",
  );
  await page.close();
  const outside = await context.newPage();
  await outside.goto(base + "/outside");
  await outside.waitForFunction(async () =>
    (await caches.keys())
      .filter((k) => k.startsWith("rubezh:/game/:"))
      .every((k) => k.endsWith("test-2")),
  );
  page = await context.newPage();
  await page.goto(base + "/game/");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  assert.equal(
    await page.evaluate(
      async () => await (await fetch("./changed.txt")).text(),
    ),
    "version 2",
  );
  version = 3;
  broken = true;
  await page.evaluate(async () => {
    await (await navigator.serviceWorker.getRegistration()).update();
  });
  await page.waitForFunction(async () => {
    const r = await navigator.serviceWorker.getRegistration();
    return !r.installing && !r.waiting;
  });
  await context.setOffline(true);
  await page.reload();
  assert.equal(await page.title(), "Version 2");
  assert.equal(
    await page.evaluate(async () => await (await fetch("./same.txt")).text()),
    "unchanged",
  );
  assert.equal(
    await page.evaluate(
      async () => await (await fetch("./changed.txt")).text(),
    ),
    "version 2",
  );
  console.log(
    "unchanged files reused, changed file replaced, failed update retained offline version",
  );
} finally {
  await browser.close();
  await new Promise((ok) => server.close(ok));
}
