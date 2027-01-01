import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const before = process.argv.includes("--before"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5343, hmr: false },
    logLevel: "error",
  });
await server.listen();
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
try {
  await mkdir("reports", { recursive: true });
  for (const [army, width, height] of before
    ? [[2, 320, 568]]
    : [
        [2, 320, 568],
        [1, 390, 844],
        [0, 568, 320],
        [2, 740, 360],
      ]) {
    if (process.argv.includes("--wide") && width < 568) continue;
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(45000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() =>
      localStorage.setItem(
        "rubezh.preferences.v1",
        JSON.stringify({ quality: 0, muted: true }),
      ),
    );
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForSelector("#boot", { state: "detached" });
    const load = async (stage) => {
      const data = await p.evaluate(
        async ({ army, stage }) => {
          const { orderReasonsScene } =
              await import("/tests/orderReasonsScene.ts"),
            { snapshot, storeMatch } = await import("/src/save.ts");
          const f = orderReasonsScene(army, stage);
          await storeMatch("manual", snapshot(f.g, f.view));
          return { ...f.expected, team: f.t, men: f.g.supply.teams[f.t].men };
        },
        { army, stage },
      );
      await p.reload();
      await p.tap("#manual");
      await p.tap("#openHQ");
      return data;
    };
    const save = async () => {
      await p.tap("#closeHQ");
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      return p.evaluate(async () => {
        const { readMatch } = await import("/src/save.ts");
        return await readMatch("manual");
      });
    };
    const centre = async (selector) =>
      p
        .locator(selector)
        .evaluate((e) => e.scrollIntoView({ block: "center" }));
    const expected = await load("missing");
    await p.tap("#facility-support");
    await centre("#buy-mortar");
    const unit = await p.locator("#buy-mortar").textContent(),
      title = await p.locator("#buy-mortar").getAttribute("title");
    await p.screenshot({
      path: `reports/order-reasons-${before ? "before" : "after"}-${width}.png`,
    });
    let functional;
    if (!before) {
      assert(unit.includes(expected.unit));
      assert.equal(
        await p.locator("#buy-mortar").getAttribute("data-unavailable"),
        "true",
      );
      assert.equal(
        await p.locator("#buildingReason").textContent(),
        expected.building,
      );
      assert.match(
        await p.locator("#buy-mortar .orderPrice").textContent(),
        /140 рез.*14 с/,
      );
      const layout = await p.locator("#orders").evaluate((e) => ({
        width: e.clientWidth,
        scrollWidth: e.scrollWidth,
        minTouch: Math.min(
          ...[...e.querySelectorAll("button")]
            .filter((b) => !b.hidden)
            .map((b) => b.getBoundingClientRect().height),
        ),
        reason: document
          .querySelector("#buy-mortar .orderReason")
          .getBoundingClientRect()
          .toJSON(),
        header: document
          .querySelector("#hq .head")
          .getBoundingClientRect()
          .toJSON(),
        notice: document.querySelector("#why").getBoundingClientRect().toJSON(),
      }));
      assert(layout.scrollWidth <= layout.width);
      assert(layout.minTouch >= 44);
      assert(
        layout.reason.top >= layout.header.bottom &&
          layout.reason.bottom <= layout.notice.top,
        JSON.stringify(layout),
      );
      await p.tap("#buy-mortar");
      assert.equal(await p.locator("#why").textContent(), expected.unit);
      const blocked = await save();
      assert.equal(blocked.state.supply.teams[expected.team].men, expected.men);
      assert(
        !blocked.state.base.facilities.some(
          (f) => f.team === expected.team && f.queue,
        ),
      );
      const resources = await load("resources");
      await p.tap("#facility-support");
      assert.equal(
        await p.locator("#buildingReason").textContent(),
        resources.building,
      );
      await p.tap("#facility-barracks");
      await centre("#buy-infantry");
      assert.equal(
        await p.locator("#buy-infantry .orderReason").textContent(),
        resources.unit,
      );
      assert.equal(resources.unit, "Не хватает резервов");
      await p.tap("#buy-infantry");
      assert.equal(await p.locator("#why").textContent(), resources.unit);
      const population = await load("population");
      await p.tap("#facility-barracks");
      await centre("#buy-infantry");
      assert.equal(
        await p.locator("#buy-infantry .orderReason").textContent(),
        "Лимит армии",
      );
      assert.equal(population.unit, "Лимит армии");
      await p.tap("#buy-infantry");
      const capped = await save();
      assert(capped.state.supply.teams[population.team].men >= population.men);
      assert(
        !capped.state.base.facilities.find(
          (f) => f.team === population.team && f.kind === "barracks",
        ).queue,
      );
      const ready = await load("ready");
      await p.tap("#facility-barracks");
      await centre("#buy-infantry");
      assert.equal(ready.unit, "");
      assert.equal(
        await p.locator("#buy-infantry").getAttribute("data-unavailable"),
        "false",
      );
      assert.equal(
        await p.locator("#buy-infantry .orderReason").isVisible(),
        false,
      );
      const button = p.locator("#buy-infantry");
      await button.evaluate((e) => (e.dataset.focusProbe = "kept"));
      await button.focus();
      await p.waitForTimeout(500);
      assert(
        await button.evaluate(
          (e) =>
            document.activeElement === e && e.dataset.focusProbe === "kept",
        ),
      );
      await button.tap();
      await p.waitForFunction(() =>
        document
          .querySelector("#buy-infantry .orderReason")
          .textContent.includes("очередь занята"),
      );
      await button.tap();
      const paid = await save();
      const queue = paid.state.base.facilities.find(
        (f) => f.team === ready.team && f.kind === "barracks",
      ).queue;
      assert.equal(queue.unit, "infantry");
      assert.equal(queue.men, 115);
      assert(paid.state.supply.teams[ready.team].men >= ready.men - 115);
      assert.equal(
        paid.state.base.facilities.filter(
          (f) => f.team === ready.team && f.queue,
        ).length,
        1,
      );
      await p.tap("#manual");
      await p.tap("#openHQ");
      await p.tap("#facility-barracks");
      await centre("#buy-infantry");
      await p.waitForFunction(() =>
        document
          .querySelector("#buy-infantry .orderReason")
          .textContent.includes("очередь занята"),
      );
      functional = {
        layout,
        missingBuilding: true,
        missingTier: true,
        noResources: true,
        population: true,
        ready: true,
        stableFocus: true,
        busy: true,
        rejectedNoPayment: true,
        paid: 115,
        singleQueue: true,
        saveLoad: true,
      };
    }
    rows.push({
      army,
      width,
      height,
      expected,
      unit,
      title,
      visibleReason: unit.includes(expected.unit),
      functional,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/order-reasons${before ? "-before" : process.argv.includes("--wide") ? "-wide" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await b.close();
  await server.close();
}
