import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, dist, pt, free } from "../src/map";
import { strategy } from "../src/strategy";
import { tank, drive, penetrate, fire } from "../src/armor";
import { request, costs, population, logistics } from "../src/supply";
import { reinforcement, charge, hullRadius, spec } from "../src/weapons";
import { order } from "../src/units";
for (const t of [0, 1]) {
  const kind = reinforcement(t);
  test("Faction production and costs " + kind, () => {
    const g = new Battle(village(), t, 1, Math.random, true, true);
    const bank = g.supply!.teams[t];
    bank.men = 280;
    bank.fuel = 110;
    assert.ok(request(g, t, reinforcement(1 - t)));
    assert.equal(request(g, t, kind), "");
    assert.equal(bank.fuel, 110 - costs[kind].fuel);
    assert.equal(population(g, t), 18 + charge[kind]);
    g.time = costs[kind].time;
    logistics(g, 0);
    assert.equal(g.squads[6].vehicle?.kind, kind);
    assert.equal(population(g, t), 18 + charge[kind]);
  });
  test("Breakthrough reserve AI " + kind, () => {
    const g = new Battle(village(), t, 1, Math.random, true, true, true);
    const s = g.squads[4 + t];
    assert.equal(s.vehicle?.kind, kind);
    s.men[0].hp = 0;
    Object.assign(g.supply!.teams[t], { men: 260, fuel: 100 });
    strategy(g, t);
    assert.equal(g.supply!.teams[t].queue?.unit, kind);
  });
  for (const x of [-23, 0, 23])
    test(kind + " crossing " + x, () => {
      const sign = t ? -1 : 1,
        car = tank(t, 4, x, sign * 10, kind),
        b = village(),
        dest = pt(x, -sign * 8);
      order(car, dest, b);
      for (let i = 0; i < 320; i++) {
        drive(car, b, [car], 0.05);
        assert.ok(free(car.men[0], b, hullRadius(kind) - 0.12));
      }
      assert.ok(dist(dest, car.men[0]) < 0.6);
    });
}
test("M10 can penetrate Tiger flank with a shot that bounces at the front", () => {
  const target = tank(1, 5, 0, 0, "heavy"),
    gun = spec(0, "destroyer");
  assert.equal(
    penetrate(target, pt(0, 12), gun.penetration, gun.damage, () => 0.23),
    false,
  );
  assert.equal(
    penetrate(target, pt(12, 0), gun.penetration, gun.damage, () => 0.23),
    true,
  );
});
test("M10 engages just outside Tiger range", () => {
  const g = new Battle([], 0, 1, () => 0.5, true, true, true);
  for (const s of g.squads.slice(0, 4)) for (const m of s.men) m.hp = 0;
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 11.5));
  Object.assign(b.men[0], pt(0, -11.5));
  fire(g, a, 0.05);
  fire(g, b, 0.05);
  assert.deepEqual(
    g.shells.map((f) => f.kind),
    ["destroyer"],
  );
});
test("M10 backs off from a visible heavy tank and stops in its range advantage", () => {
  const g = new Battle([], 0, 2, Math.random, true, true, true);
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 10));
  Object.assign(b.men[0], pt(0, -10));
  strategy(g, 0);
  assert.equal(a.target, b.id);
  assert.ok(a.vehicle!.reverse);
  assert.ok(a.goal.z > 10);
  Object.assign(a.men[0], pt(0, 14.4));
  strategy(g, 0);
  assert.equal(a.men[0].route.length, 0);
});
for (const d of [25.8, 26.5, 27.4]) {
  test(
    "A stationary M10 closes only to firing range from " + d + " metres",
    () => {
      const g = new Battle([], 0, 1, () => 0.5, true, true, true);
      const [a, b] = g.squads.slice(4);
      Object.assign(a.men[0], pt(0, 12));
      Object.assign(b.men[0], pt(0, 12 - d));
      a.goal = pt(0, 12);
      strategy(g, 0);
      assert.equal(a.target, b.id);
      for (let i = 0; i < 50; i++) {
        drive(a, [], [a, b], 0.05);
        assert.ok(dist(a.men[0], b.men[0]) > spec(1, "heavy").range);
      }
      assert.ok(dist(a.men[0], b.men[0]) < spec(0, "destroyer").range);
      fire(g, a, 0.05);
      assert.equal(g.shells[0]?.kind, "destroyer");
    },
  );
}
test("A new firing position cancels an earlier reversing order", () => {
  const g = new Battle([], 0, 1, () => 0.5, true, true, true);
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 12));
  Object.assign(b.men[0], pt(0, -8));
  strategy(g, 0);
  assert.ok(a.vehicle!.reverse);
  Object.assign(b.men[0], pt(0, -15));
  strategy(g, 0);
  assert.ok(!a.vehicle!.reverse);
  assert.ok(a.goal.z < 12 && a.goal.z > 7);
});
test("A hidden Tiger cannot attract an M10 through a building", () => {
  const g = new Battle(
    [{ x: 0, z: 0, w: 8, d: 6, hp: 300, kind: "house" }],
    0,
    1,
    () => 0.5,
    true,
    true,
    true,
  );
  const [a, b] = g.squads.slice(4);
  Object.assign(a.men[0], pt(0, 13));
  Object.assign(b.men[0], pt(0, -13));
  assert.ok(!g.contacts(0).some((s) => s.id === b.id));
  strategy(g, 0);
  assert.notEqual(a.target, b.id);
});
