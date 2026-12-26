import { chromium, webkit } from "playwright";
import { Battle } from "../src/combat";
import { recruit, order } from "../src/units";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const recover = process.argv.includes("--retrieve");
const belt = process.argv.includes("--belt");
const game = new Battle(village(), 0, 1, Math.random, true, false);
game.seed = 19440802;
game.next = 999;
const crew = recruit(0, 0, 15, 6, true);
game.squads.push(crew);
if (recover) {
  crew.setup = 1.6;
  crew.men[0].hp = 0;
} else if (belt) {
  crew.setup = 1.6;
  crew.men[0].pose = 2;
  crew.men[0].cool = crew.beltTime = 3.7;
  crew.men[0].reload = 2.6;
} else order(crew, pt(0, 5), game.blocks);
for (let i = 0; i < (recover ? 1 : 10); i++) game.step();
if (!belt && !recover) assert.ok(crew.men[0].walk > 1);
const save = snapshot(game, {
  x: recover ? -0.95 : belt ? -1.35 : -0.55,
  z: recover ? 14.3 : belt ? 14.3 : 13.3,
  zoom: 10,
  yaw: recover ? 2.45 : belt ? 2.45 : -2.03,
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
  if (recover) {
    assert.match(await p.innerText("#s6"), /Подбор/);
    await p.screenshot({ path: "reports/approach" + Number(wk) + ".png" });
    for (let i = 0; i < 2; i++) await p.clock.fastForward(380);
    await p.screenshot({ path: "reports/grasp" + Number(wk) + ".png" });
    for (let i = 0; i < 4; i++) await p.clock.fastForward(380);
    assert.equal(await p.locator("#fireArc.ready").count(), 1);
  } else if (belt) {
    assert.match(await p.innerText("#s6"), /Лента/);
    assert.equal(await p.locator("#fireArc.ready").count(), 0);
    for (let i = 0; i < 3; i++) await p.clock.fastForward(350);
    await p.screenshot({ path: "reports/belt" + Number(wk) + ".png" });
    for (let i = 0; i < 6; i++) await p.clock.fastForward(400);
    await p.clock.runFor(64);
    assert.equal(await p.locator("#fireArc.ready").count(), 1);
  } else {
    assert.match(await p.innerText("#s6"), /Перенос/);
    await p.screenshot({ path: "reports/carry" + Number(wk) + ".png" });
    await p.locator("#stop").dispatchEvent("click");
    for (let i = 0; i < 5; i++) await p.clock.fastForward(420);
  }
  assert.match(await p.innerText("#s6"), /Готов/);
  await p.screenshot({
    path:
      (recover
        ? "reports/recovered"
        : belt
          ? "reports/loaded"
          : "reports/ready") +
      Number(wk) +
      ".png",
  });
  assert.deepEqual(errors, []);
  console.log(
    b.browserType().name(),
    recover ? "retrieve OK" : belt ? "belt OK" : "carry OK",
  );
} finally {
  await b.close();
}
