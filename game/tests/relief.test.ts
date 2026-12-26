import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, pt, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { relief } from "../src/relief";
import { order } from "../src/units";
import { snapshot, restore } from "../src/save";
function setup(t: number) {
  const sign = t ? -1 : 1,
    g = new Battle(village(), t, 1, Math.random, true, true, true),
    s = g.squads[t * 2],
    enemy = g.squads[5 - t],
    support = g.squads[4 + t],
    index = t ? 2 : 4,
    ford = g.supply!.nodes[index];
  g.next = Infinity;
  g.time = 10;
  g.supply!.teams[t].opening = "flank";
  s.men.forEach((m, i) =>
    Object.assign(m, pt((22 + 0.5 * i) * sign, 6 * sign)),
  );
  Object.assign(enemy.men[0], pt(23 * sign, -12 * sign));
  Object.assign(support.men[0], pt(23 * sign, 18 * sign));
  order(s, ford, g.blocks);
  strategy(g, t);
  return { g, s, enemy, support, index, ford, sign };
}
for (const t of [0, 1]) {
  test(
    "A visible defender holds infantry back until the ford clears " + t,
    () => {
      const { g, s, enemy, support, index, ford } = setup(t);
      assert.equal(s.fordTask?.index, index);
      assert.equal(support.target, enemy.id);
      assert.ok(dist(support.goal, ford) < 7);
      const dest = s.goal;
      g.time = 16;
      strategy(g, t);
      assert.deepEqual(s.goal, dest);
      const loaded = restore(
        structuredClone(
          snapshot(g, {
            x: 0,
            z: 0,
            zoom: 10,
            yaw: 0,
            selected: [s.id],
            fog: new Uint8Array(9216),
          }),
        ),
      );
      loaded.squads[enemy.id].men[0].hp = 0;
      strategy(loaded, t);
      const unit = loaded.squads[s.id];
      assert.ok(dist(unit.goal, ford) < 2);
      assert.ok(unit.men.some((m) => m.route.length));
    },
  );
  test("Only one healthy combat vehicle responds per ford " + t, () => {
    const { g, s, support, index } = setup(t),
      covered = new Set<number>();
    const call = () => relief(g, support, [s], g.contacts(t), covered);
    support.men[0].hp = 32;
    assert.equal(call(), undefined);
    support.men[0].hp = 100;
    support.vehicle!.kind = "carrier";
    assert.equal(call(), undefined);
    support.vehicle!.kind = "armor";
    assert.equal(call()?.index, index);
    assert.equal(call(), undefined);
  });
  test(
    "An interrupted return does not extend the original assignment " + t,
    () => {
      const { g, s, enemy, ford } = setup(t);
      const deadline = s.fordTask!.until;
      g.time = 16;
      enemy.men[0].hp = 0;
      strategy(g, t);
      assert.ok(dist(s.goal, ford) < 2);
      enemy.men[0].hp = 100;
      g.time = 18;
      strategy(g, t);
      assert.ok(dist(s.goal, ford) > 9);
      assert.equal(s.fordTask!.until, deadline);
    },
  );
}
test("A deadline, lost depot, casualties or capture releases the reserve", () => {
  for (const why of ["time", "depot", "loss", "capture"]) {
    const { g, s, ford, support } = setup(0);
    support.men[0].hp = 0;
    if (why === "time") g.time = 33;
    if (why === "depot") g.supply!.nodes[0].contested = true;
    if (why === "loss") s.men.slice(2).forEach((m) => (m.hp = 0));
    if (why === "capture") ford.owner = 0;
    strategy(g, 0);
    assert.equal(s.fordTask, undefined, why);
  }
});
for (const t of [0, 1]) {
  test(
    "A depleted ford squad retreats without manpower and reroutes on depot loss " +
      t,
    () => {
      const { g, s, sign } = setup(t);
      const map = g.supply!,
        depot = map.nodes[t],
        bank = map.teams[t];
      bank.men = 0;
      s.men.slice(2).forEach((m) => (m.hp = 0));
      strategy(g, t);
      assert.ok(dist(s.goal, depot) < 0.1);
      assert.equal(s.fordTask, undefined);
      depot.contested = true;
      strategy(g, t);
      assert.ok(dist(s.goal, pt(0, 30 * sign)) < 0.1);
      assert.ok(s.men[0].route.length);
      for (const m of s.men.slice(0, 2)) Object.assign(m, pt(0, 29 * sign));
      strategy(g, t);
      assert.ok(s.men.slice(0, 2).every((m) => !m.route.length));
      assert.equal(bank.replaced, 0);
      bank.men = 19;
      strategy(g, t);
      assert.equal(bank.replaced, 1);
      assert.equal(s.men.filter((m) => m.hp > 0).length, 3);
    },
  );
  test("Nearby artillery overrides waiting for replacements " + t, () => {
    const { g, s, sign } = setup(t);
    g.supply!.teams[t].men = 0;
    s.men.slice(2).forEach((m) => (m.hp = 0));
    for (const m of s.men.slice(0, 2)) Object.assign(m, pt(0, 29 * sign));
    g.shells.push({
      team: 1 - t,
      duration: 3,
      to: pt(0, 29 * sign),
      kind: "barrage",
      age: 1,
      from: pt(0, 30 * sign),
    });
    strategy(g, t);
    assert.ok(dist(s.goal, pt(0, 30 * sign)) > 8);
  });
}
