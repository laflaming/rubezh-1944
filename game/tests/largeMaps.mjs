import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5333, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
try {
  await mkdir("reports", { recursive: true });
  for (const [world, side, width, height] of [
    ["frontier", 2, 740, 360],
    ["district", 1, 390, 844],
    ["frontier", 0, 960, 540],
    ["district", 2, 320, 568],
  ]) {
    if (process.argv.includes("--pilot") && width !== 960) continue;
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(90000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForSelector("#boot", { state: "detached" });
    await p.selectOption("#side", { index: side });
    await p.selectOption("#mode", { index: 2 });
    await p.selectOption("#level", { index: 2 });
    await p.selectOption("#mapSelect", world);
    const info = await p.evaluate(async (world) => {
      const { worlds } = await import("/src/worlds.ts");
      return worlds[world];
    }, world);
    assert(
      (await p.locator("#mapBrief").textContent()).includes(
        String(info.extent * 2),
      ),
    );
    await p.screenshot({
      path: `reports/large-maps-${world}-${width}-menu.png`,
    });
    await p.tap("#new");
    await p.waitForSelector("#menu", { state: "hidden" });
    const readCamera = () =>
      p.evaluate(async () => {
        const v = await import("/src/view.ts");
        return {
          x: v.focus.x,
          z: v.focus.z,
          zoom: v.zoom,
          world: v.currentWorld.id,
          error: v.renderer.getContext().getError(),
        };
      });
    await p.tap("#openHQ");
    await p.locator("#go-8").scrollIntoViewIfNeeded();
    await p.tap("#go-8");
    let camera = await readCamera();
    assert.equal(camera.world, world);
    assert.equal(camera.x, info.sectors[8].x);
    assert.equal(camera.z, info.sectors[8].z);
    const mini = await p.locator("#mini").boundingBox();
    await p.touchscreen.tap(
      mini.x + mini.width * 0.95,
      mini.y + mini.height * 0.1,
    );
    camera = await readCamera();
    assert(
      camera.x > 144 && camera.z < -144,
      "Миникарта ограничена прежними размерами",
    );
    await p.mouse.move(width * 0.5, height * 0.45);
    await p.mouse.wheel(0, 10000);
    await p.waitForFunction(
      async (max) => (await import("/src/view.ts")).zoom === max,
      info.maxZoom,
    );
    camera = await readCamera();
    assert.equal(camera.zoom, info.maxZoom);
    assert.equal(camera.error, 0);
    await p.tap("#openHQ");
    await p.tap("#closeHQ");
    const save = async () => {
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      return p.evaluate(async () => {
        const d = await (await import("/src/save.ts")).readMatch("manual");
        return {
          worldId: d.state.worldId,
          army: d.state.armies[d.state.player],
          fogLength: d.view.fog.length,
          zoom: d.view.zoom,
        };
      });
    };
    const saved = await save();
    assert.equal(saved.worldId, world);
    assert.equal(saved.fogLength, info.fog ** 2);
    assert.equal(saved.zoom, info.maxZoom);
    await p.reload();
    await p.tap("#manual");
    await p.waitForSelector("#pause", { state: "visible" });
    const restored = await readCamera();
    assert.equal(restored.world, world);
    assert.equal(restored.zoom, camera.zoom);
    assert.equal(restored.x, camera.x);
    assert.equal(restored.z, camera.z);
    await p.tap("#openHQ");
    await p.locator("#go-0").scrollIntoViewIfNeeded();
    await p.tap("#go-0");
    await p.mouse.move(width * 0.5, height * 0.45);
    await p.mouse.wheel(0, -1100);
    await p.screenshot({
      path: `reports/large-maps-${world}-${width}-battle.png`,
    });
    await p.setViewportSize({ width: height, height: width });
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        ),
    );
    const rotation = await p.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
      wide: [...document.querySelectorAll("body *")]
        .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
        .map((e) => ({
          id: e.id,
          tag: e.tagName,
          right: e.getBoundingClientRect().right,
        }))
        .slice(0, 12),
    }));
    assert.equal(
      rotation.scroll > rotation.width,
      false,
      JSON.stringify(rotation),
    );
    await p.setViewportSize({ width, height });
    const loaded = await save();
    assert.equal(loaded.worldId, world);
    assert.equal(loaded.army, side);
    assert.deepEqual(errors, []);
    rows.push({
      world,
      side,
      width,
      height,
      edge: info.extent * 2,
      fog: info.fog,
      maxZoom: info.maxZoom,
      miniCamera: camera,
      savedAndLoaded: true,
      rotation,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/large-maps-browser${process.argv.includes("--pilot") ? "-pilot" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
