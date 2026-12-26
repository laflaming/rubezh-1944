import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5199, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await page.route("**/marks", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<body style='margin:0'></body>",
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "marks");
  await page.evaluate(async () => {
    const v = await import("/src/view.ts"),
      { tank } = await import("/src/armor.ts"),
      { models } = await import("/src/models.ts"),
      { terrain } = await import("/src/terrain.ts");
    const { effects, resetTracks, ring } = await import("/src/fx.ts");
    ring.visible = false;
    terrain([]);
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    v.focus.set(-18, 1, 13);
    v.resize(1, 2);
    v.adjust(-0.27, 0.34);
    v.draw();
    await new Promise((r) => setTimeout(r, 350));
    const a = tank(1, 3, -20, 8, "heavy"),
      b = tank(1, 4, -16, 8, "scout");
    const counts = () =>
      ["tread-marks", "tire-marks"].map(
        (name) => v.scene.getObjectByName(name).count,
      );
    const frame = (units, t) => {
      effects([], true, [], units, t);
      return counts();
    };
    window.check = () => {
      const initial = frame([a, b], 0);
      for (let i = 1; i <= 40; i++) {
        for (const s of [a, b]) {
          const m = s.men[0];
          m.z += 0.25;
          m.angle = 0.4 * Math.sin(i / 9);
          m.x += 0.25 * Math.tan(m.angle);
        }
        frame([a, b], i / 10);
      }
      models([a, b], []);
      v.draw();
      const driven = counts();
      frame([], 4.1);
      a.men[0].z += 2;
      const reacquired = frame([a], 4.2);
      return { initial, driven, reacquired };
    };
    window.finish = () => {
      for (let i = 1; i <= 160; i++) {
        a.men[0].z = b.men[0].z = i % 2 ? 12 : 13;
        frame([a, b], 4.2 + i * 0.1);
      }
      const filled = counts();
      resetTracks();
      return {
        filled,
        cleared: counts(),
        error: v.renderer.getContext().getError(),
      };
    };
  });
  const result = await page.evaluate(() => window.check());
  assert.deepEqual(result.initial, [0, 0]);
  assert.deepEqual(result.driven, result.reacquired);
  assert.ok(result.driven.every((x) => x > 50));
  await page.screenshot({ path: "reports/trails33.png" });
  const end = await page.evaluate(() => window.finish());
  assert.deepEqual(end, { filled: [640, 240], cleared: [0, 0], error: 0 });
  console.log(result, end);
} finally {
  await browser.close();
  await server.close();
}
