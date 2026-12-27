import { chromium, webkit } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
await mkdir("reports", { recursive: true });
const b = process.argv.includes("--webkit")
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 844, height: 390 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const url =
    process.argv.slice(2).find((arg) => !arg.startsWith("--")) ??
    "http://localhost:3000/";
  await p.goto(url);
  await p.waitForFunction(() => navigator.serviceWorker.controller !== null);
  assert.equal(
    await p.evaluate(() => navigator.serviceWorker.controller?.scriptURL),
    new URL("sw.js", url).href,
  );
  await p.selectOption("#mode", { index: 2 });
  await p.tap("#language");
  assert.match(await p.innerText("#brief"), /depot/);
  await p.tap("#new");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual");
  await p.context().setOffline(true);
  await p.reload();
  assert.ok(await p.evaluate(async () => (await fetch("./rifle.wav")).ok));
  await p.tap("#manual");
  await p.tap("#openHQ");
  await p.tap("#buy-infantry");
  assert.match(await p.innerText("#why"), /ordered/);
  await p.screenshot({ path: "reports/offline.png" });
  await p.tap("#closeHQ");
  await p.tap("#pause");
  await p.tap("#language");
  assert.match(await p.innerText("#resume"), /Продолжить/);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
