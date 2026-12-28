import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const dev = process.argv.includes("--dev"),
  server = dev
    ? await createServer({
        server: { host: "127.0.0.1", port: 5193, hmr: false },
        logLevel: "error",
      })
    : undefined;
if (server) await server.listen();
const wk = process.argv.includes("--webkit"),
  probe = process.argv.includes("--probe"),
  b = wk
    ? await webkit.launch()
    : await chromium.launch({
        executablePath: "/usr/bin/chromium",
        args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
      });
try {
  const p = await b.newPage({
      viewport: { width: 960, height: 540 },
      hasTouch: true,
      isMobile: true,
    }),
    errors = [];
  p.setDefaultTimeout(60000);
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
  const appUrl = new URL(
    server?.resolvedUrls.local[0] ??
      process.env.GAME_URL ??
      "http://localhost:3004",
  );
  appUrl.searchParams.set("profile", "1");
  await p.goto(appUrl.href);
  await p.waitForSelector("#boot", { state: "detached" });
  await p.tap("#new");
  await p.tap("#pause");
  await p.waitForTimeout(350);
  const save = async () => {
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return p.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result,
              q = db
                .transaction("matches")
                .objectStore("matches")
                .get("manual");
            q.onsuccess = () => {
              db.close();
              resolve(q.result);
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  };
  await p.evaluate(() => {
    window.drawCalls = 0;
    const gl = document.querySelector("canvas").getContext("webgl2");
    for (const name of [
      "drawArrays",
      "drawElements",
      "drawArraysInstanced",
      "drawElementsInstanced",
    ]) {
      const run = gl[name].bind(gl);
      gl[name] = (...args) => {
        window.drawCalls++;
        return run(...args);
      };
    }
  });
  const before = await save();
  await p.evaluate(
    () => (document.querySelector("#hud").style.visibility = "hidden"),
  );
  const first = await p.screenshot();
  await p.keyboard.press("e");
  await p.waitForTimeout(400);
  const turned = await p.screenshot({
    path: `${process.env.REPORT_PREFIX ?? "reports/pauseCamera"}-${Number(wk)}.png`,
  });
  await p.evaluate(
    () => (document.querySelector("#hud").style.visibility = ""),
  );
  const after = await save();
  assert.equal(after.state.time, before.state.time);
  assert.deepEqual(
    after.state,
    before.state,
    "Камера на паузе не меняет состояние боя",
  );
  assert(Math.abs(after.view.yaw - before.view.yaw - 0.15) < 1e-8);
  const changed = !first.equals(turned);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      changed,
      seconds: after.state.time,
      yawBefore: before.view.yaw,
      yawAfter: after.view.yaw,
      errors,
    }),
  );
  if (!probe) assert(changed, "Поворот на паузе должен обновить изображение");
  const calls = await p.evaluate(() => window.drawCalls);
  await p.waitForTimeout(300);
  assert.equal(
    await p.evaluate(() => window.drawCalls),
    calls,
    "После остановки камеры пауза снова не рисует кадры",
  );
  await p.keyboard.press("q");
  await p.waitForTimeout(350);
  const back = await save();
  assert.equal(back.state.time, before.state.time);
  assert(Math.abs(back.view.yaw - before.view.yaw) < 1e-8);
  await p.evaluate(
    () => (document.querySelector("#hud").style.visibility = "hidden"),
  );
  const gestureBefore = await p.screenshot();
  if (!wk) {
    const cdp = await p.context().newCDPSession(p);
    const touch = (type, points) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id })),
      });
    await touch("touchStart", [
      [40, 300],
      [220, 300],
    ]);
    await touch("touchMove", [
      [30, 280],
      [230, 330],
    ]);
    await touch("touchEnd", []);
    await cdp.detach();
  } else {
    await p.mouse.move(80, 300);
    await p.mouse.down();
    await p.mouse.move(140, 310, { steps: 4 });
    await p.mouse.up();
  }
  await p.waitForTimeout(500);
  const gestured = await p.screenshot();
  if (!probe)
    assert(
      !gestureBefore.equals(gestured),
      "Жест камеры на паузе обновляет изображение",
    );
  await p.evaluate(
    () => (document.querySelector("#hud").style.visibility = ""),
  );
  const moved = await save();
  assert.equal(moved.state.time, before.state.time);
  assert.deepEqual(
    moved.state,
    before.state,
    "Жест камеры на паузе не меняет состояние боя",
  );
  assert(
    Math.abs(moved.view.zoom - back.view.zoom) > 0.1 ||
      Math.hypot(moved.view.x - back.view.x, moved.view.z - back.view.z) > 0.1,
  );
  console.log(
    JSON.stringify({
      gesture: wk ? "mousePan" : "emulatedTwoFinger",
      seconds: moved.state.time,
      focus: [moved.view.x, moved.view.z],
      zoom: moved.view.zoom,
    }),
  );
  await p.tap("#resume");
  await p.waitForFunction(
    (t) => window.frameCosts.at(-1)?.[5] > t,
    before.state.time,
  );
  await p.tap("#pause");
  const resumed = await save();
  assert(resumed.state.time > before.state.time);
  console.log(JSON.stringify({ resumed: true, seconds: resumed.state.time }));
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  await server?.close();
}
