import assert from "node:assert/strict";
import test from "node:test";
import { moveMixed } from "../src/mixedMove";
import { reservations } from "../src/coverPlan";
import { recruit, march, alive } from "../src/units";
import { tank } from "../src/armor";
import { pt, village, free, dist, slot, type Block } from "../src/map";
import { vehicleObstacles } from "../src/mobility";
import { hullRadius } from "../src/weapons";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { snapshot, restore } from "../src/save";
import { cancelYield } from "../src/traffic";

function placeInfantry(s: ReturnType<typeof recruit>, blocks: Block[]) {
  const reserved: ReturnType<typeof pt>[] = [];
  for (const m of s.men) {
    Object.assign(m, slot(m, blocks, reserved));
    reserved.push(pt(m.x, m.z));
  }
}

for (const kind of [
  "armor",
  "heavy",
  "destroyer",
  "light",
  "carrier",
  "scout",
] as const)
  for (const lane of [-23, 0, 23])
    for (const team of [0, 1])
      for (const vehicleFirst of [false, true])
        test(
          "mixed group parks on crossing " + [kind, lane, team, vehicleFirst],
          () => {
            const sign = team ? -1 : 1,
              blocks = village(),
              infantry = recruit(team, lane - 1.5, sign * 9, 0),
              car = tank(team, 1, lane, sign * 14, kind),
              all = vehicleFirst ? [car, infantry] : [infantry, car];
            placeInfantry(infantry, blocks);
            assert.equal(moveMixed(all, pt(lane, 0), blocks, all), 0);
            assert(
              free(car.goal, vehicleObstacles(blocks, kind), hullRadius(kind)),
            );
            assert.deepEqual(car.men[0].route.at(-1), car.goal);
            const destinations = alive(infantry).map((m) => m.route.at(-1)!);
            assert(
              destinations.every(
                (p) => dist(p, car.goal) >= hullRadius(kind) + 0.5,
              ),
            );
            for (let i = 0; i < 700; i++) {
              const prev = { ...car.men[0] };
              march(all, blocks, 0.05);
              assert(dist(prev, car.men[0]) < 0.4, "continuous vehicle motion");
              assert(
                free(
                  car.men[0],
                  vehicleObstacles(blocks, kind),
                  hullRadius(kind) - 0.12,
                ),
              );
            }
            assert(
              dist(car.men[0], car.goal) < 0.3,
              JSON.stringify({ car: car.men[0], goal: car.goal }),
            );
            assert(
              alive(infantry).every((m, i) => dist(m, destinations[i]) < 0.3),
            );
          },
        );

for (const team of [0, 1])
  for (const lane of [-23, 0, 23])
    test("mixed group crosses to the other bank " + [team, lane], () => {
      const sign = team ? -1 : 1,
        blocks = village(),
        all = [
          recruit(team, lane, 9 * sign, 0),
          tank(team, 1, lane, 14 * sign, "heavy"),
        ];
      placeInfantry(all[0], blocks);
      assert.equal(moveMixed(all, pt(lane, -9 * sign), blocks, all), 0);
      const goals = all.map((s) => alive(s).map((m) => m.route.at(-1)!));
      for (let i = 0; i < 950; i++) march(all, blocks, 0.05);
      assert(
        all.every((s, j) =>
          alive(s).every((m, i) => dist(m, goals[j][i]) < 0.3),
        ),
      );
    });

test("three vehicles reserve distinct parking beside a stopped ally and wreck", () => {
  const blocks = village(),
    all = [
      tank(0, 0, -6, 25, "heavy"),
      tank(0, 1, 0, 25),
      tank(0, 2, 6, 25, "carrier"),
    ],
    stopped = tank(0, 3, 0, 14),
    wreck = tank(0, 4, 5, 14, "scout");
  wreck.men[0].hp = 0;
  const army = [...all, stopped, wreck];
  assert.equal(moveMixed(all, pt(0, 14), blocks, army), 0);
  for (const [i, a] of army.entries())
    for (const b of army.slice(i + 1))
      assert(
        dist(a.goal, b.goal) >=
          hullRadius(a.vehicle!.kind) + hullRadius(b.vehicle!.kind) + 0.1,
      );
  for (let i = 0; i < 1000; i++) march(army, blocks, 0.05);
  assert(all.every((s) => dist(s.men[0], s.goal) < 0.3));
});

for (const team of [0, 1])
  for (const lane of [-23, 0, 23])
    test(
      "two infantry squads and two vehicles cross in one order " + [team, lane],
      () => {
        const sign = team ? -1 : 1,
          blocks = village(),
          infantry = [
            recruit(team, lane - 1, sign * 9, 0),
            recruit(team, lane + 1, sign * 12, 1),
          ],
          cars = [
            tank(team, 2, lane, sign * 17, "heavy"),
            tank(team, 3, lane, sign * 23, "carrier"),
          ];
        infantry.forEach((s) => placeInfantry(s, blocks));
        for (const car of cars)
          Object.assign(
            car.men[0],
            slot(
              car.men[0],
              vehicleObstacles(blocks, car.vehicle!.kind),
              [],
              hullRadius(car.vehicle!.kind),
            ),
          );
        const all = [...cars, ...infantry];
        assert.equal(moveMixed(all, pt(lane, -12 * sign), blocks, all), 0);
        const goals = all.map((s) => alive(s).map((m) => m.route.at(-1)!));
        for (let i = 0; i < 1100; i++) march(all, blocks, 0.05);
        assert(
          all.every((s, j) =>
            alive(s).every((m, i) => dist(m, goals[j][i]) < 0.3),
          ),
        );
      },
    );

