import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5337, hmr: false },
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
  for (const [army, width, height] of process.argv.includes("--pilot")
    ? [[2, 740, 360]]
    : process.argv.includes("--german")
      ? [[1, 390, 844]]
      : process.argv.includes("--rest")
        ? [
            [1, 390, 844],
            [0, 320, 568],
          ]
        : [
            [2, 740, 360],
            [1, 390, 844],
            [0, 320, 568],
          ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(60000);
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
    const f = await p.evaluate(async (army) => {
      const { engineerScene } = await import("/tests/engineerScene.ts"),
        m = await import("/src/save.ts");
      const f = engineerScene(army);
      f.bank.ammo = 180;
      f.view.x = f.car.men[0].x;
      f.g.supply.nodes[0].x = -8;
      f.g.supply.nodes[0].z = f.point.z;
      await m.storeMatch("manual", m.snapshot(f.g, f.view));
      return {
        id: f.s.id,
        car: f.car.id,
        point: f.point,
        carPoint: f.car.men[0],
      };
    }, army);
    const load = async () => {
      await p.reload();
      await p.tap("#manual");
      await p.waitForSelector("#engineerTools", { state: "visible" });
    };
    const save = async () => {
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
    };
    const read = () =>
      p.evaluate(async () => {
        const d = await (await import("/src/save.ts")).readMatch("manual");
        return {
          worker: d.state.squads.find((s) => s.engineer)?.engineer,
          car: d.state.squads[4].men[0].hp,
          repair: d.state.squads[4].vehicle.repair,
          devices: d.state.fieldEngineering?.devices ?? [],
          bank: d.state.supply.teams[0],
        };
      });
    const advance = async (seconds) =>
      p.evaluate(async (seconds) => {
        const m = await import("/src/save.ts"),
          d = await m.readMatch("manual"),
          g = m.restore(d);
        for (let i = 0; i < seconds * 20; i++) g.step();
        await m.storeMatch("manual", m.snapshot(g, d.view));
      }, seconds);
    const tapWorld = async (point, elevation = 0) => {
      const at = await p.evaluate(
        async ({ p, elevation }) => {
          const { camera } = await import("/src/view.ts"),
            { height } = await import("/src/map.ts");
          const q = camera.position
            .clone()
            .set(p.x, height(p.x, p.z) + elevation, p.z)
            .project(camera);
          const x = ((q.x + 1) * innerWidth) / 2,
            y = ((1 - q.y) * innerHeight) / 2;
          return {
            x,
            y,
            element: document.elementFromPoint(x, y)?.tagName,
            id: document.elementFromPoint(x, y)?.id,
          };
        },
        { p: point, elevation },
      );
      assert.equal(at.element, "CANVAS", JSON.stringify(at));
      await p.touchscreen.tap(at.x, at.y);
    };
    await load();
    await p.tap("#s" + f.car);
    assert.equal(await p.locator("#repair").isVisible(), false);
    await p.tap("#s" + f.id);
    await p.waitForFunction(
      (id) => document.getElementById("s" + id)?.classList.contains("active"),
      f.id,
    );
    await p.tap("#fieldRepair");
    await p.waitForFunction(() =>
      document.getElementById("fieldRepair").classList.contains("active"),
    );
    await tapWorld(f.carPoint, 1);
    await save();
    let d = await read();
    if (!d.worker.job) {
      console.log(
        JSON.stringify({
          diagnostic: "repair-not-started",
          state: d,
          body: (await p.locator("body").textContent()).slice(-4000),
        }),
      );
      await p.screenshot({
        path: `reports/engineer-roles-${army}-repair-failed.png`,
      });
    }
    assert.equal(d.worker.job?.kind, "repair");
    const hp = d.car;
    await advance(1);
    await load();
    await p.tap("#stop");
    await save();
    d = await read();
    assert(d.car > hp);
    const stopped = d.car;
    await advance(1);
    d = await read();
    assert.equal(d.car, stopped);
    assert.equal(d.repair, false);
    await load();
    await p.tap("#engineerTools");
    await p.tap("#tool-sweeper");
    await save();
    assert.equal((await read()).worker.equipment, "sweeper");
    await load();
    await p.tap("#engineerTools");
    await p.tap("#tool-atMine");
    await tapWorld(f.point);
    await save();
    assert.equal((await read()).worker.work.kind, "atMine");
    await load();
    await save();
    assert.equal((await read()).worker.work.kind, "atMine");
    await advance(12);
    await load();
    await save();
    d = await read();
    assert.equal(d.devices.length, 1);
    assert(d.devices[0].active);
    await load();
    await p.tap("#engineerTools");
    const layout = await p
      .locator("#engineerPanel")
      .evaluate((e) => ({
        width: e.clientWidth,
        scroll: e.scrollWidth,
        buttons: [...e.querySelectorAll("button")]
          .filter((b) => !b.hidden)
          .map((b) => b.getBoundingClientRect().height),
      }));
    assert(layout.scroll <= layout.width + 1);
    assert(layout.buttons.every((h) => h >= 44));
    await p.screenshot({ path: `reports/engineer-roles-${army}-${width}.png` });
    assert.deepEqual(errors, []);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    rows.push({
      army,
      width,
      height,
      exclusiveRepair: true,
      stopPreventsHealing: true,
      equipment: true,
      minePlacement: true,
      mineLoad: true,
      layout,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/engineer-roles-browser${process.argv.includes("--pilot") ? "-pilot" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
