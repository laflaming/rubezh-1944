import { chromium } from "playwright";
import { Battle } from "../src/combat";
import { recruit } from "../src/units";
import { village, pt } from "../src/map";
import { snapshot } from "../src/save";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const game = new Battle(village());
game.next = 999;
game.squads = [];
for (let side = 0; side < 2; side++)
  for (let i = 0; i < 6; i++)
    game.squads.push(
      recruit(
        side,
        ((i % 3) - 1) * 4,
        (side ? -1 : 1) * (4 + Math.floor(i / 3) * 3),
        game.squads.length,
      ),
    );
game.squads = [0, 1, 6, 7, 2, 3, 4, 5, 8, 9, 10, 11].map((k, id) => ({
  ...game.squads[k],
  id,
}));
for (let i = 0; i < 32; i++) {
  const p = pt(((i % 8) - 4) * 1.3, 4 + Math.floor(i / 8));
  game.shots.push({ from: p, to: p, age: 0, kind: "impact", hit: true });
}
const save = snapshot(game, {
  x: 0,
  z: 0,
  zoom: 32,
  yaw: 0.27,
  selected: [0],
  fog: new Uint8Array(9216),
});
const b = await chromium.launch({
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
  await p.goto("http://localhost:3000");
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
  await p.selectOption("#quality", { index: 0 });
  const session = await p.context().newCDPSession(p);
  const heap = [];
  for (let i = 0; i < 4; i++) {
    await p.tap("#manual");
    await p.waitForSelector("#s7");
    assert.ok(
      await p.evaluate(() => {
        const cards = document.getElementById("cards")!.getBoundingClientRect(),
          actions = document.getElementById("actions")!.getBoundingClientRect();
        return cards.right <= actions.left || actions.bottom <= cards.top;
      }),
    );
    if (i === 0) await p.screenshot({ path: "reports/load.png" });
    const result = await p.evaluate(async () => {
      const start = performance.now();
      for (let j = 0; j < 50; j++) await new Promise(requestAnimationFrame);
      return 50000 / (performance.now() - start);
    });
    await p.tap("#pause");
    await p.waitForSelector("#manual");
    await session.send("HeapProfiler.collectGarbage");
    heap.push((await session.send("Runtime.getHeapUsage")).usedSize);
    console.log(i, result.toFixed(1), heap.at(-1));
  }
  assert.deepEqual(errors, []);
  assert.ok(heap[3] - heap[0] < 10 * 1024 * 1024);
} finally {
  await b.close();
}
