import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

// Real headquarters UI; no injected units or modified resource balances.
const before = process.argv.includes("--before");
const server = await createServer({
  server: { host: "127.0.0.1", port: 5329, hmr: false },
  logLevel: "error",
});
await server.listen();
let browser;
const rows = [];
try {
  browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  await mkdir("reports", { recursive: true });
  for (const [world, side, width, height] of [
    ["farmland", "2", 390, 844],
    ["railway", "1", 568, 320],
    ["railway", "0", 740, 360],
    ["crossing", "0", 960, 540],
    ...(!before
      ? [
          ["forest", "2", 320, 568],
          ["valley", "1", 844, 390],
        ]
      : []),
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    page.setDefaultTimeout(45000);
    const errors = [];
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
    await page.selectOption("#side", { index: Number(side) });
    await page.selectOption("#mode", { index: 2 });
    await page.selectOption("#mapSelect", world);
    await page.tap("#new");
    await page.tap("#openHQ");
    await page
      .locator("#jumps")
      .evaluate(
        (e) => (e.parentElement.scrollTop = e.parentElement.scrollHeight),
      );
    const layout = await page.evaluate(() => {
      const panel = document.getElementById("hq"),
        nav = document.getElementById("jumps");
      const box = (e) => {
        const r = e.getBoundingClientRect();
        return {
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          width: r.width,
          height: r.height,
        };
      };
      return {
        panel: box(panel),
        clientWidth: panel.clientWidth,
        scrollWidth: panel.scrollWidth,
        scrollLeft: panel.scrollLeft,
        nav: box(nav),
        buttons: [...nav.children].map((e) => ({
          id: e.id,
          label: e.textContent,
          ...box(e),
          clientWidth: e.clientWidth,
          scrollWidth: e.scrollWidth,
        })),
      };
    });
    const prefix = `reports/hq-navigation-${before ? "before" : "after"}-${world}-${width}`;
    await page.screenshot({ path: prefix + ".png" });
    const productionOverflows = await page
      .locator("#orders button:not([hidden])")
      .evaluateAll((items) =>
        items.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.id),
      );
    rows.push({
      world,
      side,
      width,
      height,
      layout,
      productionOverflows,
      errors,
    });
    console.log(JSON.stringify(rows.at(-1)));
    if (!before) {
      assert.deepEqual(
        productionOverflows,
        [],
        "Подписи производства выходят за кнопки",
      );
      assert(
        layout.scrollWidth <= layout.clientWidth + 1,
        "Штаб прокручивается по горизонтали",
      );
      for (const button of layout.buttons) {
        assert(
          button.width >= 46 && button.height >= 46,
          "Малая цель касания: " + button.label,
        );
        assert(
          button.left >= layout.panel.left &&
            button.right <= layout.panel.right,
          "Сектор за границей штаба: " + button.label,
        );
        assert(
          button.scrollWidth <= button.clientWidth + 1,
          "Подпись выходит за кнопку: " + button.label,
        );
        await page.locator("#" + button.id).scrollIntoViewIfNeeded();
        await page.tap("#" + button.id);
        await page.waitForSelector("#hq", { state: "hidden" });
        const camera = await page.evaluate(
          async ({ world, side, id }) => {
            const { focus } = await import("/src/view.ts");
            const { createSupply, basesOf } = await import("/src/supply.ts");
            const supply = createSupply(world),
              index = Number(id.slice(3));
            const expected =
              index === supply.nodes.length
                ? basesOf(supply)[side === "1" ? 1 : 0]
                : supply.nodes[index];
            return {
              x: focus.x,
              z: focus.z,
              expected: { x: expected.x, z: expected.z },
            };
          },
          { world, side, id: button.id },
        );
        assert(
          Math.abs(camera.x - camera.expected.x) < 0.01 &&
            Math.abs(camera.z - camera.expected.z) < 0.01,
          "Камера перешла к неверному сектору",
        );
        await page.tap("#openHQ");
      }
      await page.setViewportSize({ width: height, height: width });
      const rotated = await page
        .locator("#hq")
        .evaluate((e) => ({ client: e.clientWidth, scroll: e.scrollWidth }));
      assert(
        rotated.scroll <= rotated.client + 1,
        "Переполнение после вращения: " + JSON.stringify(rotated),
      );
      await page.setViewportSize({ width, height });
      await page.tap("#closeHQ");
      await page.waitForSelector("#hq", { state: "hidden" });
      assert.deepEqual(errors, []);
    }
    await page.close();
  }
  await writeFile(
    `reports/hq-navigation-${before ? "before" : "after"}.json`,
    JSON.stringify(rows, null, 2),
  );
} finally {
  await browser?.close();
  await server.close();
}
