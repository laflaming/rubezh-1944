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
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("**/layout-render.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "layout-render.html");
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      m = await import("/src/maps.ts"),
      w = await import("/src/worlds.ts"),
      old = await (await fetch("/tests/fixtures/worlds043.json")).json();
    v.resize(1, 1);
    const ground = () =>
      v.landscape.children.find(
        (o) => o.isMesh && o.geometry.type === "PlaneGeometry",
      );
    window.layoutScene = (id, legacy = false, damage = false) => {
      const blocks = legacy
        ? w.bindWorld(structuredClone(old.layouts[id]), id)
        : m.createMap(id);
      if (damage) blocks.find((b) => b.kind === "house").hp = 0;
      v.configureWorld(w.worlds[id]);
      t.terrain(blocks);
      v.focus.set(6, 0, 9);
      v.adjust(0, 38 / v.zoom);
      v.settleCamera();
      v.fogMap.image.data.fill(255);
      v.fogMap.needsUpdate = true;
      v.invalidate();
      v.draw();
      return {
        id,
        legacy,
        key: m.layoutKey(blocks),
        texture: ground().material.map.uuid,
        memory: { ...v.renderer.info.memory },
        children: v.landscape.children.length,
        orbit: v.orbit.children.length,
        error: v.renderer.getContext().getError(),
      };
    };
    window.fenceScene = async () => {
      const blocks = w.bindWorld(
        [
          { x: -5, z: 0, w: 8, d: 0.32, hp: 42, kind: "fence" },
          { x: 5, z: 0, w: 0.32, d: 8, hp: 42, kind: "fence" },
        ],
        "forest",
      );
      v.configureWorld(w.worlds.forest);
      t.terrain(blocks);
      v.focus.set(0, 0, 0);
      v.adjust(0, 22 / v.zoom);
      v.settleCamera();
      v.fogMap.image.data.fill(255);
      v.fogMap.needsUpdate = true;
      v.invalidate();
      v.draw();
      const bounds = [
        [-Infinity, Infinity, -Infinity, Infinity],
        [-Infinity, Infinity, -Infinity, Infinity],
      ];
      v.landscape.traverse((o) => {
        if (
          !o.isInstancedMesh ||
          o.geometry.type !== "BoxGeometry" ||
          !o.visible
        )
          return;
        const a = o.instanceMatrix.array;
        for (let i = 0; i < o.count; i++) {
          const j = i * 16,
            x = a[j + 12],
            z = a[j + 14],
            r = bounds[x < 0 ? 0 : 1],
            rx = Math.abs(a[j]) * 0.5,
            rz = Math.abs(a[j + 10]) * 0.5;
          r[0] = Math.max(r[0], x + rx);
          r[1] = Math.min(r[1], x - rx);
          r[2] = Math.max(r[2], z + rz);
          r[3] = Math.min(r[3], z - rz);
        }
      });
      const { silhouettes } = await import("/src/orbit.ts"),
        a = silhouettes.geometry.attributes.position.array,
        coarse = [
          [-Infinity, Infinity, -Infinity, Infinity],
          [-Infinity, Infinity, -Infinity, Infinity],
        ];
      for (let j = 0; j < a.length; j += 3) {
        const x = a[j],
          z = a[j + 2],
          r = coarse[x < 0 ? 0 : 1];
        r[0] = Math.max(r[0], x);
        r[1] = Math.min(r[1], x);
        r[2] = Math.max(r[2], z);
        r[3] = Math.min(r[3], z);
      }
      return {
        detail: bounds.map((r) => [r[0] - r[1], r[2] - r[3]]),
        coarse: coarse.map((r) => [r[0] - r[1], r[2] - r[3]]),
        error: v.renderer.getContext().getError(),
      };
    };
  });
  const rows = [];
  for (let round = 0; round < 3; round++)
    for (const id of ["valley", "forest"]) {
      const fresh = await p.evaluate((id) => window.layoutScene(id), id),
        damaged = await p.evaluate(
          (id) => window.layoutScene(id, false, true),
          id,
        ),
        legacy = await p.evaluate((id) => window.layoutScene(id, true), id),
        again = await p.evaluate((id) => window.layoutScene(id), id);
      assert.equal(fresh.texture, damaged.texture);
      assert.equal(fresh.key, damaged.key);
      assert.notEqual(legacy.texture, fresh.texture);
      assert.notEqual(legacy.key, fresh.key);
      assert.notEqual(again.texture, legacy.texture);
      for (const row of [fresh, damaged, legacy, again])
        assert.equal(row.error, 0);
      rows.push({
        id,
        memory: again.memory,
        children: again.children,
        orbit: again.orbit,
      });
      if (round === 2)
        await p.screenshot({ path: `reports/field75-${id}-${Number(wk)}.png` });
    }
  assert.deepEqual(rows.slice(-2), rows.slice(-4, -2));
  const fences = await p.evaluate(() => window.fenceScene());
  console.log("Геометрия оград", JSON.stringify(fences));
  assert.equal(fences.error, 0);
  // Стойки выступают за край перекладин на 6,5–7 см.
  for (const list of [fences.detail, fences.coarse]) {
    assert(Math.abs(list[0][0] - 8) < 0.08 && list[0][1] < 0.2);
    assert(Math.abs(list[1][1] - 8) < 0.08 && list[1][0] < 0.2);
  }
  await p.screenshot({ path: `reports/field75-fences-${Number(wk)}.png` });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      switches: 24,
      stable: rows.slice(-2),
      fences,
      errors,
    }),
  );
} finally {
  await b.close();
  await server.close();
}
