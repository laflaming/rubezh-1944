import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { opening, openingGoal } from "../src/opening";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
import { debrief } from "../src/debrief";
function game() {
  return new Battle(village(), 0, 1, Math.random, true, true, true);
}
for (const t of [0, 1]) {
  test(
    "Opening choices survive save and do not consume combat randomness " + t,
    () => {
      const choices = new Set();
      for (let i = 0; i < 40; i++) {
        const g = game(),
          seed = (g.seed = 19440802 + i * 104729);
        const plan = opening(g, t);
        choices.add(plan);
        assert.equal(g.seed, seed);
        g.random();
        const b = restore(
          structuredClone(
            snapshot(g, {
              x: 0,
              z: 0,
              yaw: 0,
              zoom: 40,
              selected: [0],
              fog: new Uint8Array(9216),
            }),
          ),
        );
        assert.equal(opening(b, t), plan);
      }
      assert.equal(choices.size, 3);
    },
  );
  test(
    "First squad covers the bridge, flanks or advances with the selected plan " +
      t,
    () => {
      for (const plan of ["screen", "flank", "bridge"] as const) {
        const g = game(),
          s = g.squads[t * 2];
        g.supply!.teams[t].opening = plan;
        strategy(g, t);
        assert.equal(
          s.goal.x,
          plan === "bridge" ? 0 : (t ? -1 : 1) * (plan === "screen" ? -6 : 23),
        );
        g.time = 14;
        assert.equal(openingGoal(g, s), undefined);
      }
    },
  );
}
test("Give up the initial assignment when cover or support is lost", () => {
  const g = game(),
    s = g.squads[0],
    map = g.supply!;
  map.teams[0].opening = "screen";
  const wall = openingGoal(g, s)!.point;
  g.blocks.find((b) => b === wall)!.hp = 0;
  assert.equal(openingGoal(g, s), undefined);
  map.teams[0].opening = "flank";
  s.stress = 0.6;
  assert.equal(openingGoal(g, s), undefined);
  s.stress = 0;
  map.nodes[0].contested = true;
  assert.equal(openingGoal(g, s), undefined);
});
test("Rookie and standard modes keep their previous priorities", () => {
  const g = game();
  g.level = 0;
  strategy(g, 1);
  assert.equal(g.supply!.teams[1].opening, undefined);
  g.level = 1;
  g.breakthrough = false;
  strategy(g, 1);
  assert.equal(g.supply!.teams[1].opening, undefined);
});
test("Report includes replacements and reveals enemy plan only after match", () => {
  const g = game();
  g.supply!.teams[1].opening = "screen";
  g.supply!.teams[0].replaced = 2;
  g.squads[0].men[1].hp = 0;
  g.squads[5].men[0].hp = 0;
  assert.equal(debrief(g), "");
  g.winner = 0;
  assert.match(debrief(g), /Прикрытие у стены/);
  assert.match(debrief(g), /Потери пехоты<\/th><td>3<\/td>/);
  assert.match(debrief(g), /Потери техники<\/th><td>0<\/td><td>1/);
});

for (const t of [0, 1]) {
  test("Bridge screen keeps the starting vehicle behind infantry " + t, () => {
    const g = game(),
      car = g.squads[4 + t],
      sign = t ? -1 : 1;
    g.supply!.teams[t].opening = "screen";
    strategy(g, t);
    assert.deepEqual(car.goal, { x: -2 * sign, z: 10 * sign });
    assert.ok(car.men[0].route.length);
    g.time = 8;
    strategy(g, t);
    assert.notDeepEqual(car.goal, { x: -2 * sign, z: 10 * sign });
  });
  test(
    "Armour does not escort a suppressed screen or move through incoming fire " +
      t,
    () => {
      for (const reason of ["stress", "incoming", "wall"]) {
        const g = game(),
          car = g.squads[4 + t],
          sign = t ? -1 : 1;
        g.supply!.teams[t].opening = "screen";
        if (reason === "stress") g.squads[t * 2].stress = 0.51;
        if (reason === "incoming") {
          const from = { x: car.men[0].x, z: car.men[0].z };
          g.shells.push({
            from,
            to: from,
            age: 1,
            duration: 4,
            team: 1 - t,
            kind: "barrage",
          });
        }
        if (reason === "wall")
          g.blocks.find((b) => b.x === -6 * sign && b.z === sign * 6)!.hp = 0;
        strategy(g, t);
        assert.notDeepEqual(car.goal, { x: -2 * sign, z: 10 * sign }, reason);
      }
    },
  );
}
for (const t of [0, 1]) {
  test(
    "Flank continues the last few metres to the ford despite distant rifle contact " +
      t,
    () => {
      const g = game(),
        s = g.squads[t * 2],
        foe = g.squads[(1 - t) * 2],
        sign = t ? -1 : 1;
      g.supply!.teams[t].opening = "flank";
      g.time = 10;
      s.men.forEach((m, i) =>
        Object.assign(m, { x: 23 * sign + (i - 2) * 0.5, z: 6 * sign }),
      );
      foe.men.forEach((m, i) =>
        Object.assign(m, { x: 23 * sign + (i - 2) * 0.5, z: -6 * sign }),
      );
      assert.ok(g.contacts(t).some((u) => u.id === foe.id));
      strategy(g, t);
      assert.equal(s.goal.x, 23 * sign);
      assert.equal(s.goal.z, 0);
      assert.ok(s.men.some((m) => m.route.length));
    },
  );
}
test("Heavy tank covers a bridge push from its own bank for the first eight seconds", () => {
  const g = game(),
    car = g.squads[5];
  g.supply!.teams[1].opening = "bridge";
  strategy(g, 1);
  assert.deepEqual(car.goal, { x: 2, z: -10 });
  assert.ok(car.men[0].route.length);
  assert.ok(car.men[0].route.every((p) => p.z < 0));
  g.time = 8;
  strategy(g, 1);
  assert.notDeepEqual(car.goal, { x: 2, z: -10 });
});
for (const reason of ["stress", "loss", "supply", "fire", "medium", "rookie"]) {
  test("Bridge support gives way to " + reason, () => {
    const g = game(),
      car = g.squads[5];
    g.supply!.teams[1].opening = "bridge";
    if (reason === "stress")
      for (const s of g.squads.slice(2, 4)) s.stress = 0.6;
    // Isolate attrition from immediate replenishment at the depot.
    if (reason === "loss") g.supply!.teams[1].men = 0;
    if (reason === "loss")
      for (const s of g.squads.slice(2, 4))
        s.men.slice(2).forEach((m) => (m.hp = 0));
    if (reason === "supply") g.supply!.nodes[1].contested = true;
    if (reason === "medium") car.vehicle!.kind = "armor";
    if (reason === "rookie") g.level = 0;
    if (reason === "fire") {
      const from = { x: car.men[0].x, z: car.men[0].z };
      g.shells.push({
        from,
        to: from,
        team: 0,
        kind: "barrage",
        age: 1,
        duration: 4,
      });
    }
    strategy(g, 1);
    assert.notDeepEqual(car.goal, { x: 2, z: -10 });
  });
}
