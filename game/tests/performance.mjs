import { chromium } from "playwright";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 960, height: 540 },
    hasTouch: true,
  });
  await p.goto("http://localhost:3000/?profile");
  if (process.argv.includes("--supply"))
    await p.selectOption("#mode", { index: 2 });
  await p.tap("#new");
  await p.touchscreen.tap(510, 170);
  console.log(
    await p.evaluate(async () => {
      let turn = () =>
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
      const sample = async (n, moving) => {
        window.frameCosts.length = 0;
        let ts = [],
          last = performance.now();
        for (let i = 0; i < n; i++) {
          if (moving) turn();
          await new Promise(requestAnimationFrame);
          let now = performance.now();
          ts.push(now - last);
          last = now;
        }
        ts.sort((a, b) => a - b);
        return {
          cpuMeanMs: Object.fromEntries(
            ["simulation", "hudFogMap", "modelsFx", "drawSubmit"].map(
              (key, i) => [
                key,
                Number(
                  (
                    window.frameCosts.reduce((sum, row) => sum + row[i], 0) /
                    window.frameCosts.length
                  ).toFixed(3),
                ),
              ],
            ),
          ),
          fps: (n * 1000) / ts.reduce((a, b) => a + b, 0),
          p95: ts[Math.floor(n * 0.95)],
          n,
        };
      };
      const battle = await sample(120, false);
      const orbit = await sample(16, true);
      return { battle, orbit };
    }),
  );
  await p.screenshot({ path: "reports/orbit.png" });
} finally {
  await b.close();
}