test("failed parking preserves the car order and reports a blocked vehicle", () => {
  const all = [tank(0, 0, 0, 14), tank(0, 1, 5, 14)],
    blocks: Block[] = [{ ...pt(0, 0), w: 70, d: 70, hp: 100, kind: "house" }],
    before = structuredClone(all);
  assert.equal(moveMixed(all, pt(0, 0), blocks, all), 2);
  assert.deepEqual(all, before);
});

test("mixed orders replay exactly after save and rebuild slots after stop and losses", () => {
  const g = new Battle(village());
  g.squads = [
    recruit(0, 0, 9, 0),
    tank(0, 1, 0, 14, "light"),
    tank(0, 2, -8, 14, "scout"),
  ];
  moveMixed(g.squads.slice(0, 2), pt(0, -9), g.blocks, g.squads);
  for (let i = 0; i < 40; i++) march(g.squads, g.blocks, 0.05);
  assert(g.squads[1].men[0].route.length > 0);
  const saved = snapshot(g, {
      x: 0,
      z: 0,
      yaw: 0.27,
      zoom: 32,
      selected: [0, 1],
      fog: new Uint8Array(9216),
    }),
    loaded = restore(saved);
  for (let i = 0; i < 600; i++) {
    march(g.squads, g.blocks, 0.05);
    march(loaded.squads, loaded.blocks, 0.05);
  }
  assert.deepEqual(loaded.squads, g.squads);
  const car = loaded.squads[1];
  moveMixed([car], pt(0, 20), loaded.blocks, loaded.squads);
  for (let i = 0; i < 20; i++) march(loaded.squads, loaded.blocks, 0.05);
  const old = { ...car.goal };
  assert(dist(car.men[0], old) > 3, "stop before arriving");
  cancelYield(car);
  car.men[0].route = [];
  car.goal = pt(car.men[0].x, car.men[0].z);
  const live = reservations([loaded.squads[2]], loaded.squads);
  assert(live.some((p) => dist(p, car.men[0]) < 0.01));
  assert(live.every((p) => dist(p, old) > 0.3 || dist(p, car.men[0]) < 0.01));
  loaded.squads[0].men.forEach((m) => (m.hp = 0));
  const fresh = structuredClone(loaded.squads);
  assert.equal(
    moveMixed([car, loaded.squads[2]], pt(0, 9), loaded.blocks, loaded.squads),
    0,
  );
  assert.equal(
    moveMixed([fresh[1], fresh[2]], pt(0, 9), loaded.blocks, fresh),
    0,
  );
  assert.deepEqual(loaded.squads, fresh);
});

test("a temporary hull detour retains the infantry destination", () => {
  const blocks = village(),
    infantry = recruit(0, 0, 3, 0),
    car = tank(0, 1, 0, 1);
  infantry.men = infantry.men.slice(0, 1);
  infantry.men[0].x = 0;
  moveMixed([infantry], pt(0, 0), blocks, [infantry, car]);
  // Use a direct order whose endpoint becomes covered by a temporary hull.
  infantry.men[0].route = [pt(0, 2), pt(0, 1), pt(0, 0)];
  march([infantry, car], blocks, 0.05);
  assert.deepEqual(infantry.men[0].route.at(-1), pt(0, 0));
  car.men[0].x = 12;
  car.men[0].z = 12;
  for (let i = 0; i < 160; i++) march([infantry, car], blocks, 0.05);
  assert(dist(infantry.men[0], pt(0, 0)) < 0.2);
});

test("mixed withdrawal allocates separate slots facing the base on both large maps", () => {
  for (const map of ["farmland", "railway"] as const) {
    for (const team of [0, 1]) {
      const blocks = createMap(map);
      const sign = team ? -1 : 1;
      const infantry = recruit(team, 0, sign * 24, 0);
      infantry.byRush = true;
      const tanks = [
        tank(team, 1, 0, sign * 20, "armor"),
        tank(team, 2, 0, sign * 16, "carrier"),
      ];
      const selected = [tanks[1], infantry, tanks[0]];
      const target = pt(0, sign * (worlds[map].base - 5));
      assert.equal(moveMixed(selected, target, blocks, selected, true), 0);
      assert(selected.every((s) => s.forceMarch));
      assert.equal(infantry.bounding, false);
      assert(dist(tanks[0].goal, tanks[1].goal) >= 4);
      for (const tank of tanks) {
        assert((target.z - tank.goal.z) * sign >= 4);
        assert.deepEqual(tank.men[0].route.at(-1), tank.goal);
      }
    }
  }
});
