import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const server = await createServer({
  server: { host: "127.0.0.1", port: 5194, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 } });
  await page.route("**/cutaway-work.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<body></body>",
    }),
  );
  await page.goto(server.resolvedUrls.local[0] + "cutaway-work.html");
  const results = await page.evaluate(async () => {
    const view = await import("/src/view.ts");
    const { terrain } = await import("/src/terrain.ts");
    const { createMap } = await import("/src/maps.ts");
    const { worlds } = await import("/src/worlds.ts");
    const { Box3 } = await import("/tests/terrainHarness.js");
    const blocks = createMap("railway");
    view.configureWorld(worlds.railway);
    terrain(blocks);
    const house = blocks.find((block) => block.kind === "house");
    const containsPoint = Box3.prototype.containsPoint;
    let checks = 0;
    Box3.prototype.containsPoint = function (point) {
      checks++;
      return containsPoint.call(this, point);
    };
    try {
      const cutaway = view.landscape.userData.cutaway;
      const sweep = (distance) => {
        view.focus.set(house.x, 0, house.z);
        view.adjust(-view.yaw, distance / view.zoom);
        let changes = 0;
        checks = 0;
        const start = performance.now();
        for (let i = 0; i < 720; i++) {
          view.adjust(Math.PI / 360);
          if (cutaway()) changes++;
        }
        return {
          distance,
          checks,
          changes,
          milliseconds: performance.now() - start,
        };
      };
      return [sweep(46), sweep(18), sweep(46), sweep(18)];
    } finally {
      Box3.prototype.containsPoint = containsPoint;
    }
  });
  assert(results[1].changes > 0);
  assert(results[2].changes === 1);
  console.log(JSON.stringify(results));
} finally {
  await browser.close();
  await server.close();
}
