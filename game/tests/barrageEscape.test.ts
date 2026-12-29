import assert from "node:assert/strict";
import test from "node:test";
import { Battle } from "../src/combat";
import { tank } from "../src/armor";
import { village, pt, dist, free, slot } from "../src/map";
import { dangerRadius, hullRadius } from "../src/weapons";
import { pickup, transport, drop } from "../src/transport";
import { strategy } from "../src/strategy";
import { escapeBarrage, warnedZones } from "../src/barrageEscape";
import { vehicleObstacles } from "../src/mobility";
import { march, alive, recruit, order } from "../src/units";
import { snapshot, restore } from "../src/save";
import { request, costs } from "../src/supply";

function loaded(team: number, level = 1) {
  const g = new Battle(village(), 1 - team, level, Math.random, true, true),
    sign = team ? -1 : 1,
    id = 4 + team,
    inf = g.squads[team * 2];
  g.next = Infinity;
  g.time = 20;
  g.seed = 19441011;
  for (const s of g.squads) for (const m of s.men) m.cool = 999;
  g.squads[id] = tank(team, id, 0, sign * 15, "carrier");
  const car = g.squads[id];
  car.men[0].cool = 999;
  for (const m of inf.men) m.z -= sign * 2;
  assert.equal(pickup(g, car, inf), "");
  transport(g);
  assert.equal(inf.carrier, id);
  car.holdUntil = 52;
  for (const bank of g.supply!.teams) bank.men = bank.ammo = bank.fuel = 0;
  return { g, car, inf, sign };
}
function warning(g: Battle, x: number, z: number, team = 1) {
  g.shells.push({
    kind: "barrage",
    team,
    age: 0.5,
    duration: 12,
    from: pt(x, z),
    to: pt(x, z),
  });
}
for (const team of [0, 1])
  for (const level of [1, 2])
    for (const friendly of [false, true])
      test(
        "loaded carrier escapes before unloading " + [team, level, friendly],
        () => {
          const { g, car, inf, sign } = loaded(team, level);
          warning(g, 0, sign * 15, friendly ? team : 1 - team);
          strategy(g, team);
          assert.equal(inf.carrier, car.id);
          assert.equal(car.vehicle!.passenger, inf.id);
          assert(dist(car.goal, pt(0, sign * 15)) > dangerRadius + 6.5);
          assert.deepEqual(car.men[0].route.at(-1), car.goal);
          const goal = { ...car.goal };
          strategy(g, team);
          assert.deepEqual(car.goal, goal, "keep an existing safe route");
          assert.equal(g.supply!.teams[team].fuel, 0);
          for (let i = 0; i < 50; i++) g.step();
          assert.equal(inf.carrier, car.id);
          const view = {
              x: 0,
              z: 15 * sign,
              zoom: 38,
              yaw: 0.27,
              selected: [car.id],
              fog: new Uint8Array(9216),
            },
            copy = restore(snapshot(g, view));
          assert(car.men[0].route.length > 0);
          for (let i = 0; i < 130; i++) {
            if (i % 25 === 0) {
              strategy(g, team);
              strategy(copy, team);
            }
            g.step();
            copy.step();
            // Faster, smoother driving may finish evacuation before this
            // fixed observation window. Check safety rather than old timing.
            if (inf.carrier == null) {
              assert(dist(car.men[0], pt(0, sign * 15)) > dangerRadius + 6.5);
              assert(
                alive(inf).every(
                  (m) => dist(m, pt(0, sign * 15)) > dangerRadius,
                ),
              );
            }
          }
          assert.deepEqual(snapshot(copy, view).state, snapshot(g, view).state);
        },
      );

for (const kind of [
  "armor",
  "heavy",
  "destroyer",
  "light",
  "carrier",
  "scout",
] as const)
  for (const [x, z] of [
    [0, 34],
    [34, 34],
    [-34, -34],
    [6, 5],
    [23, 0],
    [-26, 18],
  ])
    test("escape goal is dry, reachable and in bounds " + [kind, x, z], () => {
      const g = new Battle(village(), 0, 1, Math.random, true, true),
        blocks = vehicleObstacles(g.blocks, kind),
        radius = hullRadius(kind),
        start = slot(pt(x, z), blocks, [], radius),
        car = tank(0, 0, start.x, start.z, kind);
      g.squads = [car];
      warning(g, start.x, start.z - 1);
      assert(escapeBarrage(g, car, warnedZones(g)));
      assert(free(car.goal, blocks, radius));
      assert(dist(car.goal, g.shells[0].from) > dangerRadius);
      assert.deepEqual(car.men[0].route.at(-1), car.goal);
      for (let i = 0; i < 650; i++) {
        const prev = { ...car.men[0] };
        march(g.squads, g.blocks, 0.05);
        assert(dist(prev, car.men[0]) < 0.4);
        assert(free(car.men[0], blocks, radius - 0.12));
      }
      assert(dist(car.men[0], car.goal) < 0.3);
    });

