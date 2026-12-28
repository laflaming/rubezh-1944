import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit"),
  server = await createServer({
    server: { host: "127.0.0.1", port: 5199, hmr: false },
    logLevel: "error",
  });
await server.listen();
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/soviet-models.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<body style="margin:0"><p id="caption" style="position:fixed;z-index:5;bottom:0;left:25px;padding:8px 14px;background:#102019;color:white;font:16px Arial"></p></body>',
    }),
  );
  await p.goto(server.resolvedUrls.local[0] + "soviet-models.html");
  await p.evaluate(async () => {
    const v = await import("/src/view.ts"),
      t = await import("/src/terrain.ts"),
      { models } = await import("/src/models.ts"),
      { tank } = await import("/src/armor.ts"),
      { spec } = await import("/src/weapons.ts");
    v.resize(1, 1);
    v.focus.set(0, 0, 14);
    v.adjust(0, 24 / v.zoom);
    v.settleCamera();
    v.fogMap.image.data.fill(255);
    v.fogMap.needsUpdate = true;
    t.terrain([]);
    window.gallery = (kinds) => {
      const squads = kinds.map((kind, i) =>
        tank(0, i, i ? 5 : -5, 14, kind, 2),
      );
      for (const s of squads) s.men[0].angle = s.vehicle.turret = 0;
      models(squads, []);
      v.invalidate();
      v.draw();
      document.querySelector("#caption").textContent = kinds
        .map((k) => spec(2, k).name)
        .join(" · ");
      return v.renderer.getContext().getError();
    };
  });
  for (const [i, kinds] of [
    ["armor", "heavy"],
    ["destroyer", "light"],
    ["scout", "carrier"],
  ].entries()) {
    assert.equal(await p.evaluate((k) => window.gallery(k), kinds), 0);
    await p.screenshot({
      path: `reports/soviet69-models-${Number(wk)}-${i}.png`,
    });
  }
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "6 Soviet models rendered without WebGL error",
  );
} finally {
  await b.close();
  await server.close();
}
