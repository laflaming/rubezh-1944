import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const wk = process.argv.includes("--webkit");
const b = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await b.newPage({
    viewport: wk ? { width: 740, height: 360 } : { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(55000);
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.selectOption("#mode", { index: 4 });
  await p.selectOption("#side", { index: wk ? 1 : 0 });
  await p.selectOption("#quality", { index: 2 });
  await p.tap("#new");
  const id = wk ? "#s2" : "#s0";
  const hint = async (n) =>
    p.waitForFunction(
      (n) => document.querySelector("#hint").textContent.includes(n + " / 6"),
      n,
    );
  await hint(1);
  await p.tap(id);
  await hint(2);
  await p.tap("#stance");
  await hint(3);
  await p.tap("#bounds");
  await hint(4);
  const target = p.locator("#lessonTarget");
  assert.equal(await target.innerText(), "Стена");
  const hintBox = await p.locator("#hint").boundingBox();
  assert.ok((await target.boundingBox()).y > hintBox.y + hintBox.height);
  await p.screenshot({ path: "reports/wall" + Number(wk) + ".png" });
  await target.tap();
  await p.waitForFunction(
    () => document.querySelector("#bounds").textContent === "Вместе",
  );
  await p.waitForTimeout(1250);
  await p.screenshot({ path: "reports/teams" + Number(wk) + ".png" });
  await hint(5);
  assert.equal(await target.innerText(), "Мост");
  await p.screenshot({ path: "reports/bridge" + Number(wk) + ".png" });
  await target.tap();
  await hint(6);
  await p.waitForFunction(() =>
    document.querySelector("#hint").textContent.includes("Удерживайте"),
  );
  assert.deepEqual(errors, []);
  console.log(b.browserType().name(), "training OK");
} catch (e) {
  console.error(e);
  throw e;
} finally {
  await b.close();
}
