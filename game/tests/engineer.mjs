import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5326, hmr: false },
  logLevel: "error",
});
await server.listen();
let browser;
const rows = [];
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
    const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: true,
        isMobile: true,
      }),
      errors = [];
    p.setDefaultTimeout(45000);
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
    const f = await p.evaluate(
      async ({ army, team, world }) => {
        const { engineerScene } = await import("/tests/engineerScene.ts"),
          { snapshot, storeMatch } = await import("/src/save.ts");
        const f = engineerScene(army, team, world);
        await storeMatch("manual", snapshot(f.g, f.view));
        return {
          id: f.s.id,
          car: f.car.id,
          point: f.point,
          cancelPoint: { x: 0, z: f.car.men[0].z + 4 * f.sign },
        };
      },
      { army, team, world },
    );
    const load = async () => {
      await p.reload();
      await p.tap("#manual");
      await p.waitForSelector("#s" + f.id, { state: "visible" });
    };
    const save = async () => {
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      return p.evaluate(async () =>
        (await import("/src/save.ts")).readMatch("manual"),
      );
    };
    const groundPoint = async (point) =>
      p.evaluate(async (point) => {
        const { camera } = await import("/src/view.ts"),
          { height } = await import("/src/map.ts");
        const q = camera.position
          .clone()
          .set(point.x, height(point.x, point.z), point.z)
          .project(camera);
        const x = ((q.x + 1) * innerWidth) / 2,
          y = ((1 - q.y) * innerHeight) / 2;
        return { x, y, element: document.elementFromPoint(x, y)?.tagName };
      }, point);
    await load();
    await p.tap("#openHQ");
    await p.locator("#buy-engineer").scrollIntoViewIfNeeded();
    await p.tap("#buy-engineer");
    assert((await p.locator("#why").textContent()).includes("Заказ принят"));
    await p.tap("#closeHQ");
    const queued = await save();
    assert.equal(queued.state.supply.teams[team].queue.unit, "engineer");
    await p.evaluate(async (id) => {
      const { readMatch, restore, snapshot, storeMatch } =
        await import("/src/save.ts");
      const d = await readMatch("manual"),
        g = restore(d);
      for (let i = 0; i < 260; i++) g.step();
      if (!g.squads.at(-1).engineer || g.squads.at(-1).id === id)
        throw new Error("Инженеры не произведены");
      await storeMatch("manual", snapshot(g, d.view));
    }, f.id);
    await load();
    await p.tap("#bags");
    const at = await groundPoint(f.point);
    assert.equal(at.element, "CANVAS", JSON.stringify(at));
    await p.touchscreen.tap(at.x, at.y);
    await p.waitForFunction(
      (id) => document.getElementById("s" + id)?.textContent.includes("Мешки"),
      f.id,
    );
    const building = await save(),
      job = building.state.squads[f.id].engineer.job;
    assert.equal(job.kind, "sandbags");
    assert.equal(job.paid, 20);
    assert(job.progress < 8);
    await load();
    const restored = await save();
    assert.deepEqual(restored.state.squads[f.id].engineer.job.point, job.point);
    await p.evaluate(async () => {
      const { readMatch, restore, snapshot, storeMatch } =
        await import("/src/save.ts");
      const d = await readMatch("manual"),
        g = restore(d);
      for (let i = 0; i < 200; i++) g.step();
      if (!g.blocks.some((b) => b.fieldwork === g.player))
        throw new Error("Укрепление не готово");
      await storeMatch("manual", snapshot(g, d.view));
    });
    await load();
    await p.screenshot({ path: `reports/engineer-${army}-${team}-bags.png` });
    await p.tap("#fieldRepair");
    const target = await p.evaluate(async (id) => {
      const { badges } = await import("/src/markers.ts");
      return badges.get(id);
    }, f.car);
    assert(target);
    await p.touchscreen.tap(target.x, target.z);
    await p.waitForFunction(
      (id) =>
        document
          .getElementById("s" + id)
          ?.textContent.includes("Помощь в ремонте"),
      f.id,
    );
    const repair = await save();
    assert.equal(repair.state.squads[f.id].engineer.job.target, f.car);
    assert(repair.state.squads[f.car].vehicle.repair);
    await load();
    const repairing = await save();
    assert.equal(repairing.state.squads[f.id].engineer.job.target, f.car);
    await p.evaluate(async () => {
      const { readMatch, restore, snapshot, storeMatch } =
        await import("/src/save.ts");
      const d = await readMatch("manual"),
        g = restore(d);
      for (let i = 0; i < 240; i++) g.step();
      await storeMatch("manual", snapshot(g, d.view));
    });
    await load();
    const complete = await save();
    assert.equal(complete.state.squads[f.car].men[0].hp, 100);
    assert.equal(complete.state.squads[f.car].vehicle.gun, false);
    assert.equal(complete.state.squads[f.id].engineer.job, undefined);
    await p.tap("#resume");
    await p.tap("#bags");
    const cancelAt = await groundPoint(f.cancelPoint);
    assert.equal(cancelAt.element, "CANVAS", JSON.stringify(cancelAt));
    await p.touchscreen.tap(cancelAt.x, cancelAt.y);
    const pending = await save();
    assert.equal(pending.state.squads[f.id].engineer.job.kind, "sandbags");
    await p.tap("#resume");
    await p.tap("#stop");
    const stopped = await save();
    assert.equal(stopped.state.squads[f.id].engineer.job, undefined);
    assert(
      stopped.state.supply.teams[team].men >=
        pending.state.supply.teams[team].men + 19.9,
    );
    assert.equal(
      stopped.state.blocks.filter((b) => b.fieldwork === team).length,
      1,
    );
    await p.tap("#resume");
    await p.evaluate(async (point) => {
      const { focus, adjust } = await import("/src/view.ts");
      focus.set(point.x, 0, point.z);
      adjust(0.25, 0.65);
      await new Promise(requestAnimationFrame);
    }, f.point);
    await p.screenshot({ path: `reports/engineer-${army}-${team}-model.png` });
    const layout = await p.evaluate(() => {
      const hint=document.getElementById("hint"),h=hint.getBoundingClientRect();
      const overlap=!hint.hidden&&[...document.querySelectorAll("#maneuvers button:not([hidden])")].some(b=>{
        const r=b.getBoundingClientRect();return Math.min(h.right,r.right)>Math.max(h.left,r.left)&&Math.min(h.bottom,r.bottom)>Math.max(h.top,r.top);
      });
      return {overflow:document.documentElement.scrollWidth>innerWidth,hintControlsOverlap:overlap};
    });
    assert.equal(layout.overflow,false);assert.equal(layout.hintControlsOverlap,false);
    assert.deepEqual(errors, []);
    rows.push({
      army,
      team,
      world,
      width,
      height,
      production: true,
      build: true,
      constructionLoad: true,
      repair: true,
      repairLoad: true,
      repairCompleted: true,
      cancelRefund: true,
      layout,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    "reports/engineer-browser.json",
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser?.close();
  await server.close();
}
