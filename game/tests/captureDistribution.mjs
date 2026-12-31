import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const server = await createServer({
  server: { host: "127.0.0.1", port: 5338, hmr: false },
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
  for (const [id, width, height] of process.argv.includes("--pilot")
    ? [["frontier", 740, 360]]
    : [
        ["frontier", 740, 360],
        ["district", 390, 844],
        ["frontier", 320, 568],
        ["district", 960, 540],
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
    await p.selectOption("#side", { index: 2 });
    await p.selectOption("#mode", { index: 2 });
    await p.selectOption("#mapSelect", id);
    await p.tap("#new");
    await p.tap("#openHQ");
    assert.equal(await p.locator("#jumps button").count(), 26);
    await p.locator("#go-24").scrollIntoViewIfNeeded();
    const size = await p
      .locator("#go-24")
      .evaluate((b) => ({
        height: b.getBoundingClientRect().height,
        overflow: b.scrollWidth > b.clientWidth + 1,
      }));
    assert(size.height >= 44 && !size.overflow);
    await p.screenshot({
      path: `reports/capture-distribution-${id}-${width}-hq.png`,
    });
    await p.tap("#go-24");
    await p.waitForSelector("#hq", { state: "hidden" });
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.getElementById("save").textContent === "Сохранено",
    );
    const data = await p.evaluate(async () => {
      const d = await (await import("/src/save.ts")).readMatch("manual");
      return {
        count: d.state.supply.nodes.length,
        last: d.state.supply.nodes[24],
        view: { x: d.view.x, z: d.view.z },
        links: d.state.supply.layout.links.length,
      };
    });
    assert.equal(data.count, 25);
    assert(
      Math.hypot(data.view.x - data.last.x, data.view.z - data.last.z) < 0.1,
    );
    await p.reload();
    await p.tap("#manual");
    await p.tap("#openHQ");
    assert.equal(await p.locator("#jumps button").count(), 26);
    await p.tap("#closeHQ");
    await p.evaluate(async (id) => {
      const { oldCaptureSave } =
          await import("/tests/captureDistributionFixture.ts"),
        { storeMatch } = await import("/src/save.ts");
      await storeMatch("manual", oldCaptureSave(id));
    }, id);
    await p.tap("#pause");
    await p.tap("#manual");
    await p.waitForFunction(
      () => document.querySelectorAll("#jumps button").length === 10,
    );
    await p.tap("#openHQ");
    assert.equal(await p.locator("#jumps button").count(), 10);
    assert((await p.locator("#go-8").textContent()).includes("Северный парк"));
    await p.tap("#closeHQ");
    await p.screenshot({
      path: `reports/capture-distribution-${id}-${width}-legacy.png`,
    });
    assert.deepEqual(errors, []);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    rows.push({
      id,
      width,
      height,
      count: 25,
      jumpButtons: 26,
      lastPointNavigation: true,
      saveLoad: true,
      legacyNineLoad: true,
      legacyJumpButtons: 10,
      lastButton: size,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/capture-distribution-browser${process.argv.includes("--pilot") ? "-pilot" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser.close();
  await server.close();
}
