import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const server = await createServer({
  server: { host: "127.0.0.1", port: 5197, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await p.route("**/garage", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<body style='margin:0'></body>",
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "garage");
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      { tank } = await import("/src/armor.ts"),
      { models } = await import("/src/models.ts");
    v.focus.set(0, 1.3, 0);
    v.resize(1, 2);
    v.adjust(0.83, 0.22);
    v.draw();
    await new Promise((r) => setTimeout(r, 300));
    v.draw();
    const fleet = [
      tank(0, 0, 0, 0),
      tank(1, 1, 0, 0),
      tank(0, 2, 0, 0, "destroyer"),
      tank(1, 3, 0, 0, "heavy"),
    ];
    v.scene.children.find((x) => x.renderOrder === -100).visible = false;
    v.renderer.setClearColor(0x687078);
    window.display = (id, n = 1) => {
      const s = fleet[id];
      s.men[0].angle = -0.12;
      s.vehicle.turret = 0.04;
      models(Array(n).fill(s), []);
      const meshes = v.scene.children.filter((m) => m.isInstancedMesh);
      if (
        meshes.some(
          (m) =>
            m.count > m.instanceMatrix.count || (m.count && !m.instanceColor),
        )
      )
        throw Error("Instance overflow");
      const patch = v.scene.getObjectByName("vehicle-contact");
      if (patch.geometry.drawRange.count !== 360 * n || patch.visible !== n > 0)
        throw Error("Stale contact shadows");
      v.renderer.render(v.scene, v.camera);
      const result = {
        count: meshes.reduce((a, m) => a + m.count, 0),
        triangles: v.renderer.info.render.triangles,
        calls: v.renderer.info.render.calls,
        error: v.renderer.getContext().getError(),
      };
      return result;
    };
    window.far = () => {
      v.adjust(0, 6);
      v.draw();
      return window.display(3);
    };
  });
  for (const id of [0, 1, 2, 3]) {
    const data = await p.evaluate((i) => window.display(i), id);
    assert.equal(data.error, 0);
    assert.ok(data.calls <= 4);
    console.log(id, data);
    await p.screenshot({ path: "reports/chassis" + id + ".png" });
  }
  const many = await p.evaluate(() => window.display(3, 18));
  const single = await p.evaluate(() => window.display(3));
  const far = await p.evaluate(() => window.far());
  assert.equal(many.count, single.count * 18);
  assert.equal(many.error, 0);
  assert.ok(far.count < single.count);
  const empty = await p.evaluate(() => window.display(0, 0));
  assert.equal(empty.count, 0);
  console.log({ many, single, far });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
