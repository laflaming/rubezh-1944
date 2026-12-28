import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5197, hmr: false },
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
  await p.route("**/backdrop.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "backdrop.html");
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
    for (let i = 0; i < v.fogMap.image.data.length; i++)
      v.fogMap.image.data[i] = i % 256;
    v.fogMap.needsUpdate = true;
    const m = v.scene.children.find(
      (o) => o.material?.uniforms?.inverseVP,
    ).material;
    const reference = m.fragmentShader,
      exact = reference
        .replace(
          "texture2D(depth,v)",
          "texelFetch(depth,ivec2(gl_FragCoord.xy),0)",
        )
        .replace(
          "texture2D(img,v)",
          "texelFetch(img,ivec2(gl_FragCoord.xy),0)",
        );
    const r = v.renderer,
      gl = r.getContext(),
      pixel = new Uint8Array(4),
      rows = [];
    const use = (shader) => {
      m.fragmentShader = shader;
      m.needsUpdate = true;
    };
    const pixels = [];
    for (const shader of [reference, exact]) {
      use(shader);
      v.draw();
      const image = new Uint8Array(
        r.domElement.width * r.domElement.height * 4,
      );
      gl.readPixels(
        0,
        0,
        r.domElement.width,
        r.domElement.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
      pixels.push(image);
    }
    let changed = 0,
      maxDelta = 0;
    for (let i = 0; i < pixels[0].length; i++) {
      const d = Math.abs(pixels[0][i] - pixels[1][i]);
      if (d) {
        changed++;
        maxDelta = Math.max(maxDelta, d);
      }
    }
    for (const moving of [false, true])
      for (const mode of ["reference", "exact", "exact", "reference"]) {
        use(mode === "exact" ? exact : reference);
        v.adjust(-v.yaw);
        v.settleCamera();
        v.draw();
        const samples = [];
        for (let i = 0; i < 18; i++) {
          if (moving) v.adjust(0.012);
          const start = performance.now();
          v.draw();
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
          if (i > 3) samples.push(performance.now() - start);
        }
        rows.push({ moving, mode, samples });
      }
    return {
      changed,
      maxDelta,
      rows,
      error: gl.getError(),
      buffer: [r.domElement.width, r.domElement.height],
    };
  });
  assert.equal(result.error, 0);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({ engine: wk ? "webkit" : "chromium", ...result, errors }),
  );
} finally {
  await b.close();
  await server.close();
}
