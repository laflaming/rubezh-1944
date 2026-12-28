import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
    }),
    errors = [],
    rows = [];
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
  await p.goto(
    (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
  );
  await p.waitForSelector("#boot", { state: "detached" });
  const cdp = await p.context().newCDPSession(p);
  const sample = async (kind, i) => {
    const before = await cdp.send("Runtime.getHeapUsage");
    await cdp.send("HeapProfiler.collectGarbage");
    const after = await cdp.send("Runtime.getHeapUsage"),
      dom = await cdp.send("Memory.getDOMCounters");
    const row = { kind, i, before: before.usedSize, ...after, ...dom };
    rows.push(row);
    console.log(JSON.stringify(row));
  };
  const enter = async (selector) => {
    await p.evaluate(() => (window.frameCosts.length = 0));
    await p.tap(selector);
    await p.waitForFunction(() => window.frameCosts.at(-1)?.[5] > 0.25);
    await p.tap("#pause");
  };
  await p.selectOption("#mapSelect", "railway");
  await p.selectOption("#side", { index: 2 });
  await p.selectOption("#mode", { index: 2 });
  for (let i = 0; i < 8; i++) {
    await enter("#new");
    await sample("new", i);
  }
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save")?.textContent === "Сохранено",
  );
  for (let i = 0; i < 8; i++) {
    await enter("#manual");
    await sample("restore", i);
  }
  for (let i = 0; i < 8; i++) {
    await p.reload();
    await p.waitForSelector("#manual:not([hidden])");
    await enter("#manual");
    await sample("reload", i);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ kind: "summary", cycles: rows.length, errors }));
} finally {
  await b.close();
}
