import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { tank } from "../src/armor";
import { recruit, order, alive, center } from "../src/units";
import { pt, dist, free, slot } from "../src/map";
import { snapshot, restore } from "../src/save";
import { gunReady } from "../src/support";
const rows = [];
for (const role of ["rifle", "mg", "su85", "m10"] as const) {
  let chosen;
  search: for (const z of [60, 40, 80])
    for (let x = -100; x <= 60; x += 10) {
      const army = role === "m10" ? 0 : 2,
        g = new Battle(
          createMap("railway"),
          0,
          0,
          Math.random,
          true,
          false,
          false,
          [army, 1],
        );
      g.next = 1e6;
      g.seed = 19440623;
      for (const s of g.squads)
        for (const m of s.men) {
          m.hp = 0;
          m.cool = 999;
        }
      const reserve = slot(pt(110, -110), g.blocks);
      Object.assign(g.squads[3].men[0], reserve, { hp: 100 });
      g.squads[3].goal = { ...reserve };
      const from = pt(x + 0.13, z + 0.27),
        goal = pt(x + 0.13, z + 40.27),
        eFrom = pt(x + 32, z + 19),
        eGoal = pt(x + 6, z + 19);
      const actor =
        role === "rifle" || role === "mg"
          ? recruit(0, from.x, from.z, 0, role === "mg", army)
          : tank(0, 4, from.x, from.z, "destroyer", army);
      for (const m of actor.men) m.angle = 0;
      if (actor.vehicle) actor.vehicle.turret = 0;
      const enemy = recruit(1, eFrom.x, eFrom.z, 2, false, 1);
      for (const [i, m] of enemy.men.entries()) {
        m.cool = 999;
        if (i >= 3) m.hp = 0;
      }
      enemy.strength = 3;
      if (
        !alive(actor).every((m) =>
          free(m, g.blocks, actor.vehicle ? 1.59 : 0.32),
        ) ||
        !alive(enemy).every((m) => free(m, g.blocks)) ||
        !free(eGoal, g.blocks) ||
        !free(goal, g.blocks, actor.vehicle ? 1.59 : 0.32)
      )
        continue;
      g.squads[actor.id] = actor;
      g.squads[2] = enemy;
      order(actor, goal, g.blocks);
      order(enemy, eGoal, g.blocks);
      if (g.seen(enemy, 0) || !actor.men.some((m) => m.route.length)) continue;
      const view = {
          x: from.x + 5,
          z: from.z + 15,
          yaw: 0.05,
          zoom: 44,
          selected: [actor.id],
          fog: new Uint8Array(384 ** 2).fill(1),
        },
        data = snapshot(g, view),
        check = restore(data),
        s = check.squads[actor.id];
      let firstHold: number | undefined,
        firstShot: number | undefined,
        firstAutomatic: number | undefined,
        end: number | undefined;
      for (let i = 0; i < 1600; i++) {
        check.step();
        if (s.marchContact && firstHold == null) firstHold = check.time;
        const shots = check.shots.filter(
          (f) =>
            f.age === 0 &&
            f.kind !== "impact" &&
            f.kind !== "bounce" &&
            s.men.some((m) => dist(m, f.from) < 0.1),
        );
        if (shots.length && firstShot == null) firstShot = check.time;
        if (
          role === "mg" &&
          gunReady(s) &&
          shots.some((f) => dist(f.from, s.men[s.gunner]) < 0.1) &&
          firstAutomatic == null
        )
          firstAutomatic = check.time;
        if (
          firstShot != null &&
          !s.marchContact &&
          alive(s).every((m) => !m.route.length) &&
          dist(center(s), goal) < (s.vehicle ? 0.75 : 3)
        ) {
          end = check.time;
          break;
        }
      }
      if (
        firstHold == null ||
        firstShot == null ||
        end == null ||
        (role === "mg" && firstAutomatic == null)
      )
        continue;
      const info = {
        role,
        army,
        actor: actor.id,
        from,
        goal,
        enemyFrom: eFrom,
        enemyGoal: eGoal,
        firstHold,
        firstShot,
        firstAutomatic,
        end,
      };
      chosen = { data, info };
      break search;
    }
  assert(chosen, role);
  rows.push(chosen.info);
  writeFileSync(
    `reports/marchFire89-fixture-${role}.json`,
    JSON.stringify({
      ...chosen.data,
      view: { ...chosen.data.view, fog: Array.from(chosen.data.view.fog) },
    }),
  );
  console.log(JSON.stringify(chosen.info));
}
writeFileSync(
  "reports/marchFire89-fixtures.json",
  JSON.stringify(rows, null, 2),
);
