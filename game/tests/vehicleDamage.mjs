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
      battle.next = 999;
      for (const squad of battle.squads)
        for (const man of squad.men) man.cool = 999;
      Object.assign(battle.squads[4].vehicle, {
        tracks: true,
        engine: true,
        gun: true,
      });
      battle.squads[4].men[0].hp = 80;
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
    const card = page.locator("#s4");
    await page.waitForFunction(
      () =>
        document.querySelector("#s4 .faults")?.textContent ===
        "Ходовая · Мотор · Орудие",
    );
    assert((await card.textContent()).includes("80%"));
    const bounds = await card.boundingBox();
    assert(
      bounds &&
        bounds.x >= 0 &&
        bounds.y >= 0 &&
        bounds.x + bounds.width <= width,
    );
    await page.screenshot({
      path: `reports/damage116-${Number(wk)}-${width}.png`,
    });
    await page.tap("#pause");
    await page.tap("#save");
    await page.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    await page.reload();
    await page.tap("#manual");
    await page.waitForFunction(
      () =>
        document.querySelector("#s4 .faults")?.textContent ===
        "Ходовая · Мотор · Орудие",
    );
    assert((await page.locator("#s4").textContent()).includes("80%"));
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        engine: browser.browserType().name(),
        width,
        height,
        faults: 3,
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
