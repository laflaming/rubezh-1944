import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const wk = process.argv.includes("--webkit");
const server = await createServer({
  server: { host: "127.0.0.1", port: wk ? 5317 : 5316, hmr: false },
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
  for (const [world, team, width, height] of [
    ["farmland", 0, 740, 360],
    ["railway", 1, 390, 844],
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
    await page.evaluate(
      async ({ world, team }) => {
        const { fixture, cutBoth } =
          await import("/tests/repairSupplyFixture.ts");
        const { request } = await import("/src/supply.ts");
        const { snapshot, storeMatch } = await import("/src/save.ts");
        const { worlds } = await import("/src/worlds.ts");
        const f = fixture(world, team);
        if (request(f.g, team, "repair", f.car))
          throw new Error("Ремонт не начался");
        cutBoth(f);
        await storeMatch(
          "manual",
          snapshot(f.g, {
            x: 0,
            z: 0,
            yaw: 0,
            zoom: 30,
            selected: [f.car.id],
            fog: new Uint8Array(worlds[world].fog ** 2),
          }),
        );
      },
      { world, team },
    );
    await page.reload();
    await page.tap("#manual");
    const id = 4 + team;
    await page.waitForFunction(
      () => document.querySelector("#repair small")?.textContent === "К базе",
    );
    await page.waitForFunction(
      (id) =>
        document.querySelector(`#s${id} .faults`)?.textContent ===
        "Ходовая · Мотор · Орудие",
      id,
    );
    await page.tap("#repair");
    await page.waitForFunction(
      () =>
        document.querySelector("#hint").textContent ===
          "Нужна база или связанный сектор" &&
        !document.querySelector("#hint").hidden,
    );
    await page.screenshot({
      path: `reports/frontline118-${Number(wk)}-${world}-cut.png`,
    });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const cut = await page.evaluate(async (id) => {
      const data = await (await import("/src/save.ts")).readMatch("manual");
      return {
        hp: data.state.squads[id].men[0].hp,
        repairing: data.state.squads[id].vehicle.repair,
      };
    }, id);
    assert(!cut.repairing);
    assert(cut.hp < 100);
    await page.evaluate(async () => {
      const { reconnect } = await import("/tests/repairSupplyFixture.ts");
      const { readMatch, restore, storeMatch, snapshot } =
        await import("/src/save.ts");
      const data = await readMatch("manual"),
        g = restore(data),
        team = g.player;
      const car = g.squads[4 + team],
        enemies = g.squads.filter((s) => s.team !== team && !s.vehicle);
      reconnect({ g, car, a: team ? 7 : 5, b: team ? 8 : 6, enemies });
      await storeMatch("manual", snapshot(g, data.view));
    });
    await page.reload();
    await page.tap("#manual");
    await page.waitForFunction(
      () =>
        document.querySelector("#repair small")?.textContent === "12 топлива",
    );
    assert(
      (await page.locator(`#s${id}`).textContent()).includes(
        Math.ceil(cut.hp) + "%",
      ),
    );
    await page.tap("#repair");
    await page.waitForFunction(
      () => document.querySelector("#repair small")?.textContent === "ремонт",
    );
    await page.screenshot({
      path: `reports/frontline118-${Number(wk)}-${world}-resume.png`,
    });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const repaired = await page.evaluate(async (id) => {
      const { readMatch, restore } = await import("/src/save.ts");
      const { advance } = await import("/tests/repairSupplyFixture.ts");
      const data = await readMatch("manual"),
        g = restore(data),
        car = g.squads[id];
      if (!car.vehicle.repair) throw new Error("Ремонт не сохранён");
      advance(g, () => !car.vehicle.repair, 600);
      return {
        hp: car.men[0].hp,
        faults: [car.vehicle.engine, car.vehicle.tracks, car.vehicle.gun],
      };
    }, id);
    assert.equal(repaired.hp, 100);
    assert.deepEqual(repaired.faults, [false, false, false]);
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        engine: browser.browserType().name(),
        width,
        height,
        world,
        team,
        repaired: 100,
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
