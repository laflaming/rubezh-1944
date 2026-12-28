import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5194, hmr: false },
    logLevel: "error",
  });
await server.listen();
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({ viewport: { width: 740, height: 360 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("**/ground-bench.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "ground-bench.html");
  const rows = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { createMap } = await import("/src/maps.ts"),
      { worlds } = await import("/src/worlds.ts"),
      { height } = await import("/src/map.ts"),
      T = await import("/tests/terrainHarness.js");
    v.resize(0.58, 0);
    const r = v.renderer,
      gl = r.getContext(),
      rows = [];
    v.landscape.fog = null;
    for (const id of ["crossing", "farmland", "railway"]) {
      v.configureWorld(worlds[id]);
      t.terrain(createMap(id));
      const layer = v.landscape.getObjectByName("terrain-ground"),
        g = new T.PlaneGeometry(worlds[id].span, worlds[id].span, 160, 160);
      g.rotateX(-Math.PI / 2);
      const position = g.attributes.position;
      for (let i = 0; i < position.count; i++)
        position.setY(i, height(position.getX(i), position.getZ(i)));
      g.computeVertexNormals();
      const reference = new T.Mesh(
        g,
        v.landscape.getObjectByName("ground").material,
      );
      reference.receiveShadow = true;
      v.landscape.add(reference);
      v.fogMap.image.data.fill(255);
      v.fogMap.needsUpdate = true;
      r.info.autoReset = false;
      for (const tiled of [false, true, true, false]) {
        layer.visible = tiled;
        reference.visible = !tiled;
        v.focus.set(6, 0, 9);
        v.adjust(-v.yaw, 24 / v.zoom);
        v.settleCamera();
        v.draw();
        const samples = [];
        for (let i = 0; i < 8; i++) {
          v.adjust(0.012);
          r.info.reset();
          const start = performance.now();
          v.draw();
          const pixel = new Uint8Array(4);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
          if (i >= 2)
            samples.push({
              ms: performance.now() - start,
              triangles: r.info.render.triangles,
              calls: r.info.render.calls,
            });
        }
        rows.push({ id, tiled, samples, error: gl.getError() });
      }
      v.landscape.remove(reference);
      g.dispose();
    }
    return rows;
  });
  for (const row of rows) assert.equal(row.error, 0);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ engine: b.browserType().name(), rows, errors }));
} finally {
  await b.close();
  await server.close();
}
