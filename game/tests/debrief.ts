import { chromium, webkit } from "playwright";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { snapshot } from "../src/save";
import { strategy } from "../src/strategy";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const g = new Battle(village(), wk ? 1 : 0, 1, Math.random, true, true, true);
g.seed = 19440802;
let next = 0;
const history = [];
while (g.time < 300 && g.winner < 0) {
  if (g.time >= next) {
    strategy(g, g.player);
    next = g.time + 2.5;
    history.push(
      structuredClone(
        snapshot(g, {
          x: 0,
          z: 0,
          yaw: wk ? 3.41 : 0.27,
          zoom: 40,
          selected: [g.player * 2],
          fog: new Uint8Array(9216),
        }),
      ),
    );
  }
  g.step();
}
assert.ok(g.winner >= 0);
const data = history.at(-2)!;
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: wk ? 740 : 844, height: wk ? 360 : 390 },
    isMobile: true,
    hasTouch: true,
  });
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.goto("http://localhost:3000/");
  await p.waitForSelector("#new");
  await p.evaluate(
    (data) =>
      new Promise<void>((ok, fail) => {
        const req = indexedDB.open("pereprava", 1);
        req.onsuccess = () => {
          const tx = req.result.transaction("matches", "readwrite");
          tx.oncomplete = () => ok();
          tx.onabort = () => fail(tx.error);
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(9216) } },
            "manual",
          );
        };
      }),
    data,
  );
  await p.reload();
  await p.tap("#manual");
  await p.waitForSelector("#debrief", { timeout: 60000 });
  assert.match(await p.innerText("#debrief"), /Первый приказ ИИ/);
  await p.screenshot({ path: "reports/result18" + Number(wk) + ".png" });
  await p.tap("#language");
  assert.match(await p.innerText("#debrief"), /AI opening/);
  await p.tap("#new");
  await p.waitForSelector("#menu", { state: "hidden" });
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), "debrief OK");
} finally {
  await b.close();
}
