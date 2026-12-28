import { chromium, webkit } from "playwright";
import { createServer } from "vite";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5196, hmr: false },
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
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  await p.route("**/profile-camera.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "profile-camera.html");
  const result = await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { createMap } = await import("/src/maps.ts"),
      { worlds } = await import("/src/worlds.ts");
    v.resize(0.85, 1);
    v.configureWorld(worlds.railway);
    t.terrain(createMap("railway"));
    v.focus.set(6, 0, 9);
    v.adjust(-v.yaw, 24 / v.zoom);
    v.settleCamera();
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    const { MeshBasicMaterial } = await import("/tests/terrainHarness.js");
    const r = v.renderer,
      gl = r.getContext(),
      pixel = new Uint8Array(4),
      render = r.render.bind(r),
      objects = [];
    v.landscape.traverse((o) => {
      if (o.isMesh) objects.push(o);
    });
    const records = [];
    let passes = [];
    const groundMaterial = objects.find((o) => o.name === "ground").material;
    v.draw();
    r.render = (s, c) => {
      const a = performance.now();
      render(s, c);
      const submit = performance.now();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      passes.push({
        scene: s === v.landscape ? "terrain" : "dynamic",
        submit: submit - a,
        wait: performance.now() - submit,
        calls: r.info.render.calls,
        triangles: r.info.render.triangles,
      });
    };
    for (const mode of [
      "all",
      "noGround",
      "groundNoShadow",
      "groundBasic",
      "groundLinear",
    ]) {
      const ground = objects.filter((o) => o.name === "ground"),
        original = groundMaterial,
        basic = new MeshBasicMaterial({ map: original.map });
      for (const o of ground) {
        o.receiveShadow = mode !== "groundNoShadow";
        o.material = mode === "groundBasic" ? basic : original;
      }
      original.map.anisotropy = mode === "groundLinear" ? 1 : 4;
      original.map.needsUpdate = true;
      for (const o of objects)
        o.visible = !(mode === "noGround" && !o.isInstancedMesh);
      v.adjust(-v.yaw);
      v.settleCamera();
      v.draw();
      for (let i = 0; i < 8; i++) {
        passes = [];
        v.adjust(0.012);
        v.draw();
        if (i >= 2) records.push({ mode, passes });
        await new Promise(requestAnimationFrame);
      }
    }
    for (const o of objects.filter((o) => o.name === "ground")) {
      o.material = groundMaterial;
      o.receiveShadow = true;
    }
    groundMaterial.map.anisotropy = 4;
    r.render = render;
    return {
      records,
      error: gl.getError(),
      buffer: [r.domElement.width, r.domElement.height],
    };
  });
  console.log(JSON.stringify({ engine: b.browserType().name(), ...result }));
} finally {
  await b.close();
  await server.close();
}
