import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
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
    }),
    errors = [];
  p.setDefaultTimeout(45000);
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
  await p.goto(process.env.GAME_URL ?? "http://localhost:3004");
  await p.waitForSelector("#boot", { state: "detached" });
  const save = async () => {
    await p.tap("#new");
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
  };
  await p.selectOption("#side", { index: 2 });
  await p.selectOption("#mapSelect", "valley");
  await p.selectOption("#mode", { index: 2 });
  await save();
  await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite"),
            s = tx.objectStore("matches"),
            q = s.get("manual");
          q.onsuccess = () => s.put(q.result, "auto");
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  await p.selectOption("#mapSelect", "forest");
  await p.selectOption("#mode", { index: 3 });
  await save();
  for (const [id, name] of [
    ["manual", "Лесной узел"],
    ["auto", "Речная долина"],
  ]) {
    await p.locator(`#${id} .saveWorld`).waitFor();
    assert.equal(await p.locator(`#${id} .saveWorld`).textContent(), name);
    assert((await p.getAttribute(`#${id}`, "aria-label")).includes(name));
  }
  for (const [width, height] of [
    [568, 320],
    [740, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    for (const id of ["save", "manual", "auto"]) {
      const box = await p.locator(`#${id}`).boundingBox();
      assert(box && box.y >= 0 && box.y + box.height <= height);
    }
    await p.screenshot({ path: `reports/save71-${width}-${Number(wk)}.png` });
  }
  await p.tap("#auto");
  await p.tap("#pause");
  assert.equal(await p.locator("#mapSelect").inputValue(), "valley");
  await p.selectOption("#mapSelect", "crossing");
  await save();
  await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite"),
            s = tx.objectStore("matches"),
            q = s.get("manual");
          q.onsuccess = () => {
            const d = q.result;
            delete d.state.worldId;
            delete d.state.supply.worldId;
            s.put(d, "manual");
          };
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  await p.reload();
  await p.locator("#manual .saveWorld").waitFor();
  assert.equal(
    await p.locator("#manual .saveWorld").textContent(),
    "Переправа",
  );
  await p.tap("#manual");
  await p.tap("#pause");
  assert.equal(await p.locator("#mapSelect").inputValue(), "crossing");
  await p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open("pereprava", 1);
        r.onsuccess = () => {
          const db = r.result,
            tx = db.transaction("matches", "readwrite"),
            s = tx.objectStore("matches"),
            q = s.get("manual");
          q.onsuccess = () => {
            const d = q.result;
            d.view.fog = new Uint8Array(1);
            s.put(d, "manual");
          };
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
  );
  await p.reload();
  await p.locator("#manual .saveWorld").waitFor();
  await p.tap("#manual");
  assert.equal(await p.locator("#manual").textContent(), "Ошибка чтения");
  assert.equal(
    await p.getAttribute("#manual", "aria-label"),
    "Ошибка чтения сохранения",
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      maps: 3,
      layouts: 3,
      oldWorldFallback: true,
      errors,
    }),
  );
} finally {
  await b.close();
}
