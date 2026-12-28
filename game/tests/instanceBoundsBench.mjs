import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5190, hmr: false },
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
  await p.route("**/instance-bounds.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "instance-bounds.html");
  const result = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { createMap } = await import("/src/maps.ts"),
      { worlds } = await import("/src/worlds.ts");
    const { Box3 } = await import("/tests/terrainHarness.js"),
      legacyRefs = new WeakMap(),
      getSphere = Box3.prototype.getBoundingSphere;
    Box3.prototype.getBoundingSphere = function (target) {
      const result = getSphere.call(this, target);
      legacyRefs.set(result, result.clone());
      return result;
    };
    v.resize(0.85, 1);
    const r = v.renderer,
      gl = r.getContext(),
      pixel = new Uint8Array(4),
      rows = [];
    r.info.autoReset = false;
    const image = () => {
      const p = new Uint8Array(r.domElement.width * r.domElement.height * 4);
      gl.readPixels(
        0,
        0,
        r.domElement.width,
        r.domElement.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        p,
      );
      return p;
    };
    for (const id of ["crossing", "farmland", "railway"]) {
      v.configureWorld(worlds[id]);
      t.terrain(createMap(id));
      v.fogMap.image.data.fill(255);
      v.fogMap.needsUpdate = true;
      const meshes = [];
      v.landscape.traverse((o) => {
        if (o.isInstancedMesh && o.visible && !o.name) {
          const original =
            legacyRefs.get(o.boundingSphere) ?? o.boundingSphere.clone();
          o.computeBoundingBox();
          const tight = original.clone(),
            a = o.boundingBox.min,
            b = o.boundingBox.max,
            c = original.center;
          tight.radius =
            Math.hypot(
              Math.max(Math.abs(a.x - c.x), Math.abs(b.x - c.x)),
              Math.max(Math.abs(a.y - c.y), Math.abs(b.y - c.y)),
              Math.max(Math.abs(a.z - c.z), Math.abs(b.z - c.z)),
            ) + 0.0001;
          meshes.push({ o, original, tight });
        }
      });
      const extent = worlds[id].extent;
      for (const [x, z, zoom] of [
        [6, 9, 24],
        [-extent * 0.7, extent * 0.6, 46],
        [extent * 0.85, -extent * 0.75, 80],
      ]) {
        const images = [];
        for (const tight of [false, true]) {
          for (const m of meshes)
            m.o.boundingSphere = tight ? m.tight : m.original;
          v.focus.set(x, 0, z);
          v.adjust(0.4 - v.yaw, zoom / v.zoom);
          v.settleCamera();
          v.invalidate();
          v.draw();
          images.push(image());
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
        const samples = [];
        for (const tight of [false, true, true, false]) {
          for (const m of meshes)
            m.o.boundingSphere = tight ? m.tight : m.original;
          v.adjust(0.4 - v.yaw);
          v.settleCamera();
          v.draw();
          for (let i = 0; i < 10; i++) {
            v.adjust(0.012);
            r.info.reset();
            const start = performance.now();
            v.draw();
            gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
            if (i >= 2)
              samples.push({
                tight,
                ms: performance.now() - start,
                triangles: r.info.render.triangles,
                calls: r.info.render.calls,
              });
          }
        }
        rows.push({
          id,
          x,
          z,
          zoom,
          changed,
          maxDelta,
          samples,
          meshes: meshes.length,
          error: gl.getError(),
        });
      }
    }
    return { rows };
  });
  console.log(
    JSON.stringify({ engine: wk ? "webkit" : "chromium", ...result, errors }),
  );
  for (const row of result.rows) {
    assert.equal(row.error, 0);
    assert.equal(
      row.changed,
      0,
      JSON.stringify({ ...row, samples: undefined }),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  await server.close();
}
