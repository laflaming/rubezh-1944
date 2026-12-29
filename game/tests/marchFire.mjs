import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const wk = process.argv.includes("--webkit"),
  recovery = process.argv.includes("--recovery"),
  display = process.argv.includes("--route-display"),
  suite = recovery ? "contactRecovery90" : "marchFire89",
  output = display ? "routeDisplay93" : suite,
  infos = JSON.parse(await readFile(`reports/${suite}-fixtures.json`, "utf8"));
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    });
try {
  const p = await browser.newPage({
      viewport: { width: 740, height: 360 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 1,
    }),
    errors = [],
    rows = [];
  p.setDefaultTimeout(90000);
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
  const slot = async (data) =>
    p.evaluate(
      (d) =>
        new Promise((resolve, reject) => {
          const r = indexedDB.open("pereprava", 1);
          r.onerror = () => reject(r.error);
          r.onsuccess = () => {
            const db = r.result,
              tx = db.transaction("matches", d ? "readwrite" : "readonly"),
              store = tx.objectStore("matches");
            if (d) {
              d.view.fog = new Uint8Array(d.view.fog);
              store.put(d, "manual");
              tx.oncomplete = () => {
                db.close();
                resolve();
              };
            } else {
              const q = store.get("manual");
              q.onsuccess = () => {
                db.close();
                resolve({
                  ...q.result,
                  view: {
                    ...q.result.view,
                    fog: Array.from(q.result.view.fog),
                  },
                });
              };
              q.onerror = () => reject(q.error);
            }
            tx.onabort = () => reject(tx.error);
          };
        }),
      data,
    );
  const save = async (pause = true) => {
    if (pause) await p.tap("#pause");
    await p.tap("#save");
    await p.waitForFunction(
      () => document.querySelector("#save")?.textContent === "Сохранено",
    );
    return slot();
  };
  const run = async () => {
    await p.reload();
    await p.tap("#manual");
  };
  const time = async (t) =>
    p.waitForFunction((t) => {
      const a = window.frameCosts;
      if (a.length > 900) a.splice(0, 400);
      return a.at(-1)?.[5] >= t;
    }, t);
  // Find the solid centre of a destination diamond at its saved world point.
  const destinationVisible = async (goal, pending, stopFrame = false) =>
    p.waitForFunction(
      ({ goal, pending, stopFrame }) => {
        const canvas = document.querySelector("#mini");
        const x = Math.round(108 + goal.x * 0.75);
        const y = Math.round(108 + goal.z * 0.75);
        const pixels = canvas
          .getContext("2d")
          .getImageData(x - 2, y - 2, 5, 5).data;
        const color = pending ? [255, 214, 138] : [183, 235, 255];
        for (let i = 0; i < pixels.length; i += 4)
          if (color.every((channel, j) => pixels[i + j] === channel)) {
            if (stopFrame) document.getElementById("pause").click();
            return true;
          }
        return false;
      },
      { goal, pending, stopFrame },
    );
  for (const info of infos) {
    const fixture = JSON.parse(
      await readFile(`reports/${suite}-fixture-${info.role}.json`, "utf8"),
    );
    await p.setViewportSize({
      width: info.role === "rifle" ? 640 : info.role === "su85" ? 844 : 740,
      height: info.role === "su85" ? 390 : 360,
    });
    await p.goto(
      (process.env.GAME_URL ?? "http://localhost:3004") + "/?profile=1",
    );
    await p.waitForSelector("#boot", { state: "detached" });
    await slot(fixture);
    await run();
    assert.equal(
      await p.locator(".tag.enemy").count(),
      0,
      "opponent starts outside current sight",
    );
    if (display) {
      await destinationVisible(info.goal, false);
      await destinationVisible(info.goal, true, true);
    } else {
      await p.waitForFunction(
        ({ id, pause }) => {
          if (!document.getElementById("s" + id)?.textContent.includes("Бой"))
            return false;
          if (pause) document.getElementById("pause").click();
          return true;
        },
        { id: info.actor, pause: recovery },
      );
    }
    assert((await p.locator(".tag.enemy").count()) > 0);
    await p.screenshot({
      path: `reports/${output}-contact-${Number(wk)}-${info.role}.png`,
      ...(display
        ? {
            style:
              "#menu { visibility: hidden } #hud::before { display: none } #hud > :not(#menu) { visibility: visible !important }",
          }
        : {}),
    });
    const middle = await save(!recovery && !display),
      actor = middle.state.squads[info.actor];
    await writeFile(
      `reports/${output}-middle-${Number(wk)}-${info.role}.json`,
      JSON.stringify(middle),
    );
    assert(actor.marchContact);
    if (recovery) assert.deepEqual(actor.vehicle.recovery, info.goal);
    assert.deepEqual(actor.goal, info.goal);
    assert(actor.men.every((m) => m.hp <= 0 || m.route.length === 0));
    if (display) {
      await run();
      await destinationVisible(info.goal, true);
      console.log("Цель восстановлена после загрузки");
      await p.tap("#stop");
      const stopped = await save();
      const unit = stopped.state.squads[info.actor];
      assert(!unit.marchContact && !unit.vehicle?.recovery);
      assert(unit.men.every((m) => !m.route.length));
      await p.tap("#resume");
      await time(stopped.state.time + 0.3);
      await p.waitForFunction((goal) => {
        const canvas = document.querySelector("#mini");
        const pixel = canvas
          .getContext("2d")
          .getImageData(
            Math.round(108 + goal.x * 0.75),
            Math.round(108 + goal.z * 0.75),
            1,
            1,
          ).data;
        return pixel[0] !== 255 || pixel[1] !== 214 || pixel[2] !== 138;
      }, info.goal);
      rows.push({ role: info.role, restoredDestination: true, stopped: true });
      continue;
    }
    if (info.role === "rifle" || recovery) {
      await p.tap("#resume");
      await p.tap("#s" + info.actor);
      await p.tap("#stop");
      const stopped = await save();
      assert(!stopped.state.squads[info.actor].marchContact);
      if (recovery) assert(!stopped.state.squads[info.actor].vehicle.recovery);
      await p.tap("#resume");
      await time(stopped.state.time + 2);
      const later = await save();
      assert(later.state.squads[info.actor].men.every((m) => !m.route.length));
      for (const [i, m] of later.state.squads[info.actor].men.entries())
        assert(
          Math.hypot(
            m.x - stopped.state.squads[info.actor].men[i].x,
            m.z - stopped.state.squads[info.actor].men[i].z,
          ) < 0.01,
        );
      await slot(middle);
    }
    if (info.role === "m10") {
      await p.tap("#resume");
      await p.tap("#s" + info.actor);
      await p.tap("#back");
      await p.waitForTimeout(200);
      const retreat = await save(),
        s = retreat.state.squads[info.actor];
      assert(!s.marchContact && s.forceMarch);
      assert.notDeepEqual(s.goal, info.goal);
      await slot(middle);
    }
    await run();
    await time(
      Math.max(
        middle.state.time + 0.5,
        (info.firstAutomatic ?? info.firstShot) + 0.8,
      ),
    );
    const shooting = await save(),
      s = shooting.state.squads[info.actor];
    assert.deepEqual(s.goal, info.goal);
    if (info.role === "rifle")
      assert(
        s.xp > 0 ||
          s.men.some(
            (m) => m.ammo < fixture.state.squads[info.actor].men[0].ammo,
          ),
      );
    if (info.role === "mg")
      assert(
        s.belt < 24 || s.beltTime > 0,
        "mounted gun has fired, beyond escort rifles",
      );
    if (info.role === "su85" || info.role === "m10")
      assert(s.men[0].cool > 0, "cannon has fired");
    await run();
    await time(info.end + 3);
    const profile = await p.evaluate(() => {
      const a = window.frameCosts;
      return {
        frames: a.length,
        cpu: [0, 1, 2, 3].map(
          (i) => a.reduce((n, r) => n + r[i], 0) / a.length,
        ),
        maxSimulation: Math.max(...a.map((r) => r[0])),
      };
    });
    await p.screenshot({
      path: `reports/${output}-arrived-${Number(wk)}-${info.role}.png`,
    });
    const final = await save(),
      unit = final.state.squads[info.actor];
    assert(!unit.marchContact);
    if (recovery) assert(!unit.vehicle.recovery);
    assert.deepEqual(unit.goal, info.goal);
    assert(unit.men.every((m) => m.hp <= 0 || m.route.length === 0));
    const men = unit.men.filter((m) => m.hp > 0),
      c = men.reduce(
        (p, m) => ({ x: p.x + m.x / men.length, z: p.z + m.z / men.length }),
        { x: 0, z: 0 },
      );
    const distance = Math.hypot(c.x - info.goal.x, c.z - info.goal.z);
    assert(distance < (unit.vehicle ? 0.75 : 3));
    assert.equal(final.state.worldId, "railway");
    assert.equal(
      await p.locator("#quality").evaluate((e) => e.selectedIndex),
      0,
    );
    await writeFile(
      `reports/${output}-state-${Number(wk)}-${info.role}.json`,
      JSON.stringify(final),
    );
    rows.push({
      role: info.role,
      army: info.army,
      time: final.state.time,
      distance,
      xp: unit.xp,
      belt: unit.belt,
      profile,
    });
    console.log(
      JSON.stringify({ progress: info.role, time: final.state.time, distance }),
    );
  }
  assert.deepEqual(errors, []);
  await writeFile(
    `reports/${output}-browser-${Number(wk)}.json`,
    JSON.stringify(
      { engine: browser.browserType().name(), rows, errors },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify({ engine: browser.browserType().name(), rows, errors }),
  );
} finally {
  await browser.close();
}
