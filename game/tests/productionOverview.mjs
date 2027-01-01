import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const legacy = process.argv.includes("--legacy");
const before = process.argv.includes("--before"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5342, hmr: false },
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
  for (const [army, width, height] of before || legacy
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
    const count = await p.evaluate(
      async ({ army, legacy }) => {
        const { productionOverviewScene } =
            await import("/tests/productionOverviewScene.ts"),
          { snapshot, storeMatch } = await import("/src/save.ts");
        const f = productionOverviewScene(army, true);
        if (legacy) {
          f.g.base = undefined;
          const bank = f.g.supply.teams[f.t];
          bank.men = 480;
          const { request } = await import("/src/supply.ts");
          const reason = request(f.g, f.t, "engineer");
          if (reason) throw Error(reason);
          bank.queue.due += 60;
        }
        await storeMatch("manual", snapshot(f.g, f.view));
        return legacy
          ? 1
          : f.g.base.facilities.filter((b) => b.team === f.t && b.queue).length;
      },
      { army, legacy },
    );
    await p.reload();
    await p.tap("#manual");
    await p.tap("#openHQ");
    await p.waitForTimeout(100);
    const queue = await p.locator("#queue").textContent();
    await p.screenshot({
      path: `reports/production-overview-${before ? "before" : legacy ? "legacy" : "after"}-${width}.png`,
    });
    let functional;
    if (legacy) {
      assert.equal(await p.locator("#queue [data-queue]").count(), 1);
      assert.equal(await p.locator("#queue button").count(), 0);
      assert.equal(await p.locator("#queue progress").count(), 1);
      await p.tap("#closeHQ");
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      await p.tap("#manual");
      await p.tap("#openHQ");
      await p.waitForFunction(
        () => document.querySelectorAll("#queue [data-queue]").length === 1,
      );
      functional = { legacy: true, saveLoad: true };
    }
    if (!before && !legacy) {
      assert.equal(await p.locator("#queue [data-queue]").count(), 4);
      const layout = await p.locator("#queue").evaluate((e) => ({
        width: e.clientWidth,
        scrollWidth: e.scrollWidth,
        minTouch: Math.min(
          ...[...e.querySelectorAll("button")].map(
            (b) => b.getBoundingClientRect().height,
          ),
        ),
        times: [...e.querySelectorAll(".queueTime")].map((t) => ({
          text: t.textContent,
          width: t.clientWidth,
          scroll: t.scrollWidth,
        })),
      }));
      assert(layout.scrollWidth <= layout.width);
      assert(layout.minTouch >= 44);
      assert(layout.times.every((t) => t.width >= t.scroll));
      const motor = p
        .locator("#queue [data-queue]")
        .filter({ hasText: "Бронеавтомобиль" });
      await motor.tap();
      await p.waitForFunction(
        () =>
          document
            .getElementById("facility-motor")
            .getAttribute("aria-pressed") === "true",
      );
      await p.locator("#cancel-production").scrollIntoViewIfNeeded();
      await p.tap("#cancel-production");
      await p.waitForFunction(
        () => document.querySelectorAll("#queue [data-queue]").length === 3,
      );
      await p.locator("#buy-scout").scrollIntoViewIfNeeded();
      await p.tap("#buy-scout");
      await p.waitForFunction(
        () => document.querySelectorAll("#queue [data-queue]").length === 4,
      );
      const hq = p.locator("#queue [data-queue]").first();
      await hq.evaluate((e) => (e.dataset.focusProbe = "kept"));
      await hq.focus();
      await p.waitForTimeout(1100);
      assert.equal(await hq.getAttribute("data-focus-probe"), "kept");
      assert(await hq.evaluate((e) => document.activeElement === e));
      const progress = await motor.locator("progress").evaluate((e) => e.value);
      assert(progress > 0 && progress < 100);
      await p.keyboard.press("Enter");
      await p.waitForFunction(
        () =>
          document
            .getElementById("facility-hq")
            .getAttribute("aria-pressed") === "true",
      );
      await p.locator("#hq").evaluate((e) => (e.scrollTop = 0));
      await p.screenshot({
        path: `reports/production-overview-after-${width}.png`,
      });
      await p.tap("#closeHQ");
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      const saved = await p.evaluate(async () => {
        const { readMatch } = await import("/src/save.ts");
        return await readMatch("manual");
      });
      const own = saved.state.base.facilities.filter(
        (f) => f.team === saved.state.player && f.queue,
      );
      assert.equal(own.length, 4);
      const scout = own.find((f) => f.kind === "motor").queue;
      assert.equal(scout.unit, "scout");
      assert.equal(scout.men, 85);
      assert.equal(scout.fuel, 20);
      await p.tap("#manual");
      await p.tap("#openHQ");
      await p.waitForFunction(
        () => document.querySelectorAll("#queue [data-queue]").length === 4,
      );
      functional = {
        layout,
        navigated: true,
        cancelled: true,
        reordered: true,
        stableFocus: true,
        keyboard: true,
        actualProgress: progress,
        price: { men: 85, fuel: 20 },
        saveLoad: true,
      };
    }
    rows.push({
      army,
      width,
      height,
      actualQueues: count,
      queueText: queue,
      cards: await p.locator("#queue [data-queue]").count(),
      functional,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    await p.close();
  }
  await writeFile(
    `reports/production-overview${before ? "-before" : legacy ? "-legacy" : process.argv.includes("--wide") ? "-wide" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await b.close();
  await server.close();
}
