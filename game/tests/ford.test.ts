import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, pt, clear, dist } from "../src/map";
import { order, center, march } from "../src/units";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
function setup(t: number, z: number) {
  const sign = t ? -1 : 1,
    g = new Battle(village(), 0, 1, Math.random, true, true, true),
    s = g.squads[t * 2],
    car = g.squads[5 - t];
  g.next = Infinity;
  g.time = 10;
  g.supply!.teams[t].opening = "flank";
  s.men.forEach((m, i) =>
    Object.assign(m, pt((22 + i * 0.5) * sign, 6 * sign)),
  );
  Object.assign(car.men[0], pt(23 * sign, z * sign));
  order(s, pt(23 * sign, 0), g.blocks, true);
  return { g, s, car, sign };
}
for (const t of [0, 1]) {
  test(
    "Riflemen break off an exposed ford crossing and stay back after loading " +
      t,
    () => {
      const { g, s, car, sign } = setup(t, -10);
      assert.ok(g.contacts(t).some((u) => u.id === car.id));
      strategy(g, t);
      assert.ok(s.goal.z * sign > 9);
      assert.ok(!clear(s.goal, car.men[0], g.blocks));
      assert.ok(!s.bounding);
      const saved = restore(
        structuredClone(
          snapshot(g, {
            x: 0,
            z: 0,
            yaw: 0,
            zoom: 1,
            selected: [],
            fog: new Uint8Array(96 * 96),
          }),
        ),
      );
      saved.time = 12.5;
      saved.squads[car.id].men[0].hp = 0;
      strategy(saved, t);
      assert.deepEqual(saved.squads[s.id].goal, s.goal);
      for (let i = 0; i < 120; i++) march([s], g.blocks, 0.05);
      assert.ok(dist(center(s), s.goal) < 2);
    },
  );
  test(
    "Close armour triggers a real rocket shot before withdrawal " + t,
    () => {
      const { g, s, car, sign } = setup(t, -2);
      car.men[0].angle = Math.PI / 2;
      strategy(g, t);
      assert.equal(s.target, car.id);
      assert.ok(s.men.every((m) => !m.route.length && !m.covering));
      g.step();
      assert.ok(g.shots.some((f) => f.kind === "rocket"));
      strategy(g, t);
      assert.ok(s.goal.z * sign > 9);
    },
  );
  test("Unseen armour does not change the ford order " + t, () => {
    const { g, s, car } = setup(t, -32);
    assert.ok(!g.contacts(t).some((u) => u.id === car.id));
    strategy(g, t);
    assert.equal(s.goal.z, 0);
  });
}

test("Riflemen avoid the Tiger's impenetrable front", () => {
  const { g, s } = setup(0, -2);
  strategy(g, 0);
  assert.ok(s.goal.z > 9);
  assert.equal(s.target, -1);
});
test("A ready launcher can close the short gap to a lightly armoured target", () => {
  const { g, s } = setup(1, -6);
  strategy(g, 1);
  assert.equal(s.goal.z, 0);
});
