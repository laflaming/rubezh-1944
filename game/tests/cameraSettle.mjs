import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  probe = process.argv.includes("--probe"),
  server = await createServer({
    server: { host: "127.0.0.1", port: wk ? 5192 : 5191, hmr: false },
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
  await p.route("**/camera-settle.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "camera-settle.html");
  const result = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { createMap } = await import("/src/maps.ts"),
      { worlds } = await import("/src/worlds.ts");
    const r = v.renderer,
      gl = r.getContext(),
      pixel = new Uint8Array(4),
      rows = [],
      realNow = performance.now.bind(performance);
    let clock = realNow();
    performance.now = () => clock;
    const draw = () => {
      r.info.reset();
      const start = realNow();
      const moving = v.draw();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return {
        moving,
        landscape: v.landscapePass,
        ms: realNow() - start,
        calls: r.info.render.calls,
      };
    };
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
    const different = (a, b) => {
      let changed = 0,
        maxDelta = 0;
      for (let i = 0; i < a.length; i++) {
        const d = Math.abs(a[i] - b[i]);
        if (d) {
          changed++;
          maxDelta = Math.max(maxDelta, d);
        }
      }
      return { changed, maxDelta };
    };
    try {
      for (const id of ["farmland", "railway"])
        for (const level of [0, 2]) {
          const blocks = createMap(id);
          v.configureWorld(worlds[id]);
          t.terrain(blocks);
          v.resize(level === 0 ? 0.58 : 1, level);
          v.focus.set(6, 0, 9);
          v.adjust(0.27 - v.yaw, 46 / v.zoom);
          v.settleCamera();
          v.fogMap.image.data.fill(255);
          v.fogMap.needsUpdate = true;
          draw();
          const clean = [];
          for (let i = 0; i < 5; i++) {
            clock += 300;
            v.adjust(0.05);
            const moving = draw(),
              before = image();
            clock += 300;
            const stopped = draw(),
              after = image();
            clean.push({ moving, stopped, ...different(before, after) });
          }
          const house = blocks.find((b) => b.kind === "house");
          house.hp = 0;
          v.invalidate(t.rebuild(blocks));
          clock += 300;
          v.adjust(0.05);
          const damageMoving = draw();
          clock += 300;
          const damageStopped = draw(),
            damageImage = image();
          v.invalidate();
          draw();
          const damageDiff = different(damageImage, image());
          const other = blocks.find((b) => b.kind === "house" && b.hp > 0);
          v.focus.set(other.x, 0, other.z);
          v.adjust(0.05, 18 / v.zoom);
          const cutMoving = draw();
          clock += 300;
          const cutStopped = draw(),
            cutImage = image();
          v.invalidate();
          draw();
          const cutDiff = different(cutImage, image());
          v.adjust(0, 46 / v.zoom);
          clock += 300;
          draw();
          clock += 300;
          draw();
          const restored = image();
          t.terrain(createMap("crossing"));
          t.terrain(blocks);
          v.invalidate();
          draw();
          const restoredDiff = different(restored, image());
          const idle = draw();
          rows.push({
            id,
            level,
            clean,
            damageMoving,
            damageStopped,
            damageDiff,
            cutMoving,
            cutStopped,
            cutDiff,
            restoredDiff,
            idle,
            error: gl.getError(),
          });
        }
    } finally {
      performance.now = realNow;
    }
    return { rows };
  });
  for (const row of result.rows) {
    assert.equal(row.error, 0);
    assert.equal(row.idle.landscape, false);
    for (const sample of row.clean) {
      assert.equal(sample.moving.landscape, true);
      assert.equal(sample.changed, 0);
      if (!probe) assert.equal(sample.stopped.landscape, false);
    }
    assert.equal(row.damageMoving.landscape, true);
    assert.equal(row.damageStopped.landscape, true);
    assert.equal(row.damageDiff.changed, 0);
    assert.equal(row.cutMoving.landscape, true);
    assert.equal(row.cutStopped.landscape, true);
    assert.equal(row.cutDiff.changed, 0);
    assert.equal(row.restoredDiff.changed, 0);
  }
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({ engine: wk ? "webkit" : "chromium", ...result, errors }),
  );
} finally {
  await b.close();
  await server.close();
}
