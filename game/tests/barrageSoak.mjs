import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
const wk = process.argv.includes("--webkit"),
  name =
    process.argv.find((a) => a.startsWith("--name="))?.slice(7) ??
    "barrageSoak85",
  duration = Number(
    process.argv.find((a) => a.startsWith("--ms="))?.slice(5) ?? 600000,
  ),
  payload = JSON.parse(await readFile(`reports/${name}.json`, "utf8")),
  fixture = payload.save,
  charge = payload.charge;
assert(/^[A-Za-z0-9-]+$/.test(name));
assert(Number.isFinite(duration) && duration >= 10000);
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
    windows = [];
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
  const save = async () => {
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return read();
  };
  let rounds = 0,
    freezeChecked = false,
    restored = false,
    lastTime = -1;
  const start = async () => {
    if (rounds) {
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
    }
    await p.tap("#manual");
    rounds++;
    lastTime = -1;
  };
  let missedCards = 0;
  const command = async () => {
    const cards = await p
      .locator("#cards > button")
      .evaluateAll((a) => a.map((b) => b.id));
    const click = async (id) => {
      const loc = p.locator("#" + id);
      if (!(await loc.count())) {
        missedCards++;
        return false;
      }
      try {
        await loc.scrollIntoViewIfNeeded({ timeout: 12000 });
        await loc.tap({ timeout: 12000 });
        return true;
      } catch (error) {
        if (!(await loc.count()) || (await p.locator("#menu").isVisible())) {
          missedCards++;
          return false;
        }
        throw error;
      }
    };
    try {
      if (
        await p
          .locator("#group")
          .evaluate((e) => e.classList.contains("active"))
      )
        await p.tap("#group", { timeout: 12000 });
      let chosen = -1;
      for (let i = 0; i < cards.length; i++)
        if (await click(cards[i])) {
          chosen = i;
          break;
        }
      if (chosen < 0 || (await p.locator("#menu").isVisible())) return;
      await p.tap("#group", { timeout: 12000 });
      for (const id of cards.slice(chosen + 1, chosen + 5)) await click(id);
      if (await p.locator("#menu").isVisible()) return;
      const mini = await p.locator("#mini").boundingBox(),
        x = windows.length % 2 ? -40 : 40,
        z = 68;
      await p.touchscreen.tap(
        mini.x + (mini.width * (x + 144)) / 288,
        mini.y + (mini.height * (z + 144)) / 288,
      );
      await p.touchscreen.tap(370, 170);
    } catch (error) {
      if (!(await p.locator("#menu").isVisible())) throw error;
    }
  };
  await start();
  await command();
  const begin = Date.now();
  while (Date.now() - begin < duration) {
    await p.waitForTimeout(1000);
    if (await p.locator("#menu").isVisible()) {
      await start();
      await command();
    }
    if (!windows.length || Date.now() - begin >= windows.length * 10000) {
      const frame = await p.evaluate(() => {
        const a = window.frameCosts.splice(0);
        return {
          frames: a.length,
          time: a.at(-1)?.[5],
          slowCPU: a.filter(
            (r) => r.slice(0, 4).reduce((a, b) => a + b, 0) > 50,
          ).length,
          heap: performance.memory?.usedJSHeapSize ?? null,
        };
      });
      await p.tap("#pause");
      const d = await save(),
        s = d.state;
      assert.equal(s.worldId, "railway");
      assert.deepEqual(s.armies, [2, 1]);
      assert.equal(s.supply.nodes.length, 9);
      assert(s.craters.length <= 96);
      assert(
        s.shells.every(
          (f) => Number.isFinite(f.age) && Number.isFinite(f.duration),
        ),
      );
      assert(
        s.squads.every((u) =>
          u.men.every(
            (m) =>
              Number.isFinite(m.x + m.z + m.hp + m.angle) &&
              m.route.every((p) => Number.isFinite(p.x + p.z)),
          ),
        ),
      );
      for (const u of s.squads) {
        const contact = u.marchContact;
        if (contact) {
          assert(
            Number.isFinite(
              contact.goal.x +
                contact.goal.z +
                contact.until +
                contact.lastSeen,
            ),
          );
          assert(
            !u.vehicle?.traffic && u.boarding == null && u.carrier == null,
          );
          assert(u.men.every((m) => m.hp <= 0 || !m.route.length));
          assert(contact.until > s.time - 0.051);
        }
        if (u.vehicle?.traffic)
          assert(
            Number.isFinite(u.vehicle.traffic.elapsed) &&
              u.vehicle.traffic.elapsed <= 28.051,
          );
      }
      assert.equal(
        await p.locator("#quality").evaluate((e) => e.selectedIndex),
        0,
      );
      assert.equal(d.view.fog.length, 384 ** 2);
      assert(s.time >= lastTime);
      lastTime = s.time;
      for (const team of [0, 1]) {
        const stock = s.supply.teams[team];
        assert(stock.men >= 0 && stock.men <= 480);
        assert(stock.ammo >= 0 && stock.ammo <= 180);
        assert(stock.fuel >= 0 && stock.fuel <= 150);
        const pop =
          s.squads
            .filter((u) => u.team === team && u.men.some((m) => m.hp > 0))
            .reduce(
              (n, u) =>
                n +
                (u.vehicle ? charge[u.vehicle.kind ?? "armor"] : u.mg ? 4 : 5),
              0,
            ) + (stock.queue ? charge[stock.queue.unit] : 0);
        assert(pop <= 30);
      }
      windows.push({
        elapsedMs: Date.now() - begin,
        rounds,
        seconds: s.time,
        revision: s.revision,
        shells: s.shells.length,
        craters: s.craters.length,
        squads: s.squads.length,
        fireHolds: s.squads.filter((u) => u.marchContact).length,
        detours: s.squads.filter((u) => u.vehicle?.recovery).length,
        yielding: s.squads.filter((u) => u.vehicle?.traffic).length,
        deadMen: s.squads
          .filter((u) => !u.vehicle)
          .flatMap((u) => u.men)
          .filter((m) => m.hp <= 0).length,
        deadVehicles: s.squads.filter((u) => u.vehicle && u.men[0].hp <= 0)
          .length,
        captured: s.supply.teams.map((t) => t.captured),
        ...frame,
      });
      console.log(
        JSON.stringify({
          kind: "window",
          engine: b.browserType().name(),
          ...windows.at(-1),
        }),
      );
      await p.tap("#resume");
      if (!freezeChecked && Date.now() - begin >= duration * 0.3) {
        await p.evaluate(() => window.dispatchEvent(new Event("pagehide")));
        await p.waitForSelector("#resume");
        const one = await save();
        await p.waitForTimeout(600);
        const two = await save();
        assert.equal(one.state.time, two.state.time);
        freezeChecked = true;
        await p.tap("#resume");
      }
      if (!wk && !restored && Date.now() - begin >= duration * 0.55) {
        await p.evaluate(() => {
          const c = document.querySelector("canvas"),
            ext = c.getContext("webgl2").getExtension("WEBGL_lose_context");
          if (!ext) throw Error("Нет WEBGL_lose_context");
          window.contextRestored = false;
          c.addEventListener(
            "webglcontextlost",
            () => setTimeout(() => ext.restoreContext(), 500),
            { once: true },
          );
          c.addEventListener(
            "webglcontextrestored",
            () => (window.contextRestored = true),
            { once: true },
          );
          ext.loseContext();
        });
        await p.waitForFunction(() => window.contextRestored);
        await p.tap("#resume");
        restored = true;
      }
      if (windows.length % 3 === 0) await command();
      if (windows.length % 6 === 0) await p.keyboard.press("e");
    }
  }
  if (!(await p.locator("#menu").isVisible())) await p.tap("#pause");
  const final = await save();
  assert(final.state.time > 0);
  assert(
    windows.some((w) => w.revision > 0),
    "Разрывы должны повредить окружение",
  );
  assert(
    windows.some((w) => w.craters > 0),
    "Разрывы должны оставить воронки",
  );
  await p.reload();
  await p.tap("#manual");
  await p.tap("#pause");
  const loaded = await save();
  assert.deepEqual(loaded.state.armies, final.state.armies);
  assert.equal(loaded.state.worldId, "railway");
  assert(loaded.state.time >= final.state.time);
  const dt = loaded.state.time - final.state.time;
  for (let i = 0; i < 9; i++) {
    const a = final.state.supply.nodes[i],
      b = loaded.state.supply.nodes[i];
    assert.equal(a.x, b.x);
    assert.equal(a.z, b.z);
    assert.equal(a.resource, b.resource);
    assert(Math.abs(a.progress - b.progress) <= dt / 5 + 1e-7);
  }
  await writeFile(
    `reports/${name}-state-${Number(wk)}.json`,
    JSON.stringify(final),
  );
  await p.screenshot({ path: `reports/${name}-${Number(wk)}.png` });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      kind: "summary",
      engine: b.browserType().name(),
      realMs: Date.now() - begin,
      rounds,
      savedSeconds: final.state.time,
      freezeChecked,
      restored,
      maxBattleSeconds: Math.max(...windows.map((w) => w.seconds)),
      windows: windows.length,
      missedCards,
      errors,
    }),
  );
} finally {
  await b.close();
}
