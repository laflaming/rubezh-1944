import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5198, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await page.route("**/slope", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<body style='margin:0'></body>",
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "slope");
  await page.evaluate(async () => {
    const v = await import("/src/view.ts"),
      { tank } = await import("/src/armor.ts"),
      { models } = await import("/src/models.ts"),
      { terrain } = await import("/src/terrain.ts"),
      { height } = await import("/src/map.ts");
    terrain([]);
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    v.resize(1, 2);
    v.adjust(1.02, 0.22);
    window.check = async (x, z, angle) => {
      const s = tank(1, 0, x, z, "heavy");
      s.men[0].angle = angle;
      v.focus.set(x, height(x, z) + 1.2, z);
      v.adjust();
      v.camera.position.set(x + 9, height(x, z) + 4, z + 3);
      v.camera.lookAt(v.focus);
      v.camera.updateMatrixWorld();
      v.draw();
      await new Promise((r) => setTimeout(r, 350));
      v.draw();
      const frames = [];
      for (const a of [0, 1.3, 2.7, 4.2]) {
        s.vehicle.turret = a;
        models([s], []);
        const mesh = v.scene.children.find(
          (m) => m.isInstancedMesh && m.geometry.type === "CylinderGeometry",
        );
        const data = mesh.instanceMatrix.array;
        // The turret ring is a distinct 1.92 x .23 x 1.92 cylinder on the heavy chassis.
        let ring;
        for (let i = 0; i < mesh.count * 16; i += 16) {
          if (
            Math.abs(Math.hypot(...data.slice(i, i + 3)) - 1.92 * 1.16) <
              0.0001 &&
            Math.abs(Math.hypot(...data.slice(i + 4, i + 7)) - 0.23 * 1.08) <
              0.0001
          )
            ring = [...data.slice(i + 4, i + 7), ...data.slice(i + 12, i + 15)];
        }
        if (!ring) throw Error("Missing turret ring");
        frames.push(ring);
      }
      v.draw();
      return { frames, error: v.renderer.getContext().getError() };
    };
  });
  for (const [name, x, z, angle] of [
    ["hill", -20, 12, 0.46],
    ["ramp", 0, 3.8, Math.PI],
    ["deck", 0, 0, Math.PI],
  ]) {
    const { frames, error } = await page.evaluate(
      ([x, z, a]) => window.check(x, z, a),
      [x, z, angle],
    );
    assert.equal(error, 0);
    for (const frame of frames)
      frame.forEach((value, i) =>
        assert.ok(Math.abs(value - frames[0][i]) < 1e-5),
      );
    console.log(name, frames[0]);
    await page.screenshot({ path: "reports/" + name + "32.png" });
  }
} finally {
  await browser.close();
  await server.close();
}
