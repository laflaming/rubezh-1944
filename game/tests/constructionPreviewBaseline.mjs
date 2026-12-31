import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
const before = process.argv.includes("--before"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5340, hmr: false },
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
  for (const [width, height] of before ? [[740, 360]] : [[740, 360]]) {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(60000);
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
    const f = await p.evaluate(async () => {
      const { engineerScene } = await import("/tests/engineerScene.ts"),
        { snapshot, storeMatch } = await import("/src/save.ts");
      const f = engineerScene();
      Object.assign(f.bank, { men: 480, ammo: 180, fuel: 150 });
      f.g.supply.nodes[0].x = -8;
      f.g.supply.nodes[0].z = f.point.z;
      await storeMatch("manual", snapshot(f.g, f.view));
      return f.point;
    });
    await p.reload();
    await p.tap("#manual");
    await p.tap("#engineerTools");
    await p.tap("#engineer-tab-mines");
    await p.tap("#tool-atMine");
    const at = await p.evaluate(async (p) => {
      const { camera } = await import("/src/view.ts"),
        { height } = await import("/src/map.ts");
      const q = camera.position
        .clone()
        .set(p.x, height(p.x, p.z), p.z)
        .project(camera);
      return {
        x: ((q.x + 1) * innerWidth) / 2,
        y: ((1 - q.y) * innerHeight) / 2,
      };
    }, f);
    await p.mouse.move(at.x, at.y);
    await p.mouse.down();
    await p.waitForTimeout(450);
    await p.screenshot({
      path: `reports/construction-preview-${before ? "before" : "after"}-${width}.png`,
    });
    rows.push({
      width,
      height,
      preview: await p.locator("#constructionPreview").count(),
      errors,
    });
    await p.mouse.up();
    await p.close();
  }
  await writeFile(
    `reports/construction-preview${before ? "-before" : ""}.json`,
    JSON.stringify(rows, null, 2),
  );
  console.log(JSON.stringify(rows));
} finally {
  await b.close();
  await server.close();
}
