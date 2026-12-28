import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5195, hmr: false },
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
  await p.route("**/ground-tiles.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "ground-tiles.html");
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
      const extent = worlds[id].extent;
      for (const [x, z, zoom] of [
        [0, 0, 24],
        [-extent * 0.7, extent * 0.6, 46],
        [extent * 0.85, -extent * 0.75, 80],
      ]) {
        v.focus.set(x, 0, z);
        v.adjust(0.4 - v.yaw, zoom / v.zoom);
        v.settleCamera();
        const images = [],
          calls = [];
        for (const cull of [false, true]) {
          layer.visible = cull;
          reference.visible = !cull;
          v.invalidate();
          v.draw();
          const pixels = new Uint8Array(
            r.domElement.width * r.domElement.height * 4,
          );
          gl.readPixels(
            0,
            0,
            r.domElement.width,
            r.domElement.height,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            pixels,
          );
          images.push(pixels);
          calls.push(r.info.render.calls);
        }
        let changed = 0,
          maxDelta = 0;
        for (let i = 0; i < images[0].length; i++) {
          const d = Math.abs(images[0][i] - images[1][i]);
          if (d) {
            changed++;
            maxDelta = Math.max(maxDelta, d);
          }
        }
        rows.push({
          id,
          x,
          z,
          zoom,
          changed,
          maxDelta,
          calls,
          error: gl.getError(),
        });
      }
      v.landscape.remove(reference);
      g.dispose();
    }
    return rows;
  });
  for (const row of rows) {
    assert.equal(row.error, 0);
    assert.equal(row.changed, 0, JSON.stringify(row));
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ engine: b.browserType().name(), rows, errors }));
} finally {
  await b.close();
  await server.close();
}
