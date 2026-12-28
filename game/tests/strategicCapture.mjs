import { chromium, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const fixtures = JSON.parse(await readFile("reports/strategic76.json", "utf8")),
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
              resolve(q.result);
            };
            q.onerror = () => reject(q.error);
          };
          r.onerror = () => reject(r.error);
        }),
    );
  for (const id of ["farmland", "railway"]) {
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
      fixtures[id],
    );
    await p.reload();
    await p.tap("#manual");
    await p.waitForFunction(() => window.frameCosts.at(-1)?.[5] >= 5.5);
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    const saved = await read();
    assert.equal(saved.state.supply.nodes.length, 9);
    assert.equal(saved.state.supply.nodes[5].owner, 0);
    assert.deepEqual(saved.state.score, [120, 120]);
    await p.tap("#resume");
    await p.tap("#openHQ");
    assert.equal(await p.locator("#jumps button").count(), 10);
    await p.waitForFunction(() =>
      document.querySelector("#income")?.textContent.includes("88 боепр."),
    );
    assert((await p.locator("#income").textContent()).includes("88 боепр."));
    await p.locator("#go-8").scrollIntoViewIfNeeded();
    await p.tap("#go-8");
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    const moved = await read();
    assert.equal(moved.view.x, -40);
    assert(moved.view.z < -40);
    await p.reload();
    await p.tap("#manual");
    await p.tap("#openHQ");
    assert.equal(await p.locator("#jumps button").count(), 10);
    await p.screenshot({
      path: `${process.env.REPORT_PREFIX ?? "reports/capture"}-${id}-${Number(wk)}.png`,
    });
    await p.tap("#closeHQ");
    await p.tap("#pause");
    rows.push({
      id,
      captured: saved.state.supply.nodes[5].owner,
      ammoIncome: 88,
      score: saved.state.score,
    });
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ engine: b.browserType().name(), rows, errors }));
} finally {
  await b.close();
}
