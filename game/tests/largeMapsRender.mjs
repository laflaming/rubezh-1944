import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5199, hmr: false },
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
  const p = await b.newPage({ viewport: { width: 960, height: 720 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/strategic-render.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "strategic-render.html");
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { createMap } = await import("/src/maps.ts"),
      { worlds } = await import("/src/worlds.ts");
    v.resize(1, 1);
    // The top-down layout inspection sits above normal gameplay fog distances.
    v.landscape.fog = v.orbit.fog = v.scene.fog = null;
    window.worldScene = (id) => {
      v.configureWorld(worlds[id]);
      t.terrain(createMap(id));
      v.focus.set(0, 0, 0);
      v.adjust(0, 100 / v.zoom);
      v.settleCamera();
      v.camera.position.set(0, worlds[id].extent * 3.1, 0.01);
      v.camera.lookAt(0, 0, 0);
      v.camera.updateMatrixWorld();
      v.fogMap.image.data.fill(255);
      v.fogMap.needsUpdate = true;
      v.invalidate();
      v.draw();
      return {
        id,
        memory: { ...v.renderer.info.memory },
        children: v.landscape.children.length,
        orbit: v.orbit.children.length,
        error: v.renderer.getContext().getError(),
      };
    };
  });
  const rows = [];
  for (let round = 0; round < 4; round++)
    for (const id of ["frontier", "district"]) {
      const row = await p.evaluate((id) => window.worldScene(id), id);
      assert.equal(row.error, 0);
      rows.push(row);
      if (round === 3)
        await p.screenshot({
          path: `reports/large-maps-aerial-${id}-${Number(wk)}.png`,
        });
    }
  assert.deepEqual(rows.slice(-2), rows.slice(-4, -2));
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      switches: rows.length,
      stable: rows.slice(-2),
      errors,
    }),
  );
} finally {
  await b.close();
  await server.close();
}
