import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit"),
  tag = process.argv.find((v) => v.startsWith("--tag="))?.slice(6) ?? "startup";
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(90000);
  await p.addInitScript(() => {
    const data = (window.startup = { bootMs: null, action: null });
    window.addEventListener(
      "game-ready",
      () => {
        data.bootMs = performance.now();
      },
      { once: true },
    );
    document.addEventListener(
      "click",
      (e) => {
        if (!["new", "manual"].includes(e.target?.id)) return;
        const start = performance.now();
        data.action = {
          id: e.target.id,
          start,
          handledMs: null,
          twoFramesMs: null,
          intervals: [],
          last: start,
        };
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            data.action.twoFramesMs = performance.now() - start;
          }),
        );
      },
      true,
    );
    document.addEventListener("click", (e) => {
      if (data.action && ["new", "manual"].includes(e.target?.id))
        data.action.handledMs = performance.now() - data.action.start;
    });
    const tick = () => {
      const a = data.action,
        t = performance.now();
      if (a && a.intervals.length < 300) {
        a.intervals.push(t - a.last);
        a.last = t;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const url = new URL(process.env.GAME_URL ?? "http://localhost:3000");
  url.searchParams.set("profile", "1");
  await p.goto(url.href);
  await p.waitForSelector("#boot", { state: "detached" });
  await p.selectOption("#quality", { index: 0 });
  await p.selectOption("#mode", { index: 2 });
  if (process.argv.includes("--muted")) await p.tap("#mute");
  if (process.argv.includes("--german"))
    await p.selectOption("#side", { index: 1 });
  const results = [];
  async function sample(selector, phase) {
    await p.evaluate(() => {
      window.frameCosts.length = 0;
    });
    await p.tap(selector);
    await p.waitForFunction(
      () =>
        window.frameCosts.length >= 120 &&
        window.startup.action.twoFramesMs != null,
    );
    const result = await p.evaluate(() => {
      const a = window.startup.action,
        rows = window.frameCosts.slice(0, 120),
        round = (v) => +v.toFixed(3);
      const sorted = [...a.intervals].sort((a, b) => a - b);
      return {
        bootMs: round(window.startup.bootMs),
        handledMs: round(a.handledMs),
        twoFramesMs: round(a.twoFramesMs),
        movingFrames: rows.filter((r) => r[7] === 1).length,
        firstLandscape: rows[0][8] ?? null,
        landscapeFrames: rows.every((r) => r.length > 8)
          ? rows.filter((r) => r[8] === 1).length
          : null,
        n: rows.length,
        intervalN: sorted.length,
        p95: round(sorted[Math.ceil(sorted.length * 0.95) - 1]),
        max: round(sorted.at(-1)),
        firstIntervals: a.intervals.slice(0, 10).map(round),
        firstCpu: rows.slice(0, 5).map((r) => r.slice(0, 5).map(round)),
        maxCpu: [0, 1, 2, 3, 4].map((i) =>
          round(Math.max(...rows.map((r) => r[i]))),
        ),
        meanCpu: [0, 1, 2, 3].map((i) =>
          round(rows.reduce((n, r) => n + r[i], 0) / rows.length),
        ),
      };
    });
    if (process.argv.includes("--steady")) assert.equal(result.movingFrames, 0);
    if (process.argv.includes("--cached") && phase === "first-new")
      assert.equal(result.firstLandscape, 0);
    results.push({ phase, ...result });
    console.log(b.browserType().name(), phase, JSON.stringify(result));
  }
  await sample("#new", "first-new");
  if (!process.argv.includes("--first-only")) {
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save").textContent === "Сохранено",
    );
    await p.reload();
    await p.waitForSelector("#boot", { state: "detached" });
    await p.waitForSelector("#manual:not([hidden])");
    await sample("#manual", "reloaded-save");
    await p.tap("#pause");
    await p.selectOption("#mode", { index: 2 });
    await sample("#new", "warm-new");
  }
  await p.screenshot({ path: `reports/${tag}-${Number(wk)}.png` });
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/${tag}-${Number(wk)}.json`,
    JSON.stringify(results, null, 2),
  );
} finally {
  await b.close();
}
