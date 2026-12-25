import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 960, height: 540 },
    hasTouch: true,
  });
  p.on("pageerror", (e) => {
    console.error(e);
    process.exitCode = 1;
  });
  p.on("console", (m) => console.log(m.text().slice(0, 180)));
  await p.goto("http://localhost:3000");
  await p.waitForSelector("canvas", { state: "attached", timeout: 30000 });
  await p.click("#new");
  await p.touchscreen.tap(480, 230);
  console.log(
    await p.evaluate(async () => {
      let start = performance.now();
      for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame);
      return 6000 / (performance.now() - start);
    }),
  );
  await p.screenshot({ path: "reports/scene.png" });
} finally {
  await b.close();
}
