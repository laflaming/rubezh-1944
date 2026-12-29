import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const tag = `infantry-0.20.70-${wk ? "webkit" : "chromium"}`;
const server = await createServer({
  server: { host: "127.0.0.1", port: wk ? 5311 : 5310, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 540 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.route("**/infantry-gallery.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"><p id="caption" style="position:fixed;z-index:5;bottom:0;left:25px;padding:8px 14px;background:#102019;color:white;font:16px Arial"></p></body>',
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "infantry-gallery.html");
  await page.evaluate(async () => {
    const v = await import("/src/view.ts");
    const { terrain } = await import("/src/terrain.ts");
    const { models } = await import("/src/models.ts");
    const { recruit } = await import("/src/units.ts");
    const poses = [0, 0.55, 1.65];
    const troops = [0, 1, 2].map((army) => {
      const squad = recruit(0, 2.8 * (army - 1), 14, army, false, army);
      squad.men.splice(1);
      const man = squad.men[0];
      man.angle = 0;
      man.pose = poses[army];
      return squad;
    });
    v.focus.set(0, 0, 14);
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    terrain([]);
    window.gallery = ({
      title,
      phase,
      speed,
      zoom,
      quality,
      x = 0,
      z = 14,
      angle = 0,
      yaw = 0.65,
    }) => {
      v.focus.set(x, 0, z);
      v.resize(1, quality);
      v.adjust(yaw - v.yaw, zoom / v.zoom);
      v.settleCamera();
      for (const [
        i,
        {
          men: [m],
        },
      ] of troops.entries()) {
        m.x = x + 2.8 * (i - 1);
        m.z = z;
        m.angle = angle;
        m.phase = phase + i * 0.22;
        m.walk = speed;
      }
      const timings = [];
      for (let i = 0; i < 31; i++) {
        const start = performance.now();
        models(troops, []);
        timings.push(performance.now() - start);
      }
      timings.sort((a, b) => a - b);
      v.invalidate();
      v.draw();
      document.querySelector("#caption").textContent = title;
      return {
        error: v.renderer.getContext().getError(),
        instances: v.scene.children
          .filter((mesh) => mesh.isInstancedMesh)
          .reduce((n, mesh) => n + mesh.count, 0),
        calls: v.renderer.info.render.calls,
        triangles: v.renderer.info.render.triangles,
        modelMedianMs: timings[15],
      };
    };
  });

  const base = {
    title: "Бег · пригнувшись · подъём из положения лёжа",
    zoom: 14,
    quality: 2,
  };
  const samples = {};
  const frames = {};
  for (const [name, sample] of Object.entries({
    stride: { ...base, phase: 0.5 * Math.PI, speed: 2.65 },
    opposite: { ...base, phase: 1.5 * Math.PI, speed: 2.65 },
    rest: { ...base, title: "После остановки", phase: 0, speed: 0 },
    restLater: {
      ...base,
      title: "После остановки",
      phase: 1.5 * Math.PI,
      speed: 0,
    },
    slope: {
      ...base,
      title: "Шаг на склоне",
      x: -18,
      z: 12,
      yaw: 2.12,
      angle: -0.5,
      zoom: 10,
      phase: 1.5 * Math.PI,
      speed: 2.65,
    },
    bridge: {
      ...base,
      title: "Шаг по настилу моста",
      x: 0,
      z: 0.7,
      yaw: 0.7,
      angle: 0,
      zoom: 12,
      phase: 0.5 * Math.PI,
      speed: 2.65,
    },
    distant: {
      ...base,
      phase: 0.5 * Math.PI,
      speed: 2.65,
      quality: 0,
      zoom: 46,
    },
  })) {
    samples[name] = await page.evaluate(
      (config) => window.gallery(config),
      sample,
    );
    assert.equal(samples[name].error, 0);
    frames[name] = await page.screenshot({
      path: `reports/${tag}-${name}.png`,
    });
  }
  assert.notDeepEqual(frames.stride, frames.opposite);
  assert(samples.stride.instances >= 66, "all three soldiers must be in frame");
  assert.deepEqual(frames.rest, frames.restLater);
  for (const key of ["instances", "calls", "triangles"]) {
    assert.equal(samples.stride[key], samples.rest[key]);
  }
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/${tag}.json`,
    JSON.stringify({ samples, errors }, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
