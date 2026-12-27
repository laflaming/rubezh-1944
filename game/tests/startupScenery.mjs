import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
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
  const p = await b.newPage({ viewport: { width: 740, height: 360 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("**/startup-scenery.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<body style='margin:0'></body>",
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "startup-scenery.html");
  const result = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { village } = await import("/src/map.ts"),
      { silhouettes } = await import("/src/orbit.ts");
    const blocks = village();
    v.resize(1, 1);
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    t.terrain(blocks);
    v.settleCamera();
    v.draw();
    const state = () => {
      const meshes = [];
      v.landscape.traverse((o) => {
        if (o.isInstancedMesh)
          meshes.push({
            id: o.uuid,
            count: o.count,
            visible: o.visible,
            version: o.instanceMatrix.version,
          });
      });
      return { meshes, coarse: silhouettes.geometry.uuid };
    };
    const initial = state(),
      callback = v.landscape.userData.cutaway,
      revision = t.propsRevision;
    const copies = blocks.map((b) => ({ ...b }));
    copies.find((b) => b.kind === "house").hp = 131;
    const unchanged = t.rebuild(copies),
      same = state();
    const callbackStable = callback === v.landscape.userData.cutaway;
    const cloneRevision = t.propsRevision;
    const matrices = [];
    v.landscape.traverse((o) => {
      if (o.isInstancedMesh)
        matrices.push([o, Array.from(o.instanceMatrix.array)]);
    });
    const h = blocks.find((b) => b.kind === "house");
    v.focus.set(h.x, 0, h.z);
    v.adjust(0, 18 / v.zoom);
    v.settleCamera();
    v.invalidate();
    v.draw();
    const cutChanged = matrices.some(([m, data]) =>
      data.some((n, i) => n !== m.instanceMatrix.array[i]),
    );
    t.rebuild(blocks.map((b) => ({ ...b })));
    v.focus.set(0, 0, 5);
    v.adjust(0, 46 / v.zoom);
    v.settleCamera();
    v.invalidate();
    v.draw();
    const cutRestored = matrices.every(([m, data]) =>
      data.every((n, i) => n === m.instanceMatrix.array[i]),
    );
    copies.find((b) => b.kind === "house").hp = 130;
    const region = t.rebuild(copies);
    v.invalidate(region);
    v.draw();
    const damaged = state(),
      damagedRevision = t.propsRevision;
    t.rebuild(blocks.map((b) => ({ ...b })));
    v.invalidate();
    v.draw();
    const restored = state(),
      stableCoarse = restored.coarse;
    for (let i = 0; i < 10; i++) t.rebuild(blocks.map((b) => ({ ...b })));
    const reusedTen = state().coarse === stableCoarse;
    v.adjust(0.2);
    const gesture = v.movingCamera(),
      gestureDraw = v.draw();
    v.settleCamera();
    const snapped = v.movingCamera(),
      snapDraw = v.draw();
    return {
      revisions: [revision, cloneRevision, damagedRevision, t.propsRevision],
      initial,
      same,
      unchanged: unchanged === undefined,
      callbackStable,
      cutChanged,
      cutRestored,
      damagedCount: damaged.meshes.reduce((n, m) => n + m.count, 0),
      initialCount: initial.meshes.reduce((n, m) => n + m.count, 0),
      restoredCounts: restored.meshes.map((m) => m.count),
      initialCounts: initial.meshes.map((m) => m.count),
      reusedTen,
      gesture,
      gestureDraw,
      snapped,
      snapDraw,
      error: v.renderer.getContext().getError(),
    };
  });
  assert.deepEqual(result.same, result.initial);
  assert.deepEqual(result.revisions, [
    result.revisions[0],
    result.revisions[0],
    result.revisions[0] + 1,
    result.revisions[0] + 2,
  ]);
  assert(
    result.callbackStable &&
      result.unchanged &&
      result.cutChanged &&
      result.cutRestored &&
      result.reusedTen,
  );
  assert(result.damagedCount < result.initialCount);
  assert.deepEqual(result.restoredCounts, result.initialCounts);
  assert(result.gesture && result.gestureDraw);
  assert.equal(result.snapped, false);
  assert.equal(result.snapDraw, false);
  assert.equal(result.error, 0);
  assert.deepEqual(errors, []);
  await p.screenshot({ path: `reports/scenery63-${Number(wk)}.png` });
  console.log(
    b.browserType().name(),
    JSON.stringify({
      unchanged: result.unchanged,
      cutChanged: result.cutChanged,
      cutRestored: result.cutRestored,
      reusedTen: result.reusedTen,
      initialCount: result.initialCount,
      damagedCount: result.damagedCount,
      gesture: result.gestureDraw,
      snap: result.snapDraw,
    }),
  );
} finally {
  await b.close();
  await server.close();
}
