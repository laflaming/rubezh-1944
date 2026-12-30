import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const wk = process.argv.includes("--webkit");
const server = await createServer({
  server: { host: "127.0.0.1", port: wk ? 5321 : 5320, hmr: false },
  logLevel: "error",
});
await server.listen();
let browser;
const results = [];
try {
  browser = wk
    ? await webkit.launch()
    : await chromium.launch({
        executablePath: "/usr/bin/chromium",
        args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
      });
  await mkdir("reports", { recursive: true });
  for (const [army, team, world, width, height] of [
    [2, 0, "farmland", 740, 360],
    [1, 1, "railway", 390, 844],
    [0, 0, "crossing", 960, 540],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    const errors = [];
    page.setDefaultTimeout(45000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await page.goto(server.resolvedUrls.local[0] + "?profile=1");
    await page.waitForSelector("#boot", { state: "detached" });
    const fixture = await page.evaluate(
      async ({ army, team, world }) => {
        const { mortarScene } = await import("/tests/mortarScene.ts");
        const { snapshot, storeMatch } = await import("/src/save.ts");
        const f = mortarScene(army, team, world);
        f.g.supply.teams[team].men = 500;
        await storeMatch("manual", snapshot(f.g, f.view));
        return { id: f.s.id, target: { x: 0, z: -6 * f.sign } };
      },
      { army, team, world },
    );
    const load = async () => {
      await page.reload();
      await page.tap("#manual");
      await page.waitForSelector("#bomb", { state: "visible" });
    };
    const save = async () => {
      await page.tap("#pause");
      await page.tap("#save");
      await page.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      return page.evaluate(async () =>
        (await import("/src/save.ts")).readMatch("manual"),
      );
    };
    await load();
    assert.equal(await page.locator("#bomb").textContent(), "Навесной огонь");
    assert(await page.locator("#house").isHidden());
    assert(await page.locator("#antiTank").isHidden());
    assert(await page.locator("#bounds").isHidden());
    await page.tap("#openHQ");
    await page.locator("#buy-mortar").scrollIntoViewIfNeeded();
    await page.tap("#buy-mortar");
    assert((await page.locator("#why").textContent()).includes("Заказ принят"));
    await page.screenshot({
      path: `reports/mortar-${Number(wk)}-${army}-${team}-hq.png`,
    });
    await page.tap("#closeHQ");
    const queued = await save();
    assert.equal(queued.state.supply.teams[team].queue.unit, "mortar");
    // Complete actual paid production in the simulation, then load it through the UI.
    await page.evaluate(async () => {
      const { readMatch, restore, snapshot, storeMatch } =
        await import("/src/save.ts");
      const data = await readMatch("manual"),
        g = restore(data);
      for (let i = 0; i < 320; i++) g.step();
      const next = g.squads.at(-1);
      if (!next.mortar || next.id === data.view.selected[0])
        throw new Error("Миномёт не произведён");
      await storeMatch("manual", snapshot(g, data.view));
    });
    await load();
    await page.tap("#bomb");
    await page.waitForFunction(
      () => document.getElementById("sight")?.style.display === "block",
    );
    const target = await page.evaluate(async (p) => {
      const { camera } = await import("/src/view.ts");
      const { height } = await import("/src/map.ts");
      const q = camera.position
        .clone()
        .set(p.x, height(p.x, p.z), p.z)
        .project(camera);
      const x = ((q.x + 1) * innerWidth) / 2,
        y = ((1 - q.y) * innerHeight) / 2;
      return { x, y, element: document.elementFromPoint(x, y)?.tagName };
    }, fixture.target);
    assert.equal(target.element, "CANVAS", JSON.stringify(target));
    await page.touchscreen.tap(target.x, target.y);
    await page.waitForFunction(
      (id) =>
        document.getElementById("s" + id)?.textContent.includes("Заряжание"),
      fixture.id,
    );
    await page.screenshot({
      path: `reports/mortar-${Number(wk)}-${army}-${team}-fire.png`,
    });
    const fired = await save(),
      state = fired.state.squads[fixture.id].mortar;
    assert(state.aim);
    assert(state.cooldown > 0);
    assert(fired.state.shells.some((f) => f.kind === "mortar"));
    await page.tap("#resume");
    await page.evaluate(async (m) => {
      const { focus, adjust } = await import("/src/view.ts");
      focus.set(m.x, 0, m.z);
      adjust(0.35, 0.45);
      await new Promise(requestAnimationFrame);
    }, fired.state.squads[fixture.id].men[0]);
    await page.screenshot({
      path: `reports/mortar-${Number(wk)}-${army}-${team}-model.png`,
    });
    await load();
    const restored = await save();
    assert.deepEqual(restored.state.squads[fixture.id].mortar.aim, state.aim);
    await page.tap("#resume");
    await page.tap("#stop");
    const stopped = await save();
    assert.equal(stopped.state.squads[fixture.id].mortar.aim, undefined);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    assert.equal(overflow, false);
    assert.deepEqual(errors, []);
    results.push({
      engine: wk ? "webkit" : "chromium",
      army,
      team,
      world,
      width,
      height,
      production: true,
      fire: true,
      restored: true,
      stopped: true,
      overflow,
      errors,
    });
    console.log(JSON.stringify(results.at(-1)));
    await page.close();
  }
  await writeFile(
    `reports/mortar-browser-${Number(wk)}.json`,
    JSON.stringify(results, null, 2),
  );
} finally {
  await browser?.close();
  await server.close();
}
