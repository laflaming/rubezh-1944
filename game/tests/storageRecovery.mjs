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
const errors = [];
const setup = async (blocked = false) => {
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
  await p.addInitScript((blocked) => {
    const c = (window.storageControl = {
      denyOpen: !blocked,
      blockNext: blocked,
      abortWrite: false,
      opens: 0,
      db: null,
      late: null,
    });
    const open = IDBFactory.prototype.open;
    IDBFactory.prototype.open = function (...args) {
      c.opens++;
      if (c.denyOpen)
        throw new DOMException("Temporarily unavailable", "UnknownError");
      const req = open.apply(this, args);
      req.addEventListener("success", () => {
        c.db = req.result;
        if (c.blockNext) {
          c.blockNext = false;
          c.late = req.result;
          req.dispatchEvent(new Event("blocked"));
        }
      });
      return req;
    };
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      if (c.abortWrite) {
        c.abortWrite = false;
        this.transaction.abort();
        throw new DOMException("Test quota exceeded", "QuotaExceededError");
      }
      return put.apply(this, args);
    };
  }, blocked);
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  await p.tap("#mute");
  return p;
};
const save = async (p) => {
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save").textContent === "Сохранено",
  );
};
const read = async (p) =>
  p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const q = window.storageControl.db
          .transaction("matches")
          .objectStore("matches")
          .get("manual");
        q.onsuccess = () => resolve(q.result);
        q.onerror = () => reject(q.error);
      }),
  );
try {
  const p = await setup();
  await p.tap("#new");
  await p.tap("#pause");
  await p.waitForFunction(
    () => document.querySelector("#save").textContent === "Нет доступа",
  );
  await p.evaluate(() => {
    window.storageControl.denyOpen = false;
  });
  await save(p);
  await p.waitForSelector("#manual:not([hidden])");
  assert((await read(p)).state.winner === -1);
  for (const event of ["versionchange", "close"]) {
    const opens = await p.evaluate((event) => {
      const c = window.storageControl;
      if (event === "close") c.db.close();
      c.db.dispatchEvent(new Event(event));
      return c.opens;
    }, event);
    await p.tap("#resume");
    await p.waitForTimeout(250);
    await p.tap("#pause");
    await save(p);
    assert((await p.evaluate(() => window.storageControl.opens)) > opens);
  }
  const before = await read(p);
  await p.tap("#resume");
  await p.waitForTimeout(800);
  await p.tap("#pause");
  await p.evaluate(() => {
    window.storageControl.abortWrite = true;
  });
  await p.tap("#save");
  await p.waitForFunction(
    () => document.querySelector("#save").textContent === "Ошибка записи",
  );
  assert.deepEqual(
    await read(p),
    before,
    "failed transaction must retain the last successful save",
  );
  await save(p);
  assert((await read(p)).state.time > before.state.time);
  await p.screenshot({ path: `reports/storage55-${Number(wk)}.png` });
  await p.tap("#manual");
  await p.tap("#pause");
  await p.waitForSelector("#resume");
  await p.close();
  const late = await setup(true);
  await late.waitForFunction(() => window.storageControl.late !== null);
  assert(
    await late.evaluate(() => {
      try {
        window.storageControl.late.transaction("matches");
        return false;
      } catch (e) {
        return e.name === "InvalidStateError";
      }
    }),
    "a late successful open must be closed after its blocked rejection",
  );
  await late.tap("#new");
  await late.tap("#pause");
  await save(late);
  assert((await read(late)).state.winner === -1);
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    "storage retry, connection invalidation, aborted write integrity and late blocked cleanup passed",
  );
} finally {
  await b.close();
}