test("the escape endpoint avoids both announced salvos and a stopped ally", () => {
  const { g, car } = loaded(0);
  warning(g, 0, 15);
  warning(g, 0, 31);
  const ally = tank(0, 6, -16, 15);
  g.squads.push(ally);
  strategy(g, 0);
  assert(g.shells.every((f) => dist(car.goal, f.from) > dangerRadius + 6.5));
  assert(
    dist(car.goal, ally.men[0]) > hullRadius("carrier") + hullRadius("armor"),
  );
  assert.deepEqual(car.men[0].route.at(-1), car.goal);
});

test("destroying a barrier opens an escape on the next AI decision", () => {
  const { g, car } = loaded(0);
  const wall = { ...pt(0, 15), kind: "wall", hp: 100, w: 70, d: 70 };
  g.blocks = [wall];
  warning(g, 0, 15);
  strategy(g, 0);
  assert.equal(car.men[0].route.length, 0);
  assert.equal(car.vehicle!.passenger, 0);
  wall.hp = 0;
  strategy(g, 0);
  assert(car.men[0].route.length > 0);
  assert(dist(car.goal, pt(0, 15)) > dangerRadius + 6.5);
});

test("after a normal salvo the surviving carrier can unload on safe ground", () => {
  const { g, car, inf } = loaded(0);
  Object.assign(g.squads[5].men[0], pt(0, 6));
  g.supply!.teams[1].ammo = costs.barrage.ammo;
  assert.equal(request(g, 1, "barrage", undefined, pt(0, 15)), "");
  g.step();
  strategy(g, 0);
  assert.equal(inf.carrier, car.id);
  for (let i = 0; i < 340; i++) g.step();
  assert.equal(g.shells.filter((f) => f.kind === "barrage").length, 0);
  assert(car.men[0].hp > 0);
  assert(dist(car.men[0], pt(0, 15)) > dangerRadius + 6.5);
  assert.equal(drop(g, car), "");
  assert.equal(inf.carrier, undefined);
  assert(
    alive(inf).every(
      (m) => free(m, g.blocks) && dist(m, pt(0, 15)) > dangerRadius,
    ),
  );
});

test("easy AI and unannounced artillery retain the transport order", () => {
  for (const reason of ["easy", "unannounced"]) {
    const { g, car } = loaded(0, reason === "easy" ? 0 : 1);
    warning(g, 0, 15);
    if (reason === "unannounced") g.shells[0].age = 0;
    const before = structuredClone(car);
    assert.equal(escapeBarrage(g, car, warnedZones(g)), false);
    assert.deepEqual(car, before);
  }
});

test("an infantryman already at safety does not reshuffle the escape formation", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true),
    inf = recruit(0, 0, 15, 0);
  g.squads = [inf];
  warning(g, 0, 15);
  order(inf, pt(0, 24), g.blocks);
  const m = inf.men[0];
  Object.assign(m, m.route.at(-1));
  m.route = [];
  const before = structuredClone(inf);
  assert(escapeBarrage(g, inf, warnedZones(g)));
  assert.deepEqual(inf, before);
});

test("a carrier outside the warning does not override evacuating infantry with a pickup", () => {
  const g = new Battle([], 0, 1, Math.random, true, true),
    inf = recruit(0, 0, 18, 0),
    car = tank(0, 1, 0, 28, "carrier");
  g.time = 20;
  g.squads = [inf, car];
  for (const bank of g.supply!.teams) bank.men = bank.ammo = bank.fuel = 0;
  warning(g, 0, 18);
  strategy(g, 0);
  assert.equal(inf.boarding, undefined);
  assert(
    alive(inf).every(
      (m) => m.route.at(-1) && dist(m.route.at(-1)!, pt(0, 18)) > dangerRadius,
    ),
  );
});
