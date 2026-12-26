import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5196, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await p.route("**/terrain-test", (r) =>
    r.fulfill({ contentType: "text/html", body: "<body></body>" }),
  );
  await p.goto(server.resolvedUrls.local[0] + "terrain-test");
  const results = await p.evaluate(async (full) => {
    const {
      terrain,
      rebuild,
      village,
      resize,
      invalidate,
      draw,
      renderer,

      pixelRatio,

      landscape,
    } = await import("/tests/terrainHarness.js");
    const b = village(),
      wall = b.find((o) => o.kind === "wall");
    terrain(b);
    if (!landscape.userData.cutaway) throw Error("Missing terrain");
    const stats = (a) => {
      a.sort((x, y) => x - y);
      return [a[Math.floor(a.length / 2)], a[Math.ceil(a.length * 0.95) - 1]];
    };
    const result = [];
    for (let level = 0; level < 4; level++) {
      resize(pixelRatio(level, 960, 540, 1), level);
      const cpu = [],
        frame = [];
      const gl = renderer.getContext(),
        pixel = new Uint8Array(4);
      for (let i = 0; i < 110; i++) {
        wall.hp = i % 2 ? 120 : 50;
        const start = performance.now();
        const region = rebuild(b);
        invalidate(full ? undefined : region);
        if (i >= 10) cpu.push(performance.now() - start);
        if (i < 10 || i >= 30) continue;
        draw();
        gl.readPixels(480, 270, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        frame.push(performance.now() - start);
      }
      result.push({
        level,
        cpu: stats(cpu),
        frame: stats(frame),
        ok: gl.getError() === gl.NO_ERROR,
      });
    }
    return result;
  }, process.argv.includes("--full"));
  console.log(JSON.stringify(results));
  assert.ok(results.every((x) => x.ok));
} finally {
  await browser.close();
  await server.close();
}
