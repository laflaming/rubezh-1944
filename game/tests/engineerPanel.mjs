import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const before = process.argv.includes("--before");
const server = await createServer({
  server: { host: "127.0.0.1", port: 5339, hmr: false },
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
  for (const [army, width, height] of before
    ? [
        [0, 320, 568],
        [2, 740, 360],
      ]
    : process.argv.includes("--short") ? [[0,568,320]] : [
        [2, 740, 360],
        [1, 390, 844],
        [0, 320, 568],
        [0, 568, 320],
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
    await p.evaluate(async (army) => {
      const { engineerScene } = await import("/tests/engineerScene.ts"),
        { snapshot, storeMatch } = await import("/src/save.ts");
      const f = engineerScene(army);
      f.bank.ammo = 180;
      f.g.supply.nodes[0].x = -8;
      f.g.supply.nodes[0].z = f.point.z;
      await storeMatch("manual", snapshot(f.g, f.view));
    }, army);
    await p.reload();
    await p.tap("#manual");
    await p.tap("#engineerTools");
    const measure = () =>
      p.locator("#engineerPanel").evaluate((e) => {
        const bs = [...e.querySelectorAll("[data-tool]")].filter(
          (b) => !b.hidden,
        );
        return {
          clientHeight: e.clientHeight,
          scrollHeight: e.scrollHeight,
          width: e.clientWidth,
          scrollWidth: e.scrollWidth,
          tools: bs.length,
          minTouch: Math.min(
            ...bs.map((b) => b.getBoundingClientRect().height),
          ),
          last: bs.at(-1)?.getBoundingClientRect().bottom,
          panelBottom: e.getBoundingClientRect().bottom,
        };
      });
    if (before) {
      const layout = await measure();
      await p.screenshot({
        path: `reports/engineer-panel-before-${army}-${width}.png`,
      });
      rows.push({ army, width, height, layout, errors });
      await p.close();
      continue;
    }
    const tabs = [];
    for (const group of ["build", "mines", "support"]) {
      await p.tap("#engineer-tab-" + group);
      const m = await measure();
      assert(m.tools <= 7 && m.minTouch >= 44 && m.scrollWidth <= m.width + 1);
      assert(m.panelBottom <= height - 6);
      tabs.push({ group, ...m });
    }
    await p.locator("#engineer-tab-support").focus();
    await p.keyboard.press("Home");
    assert.equal(
      await p.locator("#engineer-tab-build").getAttribute("aria-selected"),
      "true",
    );
    await p.tap("#engineer-tab-mines");
    assert.equal(await p.locator("#tool-cut").isDisabled(), true);
    assert(
      (await p.locator("#tool-cut small").textContent()).includes(
        "миноискатель",
      ),
    );
    if (army === 1) {
      await p.tap("#engineer-tab-support");
      assert.equal(await p.locator("#tool-aid").isDisabled(), true);
      assert(
        (await p.locator("#tool-aid small").textContent()).includes(
          "первый ранг",
        ),
      );
      await p.tap("#engineer-tab-mines");
    }
    await p.tap("#tool-sweeper");
    await p.waitForSelector("#engineerPanel", { state: "hidden" });
    const save = async () => {
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
    };
    const load = async () => {
      await p.reload();
      await p.tap("#manual");
      await p.waitForSelector("#engineerTools", { state: "visible" });
    };
    const state = () =>
      p.evaluate(async () => {
        const d = await (await import("/src/save.ts")).readMatch("manual");
        return {
          worker: d.state.squads.find((s) => s.engineer)?.engineer,
          ammo: d.state.supply.teams[0].ammo,
        };
      });
    await save();
    assert.equal((await state()).worker.equipment, "sweeper");
    await load();
    await p.tap("#engineerTools");
    assert(
      (await p.locator("#engineerEquipment").textContent()).includes(
        "Миноискатель",
      ),
    );
    await p.tap("#engineer-tab-mines");
    assert.equal(await p.locator("#tool-cut").isDisabled(), false);
    assert.equal(
      await p.locator("#tool-sweeper small").textContent(),
      "Установлен",
    );
    await p.screenshot({
      path: `reports/engineer-panel-after-${army}-${width}.png`,
    });
    await p.tap("#tool-atMine");
    const point = await p.evaluate(async () => {
      const { camera } = await import("/src/view.ts"),
        { height } = await import("/src/map.ts"),
        { engineerScene } = await import("/tests/engineerScene.ts");
      const at = engineerScene().point;
      if(innerHeight<350)at.x=-3;
      const q = camera.position
          .clone()
          .set(at.x, height(at.x, at.z), at.z)
          .project(camera);
      const x = ((q.x + 1) * innerWidth) / 2,
        y = ((1 - q.y) * innerHeight) / 2;
      return { x, y, element: document.elementFromPoint(x, y)?.tagName };
    });
    assert.equal(point.element, "CANVAS");
    await p.touchscreen.tap(point.x, point.y);
    await save();
    assert.equal((await state()).worker.work?.kind, "atMine");
    await load();
    await p.tap("#engineerTools");
    await p.waitForSelector("#engineerStop", { state: "visible" });
    assert((await p.locator("#engineerStatus").textContent()).includes("мина"));
    await p.tap("#engineerStop");
    await p.waitForSelector("#engineerStop", { state: "hidden" });
    assert(
      (await p.locator("#engineerStatus").textContent()).includes("Готов"),
    );
    assert.equal(await p.locator("#engineerPanel").isVisible(), true);
    await p.tap("#closeEngineer");
    await save();
    assert.equal((await state()).worker.work, undefined);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    assert.deepEqual(errors, []);
    rows.push({
      army,
      width,
      height,
      tabs,
      keyboard: true,
      prerequisites: true,
      equipmentSaveLoad: true,
      actualMineOrder: true,
      stopWork: true,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/engineer-panel${before ? "-before" : process.argv.includes("--short") ? "-short" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
  await server.close();
}
