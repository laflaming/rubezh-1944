import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const fixture = JSON.parse(
  await readFile("reports/contextRestore85.json", "utf8"),
);
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
const output = process.env.CONTEXT_REPORT ?? "reports/contextRestore85";
try {
  for (const quality of [0, 2]) {
    const p = await browser.newPage({
        viewport: quality
          ? { width: 960, height: 540 }
          : { width: 740, height: 360 },
        hasTouch: true,
        isMobile: true,
      }),
      errors = [];
    p.setDefaultTimeout(90000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript(
      (q) =>
        localStorage.setItem(
          "rubezh.preferences.v1",
          JSON.stringify({ quality: q, muted: true }),
        ),
      quality,
    );
    await p.goto(
      (process.env.GAME_URL ?? "http://localhost:3004") + "?profile=1",
    );
    await p.waitForSelector("#boot", { state: "detached" });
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
      fixture,
    );
    await p.reload();
    await p.tap("#manual");
    await p.tap("#pause");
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
    const before = await save();
    await p.evaluate(
      () => (document.querySelector("#hud").style.visibility = "hidden"),
    );
    await p.waitForTimeout(300);
    const a = await p.screenshot({
      path: `${output}-${quality}-before.png`,
    });
    await p.evaluate(() => {
      const c = document.querySelector("canvas"),
        gl = c.getContext("webgl2"),
        ext = gl.getExtension("WEBGL_lose_context");
      if (!ext) throw Error("Нет WEBGL_lose_context");
      window.draws85 = 0;
      window.restored85 = false;
      for (const name of [
        "drawArrays",
        "drawElements",
        "drawArraysInstanced",
        "drawElementsInstanced",
      ]) {
        const fn = gl[name].bind(gl);
        gl[name] = (...args) => {
          window.draws85++;
          return fn(...args);
        };
      }
      c.addEventListener(
        "webglcontextlost",
        () => setTimeout(() => ext.restoreContext(), 350),
        { once: true },
      );
      c.addEventListener(
        "webglcontextrestored",
        () => (window.restored85 = true),
        { once: true },
      );
      ext.loseContext();
    });
    await p.waitForFunction(() => window.restored85 && window.draws85 > 0);
    await p.waitForTimeout(350);
    const b = await p.screenshot({
      path: `${output}-${quality}-after.png`,
    });
    const pixels = await p.evaluate(
      async ({ a, b }) => {
        const load = async (bytes) => {
          const bitmap = await createImageBitmap(
            new Blob([new Uint8Array(bytes)], { type: "image/png" }),
          );
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(bitmap, 0, 0);
          bitmap.close();
          return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        };
        const x = await load(a),
          y = await load(b);
        let changed = 0,
          maxDelta = 0;
        for (let i = 0; i < x.length; i++) {
          const d = Math.abs(x[i] - y[i]);
          if (d) {
            changed++;
            maxDelta = Math.max(maxDelta, d);
          }
        }
        return { changed, maxDelta, channels: x.length };
      },
      { a: [...a], b: [...b] },
    );
    await p.evaluate(
      () => (document.querySelector("#hud").style.visibility = ""),
    );
    const after = await save();
    assert.deepEqual(after.state, before.state);
    assert.deepEqual(after.view, before.view);
    assert.deepEqual(errors, []);
    rows.push({ quality, time: before.state.time, ...pixels, errors });
    assert.equal(
      pixels.changed,
      0,
      "После восстановления сохранён весь видимый кадр",
    );
    await p.close();
  }
  await writeFile(
    `${output}-pixels.json`,
    JSON.stringify(rows, null, 2),
  );
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
}
