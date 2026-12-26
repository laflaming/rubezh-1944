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
  const results = await p.evaluate(async () => {
    const {
      terrain,
      rebuild,
      village,
      resize,
      invalidate,
      draw,
      renderer,
      fogMap,
      focus,
      pixelRatio,
      explored,
      landscape,
    } = await import("/tests/terrainHarness.js");
    const b = village();
    // Put the fence in the foreground so the roof cannot occlude it.
    Object.assign(
      b.find((o) => o.kind === "fence"),
      { x: 1, z: 10 },
    );
    terrain(b);
    if (!landscape.userData.cutaway) throw Error("Missing terrain");

    explored.fill(255);
    fogMap.needsUpdate = true;
    const gl = renderer.getContext();
    const result = [];
    const capture = () => {
      draw();
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight,
        data = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data);
      return data;
    };
    for (const level of [0, 2]) {
      focus.set(0, 0, 5);
      resize(pixelRatio(level, 960, 540, 1), level);
      for (const o of b) o.hp = 300;
      invalidate();
      rebuild(b);
      let prev = capture();
      for (const [kind, hp] of [
        ["wall", 50],
        ["wall", 0],
        ["house", 125],
        ["house", 0],
        ["tree", 0],
        ["fence", 0],
      ]) {
        const object = b.find((o) => o.kind === kind);
        object.hp = hp;
        invalidate(rebuild(b));
        const local = capture();
        invalidate();
        const full = capture();
        let misses = 0,
          changed = 0,
          max = 0;
        for (let i = 0; i < full.length; i++) {
          const delta = Math.abs(full[i] - local[i]);
          if (delta > 0) misses++;
          max = Math.max(max, delta);
          if (prev[i] !== full[i]) changed++;
        }
        result.push({
          level,
          kind,
          hp,
          misses,
          max,
          changed,
          ok: gl.getError() === gl.NO_ERROR && max === 0 && changed > 100,
        });
        prev = full;
      }
    }
    return result;
  });
  console.log(JSON.stringify(results));
  assert.ok(results.every((x) => x.ok));
} finally {
  await browser.close();
  await server.close();
}
