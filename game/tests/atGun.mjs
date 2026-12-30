import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5324, hmr: false },
  logLevel: "error",
});
await server.listen();
let browser;
const results = [];
try {
  browser = await chromium.launch({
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
    const f = await page.evaluate(
      async ({ army, team, world }) => {
        const { atGunScene } = await import("/tests/atGunScene.ts");
        const { snapshot, storeMatch } = await import("/src/save.ts");
        const f = atGunScene(army, team, world);
        f.g.supply.teams[team].men = 500;
        f.s.atGun.cooldown = 999;
        await storeMatch("manual", snapshot(f.g, f.view));
        return {
          id: f.s.id,
          enemyId: f.enemy.id,
          target: { x: 0, z: -8 * f.sign },
          move: { x: 4, z: 16 * f.sign },
        };
      },
      { army, team, world },
    );
    const load = async () => {
      await page.reload();
      await page.tap("#manual");
      await page.waitForSelector("#turn", { state: "visible" });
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
    const project = async (p) =>
      page.evaluate(async (p) => {
        const { camera } = await import("/src/view.ts"),
          { height } = await import("/src/map.ts");
        const q = camera.position
          .clone()
          .set(p.x, height(p.x, p.z), p.z)
          .project(camera);
        const x = ((q.x + 1) * innerWidth) / 2,
          y = ((1 - q.y) * innerHeight) / 2;
        return { x, y, element: document.elementFromPoint(x, y)?.tagName };
      }, p);
    await load();
    assert.equal(await page.locator("#turn").textContent(), "Сектор");
    for (const id of ["#bomb", "#house", "#antiTank", "#bounds"])
      assert(await page.locator(id).isHidden());
    await page.tap("#openHQ");
    await page.locator("#buy-atGun").scrollIntoViewIfNeeded();
    await page.tap("#buy-atGun");
    assert((await page.locator("#why").textContent()).includes("Заказ принят"));
    await page.screenshot({ path: `reports/at-gun-${army}-${team}-hq.png` });
    await page.tap("#closeHQ");
    const queued = await save();
    assert.equal(queued.state.supply.teams[team].queue.unit, "atGun");
    await page.evaluate(async (id) => {
      const { readMatch, restore, snapshot, storeMatch } =
        await import("/src/save.ts");
      const data = await readMatch("manual"),
        g = restore(data);
      for (let i = 0; i < 340; i++) g.step();
      if (!g.squads.at(-1).atGun || g.squads.at(-1).id === id)
        throw new Error("ПТ-пушка не произведена");
      const s = g.squads[id];
      s.atGun.cooldown = 0;
      s.atGun.setup = 0;
      s.axis = g.player ? Math.PI : 0;
      s.men[0].angle = s.axis;
      await storeMatch("manual", snapshot(g, data.view));
    }, f.id);
    await load();
    await page.tap("#turn");
    const target = await project(f.target);
    assert.equal(target.element, "CANVAS", JSON.stringify(target));
    await page.touchscreen.tap(target.x, target.y);
    await page.waitForFunction(
      (id) =>
        document.getElementById("s" + id)?.textContent.includes("Заряжание"),
      f.id,
    );
    const fired = await save(),
      gun = fired.state.squads[f.id];
    assert(gun.atGun.cooldown > 0);
    assert(
      fired.state.shells.some((s) => s.kind === "atGun") ||
        fired.state.squads[f.enemyId].men[0].hp < 100,
    );
    await page.tap("#resume");
    await page.evaluate(async (m) => {
      const { focus, adjust } = await import("/src/view.ts");
      focus.set(m.x, 0, m.z);
      adjust(0.35, 0.45);
      await new Promise(requestAnimationFrame);
    }, gun.men[0]);
    await page.screenshot({ path: `reports/at-gun-${army}-${team}-model.png` });
    await load();
    const restored = await save();
    assert.equal(restored.state.squads[f.id].axis, gun.axis);
    await page.tap("#resume");
    await page.tap("#s" + f.id);
    const dest = await project(f.move);
    assert.equal(dest.element, "CANVAS", JSON.stringify(dest));
    await page.touchscreen.tap(dest.x, dest.y);
    await page.waitForFunction(
      (id) =>
        document.getElementById("s" + id)?.textContent.includes("Перекатка"),
      f.id,
    );
    const moving = await save();
    assert(moving.state.squads[f.id].men[0].route.length > 0);
    await page.tap("#resume");
    await page.tap("#stop");
    const stopped = await save();
    assert(stopped.state.squads[f.id].men.every((m) => !m.route.length));
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    assert.deepEqual(errors, []);
    results.push({
      army,
      team,
      world,
      width,
      height,
      production: true,
      sectorTap: true,
      fire: true,
      load: true,
      rolling: true,
      stop: true,
      errors,
    });
    console.log(JSON.stringify(results.at(-1)));
    await page.close();
  }
  await writeFile(
    "reports/at-gun-browser.json",
    JSON.stringify(results, null, 2),
  );
} finally {
  await browser?.close();
  await server.close();
}
