import { chromium } from "playwright";
import { full } from "./full";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const save = full();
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
  await p.addInitScript("window.__name = fn => fn");
  await p.addInitScript(() => {
    // Drive the game at one fixed simulation step per measured frame.
    const native = requestAnimationFrame.bind(window);
    let start = 0,
      prev = -1,
      tick = 0;
    document.addEventListener(
      "click",
      (e) => {
        if ((e.target as HTMLElement).id === "manual") {
          start = performance.now();
          tick = 0;
        }
      },
      true,
    );
    window.requestAnimationFrame = (fn) =>
      native((now) => {
        if (start && prev !== now) {
          prev = now;
          tick++;
        }
        fn(start ? start + tick * 50 : now);
      });
  });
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

  let expected: string | null | undefined;
  for (const level of [0, 1, 1, 0]) {
    await p.selectOption("#quality", { index: level });
    const out = await p.evaluate(async () => {
      const costs = (window as unknown as { frameCosts: number[][] })
        .frameCosts;
      const next = () =>
        new Promise<void>((ok) => requestAnimationFrame(() => ok()));
      document.getElementById("manual")!.click();
      for (let i = 0; i < 12; i++) await next();
      async function measure(n: number, rotate: boolean) {
        costs.length = 0;
        let then = performance.now();
        const times = [];
        for (let i = 0; i < n; i++) {
          if (rotate)
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
          await next();
          const now = performance.now();
          times.push(now - then);
          then = now;
        }
        const avg = (a: number[]) =>
          a.reduce((sum, x) => sum + x, 0) / a.length;
        if (costs.length !== n) throw Error("Missing frames " + costs.length);
        return {
          fps: +(1000 / avg(times)).toFixed(2),
          p95: +times.sort((a, b) => a - b)[Math.ceil(n * 0.95) - 1].toFixed(1),
          cpu: costs[0].map(
            (_, i) => +avg(costs.map((row) => row[i])).toFixed(3),
          ),
        };
      }
      const battle = await measure(60, false),
        orbit = await measure(24, true);
      return {
        battle,
        orbit,
        state: document.getElementById("cards")!.textContent,
      };
    });
    expected ??= out.state;
    assert.ok(expected);
    assert.equal(out.state, expected);
    console.log(JSON.stringify({ level, ...out }));
    await p.screenshot({ path: "reports/full" + level + ".png" });
    await p.tap("#pause");
    await p.waitForSelector("#manual");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
