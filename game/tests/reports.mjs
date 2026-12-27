import { chromium } from "playwright";
import assert from "node:assert/strict";
await (await import("node:fs/promises")).mkdir("reports", { recursive: true });
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 740, height: 360 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() == "error") errors.push(m.text());
  });
  await p.goto(process.env.GAME_URL ?? "http://localhost:3000");
  await p.waitForSelector("#new");
  await p.selectOption("#quality", { index: 0 });
  p.setDefaultTimeout(55000);
  for (const mode of [0, 3]) {
    await p.selectOption("#mode", { index: mode });
    await p.tap("#new");
    await p.tap("#pause");
    await p.tap("#save");
    await p.waitForSelector("#manual");
    await p.evaluate(
      () =>
        new Promise((ok, fail) => {
          const req = indexedDB.open("pereprava", 1);
          req.onsuccess = () => {
            const db = req.result,
              tx = db.transaction("matches", "readwrite"),
              store = tx.objectStore("matches"),
              r = store.get("manual");
            r.onsuccess = () => {
              const data = r.result;
              data.state.next = 1e6;
              data.state.squads[0].men[0].hp = 0;
              for (const s of data.state.squads.filter((s) => s.team === 1))
                for (const m of s.men) m.hp = 0;
              store.put(data, "manual");
            };
            tx.oncomplete = () => {
              db.close();
              ok(true);
            };
            tx.onerror = () => fail(tx.error);
          };
        }),
    );
    await p.reload();
    await p.tap("#manual");
    await p.waitForSelector("#debrief");
    const rows = await p
      .locator("#debrief tbody tr")
      .evaluateAll((rows) =>
        rows.map((row) =>
          Array.from(row.querySelectorAll("td"), (td) =>
            Number(td.textContent),
          ),
        ),
      );
    assert.ok(rows.some((row) => row[0] === 1 && row[1] === 10));
    assert.ok(rows.some((row) => row[0] === 9 && row[1] === 0));
    assert.ok(rows.some((row) => row[0] === 0 && row[1] === 1));
    assert.equal(
      await p.locator("#debrief tbody tr").count(),
      mode === 0 ? 4 : 3,
    );
    await p.screenshot({ path: "reports/result50-" + mode + ".png" });
    if (mode === 0) {
      await p.tap("#language");
      assert.match(await p.innerText("#debrief"), /Infantry remaining/);
    }
  }
  assert.deepEqual(errors, []);
  console.log("combined arms and annihilation reports passed");
} finally {
  await b.close();
}
