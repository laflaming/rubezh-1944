import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5194, hmr: false },
  logLevel: "error",
});
await server.listen();
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/benchmark.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<body style='margin:0'></body>",
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "benchmark.html");
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { village } = await import("/src/map.ts");
    const blocks = village(),
      r = v.renderer,
      gl = r.getContext();
    v.resize(1, 1);
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    t.terrain(blocks);
    r.info.autoReset = false;
    const pixel = new Uint8Array(4);
    const sync = () =>
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    const fixed = ["grass", "bridge"].map((name) =>
      v.landscape.getObjectByName(name),
    );
    window.checkFixed = () =>
      fixed.every(
        (o) =>
          o &&
          o === v.landscape.getObjectByName(o.name) &&
          o.instanceMatrix.version === 0,
      );
    window.quality = (level) => {
      v.resize(1, level);
      v.draw();
      sync();
      return [
        r.shadowMap.type,
        v.landscape.children[0].shadow.map.width,
        gl.getError(),
      ];
    };
    window.measure = (mode) => {
      r.info.reset();
      const start = performance.now();
      if (mode === "damage") {
        blocks.find((b) => b.kind === "house" && b.hp > 0).hp = 0;
        t.rebuild(blocks);
        v.invalidate();
      }
      const rebuilt = performance.now();
      if (mode === "full") v.invalidate();
      if (mode === "surface") {
        v.invalidate();
        r.shadowMap.needsUpdate = false;
      }
      if (mode === "orbit") v.adjust(0.12);
      v.draw();
      sync();
      return {
        ms: performance.now() - start,
        rebuild: rebuilt - start,
        triangles: r.info.render.triangles,
        calls: r.info.render.calls,
      };
    };
    window.measure("full");
  });
  for (const mode of ["full", "surface", "cached", "damage", "orbit"]) {
    const rows = await p.evaluate(
      (mode) =>
        Array.from({ length: mode === "damage" ? 4 : 7 }, () =>
          window.measure(mode),
        ),
      mode,
    );
    if (mode === "cached")
      assert.ok(rows.every((row) => row.calls === 1 && row.triangles === 2));
    if (mode === "full") assert.ok(rows.every((row) => row.triangles < 180000));
    if (mode === "damage")
      assert.ok(await p.evaluate(() => window.checkFixed()));
    console.log(
      mode,
      JSON.stringify(
        rows.sort((a, b) => a.ms - b.ms)[Math.floor(rows.length / 2)],
      ),
    );
    if (mode === "cached" || mode === "damage")
      await p.screenshot({
        path: "reports/" + (process.argv[2] || "render") + "-" + mode + ".png",
      });
  }
  await p.waitForTimeout(300);
  for (const [level, size, filter] of [
    [2, 1536, 1],
    [0, 512, 0],
    [1, 1024, 0],
  ]) {
    assert.deepEqual(
      await p.evaluate((level) => window.quality(level), level),
      [filter, size, 0],
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  await server.close();
}
