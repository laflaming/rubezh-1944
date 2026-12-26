import { chromium } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = await chromium.launch({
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
  const loaded = p.goto("http://localhost:3000");
  await p.waitForSelector("#boot progress");
  assert.match(await p.innerText("#boot"), /Preparing map/);
  await p.screenshot({ path: "reports/boot38.png" });
  release();
  await loaded;
  await p.waitForSelector("#boot button");
  assert.match(await p.innerText("#boot"), /WebGL 2/);
  await p.tap("#boot button");
  await p.waitForSelector("#new");
  await p.waitForSelector("#boot", { state: "detached" });
  console.log("loading, interrupted bundle and retry passed");
} finally {
  await b.close();
}
