import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const pilot = process.argv.includes("--pilot");
const narrow = process.argv.includes("--narrow");
const server = await createServer({
  server: { host: "127.0.0.1", port: 5335, hmr: false },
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
  for (const [army, world, width, height] of narrow
    ? [[2, "frontier", 320, 568]]
    : pilot
      ? [[2, "crossing", 740, 360]]
      : [
          [2, "crossing", 740, 360],
          [1, "railway", 390, 844],
          [0, "district", 960, 540],
          [2, "frontier", 320, 568],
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
    await p.selectOption("#side", { index: army });
    await p.selectOption("#mode", { index: 2 });
    await p.selectOption("#mapSelect", world);
    await p.tap("#new");
    const save = async () => {
      if (!(await p.locator("#menu").isVisible())) await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
    };
    const load = async () => {
      await p.reload();
      await p.tap("#manual");
      await p.waitForSelector("#pause", { state: "visible" });
    };
    const state = () =>
      p.evaluate(async () => {
        const d = await (await import("/src/save.ts")).readMatch("manual");
        return {
          player: d.state.player,
          army: d.state.armies[d.state.player],
          facilities: d.state.base.facilities
            .filter((f) => f.team === d.state.player)
            .map((f) => ({
              ...f,
              hp: d.state.blocks[f.block].hp,
              unfinished: d.state.blocks[f.block].unfinished,
            })),
          produced: d.state.supply.teams[d.state.player].produced,
          bank: d.state.supply.teams[d.state.player],
          worker: d.state.squads.find(
            (s) => s.team === d.state.player && s.engineer,
          )?.id,
        };
      });
    const prepare = async (seconds = 0, fund = false) =>
      p.evaluate(
        async ({ seconds, fund }) => {
          const m = await import("/src/save.ts");
          const d = await m.readMatch("manual"),
            g = m.restore(d);
          g.next = Infinity;
          g.score = [3000, 3000];
          for (const s of g.squads) for (const man of s.men) man.cool = 999;
          if (fund)
            Object.assign(g.supply.teams[g.player], {
              men: 480,
              ammo: 150,
              fuel: 150,
            });
          for (let i = 0; i < seconds * 20; i++) g.step();
          await m.storeMatch("manual", m.snapshot(g, d.view));
        },
        { seconds, fund },
      );
    await save();
    let initial = await state();
    assert.equal(initial.army, army);
    assert.equal(initial.facilities.length, 1);
    await prepare(0, true);
    await load();
    const place = async (kind) => {
      await p.tap("#openHQ");
      await p.tap("#facility-" + kind);
      await p.locator("#build-" + kind).scrollIntoViewIfNeeded();
      await p.tap("#build-" + kind);
      await p.waitForSelector("#hq", { state: "hidden" });
      const at = await p.evaluate(async (kind) => {
        const m = await import("/src/save.ts"),
          { findBuildingSite } = await import("/src/base.ts"),
          v = await import("/src/view.ts"),
          { height } = await import("/src/map.ts");
        const d = await m.readMatch("manual"),
          g = m.restore(d),
          s = findBuildingSite(g, g.player, kind);
        if (!s) throw Error("Нет площадки");
        const q = v.camera.position
          .clone()
          .set(s.x, height(s.x, s.z), s.z)
          .project(v.camera);
        const x = ((q.x + 1) * innerWidth) / 2,
          y = ((1 - q.y) * innerHeight) / 2;
        return { x, y, element: document.elementFromPoint(x, y)?.tagName };
      }, kind);
      assert.equal(at.element, "CANVAS", JSON.stringify(at));
      await p.touchscreen.tap(at.x, at.y);
      await p.waitForFunction(() =>
        document
          .getElementById("hint")
          .textContent.includes("Стройка началась"),
      );
      await save();
    };
    await p.tap("#openHQ");
    await p.tap("#facility-support");
    await p.tap("#buy-mortar");
    assert((await p.locator("#why").textContent()).includes("здание"));
    await p.tap("#closeHQ");
    await place("barracks");
    let building = await state();
    assert(
      building.facilities.some((f) => f.kind === "barracks" && f.unfinished),
    );
    await load();
    await p.tap("#stop");
    await save();
    await prepare(0.1);
    await load();
    await p.tap("#openHQ");
    await p.tap("#facility-barracks");
    assert.equal(
      await p.locator("#resume-building").textContent(),
      "Продолжить",
    );
    await p.tap("#resume-building");
    await p.tap("#closeHQ");
    await save();
    await prepare(50, true);
    await load();
    await save();
    let built = await state();
    assert(!built.facilities.find((f) => f.kind === "barracks").unfinished);
    await p.tap("#resume");
    await place("support");
    await prepare(55, true);
    await load();
    await save();
    built = await state();
    assert(!built.facilities.find((f) => f.kind === "support").unfinished);
    await p.tap("#resume");
    await place("motor");
    await prepare(65, true);
    await load();
    await p.tap("#openHQ");
    await p.tap("#facility-motor");
    if (!(await p.locator("#buy-armor").isVisible())) {
      console.log(
        JSON.stringify({
          diagnostic: "motor-tab-before-frame",
          state: await state(),
          html: await p.locator("#factoryDescription").textContent(),
          motorButtonHidden: await p
            .locator("#buy-armor")
            .getAttribute("hidden"),
        }),
      );
      await p.screenshot({
        path: `reports/base-${width}-motor-tab-before-frame.png`,
      });
    }
    await p.locator("#buy-armor").waitFor({ state: "visible" });
    await p.screenshot({ path: `reports/base-${army}-${width}-motor.png` });
    await p.tap("#closeHQ");
    // Controlled losses free population; the production orders themselves use the real UI.
    await save();
    await p.evaluate(async () => {
      const m = await import("/src/save.ts"),
        d = await m.readMatch("manual"),
        g = m.restore(d);
      for (const s of g.side(g.player))
        if (!s.engineer) for (const man of s.men) man.hp = 0;
      Object.assign(g.supply.teams[g.player], {
        men: 480,
        ammo: 150,
        fuel: 150,
      });
      await m.storeMatch("manual", m.snapshot(g, d.view));
    });
    await load();
    await p.tap("#openHQ");
    await p.tap("#facility-hq");
    await p.tap("#buy-engineer");
    await p.tap("#facility-barracks");
    await p.tap("#buy-mg");
    await p.tap("#facility-support");
    await p.tap("#buy-mortar");
    await p.screenshot({ path: `reports/base-${army}-${width}-queues.png` });
    await p.tap("#closeHQ");
    await save();
    const queued = await state();
    assert.equal(queued.facilities.filter((f) => f.queue).length, 3);
    await load();
    await save();
    const restored = await state();
    assert.equal(restored.facilities.filter((f) => f.queue).length, 3);
    await prepare(20);
    await load();
    await save();
    const complete = await state();
    assert(complete.produced >= queued.produced + 3);
    await p.tap("#resume");
    // Cancel an active order and ensure the button can be reached in the scrolled HQ.
    await p.tap("#openHQ");
    await p.tap("#facility-support");
    await p.tap("#buy-atGun");
    await p.tap("#cancel-production");
    await p.tap("#closeHQ");
    const overflow = await p.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    assert.equal(overflow, false);
    assert.deepEqual(errors, []);
    rows.push({
      army,
      world,
      width,
      height,
      buildings: 4,
      constructionLoad: true,
      pauseResume: true,
      parallelQueues: 3,
      queueLoad: true,
      production: true,
      queueCancel: true,
      overflow,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/base-browser${narrow ? "-narrow" : pilot ? "-pilot" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
