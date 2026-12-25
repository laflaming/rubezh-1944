import { chromium, webkit } from "playwright";
import { Battle } from "../src/combat";
import { recruit, order } from "../src/units";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const game = new Battle(village(), 0, 1, Math.random, true, false);
game.seed = 19440802;
game.next = 999;
const crew = recruit(0, 0, 15, 6, true);
game.squads.push(crew);
order(crew, pt(0, 5), game.blocks);
for (let i = 0; i < 10; i++) game.step();
assert.ok(crew.men[0].walk > 1);
const save = snapshot(game, {
  x: -0.55,
  z: 13.3,
  zoom: 10,
  yaw: -2.03,
  selected: [6],
  fog: new Uint8Array(9216),
});
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.clock.install({ time: new Date("2026-03-01T00:00:00Z") });
  await p.goto("http://localhost:3000/?profile");
  await p.waitForSelector("#new");
  await p.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const db = indexedDB.open("pereprava", 1);
        db.onsuccess = () => {
          const tx = db.result.transaction("matches", "readwrite");
          tx.oncomplete = () => resolve();
          tx.onabort = () => reject(tx.error);
          tx.objectStore("matches").put(
            { ...data, view: { ...data.view, fog: new Uint8Array(9216) } },
            "manual",
          );
        };
      }),
    save,
  );
  await p.reload();
  await p.waitForSelector("#manual");
  await p.selectOption("#quality", { index: 2 });
  // Virtual time distorts FPS. Do not present it as a live measurement.
  await p.addStyleTag({ content: "#fps{visibility:hidden}" });
  await p.clock.pauseAt(new Date("2026-03-01T00:02:00Z"));
  await p.locator("#manual").dispatchEvent("click");
  await p.clock.runFor(240);
  assert.match(await p.innerText("#s6"), /Перенос/);
  await p.screenshot({ path: "reports/carry" + Number(wk) + ".png" });
  await p.locator("#stop").dispatchEvent("click");
  for (let i = 0; i < 5; i++) await p.clock.fastForward(420);
  assert.match(await p.innerText("#s6"), /Готов/);
  await p.screenshot({ path: "reports/ready" + Number(wk) + ".png" });
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), "carry OK");
} finally {
  await b.close();
}
