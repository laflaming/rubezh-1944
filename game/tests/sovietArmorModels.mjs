import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const wk = process.argv.includes("--webkit");
const label =
  process.argv.find((x) => x.startsWith("--label="))?.split("=")[1] ?? "after";
const tag = `armor83-${label}-${wk ? "webkit" : "chromium"}`;
await mkdir("reports", { recursive: true });
const server = await createServer({
  root: process.env.GAME_SOURCE_ROOT ?? process.cwd(),
  server: { host: "127.0.0.1", port: wk ? 5300 : 5299, hmr: false },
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
  const p = await browser.newPage({ viewport: { width: 1080, height: 640 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.route("**/armor-gallery.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"><p id="caption" style="position:fixed;z-index:5;bottom:0;left:25px;padding:8px 14px;background:#102019;color:white;font:16px Arial"></p></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "armor-gallery.html");
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { models } = await import("/src/models.ts"),
      { tank } = await import("/src/armor.ts"),
      { recordScoutTurn } = await import("/src/scoutSteering.ts"),
      { spec } = await import("/src/weapons.ts");
    const { worlds, bindWorld } = await import("/src/worlds.ts");
    v.resize(1, 2);
    v.focus.set(0, 0, 14);
    v.adjust(0, 24 / v.zoom);
    v.settleCamera();
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    t.terrain([]);
    window.gallery = ({
      kinds = ["armor", "heavy"],
      angle = 0.6,
      turret = 0,
      dead = false,
      recoil = 0,
      phase = 0,
      hullYaw = 0,
      steeringTravel,
      zoom = 24,
      quality = 2,
      army = 2,
      world = "crossing",
      x = 0,
      z = 14,
      caption,
    } = {}) => {
      if (v.currentWorld.id !== world) {
        v.configureWorld(worlds[world]);
        t.terrain(bindWorld([], world));
        v.fogMap.image.data.fill(255);
        v.fogMap.needsUpdate = true;
      }
      v.focus.set(x, 0, z);
      v.resize(1, quality);
      v.adjust(angle - v.yaw, zoom / v.zoom);
      v.settleCamera();
      const squads = kinds.map((kind, i) =>
        tank(0, i, x + (kinds.length === 1 ? 0 : i ? 5 : -5), z, kind, army),
      );
      for (const s of squads) {
        s.men[0].angle = hullYaw;
        s.men[0].phase = phase;
        if (steeringTravel != null)
          recordScoutTurn(s.vehicle, 0.04, steeringTravel);
        s.vehicle.turret = turret;
        s.vehicle.recoil = recoil;
        s.men[0].hp = dead ? 0 : 100;
      }
      models(squads, []);
      v.invalidate();
      v.draw();
      document.querySelector("#caption").textContent =
        caption ?? kinds.map((k) => spec(army, k).name).join(" · ");
      const timings = [];
      for (let i = 0; i < 31; i++) {
        const start = performance.now();
        models(squads, []);
        timings.push(performance.now() - start);
      }
      timings.sort((a, b) => a - b);
      const batches = v.scene.children.filter(
        (x) => x.isInstancedMesh && x.count,
      );
      const contact = v.scene.getObjectByName("vehicle-contact");
      const positions = contact.geometry.attributes.position;
      const centerY = positions.getY(38);
      return {
        centerY,
        error: v.renderer.getContext().getError(),
        calls: v.renderer.info.render.calls,
        triangles: v.renderer.info.render.triangles,
        modelMedianMs: timings[15],
        modelMaxMs: timings[30],
        instances: batches.reduce((n, x) => n + x.count, 0),
        batches: batches.length,
        geometries: v.renderer.info.memory.geometries,
      };
    };
  });
  const samples = [];
  for (const [name, config] of [
    [
      "bridge-west",
      {
        world: "valley",
        x: -42,
        z: 0,
        kinds: ["light"],
        zoom: 13,
        caption: "Западный мост · Речная долина",
      },
    ],
    [
      "bridge-east",
      {
        world: "valley",
        x: 42,
        z: 0,
        kinds: ["scout"],
        zoom: 13,
        caption: "Восточный мост · Речная долина",
      },
    ],
    [
      "central-ford",
      {
        world: "valley",
        x: 0,
        z: 0,
        kinds: ["armor"],
        zoom: 13,
        caption: "Центральный брод · Речная долина",
      },
    ],
    [
      "railway-ground",
      {
        world: "railway",
        x: 0,
        z: 0,
        kinds: ["armor"],
        zoom: 13,
        caption: "Грунт · Железнодорожный район",
      },
    ],
    ["scout-forward", { kinds: ["scout"], steeringTravel: 0.15, zoom: 14 }],
    ["scout-reverse", { kinds: ["scout"], steeringTravel: -0.15, zoom: 14 }],
    [
      "scout-far",
      { kinds: ["scout"], steeringTravel: 0.15, zoom: 46, quality: 0 },
    ],
    ["light-front", { kinds: ["scout", "light"], zoom: 17 }],
    [
      "track-forward",
      { kinds: ["light"], phase: 1.2, hullYaw: 0.35, zoom: 16, angle: 1.1 },
    ],
    [
      "track-reverse",
      { kinds: ["light"], phase: -0.7, hullYaw: -0.35, zoom: 16, angle: 1.1 },
    ],
    ["light-rear", { kinds: ["scout", "light"], angle: 3.7, zoom: 17 }],
    [
      "light-traverse",
      { kinds: ["scout", "light"], turret: 1.2, recoil: 0.2, zoom: 17 },
    ],
    ["light-wreck", { kinds: ["scout", "light"], dead: true, zoom: 17 }],
    ["light-battle", { kinds: ["scout", "light"], zoom: 46, quality: 0 }],
    ["front", { angle: 0.6 }],
    ["rear", { angle: 3.7 }],
    ["su85", { kinds: ["destroyer"], angle: 0.7, zoom: 15 }],
    ["traverse", { angle: 0.6, turret: 1.2, recoil: 0.28 }],
    ["wreck", { angle: 0.6, dead: true }],
    ["strategic", { angle: 0.6, zoom: 60, quality: 1 }],
    ["low", { angle: 0.6, quality: 0 }],
    ["ultra", { angle: 0.6, quality: 3 }],
    ["usa", { army: 0, kinds: ["armor", "destroyer"], angle: 0.6 }],
    ["germany", { army: 1, angle: 0.6 }],
  ]) {
    const only = process.argv
      .find((x) => x.startsWith("--only="))
      ?.slice(7)
      .split(",");
    if (only && !only.includes(name)) continue;
    const result = await p.evaluate((c) => window.gallery(c), config);
    assert.equal(result.error, 0);
    if (name.startsWith("bridge-"))
      assert(Math.abs(result.centerY - 0.134) < 1e-6);
    if (["central-ford", "railway-ground"].includes(name))
      assert(Math.abs(result.centerY - 0.034) < 1e-6);
    samples.push({ name, ...result });
    await p.screenshot({ path: `reports/${tag}-${name}.png` });
  }
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/${tag}.json`,
    JSON.stringify(
      { engine: browser.browserType().name(), samples, errors },
      null,
      2,
    ),
  );
  console.log(tag, JSON.stringify(samples));
} finally {
  await browser.close();
  await server.close();
}
