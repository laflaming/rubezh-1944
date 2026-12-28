import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
const url = process.env.GAME_URL ?? "http://localhost:3000";
const errors = [];
const setup = async (denied = false) => {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    hasTouch: true,
    isMobile: true,
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(40000);
  await p.addInitScript((denied) => {
    window.audioStarts = 0;
    window.audioResumes = 0;
    const NativeAudio = window.AudioContext;
    window.AudioContext = class extends NativeAudio {
      constructor(...args) {
        super(...args);
        window.audioStarts++;
      }
      resume() { window.audioResumes++; return super.resume(); }
    };
    if (denied)
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("Storage blocked", "SecurityError");
        },
      });
  }, denied);
  await p.goto(url);
  await p.waitForSelector("#new");
  return p;
};
const quality = (p) => p.locator("#quality").evaluate((e) => e.selectedIndex);
try {
  const p = await setup();
  assert.equal(await quality(p), 1);
  await p.selectOption("#quality", { index: 0 });
  await p.tap("#mute");
  await p.reload();
  await p.waitForSelector("#new");
  assert.equal(await quality(p), 0);
  assert.equal(await p.innerText("#mute"), "Без звука");
  assert.equal(await p.locator("html").getAttribute("lang"), "ru");
  assert(
    (await p
      .locator("canvas")
      .first()
      .evaluate((e) => e.width)) < 500,
  );
  await p.tap("#new");
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => window.audioStarts), 0);
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save").textContent === "Сохранено",
  );
  // Global preferences override neither the saved battle nor its simulation.
  await p.selectOption("#quality", { index: 3 });
  await p.tap("#mute");
  await p.reload();
  await p.waitForSelector("#manual:not([hidden])");
  assert.equal(await quality(p), 3);
  assert.equal(await p.innerText("#mute"), "Звук вкл.");
  assert(
    (await p
      .locator("canvas")
      .first()
      .evaluate((e) => e.width)) > 740,
  );
  await p.tap("#manual");
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => window.audioStarts), 1);
  await p.tap("#pause");
  assert.equal(await quality(p), 3);
  await p.selectOption("#quality", { index: 1 });
  await p.tap("#mute");
  await p.reload();
  await p.waitForSelector("#new");
  assert.equal(await quality(p), 1);
  assert.equal(await p.innerText("#mute"), "Без звука");
  await p.screenshot({ path: `reports/preferences53-${Number(wk)}.png` });
  await p.evaluate(() =>
    localStorage.setItem("rubezh.preferences.v1", "broken"),
  );
  await p.reload();
  await p.waitForSelector("#new");
  assert.equal(await quality(p), 1);
  assert.equal(await p.innerText("#mute"), "Звук вкл.");
  await p.close();
  const denied = await setup(true);
  await denied.selectOption("#quality", { index: 0 });
  await denied.tap("#mute");
  assert.equal(await quality(denied), 0);
  assert.equal(await denied.innerText("#mute"), "Без звука");
  await denied.tap("#new");
  await denied.tap("#pause");
  assert.equal(await quality(denied), 0);
  assert.equal(await denied.evaluate(() => window.audioResumes), 0);
  await denied.reload();
  await denied.waitForSelector("#new");
  assert.equal(await quality(denied), 1);
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "preferences reload, actual render size, audio startup, battle load and denied storage passed",
  );
} finally {
  await b.close();
}
