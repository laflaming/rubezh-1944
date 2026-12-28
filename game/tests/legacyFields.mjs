import { chromium, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const fixtures = JSON.parse(
    await readFile("reports/legacyFields75.json", "utf8"),
  ),
  wk = process.argv.includes("--webkit");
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
  const read = () =>
    p.evaluate(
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
              resolve(q.result.state);
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  const write = async () => {
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return read();
  };
  const shapes = (b) => b.map(({ kind, x, z, w, d }) => [kind, x, z, w, d]);
  const counts = [];
  for (const id of ["valley", "forest"]) {
    await p.selectOption("#mapSelect", id);
    await p.selectOption("#side", { index: 2 });
    await p.selectOption("#mode", { index: 2 });
    await p.tap("#new");
    await p.tap("#pause");
    await p.evaluate(
      (d) =>
        new Promise((resolve, reject) => {
          d.view.fog = new Uint8Array(d.view.fog);
          const r = indexedDB.open("pereprava", 1);
          r.onsuccess = () => {
            const db = r.result,
              tx = db.transaction("matches", "readwrite");
            tx.objectStore("matches").put(d, "manual");
            tx.oncomplete = () => {
              db.close();
              resolve();
            };
            tx.onabort = () => reject(tx.error);
          };
          r.onerror = () => reject(r.error);
        }),
      fixtures[id].save,
    );
    await p.tap("#resume");
    await p.tap("#pause");
    await p.waitForFunction(
      (name) =>
        document.querySelector("#manual .saveWorld")?.textContent === name &&
        document.querySelector("#manual")?.textContent.includes("ГЕР"),
      id === "valley" ? "Речная долина" : "Лесной узел",
    );
    await p.tap("#manual");
    await p.tap("#pause");
    const old = await write();
    assert.equal(old.worldId, id);
    assert.deepEqual(old.blocks, fixtures[id].save.state.blocks);
    assert.deepEqual(old.armies, fixtures[id].save.state.armies);
    await p.screenshot({ path: `reports/legacy75-${id}-${Number(wk)}.png` });
    await p.tap("#new");
    await p.tap("#pause");
    const fresh = await write();
    assert.deepEqual(shapes(fresh.blocks), shapes(fixtures[id].fresh));
    counts.push({ id, old: old.blocks.length, fresh: fresh.blocks.length });
  }
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      engine: b.browserType().name(),
      counts,
      sameWorldReload: true,
      errors,
    }),
  );
} finally {
  await b.close();
}
