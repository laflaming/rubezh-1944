import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { Battle } from "../src/combat";
import { snapshot, type Save } from "../src/save";
import { village } from "../src/map";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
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
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(50000);
  await p.addInitScript(() => {
    Math.random = () => 0.42;
    const open = IDBFactory.prototype.open;
    let first = true;
    IDBFactory.prototype.open = function (
      this: IDBFactory,
      name: string,
      version?: number,
    ) {
      const request = open.call(this, name, version);
      if (!first) return request;
      first = false;
      let callback: ((e: Event) => void) | null = null;
      Object.defineProperty(request, "onsuccess", {
        configurable: true,
        get() {
          return callback;
        },
        set(fn: typeof callback) {
          callback = fn;
        },
      });
      request.addEventListener("success", (event) => {
        (window as unknown as { releaseDatabase: () => void }).releaseDatabase =
          () => callback?.call(request, event);
      });
      return request;
    };
  });
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#mode", { index: 2 });
  await p.selectOption("#quality", { index: 0 });
  await p.tap("#mute");
  await p.tap("#new");
  await p.waitForTimeout(20000);
  await p.tap("#pause");
  await p.evaluate(() =>
    (window as unknown as { releaseDatabase: () => void }).releaseDatabase(),
  );
  const handle = await p.waitForFunction(async () => {
    const saved = await new Promise<Save | undefined>((resolve, reject) => {
      const r = indexedDB.open("pereprava", 1);
      r.onsuccess = () => {
        const db = r.result;
        const q = db.transaction("matches").objectStore("matches").get("auto");
        q.onsuccess = () => {
          resolve(q.result);
          db.close();
        };
        q.onerror = () => reject(q.error);
      };
      r.onerror = () => reject(r.error);
    });
    return saved ?? false;
  });
  const saved = (await handle.jsonValue()) as Save;
  assert(
    saved.state.time >= 15 && saved.state.time < 16,
    "first autosave must retain its original capture time",
  );
  const expected = new Battle(village(), 0, 1, Math.random, true, true);
  expected.seed = Math.floor(0.42 * 2147483646) + 1;
  for (let i = 0; i < Math.round(saved.state.time * 20); i++) expected.step();
  // Math trigonometry can differ slightly across the two browser engines.
  const normalized = (value: unknown) =>
    JSON.stringify(value, (_, v) =>
      typeof v === "number" ? Number(v.toFixed(7)) : v,
    );
  assert.equal(
    normalized(saved.state),
    normalized(snapshot(expected, saved.view).state),
  );
  await p.reload();
  await p.waitForFunction(
    () =>
      typeof (window as unknown as { releaseDatabase: () => void })
        .releaseDatabase === "function",
  );
  await p.evaluate(() =>
    (window as unknown as { releaseDatabase: () => void }).releaseDatabase(),
  );
  await p.waitForSelector("#auto:not([hidden])");
  await p.tap("#auto");
  await p.tap("#pause");
  await p.tap("#save");
  await p.waitForSelector("#manual:not([hidden])");
  await p.screenshot({ path: `reports/snapshot54-${Number(wk)}.png` });
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "delayed IndexedDB autosave matches the exact simulation tick and loads successfully",
    saved.state.time,
  );
} finally {
  await b.close();
}
