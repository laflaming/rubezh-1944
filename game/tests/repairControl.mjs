import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const wk = process.argv.includes("--webkit");
const server = await createServer({
  server: { host: "127.0.0.1", port: wk ? 5315 : 5314, hmr: false },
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
      const { tank } = await import("/src/armor.ts");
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
      battle.next = 999;
      for (const squad of battle.squads)
        for (const man of squad.men) man.cool = 999;
      battle.squads[5] = tank(0, 5, 25, 25, "armor", 2);
      battle.squads.push(tank(0, 6, -4, 30, "armor", 2));
      Object.assign(battle.squads[4].men[0], { x: 4, z: 30, hp: 60, hit: 999 });
      battle.squads[5].men[0].hp = 60;
      for (const squad of battle.squads)
        for (const man of squad.men) man.cool = 999;
      battle.supply.teams[0].fuel = 12;
      await storeMatch(
        "manual",
        snapshot(battle, {
          x: 0,
          z: 9.5,
          yaw: 0,
          zoom: 21,
          selected: [4],
          fog: new Uint8Array(96 ** 2),
        }),
      );
    });
    await page.reload();
    await page.tap("#manual");
    const repair = page.locator("#repair");
    const expectDetail = (text) =>
      page.waitForFunction(
        (text) => document.querySelector("#repair small")?.textContent === text,
        text,
      );
    await expectDetail("12 топлива");
    assert((await repair.getAttribute("aria-label")).includes("12 топлива"));
    const bounds = await repair.boundingBox();
    const reverse = await page.locator("#reverse").boundingBox();
    assert(
      bounds &&
        reverse &&
        bounds.x >= reverse.x + reverse.width &&
        bounds.x + bounds.width <= width &&
        bounds.y >= 0,
    );
    await repair.tap();
    await expectDetail("ремонт");
    assert((await repair.textContent()).includes("Прервать"));
    await page.waitForFunction(() => {
      const card = document.querySelector("#s4").getBoundingClientRect();
      const rail = document.querySelector("#cards").getBoundingClientRect();
      return card.left >= rail.left - 1 && card.right <= rail.right + 1;
    });
    await page.screenshot({
      path: `reports/repair117-${Number(wk)}-${width}-active.png`,
    });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const active = await page.evaluate(
      async () =>
        (await (await import("/src/save.ts")).readMatch("manual")).state,
    );
    assert(active.squads[4].vehicle.repair);
    assert(
      Math.abs(active.supply.teams[0].fuel - active.time * 0.28) < 1e-6,
      "Fuel charged once, accounting for sector income",
    );
    await page.reload();
    await page.tap("#manual");
    await expectDetail("ремонт");
    await repair.tap();
    await expectDetail("Нет топлива");
    assert(
      (await repair.getAttribute("aria-label")).includes("Не хватает топлива"),
    );
    await repair.tap();
    await page.waitForFunction(
      () =>
        document.querySelector("#hint").textContent === "Не хватает топлива" &&
        !document.querySelector("#hint").hidden,
    );
    await page.screenshot({
      path: `reports/repair117-${Number(wk)}-${width}-fuel.png`,
    });
    await page.tap("#s5");
    await expectDetail("К базе");
    await repair.tap();
    await page.waitForFunction(
      () =>
        document.querySelector("#hint").textContent ===
          "Нужна база или связанный сектор" &&
        !document.querySelector("#hint").hidden,
    );
    await page.tap("#s6");
    await expectDetail("Не нужен");
    await repair.tap();
    await page.waitForFunction(
      () =>
        document.querySelector("#hint").textContent === "Ремонт не требуется" &&
        !document.querySelector("#hint").hidden,
    );
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const stopped = await page.evaluate(
      async () =>
        (await (await import("/src/save.ts")).readMatch("manual")).state,
    );
    assert(!stopped.squads[4].vehicle.repair);
    assert(!stopped.squads[5].vehicle.repair);
    assert(!stopped.squads[6].vehicle.repair);
    assert(
      Math.abs(stopped.supply.teams[0].fuel - stopped.time * 0.28) < 1e-6,
      "Cancellation and rejected requests do not charge fuel",
    );
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        engine: browser.browserType().name(),
        width,
        height,
        repairStates: 5,
        chargedFuel: 12,
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
