import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { tank } from "../src/armor";
import { recruit, order, alive } from "../src/units";
import { pt, dist, free, slot } from "../src/map";
import { snapshot, restore } from "../src/save";
import { hullRadius } from "../src/weapons";

let chosen;
search: for (const z of [60, 80, 40])
  for (let x = -100; x <= 60; x += 10) {
    const g = new Battle(
      createMap("railway"),
      0,
      0,
      Math.random,
      true,
      false,
      false,
      [2, 1],
    );
    g.next = 1e6;
    g.seed = 19440623;
    for (const s of g.squads)
      for (const m of s.men) {
        m.hp = 0;
        m.cool = 999;
      }
    Object.assign(g.squads[3].men[0], slot(pt(110, -110), g.blocks), {
      hp: 100,
    });
    const from = pt(x + 0.13, z + 0.27),
      goal = pt(from.x, from.z + 40),
      s = tank(0, 4, from.x, from.z, "destroyer", 2),
      hull = tank(0, 6, from.x, from.z + 20, "armor", 2),
      enemy = recruit(1, from.x + 42, from.z + 19, 2, false, 1);
    hull.men[0].hp = 0;
    s.men[0].angle = 0;
    s.vehicle!.turret = 0;
    for (const [i, m] of enemy.men.entries()) {
      m.cool = 999;
      if (i >= 3) m.hp = 0;
    }
    enemy.strength = 3;
    if (
      ![from, goal].every((p) => free(p, g.blocks, hullRadius("destroyer"))) ||
      !free(hull.men[0], g.blocks, hullRadius("armor")) ||
      !alive(enemy).every((m) => free(m, g.blocks))
    )
      continue;
    g.squads[4] = s;
    g.squads[6] = hull;
    g.squads[2] = enemy;
    order(s, goal, g.blocks);
    order(enemy, pt(from.x + 6, from.z + 19), g.blocks);
    if (g.seen(enemy, 0)) continue;
    const data = snapshot(g, {
        x: from.x + 5,
        z: from.z + 18,
        yaw: 0.05,
        zoom: 44,
        selected: [4],
        fog: new Uint8Array(384 ** 2).fill(1),
      }),
      check = restore(data),
      actor = check.squads[4];
    let recoveryAt: number | undefined,
      firstHold: number | undefined,
      firstShot: number | undefined,
      end: number | undefined,
      violation = false;
    for (let i = 0; i < 1600; i++) {
      check.step();
      if (actor.vehicle!.recovery && recoveryAt == null)
        recoveryAt = check.time;
      if (actor.marchContact) {
        firstHold ??= check.time;
        if (recoveryAt == null || actor.men[0].route.length) {
          violation = true;
          break;
        }
      }
      if (
        check.shots.some(
          (f) =>
            f.age === 0 &&
            f.kind !== "impact" &&
            f.kind !== "bounce" &&
            dist(f.from, actor.men[0]) < 0.1,
        )
      )
        firstShot ??= check.time;
      if (
        firstShot != null &&
        !actor.marchContact &&
        !actor.men[0].route.length &&
        dist(actor.men[0], goal) < 0.75
      ) {
        end = check.time;
        break;
      }
    }
    if (
      violation ||
      recoveryAt == null ||
      firstHold == null ||
      firstShot == null ||
      end == null
    )
      continue;
    chosen = {
      data,
      info: {
        role: "su85",
        army: 2,
        actor: 4,
        from,
        goal,
        recoveryAt,
        firstHold,
        firstShot,
        end,
      },
    };
    break search;
  }
assert(chosen, "full railway recovery contact must finish");
writeFileSync(
  "reports/contactRecovery90-fixture-su85.json",
  JSON.stringify({
    ...chosen.data,
    view: { ...chosen.data.view, fog: Array.from(chosen.data.view.fog) },
  }),
);
writeFileSync(
  "reports/contactRecovery90-fixtures.json",
  JSON.stringify([chosen.info], null, 2),
);
console.log(JSON.stringify(chosen.info));
