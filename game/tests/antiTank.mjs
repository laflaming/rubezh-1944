import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const wk = process.argv.includes("--webkit");
const server = await createServer({
  server: { host: "127.0.0.1", port: wk ? 5313 : 5312, hmr: false },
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
  await mkdir("reports", { recursive: true });
  for (const [width, height] of [
    [740, 360],
    [390, 844],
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
    await page.goto(server.resolvedUrls.local[0]);
    await page.waitForSelector("#boot", { state: "detached" });
    await page.evaluate(async () => {
      const { Battle } = await import("/src/combat.ts");
      const { snapshot, storeMatch } = await import("/src/save.ts");
      const battle = new Battle(
        [{ x: 25, z: 25, w: 1, d: 1, kind: "wall", hp: 100 }],
        0,
        0,
        Math.random,
        true,
        true,
        false,
        [2, 1],
      );
      battle.next = 100;
      const squad = battle.squads[0];
      squad.men.forEach((man, i) =>
        Object.assign(man, { x: 0.4 * (i - 2), z: 12, cool: 100 }),
      );
      const target = battle.squads[5].men[0];
      Object.assign(target, { x: 0, z: 7, hp: 86, cool: 100 });
      for (const unit of battle.squads.slice(1, 5))
        for (const man of unit.men) man.cool = 100;
      await storeMatch(
        "manual",
        snapshot(battle, {
          x: 0,
          z: 9.5,
          yaw: 0,
          zoom: 21,
          selected: [0],
          fog: new Uint8Array(96 ** 2),
        }),
      );
    });
    await page.reload();
    await page.tap("#manual");
    const command = page.locator("#antiTank");
    await command.tap();
    await page.waitForFunction(() =>
      /РПГ-43.*7 м/.test(document.getElementById("hint").textContent),
    );
    await page.tap("#stop");
    await page.waitForFunction(
      () => document.getElementById("antiTank").textContent === "ПТ",
    );
    await command.tap();
    const target = await page.evaluate(async () => {
      const { camera } = await import("/src/view.ts");
      const { height } = await import("/src/map.ts");
      const { Vector3 } = await import("/node_modules/.vite/deps/three.js");
      const point = new Vector3(0, height(0, 7) + 1, 7).project(camera);
      return {
        x: ((point.x + 1) * innerWidth) / 2,
        y: ((1 - point.y) * innerHeight) / 2,
      };
    });
    if (width < 500)
      await page
        .locator(".antiTankTarget")
        .filter({ hasText: "86%" })
        .waitFor();
    await page.touchscreen.tap(target.x + 45, target.y);
    await page.waitForFunction(() =>
      /Выберите вражескую машину/.test(
        document.getElementById("hint").textContent,
      ),
    );
    assert.equal(await command.textContent(), "Отмена");
    await page.screenshot({
      path: `reports/antiTank-0.20.73-preview-${wk ? "webkit" : "chromium"}-${width}.png`,
    });
    await page.touchscreen.tap(target.x, target.y);
    await page.waitForFunction(() =>
      document
        .getElementById("hint")
        .textContent.includes("двигатель повреждён"),
    );
    await page.screenshot({
      path: `reports/antiTank-0.20.73-${wk ? "webkit" : "chromium"}-${width}.png`,
    });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const state = await page.evaluate(async () => {
      const { readMatch } = await import("/src/save.ts");
      return (await readMatch("manual")).state;
    });
    assert.equal(state.squads[5].men[0].hp, 68);
    assert.equal(state.squads[5].vehicle.engine, true);
    assert(state.squads[0].nextAntiTank > state.time);
    assert(state.supply.teams[0].ammo >= 25 && state.supply.teams[0].ammo < 45);
    await page.reload();
    await page.tap("#manual");
    await page.waitForFunction(() =>
      /^ПТ · [0-9]+ с$/.test(document.getElementById("antiTank").textContent),
    );
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        engine: browser.browserType().name(),
        width,
        height,
        hp: state.squads[5].men[0].hp,
        cooldown: state.squads[0].nextAntiTank - state.time,
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
