import assert from "node:assert/strict";
import test from "node:test";
import { contactRecoveryScene } from "./contactRecoveryScene";
import { drive, tank } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
import { snapshot, restore } from "../src/save";
import { hullRadius, type Chassis } from "../src/weapons";

for (const east of [false, true])
  for (const team of [0, 1])
    test(`SU-85 holds after a real hull detour then resumes ${east}/${team}`, () => {
      const { g, s, hull, goal, spawn, enemyId } = contactRecoveryScene(
        east,
        team,
      );
      for (let i = 0; i < 300 && !s.vehicle!.recovery; i++) g.step();
      assert(s.vehicle!.recovery, "normal obstruction creates recovery");
      spawn();
      let held = false,
        shots = 0,
        saved = false,
        loaded = g;
      for (let i = 0; i < 120; i++) {
        g.step();
        if (saved) loaded.step();
        if (s.marchContact) {
          held = true;
          assert.equal(
            s.men[0].route.length,
            0,
            "recovery cannot reopen a held route",
          );
          assert(
            Math.abs(s.vehicle!.speed) < 0.001,
            "blocked hull is stationary before aiming",
          );
          assert.deepEqual(s.goal, goal);
          assert.deepEqual(
            s.vehicle!.recovery,
            goal,
            "detour recovery is retained",
          );
          if (!saved) {
            loaded = restore(
              snapshot(g, {
                x: 25,
                z: 35,
                yaw: 0,
                zoom: 44,
                selected: [s.id],
                fog: new Uint8Array(256 ** 2),
              }),
            );
            saved = true;
          }
        }
        shots += g.shots.filter(
          (f) =>
            f.age === 0 &&
            f.kind !== "impact" &&
            f.kind !== "bounce" &&
            dist(f.from, s.men[0]) < 0.1,
        ).length;
        assert(
          dist(s.men[0], hull.men[0]) >=
            hullRadius("destroyer") + hullRadius("armor") + 0.12 - 1e-8,
        );
        if (saved) {
          assert.equal(loaded.seed, g.seed);
          assert.deepEqual(loaded.squads, g.squads);
        }
      }
      assert(held && shots > 0 && saved);
      for (const battle of [g, loaded])
        for (const m of battle.squads[enemyId].men) m.hp = 0;
      for (let i = 0; i < 800; i++) {
        g.step();
        loaded.step();
        assert.deepEqual(loaded.squads, g.squads);
      }
      assert(!s.marchContact && !s.vehicle!.traffic && !s.vehicle!.recovery);
      assert.equal(s.men[0].route.length, 0);
      assert(dist(s.men[0], goal) < 0.75);
    });

for (const army of [0, 1, 2] as const)
  for (const kind of [
    "armor",
    "light",
    "scout",
    "carrier",
    "heavy",
    "destroyer",
  ] as Chassis[]) {
    if (
      (army === 0 && kind === "heavy") ||
      (army === 1 && kind === "destroyer")
    )
      continue;
    for (const collision of [false, true])
      test(`driver does not replan a fire hold ${army}/${kind}/collision=${collision}`, () => {
        const { g } = contactRecoveryScene(),
          s = tank(0, 4, 0, 15, kind, army),
          goal = pt(0, 65);
        s.men[0].angle = 0;
        order(s, goal, g.blocks);
        s.men[0].route = [];
        s.marchContact = {
          goal,
          bounds: false,
          rush: false,
          reverse: false,
          target: -1,
          until: 8,
          lastSeen: 0,
          checkAfter: 0.2,
        };
        const hull = tank(
          0,
          6,
          0,
          15 + 2 * hullRadius(kind) + 0.12,
          kind,
          army,
        );
        hull.men[0].hp = 0;
        if (collision) {
          s.vehicle!.speed = 2;
          s.vehicle!.blocked = 5;
        } else s.vehicle!.recovery = { ...goal };
        for (let i = 0; i < 40; i++) {
          drive(s, g.blocks, [s, hull], 0.05);
          assert.equal(s.men[0].route.length, 0);
          assert(s.marchContact);
          assert.deepEqual(s.goal, goal);
        }
        assert(dist(s.men[0], pt(0, 15)) < 0.001);
        // A fresh order still cancels the hold and creates an ordinary route.
        order(s, pt(-10, 15), g.blocks);
        assert(!s.marchContact && !s.vehicle!.recovery);
        for (let i = 0; i < 350; i++) drive(s, g.blocks, [s, hull], 0.05);
        assert(dist(s.men[0], s.goal) < 0.75);
      });
  }
