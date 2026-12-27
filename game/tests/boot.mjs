import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const b = wk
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
  p.setDefaultTimeout(55000);
  await p.addInitScript(() => localStorage.setItem("language", "en"));
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  await p.route(
    "**/*.js",
    async (route) => {
      await gate;
      await route.abort();
    },
    { times: 1 },
  );
  const loaded = p.goto(process.env.GAME_URL ?? "http://localhost:3000", {
    waitUntil: "commit",
  });
  if (!wk) {
    await p.waitForSelector("#boot progress");
    assert.match(await p.innerText("#boot"), /Подготовка карты/);
    await p.screenshot({ path: "reports/boot58-0.png" });
  }
  release();
  await loaded;
  await p.waitForSelector("#boot button");
  assert.match(await p.innerText("#boot"), /WebGL 2/);
  assert.match(await p.innerText("#boot button"), /Повторить/);
  assert.match(await p.innerText("#boot"), /Игра не запустилась/);
  await p.tap("#boot button");
  await p.waitForSelector("#new");
  await p.waitForSelector("#boot", { state: "detached" });
  assert.equal(await p.locator("#language").count(), 0);
  assert.equal(await p.locator("html").getAttribute("lang"), "ru");
  console.log(
    b.browserType().name(),
    "Russian loading, interrupted bundle and retry passed despite old English preference",
  );
} finally {
  await b.close();
}
