import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5340, hmr: false },
  logLevel: "error",
});
await server.listen();
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
try {
  await mkdir("reports", { recursive: true });
  for (const [army, width, height, mode] of [
    [2, 740, 360, "atMine"],
    [1, 390, 844, "wire"],
    [0, 320, 568, "sandbags"],
    [0, 568, 320, "base"],
  ]) {
    if (process.argv.includes("--rest") && mode === "atMine") continue;
    if (process.argv.includes("--base") && mode !== "base") continue;
    const p = await b.newPage({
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
      async ({ army, mode }) => {
        const { engineerScene } = await import("/tests/engineerScene.ts"),
          { snapshot, storeMatch } = await import("/src/save.ts"),
          { baseFixture, fund } = await import("/tests/baseFixture.ts"),
          { findBuildingSite } = await import("/src/base.ts");
        const f = engineerScene(army);
        Object.assign(f.bank, { men: 480, ammo: 180, fuel: 150 });
        f.g.supply.nodes[0].x = -8;
        f.g.supply.nodes[0].z = f.point.z;
        if (mode === "base") {
          f.g = baseFixture(army);
          fund(f.g, 0);
          f.s = f.g.side(0).find((s) => s.engineer);
          f.point = findBuildingSite(f.g, 0, "barracks");
          f.view = {
            ...f.view,
            x: f.point.x,
            z: f.point.z,
            zoom: 38,
            selected: [f.s.id],
          };
        }
        await storeMatch("manual", snapshot(f.g, f.view));
        return { point: f.point, id: f.s.id };
      },
      { army, mode },
    );
    await p.reload();
    await p.tap("#manual");
    const arm = async () => {
      if (mode === "base") {
        await p.tap("#openHQ");
        await p.tap("#facility-barracks");
        await p.tap("#build-barracks");
        // The short landscape command dock occupies the centre; pan using the clear left side.
        assert.equal(
          await p.evaluate(() => document.elementFromPoint(110, 145)?.tagName),
          "CANVAS",
        );
        await p.mouse.move(110, 145);
        await p.mouse.down();
        await p.mouse.move(40, 145);
        await p.mouse.up();
      } else if (mode === "sandbags") await p.tap("#bags");
      else {
        await p.tap("#engineerTools");
        if (mode === "atMine") await p.tap("#engineer-tab-mines");
        await p.tap("#tool-" + mode);
      }
    };
    const project = (point) =>
      p.evaluate(async (p) => {
        const { camera } = await import("/src/view.ts"),
          { height } = await import("/src/map.ts");
        const q = camera.position
          .clone()
          .set(p.x, height(p.x, p.z), p.z)
          .project(camera);
        const at = {
          x: ((q.x + 1) * innerWidth) / 2,
          y: ((1 - q.y) * innerHeight) / 2,
        };
        return { ...at, tag: document.elementFromPoint(at.x, at.y)?.tagName };
      }, point);
    const save = async () => {
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      return p.evaluate(async (id) => {
        const { readMatch } = await import("/src/save.ts");
        const d = await readMatch("manual");
        return {
          bank: d.state.supply.teams[0],
          engineer: d.state.squads[id].engineer,
          blocks: d.state.blocks.length,
          facilities: d.state.base?.facilities.length,
          view: d.view,
        };
      }, f.id);
    };
    await arm();
    let at = await project(f.point);
    assert.equal(at.tag, "CANVAS", JSON.stringify({ mode, at }));
    const bankBefore = await p.locator("#openHQ").textContent();
    // A rapid swipe pans the camera and never orders construction.
    const old = await p.evaluate(async () => {
      const { focus } = await import("/src/view.ts");
      return { x: focus.x, z: focus.z };
    });
    await p.mouse.move(at.x, at.y);
    await p.mouse.down();
    await p.mouse.move(at.x + 22, at.y + 8);
    await p.mouse.up();
    await p.locator("#constructionPreview").waitFor({ state: "hidden" });
    const moved = await p.evaluate(async () => {
      const { focus } = await import("/src/view.ts");
      return { x: focus.x, z: focus.z };
    });
    assert.notDeepEqual(old, moved);
    at = await project(f.point);
    await p.mouse.move(at.x, at.y);
    await p.mouse.down();
    await p.waitForTimeout(430);
    await p.waitForFunction(
      () =>
        document.getElementById("constructionPreview")?.dataset.state ===
        "valid",
    );
    assert.equal(await p.locator("#openHQ").textContent(), bankBefore);
    const circle = await p
      .locator("#constructionPreview circle")
      .evaluate((e) => ({
        x: +e.getAttribute("cx"),
        y: +e.getAttribute("cy"),
      }));
    const expectedCircle = await p.evaluate(async (at) => {
      const { ground, camera } = await import("/src/view.ts"),
        { height } = await import("/src/map.ts");
      const hit = ground(Math.round(at.x), Math.round(at.y));
      const q = hit
        .clone()
        .setY(height(hit.x, hit.z) + 0.2)
        .project(camera);
      return {
        x: ((q.x + 1) * innerWidth) / 2,
        y: ((1 - q.y) * innerHeight) / 2,
      };
    }, at);
    assert(
      Math.abs(circle.x - expectedCircle.x) < 1.5 &&
        Math.abs(circle.y - expectedCircle.y) < 1.5,
      JSON.stringify({ circle, expectedCircle, at }),
    );
    const green = await p.locator("#hint").textContent();
    assert.match(green, /Место подходит/);
    await p.screenshot({
      path: `reports/construction-preview-after-${width}.png`,
    });
    // Long hold drags the footprint; an invalid site gives a reason and remains free.
    const bad = await project({ x: f.point.x, z: 0 });
    await p.mouse.move(bad.x, bad.y);
    await p.waitForFunction(
      () =>
        document.getElementById("constructionPreview")?.dataset.state ===
        "invalid",
    );
    const red = await p.locator("#hint").textContent();
    assert(!red.includes("Место подходит"));
    await p.mouse.up();
    await p.locator("#constructionPreview").waitFor({ state: "hidden" });
    assert.equal(await p.locator("#openHQ").textContent(), bankBefore);
    // Re-arm because old sandbags are a one-shot tool even on a rejected order.
    if (mode === "sandbags") await arm();
    at = await project(f.point);
    await p.mouse.move(at.x, at.y);
    await p.mouse.down();
    await p.waitForTimeout(430);
    await p.waitForFunction(
      () =>
        document.getElementById("constructionPreview")?.dataset.state ===
        "valid",
    );
    // Stop while the pointer is down must swallow its later release.
    await p.locator("#stop").evaluate((e) => e.click());
    await p.mouse.up();
    assert.equal(await p.locator("#openHQ").textContent(), bankBefore);
    const cancelled = await save();
    assert(
      !cancelled.engineer.work &&
        !cancelled.engineer.job &&
        cancelled.engineer.building == null,
    );
    await p.tap("#resume");
    await arm();
    at = await project(f.point);
    // Genuine touch cancellation and two-finger gesture, tested on the landscape field case.
    if (mode === "atMine") {
      const c = await p.context().newCDPSession(p);
      await c.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: at.x, y: at.y, id: 1 }],
      });
      await p.waitForTimeout(430);
      await c.send("Input.dispatchTouchEvent", {
        type: "touchCancel",
        touchPoints: [],
      });
      await p.locator("#constructionPreview").waitFor({ state: "hidden" });
      await c.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: at.x, y: at.y, id: 1 }],
      });
      await c.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [
          { x: at.x, y: at.y, id: 1 },
          { x: at.x + 45, y: at.y, id: 2 },
        ],
      });
      await c.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          { x: at.x - 10, y: at.y - 6, id: 1 },
          { x: at.x + 50, y: at.y + 10, id: 2 },
        ],
      });
      await c.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await p.locator("#constructionPreview").waitFor({ state: "hidden" });
      assert.equal(await p.locator("#openHQ").textContent(), bankBefore);
      await c.detach();
      at = await project(f.point);
    }
    if (mode === "base") await p.touchscreen.tap(at.x, at.y);
    else {
      await p.mouse.move(at.x, at.y);
      await p.mouse.down();
      await p.waitForTimeout(430);
      await p.waitForFunction(
        () =>
          document.getElementById("constructionPreview")?.dataset.state ===
          "valid",
      );
      await p.mouse.up();
    }
    const paid = await save();
    const price = mode === "base" ? 100 : mode === "sandbags" ? 20 : 0,
      ammo = mode === "atMine" ? 50 : 0;
    for (const [resource, cost] of [
      ["men", price],
      ["ammo", ammo],
    ]) {
      const expected = cancelled.bank[resource] - cost;
      assert(
        paid.bank[resource] >= expected && paid.bank[resource] < expected + 2,
        JSON.stringify({ resource, expected, actual: paid.bank[resource] }),
      );
    }
    if (mode === "sandbags") assert.equal(paid.engineer.job.paid, 20);
    if (mode === "atMine") assert.equal(paid.engineer.work.ammo, 50);
    assert(
      mode === "base"
        ? paid.facilities === 3
        : mode === "sandbags"
          ? paid.engineer.job?.kind === "sandbags"
          : paid.engineer.work?.kind === mode,
    );
    await p.tap("#manual");
    await p.locator("#constructionPreview").waitFor({ state: "hidden" });
    assert.deepEqual(errors, []);
    rows.push({
      army,
      width,
      height,
      mode,
      green,
      red,
      pan: true,
      stop: true,
      cancelAndMultitouch: mode === "atMine",
      paid: { men: price, ammo },
      saveLoad: true,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    process.argv.includes("--base")
      ? "reports/construction-preview-base.json"
      : process.argv.includes("--rest")
        ? "reports/construction-preview-rest.json"
        : "reports/construction-preview.json",
    JSON.stringify(rows, null, 2),
  );
} finally {
  await b.close();
  await server.close();
}
