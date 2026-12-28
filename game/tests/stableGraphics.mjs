import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5198, hmr: false },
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
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("**/stable-graphics.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "stable-graphics.html");
  const result = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      m = await import("/src/models.ts"),
      maps = await import("/src/maps.ts"),
      w = await import("/src/worlds.ts"),
      { tank } = await import("/src/armor.ts");
    v.configureWorld(w.worlds.railway);
    t.terrain(maps.createMap("railway"));
    v.resize(0.85, 1);
    v.focus.set(6, 0, 9);
    v.adjust(-v.yaw, 24 / v.zoom);
    v.settleCamera();
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    const squads = [tank(0, 0, 0, 6, "armor", 2)],
      r = v.renderer,
      render = r.render.bind(r),
      rows = [];
    r.render = (s, c) => {
      if (s === v.landscape || s === v.orbit) {
        const target = r.getRenderTarget();
        rows.push({
          landscape: s === v.landscape,
          width: target.width,
          height: target.height,
        });
      }
      return render(s, c);
    };
    const geometry = () =>
      v.scene.children
        .filter((o) => o.isInstancedMesh && o.name !== "vehicleShadows")
        .map((o) => [o.uuid, o.geometry.uuid, o.material.uuid]);
    m.models(squads, [0]);
    v.draw();
    const before = geometry(),
      size = [r.domElement.width, r.domElement.height];
    const poses = [],
      intervals = [];
    let last = performance.now();
    for (let i = 0; i < 20; i++) {
      v.adjust(0.012);
      m.models(squads, [0]);
      v.draw();
      poses.push({
        level: v.detail,
        size: [r.domElement.width, r.domElement.height],
        geometry: geometry(),
      });
      await new Promise(requestAnimationFrame);
      const now = performance.now();
      intervals.push(now - last);
      last = now;
    }
    r.render = render;
    return {
      before,
      size,
      poses,
      rows,
      error: r.getContext().getError(),
      fps: 20000 / intervals.reduce((a, b) => a + b, 0),
      p95: intervals.sort((a, b) => a - b)[18],
    };
  });
  assert.equal(result.error, 0);
  assert(result.rows.length >= 20);
  for (const row of result.rows) {
    assert(row.landscape);
    assert.deepEqual([row.width, row.height], result.size);
  }
  for (const pose of result.poses) {
    assert.equal(pose.level, 1);
    assert.deepEqual(pose.size, result.size);
    assert.deepEqual(pose.geometry, result.before);
  }
  await p.screenshot({ path: `reports/graphics76-${Number(wk)}.png` });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      turns: 20,
      size: result.size,
      landscapeFrames: result.rows.length,
      fps: result.fps,
      p95: result.p95,
      errors,
    }),
  );
} finally {
  await b.close();
  await server.close();
}
