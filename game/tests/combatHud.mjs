import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const before = process.argv.includes("--before");
const server = await createServer({
  server: { host: "127.0.0.1", port: 5331, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const rows = [];
try {
  await mkdir("reports", { recursive: true });
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [740, 360],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(45000);
    const errors = [];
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
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForSelector("#boot", { state: "detached" });
    const roles = await p.evaluate(async () => {
      const { combatHudScene } = await import("/tests/combatHudScene.ts"),
        { snapshot, storeMatch } = await import("/src/save.ts");
      const f = combatHudScene();
      await storeMatch("manual", snapshot(f.g, f.view));
      return f.roles;
    });
    await p.reload();
    await p.tap("#manual");
    for (const [role, id] of Object.entries(roles)) {
      if (
        before &&
        role !==
          { 320: "engineer", 390: "engineer", 568: "infantry", 740: "vehicle" }[
            width
          ]
      )
        continue;
      await p.tap("#s" + id);
      await p.waitForFunction(
        (id) =>
          document.getElementById("s" + id)?.getAttribute("aria-pressed") ===
          "true",
        id,
      );
      await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      const layout = await p.evaluate(() => {
        const rect = (e) => {
          const r = e.getBoundingClientRect();
          return {
            x: r.x,
            y: r.y,
            w: r.width,
            h: r.height,
            right: r.right,
            bottom: r.bottom,
          };
        };
        const visible = (e) => !e.hidden && e.getBoundingClientRect().width > 0;
        const buttons = [...document.querySelectorAll("#actions button")]
          .filter(visible)
          .map((e) => ({
            id: e.id,
            text: e.textContent,
            ...rect(e),
            client: e.clientWidth,
            scroll: e.scrollWidth,
          }));
        const left = Math.min(...buttons.map((x) => x.x)),
          right = Math.max(...buttons.map((x) => x.right)),
          top = Math.min(...buttons.map((x) => x.y)),
          bottom = Math.max(...buttons.map((x) => x.bottom));
        return {
          buttons,
          envelope: {
            w: right - left,
            h: bottom - top,
            area: (right - left) * (bottom - top),
          },
          score: rect(document.getElementById("score")),
          hq: rect(document.getElementById("openHQ")),
          pause: rect(document.getElementById("pause")),
          cards: rect(document.getElementById("cards")),
          hint: document.getElementById("hint").hidden
            ? null
            : rect(document.getElementById("hint")),
          pageOverflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      rows.push({ width, height, role, layout, errors });
      if (before || role === "engineer" || role === "vehicle")
        await p.screenshot({
          path: `reports/combat-hud-${before ? "before" : "after"}-${width}-${role}.png`,
        });
      if (!before) {
        const overlaps = (a, b) =>
          Math.min(a.right, b.right) - Math.max(a.x, b.x) > 1 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y) > 1;
        for (const b of layout.buttons) {
          assert(
            b.w >= 43.5 && b.h >= 43.5,
            `Small target ${width}/${role}/${b.id}`,
          );
          assert(
            b.x >= 0 &&
              b.y >= 0 &&
              b.right <= width + 1 &&
              b.bottom <= height + 1,
            `Offscreen ${b.id}`,
          );
          assert(b.scroll <= b.client + 1, `Overflow ${b.id}`);
          assert(
            !overlaps(b, layout.cards),
            `Card overlap ${width}/${role}/${b.id}`,
          );
        }
        for (let i = 0; i < layout.buttons.length; i++)
          for (let j = i + 1; j < layout.buttons.length; j++)
            assert(
              !overlaps(layout.buttons[i], layout.buttons[j]),
              `Overlapping commands ${width}/${role}/${layout.buttons[i].id}/${layout.buttons[j].id}`,
            );
        assert(
          !overlaps(layout.score, layout.hq) &&
            !overlaps(layout.hq, layout.pause),
          "Overlapping top HUD",
        );
        assert(!layout.pageOverflow);
        if (role === "engineer") {
          await p.tap("#bags");
          await p.waitForSelector("#bags.active");
          await p.tap("#stop");
          await p.waitForFunction(
            () => !document.getElementById("bags").classList.contains("active"),
          );
        }
        if (role === "vehicle") {
          await p.tap("#reverse");
          await p.waitForSelector("#reverse.active");
          await p.tap("#stop");
          await p.tap("#repair");
          await p.waitForFunction(() =>
            document.getElementById("repair").textContent.includes("Прервать"),
          );
          await p.tap("#repair");
        }
        if (role === "mortar") {
          await p.tap("#bomb");
          await p.tap("#stop");
        }
        if (role === "gun") {
          await p.tap("#turn");
          await p.waitForSelector("#turn.active");
          await p.tap("#stop");
        }
      }
    }
    if (!before) {
      for (const key of [1, 2, 3]) await p.keyboard.press("Control+" + key);
      await p.waitForSelector("#squadKey3", { state: "visible" });
      const groupsOverlap = await p.evaluate(() => {
        const group = document
          .getElementById("squadsBar")
          .getBoundingClientRect();
        return [...document.querySelectorAll("#actions button")].some((e) => {
          if (e.hidden) return false;
          const b = e.getBoundingClientRect();
          return (
            Math.min(group.right, b.right) - Math.max(group.left, b.left) > 1 &&
            Math.min(group.bottom, b.bottom) - Math.max(group.top, b.top) > 1
          );
        });
      });
      assert.equal(groupsOverlap, false, "Группы перекрывают приказы");
      await p.tap("#s0");
      await p.tap("#squadKey1");
      await p.waitForSelector("#s" + roles.gun + ".active");
      await p.tap("#group");
      await p.tap("#stop");
      await p.tap("#openHQ");
      await p.tap("#closeHQ");
      await p.tap("#pause");
      await p.tap("#save");
      await p.waitForFunction(
        () => document.getElementById("save").textContent === "Сохранено",
      );
      await p.reload();
      await p.tap("#manual");
      await p.waitForSelector("#pause", { state: "visible" });
      for (const mode of [0, 3, 5]) {
        await p.tap("#pause");
        await p.selectOption("#mode", { index: mode });
        await p.tap("#new");
        const top = await p.evaluate(() => {
          const items = ["score", "openHQ", "pause"]
            .map((id) => document.getElementById(id))
            .filter((e) => !e.hidden);
          const rects = items.map((e) => ({
            id: e.id,
            box: e.getBoundingClientRect(),
            overflow: e.scrollWidth > e.clientWidth + 1,
          }));
          return rects.map((a, i) => ({
            id: a.id,
            overflow: a.overflow,
            offscreen: a.box.left < 0 || a.box.right > innerWidth,
            overlap: rects
              .slice(i + 1)
              .some(
                (b) =>
                  Math.min(a.box.right, b.box.right) -
                    Math.max(a.box.left, b.box.left) >
                  1,
              ),
          }));
        });
        assert(
          top.every((e) => !e.overlap && !e.overflow && !e.offscreen),
          JSON.stringify({ width, mode, top }),
        );
      }
    }
    assert.deepEqual(errors, []);
    await p.close();
  }
  await writeFile(
    `reports/combat-hud-${before ? "before" : "after"}.json`,
    JSON.stringify(rows, null, 2),
  );
  console.log(
    JSON.stringify({
      cases: rows.length,
      errors: rows.flatMap((r) => r.errors),
    }),
  );
} finally {
  await browser.close();
  await server.close();
}
