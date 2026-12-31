import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const before = process.argv.includes("--before");
const gestures = process.argv.includes("--gestures");
const server = await createServer({
  server: { host: "127.0.0.1", port: 5341, hmr: false },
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
  for (const [army, world, width, height, kind] of before
    ? [[0, "crossing", 568, 320, "barracks"]]
    : [
        [0, "crossing", 568, 320, "barracks"],
        [2, "frontier", 320, 568, "barracks"],
        [1, "district", 390, 844, "support"],
        [2, "crossing", 740, 360, "motor"],
      ]) {
    if (gestures && width !== 568) continue;
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(45000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForSelector("#boot", { state: "detached" });
    const f = await p.evaluate(
      async ({ army, world, kind }) => {
        const { baseFixture, buildFacility, fund } =
            await import("/tests/baseFixture.ts"),
          { snapshot, storeMatch } = await import("/src/save.ts"),
          { findBuildingSite, facilitySpecs } = await import("/src/base.ts");
        const { worlds } = await import("/src/worlds.ts");
        const g = baseFixture(army, world),
          t = g.player;
        if (kind !== "barracks") buildFacility(g, t, "barracks");
        if (kind === "motor") buildFacility(g, t, "support");
        fund(g, t);
        const s = g.side(t).find((s) => s.engineer),
          point = findBuildingSite(g, t, kind);
        if (!point) throw Error("No site");
        const view = {
          x: point.x,
          z: point.z,
          yaw: 0.27 + Math.PI * t,
          zoom: 38,
          selected: [s.id],
          fog: new Uint8Array(worlds[world].fog ** 2),
        };
        await storeMatch("manual", snapshot(g, view));
        return {
          point,
          id: s.id,
          team: t,
          beforeBank: { ...g.supply.teams[t] },
          beforeFacilities: g.base.facilities.filter((f) => f.team === t)
            .length,
          spec: facilitySpecs[kind],
        };
      },
      { army, world, kind },
    );
    await p.reload();
    await p.tap("#manual");
    await p.tap("#openHQ");
    await p.tap("#facility-" + kind);
    await p.tap("#build-" + kind);
    await p.waitForTimeout(150);
    const measure = () =>
      p.evaluate(async ({ point, spec }) => {
        const { camera, focus, yaw, zoom } = await import("/src/view.ts"),
          { height } = await import("/src/map.ts");
        const project = (x, z) => {
          const q = camera.position
            .clone()
            .set(x, height(x, z) + 0.15, z)
            .project(camera);
          return {
            x: ((q.x + 1) * innerWidth) / 2,
            y: ((1 - q.y) * innerHeight) / 2,
          };
        };
        const center = project(point.x, point.z),
          corners = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].map(([x, z]) =>
            project(point.x + (x * spec.w) / 2, point.z + (z * spec.d) / 2),
          );
        const box = {
          left: Math.min(...corners.map((p) => p.x)),
          right: Math.max(...corners.map((p) => p.x)),
          top: Math.min(...corners.map((p) => p.y)),
          bottom: Math.max(...corners.map((p) => p.y)),
        };
        const overlays = [
          "actions",
          "cards",
          "squadsBar",
          "mini",
          "hint",
          "score",
          "openHQ",
          "pause",
        ]
          .map((id) => {
            const el = document.getElementById(id),
              r = el.getBoundingClientRect();
            return {
              id,
              left: r.left,
              right: r.right,
              top: r.top,
              bottom: r.bottom,
              width: r.width,
              height: r.height,
              hidden: el.hidden,
            };
          })
          .filter((r) => r.width > 0 && r.height > 0 && !r.hidden);
        return {
          center,
          box,
          overlays,
          overlap: overlays
            .filter(
              (r) =>
                box.left < r.right &&
                box.right > r.left &&
                box.top < r.bottom &&
                box.bottom > r.top,
            )
            .map((r) => r.id),
          tag: document.elementFromPoint(center.x, center.y)?.tagName,
          focus: { x: focus.x, z: focus.z },
          yaw,
          zoom,
        };
      }, f);
    const m = await measure();
    await p.screenshot({
      path: `reports/base-framing-${before ? "before" : "after"}-${width}.png`,
    });
    let gestureResults;
    if (gestures) {
      assert.deepEqual(m.overlap, []);
      await p.mouse.move(m.center.x, m.center.y);
      await p.mouse.down();
      await p.mouse.move(m.center.x - 16, m.center.y);
      await p.mouse.up();
      const moved = await measure();
      assert.notDeepEqual(moved.focus, m.focus);
      await p.waitForTimeout(250);
      assert.deepEqual((await measure()).focus, moved.focus);
      await p.locator("#constructionPreview").waitFor({ state: "hidden" });
      await p.tap("#stop");
      // Rotation changes layout; choosing the building again frames the new viewport.
      await p.setViewportSize({ width: 320, height: 568 });
      await p.tap("#openHQ");
      await p.tap("#facility-barracks");
      await p.tap("#build-barracks");
      await p.waitForTimeout(100);
      const rotated = await measure();
      assert.equal(rotated.tag, "CANVAS");
      assert.deepEqual(rotated.overlap, []);
      await p.tap("#stop");
      await p.setViewportSize({ width, height });
      const open = async () => {
        await p.tap("#openHQ");
        await p.tap("#facility-barracks");
      };
      // Cancel within the same event turn, before the queued framing callback.
      await open();
      const cancelledFocus = await p
        .locator("#build-barracks")
        .evaluate(async (e) => {
          const { focus } = await import("/src/view.ts");
          e.click();
          document.getElementById("stop").click();
          return { x: focus.x, z: focus.z };
        });
      await p.waitForTimeout(100);
      assert.deepEqual((await measure()).focus, cancelledFocus);
      // A wheel gesture before the callback must retain the user's chosen camera.
      await open();
      const wheeled = await p.locator("#build-barracks").evaluate(async (e) => {
        const v = await import("/src/view.ts");
        e.click();
        document
          .querySelector("canvas")
          .dispatchEvent(new WheelEvent("wheel", { deltaY: 30 }));
        return { focus: { x: v.focus.x, z: v.focus.z }, zoom: v.zoom };
      });
      await p.waitForTimeout(100);
      const afterWheel = await measure();
      assert.deepEqual(afterWheel.focus, wheeled.focus);
      assert.equal(afterWheel.zoom, wheeled.zoom);
      assert.notEqual(afterWheel.zoom, 38);
      await p.tap("#stop");
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      const saved = await p.evaluate(async () => {
        const { readMatch } = await import("/src/save.ts");
        return await readMatch("manual");
      });
      assert.equal(
        saved.state.base.facilities.filter(
          (facility) => facility.team === f.team,
        ).length,
        f.beforeFacilities,
      );
      const worker = saved.state.squads[f.id];
      assert.equal(worker.engineer.building, undefined);
      assert.equal(saved.state.supply.teams[f.team].men, 480);
      assert.equal(saved.state.supply.teams[f.team].fuel, 150);
      assert(
        Math.abs(saved.view.x - wheeled.focus.x) < 1e-8 &&
          Math.abs(saved.view.z - wheeled.focus.z) < 1e-8,
      );
      await p.tap("#manual");
      await p.waitForTimeout(100);
      const loaded = await measure();
      assert.deepEqual(loaded.focus, wheeled.focus);
      assert.equal(loaded.zoom, wheeled.zoom);
      gestureResults = {
        manualPanRetained: true,
        rotatedReentry: true,
        cancelBeforeFrame: true,
        wheelBeforeFrame: true,
        noPayment: true,
        loadedCameraRetained: true,
      };
    }
    if (!before && !gestures) {
      assert.equal(m.tag, "CANVAS", JSON.stringify(m));
      assert.deepEqual(m.overlap, [], JSON.stringify(m));
      assert(
        m.box.left > 0 &&
          m.box.top > 0 &&
          m.box.right < width &&
          m.box.bottom < height,
        JSON.stringify(m),
      );
      const bank = await p.locator("#openHQ").textContent();
      await p.mouse.move(m.center.x, m.center.y);
      await p.mouse.down();
      await p.waitForTimeout(430);
      await p.waitForFunction(
        () =>
          document.getElementById("constructionPreview")?.dataset.state ===
          "valid",
      );
      assert.equal(await p.locator("#openHQ").textContent(), bank);
      await p.screenshot({ path: `reports/base-framing-contour-${width}.png` });
      await p.mouse.up();
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      const saved = await p.evaluate(async () => {
        const { readMatch } = await import("/src/save.ts");
        return await readMatch("manual");
      });
      assert.equal(
        saved.state.base.facilities.filter(
          (facility) => facility.team === f.team,
        ).length,
        f.beforeFacilities + 1,
      );
      const building = saved.state.base.facilities.find(
        (facility) => facility.team === f.team && facility.kind === kind,
      );
      assert.equal(building.kind, kind);
      assert.equal(building.paid.men, f.spec.men);
      assert.equal(building.paid.fuel, f.spec.fuel);
      await p.tap("#manual");
      await p.locator("#constructionPreview").waitFor({ state: "hidden" });
    }
    assert.deepEqual(errors, []);
    rows.push({
      army,
      world,
      width,
      height,
      kind,
      ...m,
      gestureResults,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/base-framing${before ? "-before" : gestures ? "-gestures" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
