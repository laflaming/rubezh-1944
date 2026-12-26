import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { snapshot, restore } from "../src/save";
import { strategy } from "../src/strategy";
import { rememberFord } from "../src/fordMemory";
import { relief } from "../src/relief";
function fixture(t: number) {
  const sign = t ? -1 : 1,
    g = new Battle(village(), t, 1, Math.random, true, true, true),
    s = g.squads[t * 2],
    enemy = g.squads[5 - t],
    support = g.squads[4 + t];
  g.time = 10;
  g.next = Infinity;
  g.supply!.teams[t].opening = "flank";
  s.men.forEach((m, i) =>
    Object.assign(m, pt((22 + i * 0.5) * sign, 6 * sign)),
  );
  Object.assign(enemy.men[0], pt(23 * sign, -12 * sign));
  strategy(g, t);
  assert.ok(s.fordTask?.last);
  for (const u of g.side(t))
    for (const m of u.men) Object.assign(m, pt(0, 32 * sign));
  g.time = 16;
  assert.ok(!g.seen(enemy, t));
  return { g, s, enemy, support, sign };
}
for (const t of [0, 1]) {
  test(
    "A hidden defender does not transmit its movements or death " + t,
    () => {
      const { g, s, enemy, sign } = fixture(t);
      const saved = structuredClone(
        snapshot(g, {
          x: 0,
          z: 0,
          zoom: 10,
          yaw: 0,
          selected: [s.id],
          fog: new Uint8Array(9216),
        }),
      );
      const last = { ...s.fordTask!.last! };
      Object.assign(enemy.men[0], pt(-33 * sign, -30 * sign));
      rememberFord(g, s, g.contacts(t));
      assert.deepEqual(s.fordTask!.last, last);
      const copy = restore(saved);
      copy.squads[enemy.id].men[0].hp = 0;
      strategy(copy, t);
      strategy(g, t);
      assert.deepEqual(copy.squads[s.id].goal, s.goal);
      assert.deepEqual(copy.squads[s.id].fordTask!.last, last);
      assert.equal(
        relief(g, s, [s], g.contacts(t), new Set())?.point,
        undefined,
      );
      g.time = 19;
      rememberFord(g, s, g.contacts(t));
      assert.equal(s.fordTask?.last, undefined);
      assert.ok(relief(g, s, [s], g.contacts(t), new Set())?.point);
    },
  );
  test(
    "A clear view of the empty position permits immediate return " + t,
    () => {
      const { g, s, enemy, support, sign } = fixture(t);
      Object.assign(support.men[0], pt(23 * sign, 10 * sign));
      enemy.men[0].hp = 0;
      rememberFord(g, s, g.contacts(t));
      assert.equal(s.fordTask!.last, undefined);
      assert.ok(relief(g, s, [s], g.contacts(t), new Set())?.point);
    },
  );
  test(
    "Support checks the near bank without targeting an unseen unit " + t,
    () => {
      const { g, s, support, sign } = fixture(t);
      Object.assign(support.men[0], pt(23 * sign, 20 * sign));
      const plan = relief(g, support, [s], g.contacts(t), new Set());
      assert.deepEqual(plan?.point, pt(23 * sign, 8 * sign));
      assert.equal(plan?.target, undefined);
    },
  );
}
for (const t of [0, 1]) {
  test("A captured ford stays defended on the friendly bank " + t, () => {
    const { g, s, enemy, sign } = fixture(t);
    const ford = g.supply!.nodes[t ? 2 : 4];
    ford.owner = t;
    s.men.forEach((m, i) =>
      Object.assign(m, pt(sign * (22 + i * 0.5), -sign * 2)),
    );
    Object.assign(enemy.men[0], pt(23 * sign, -sign * 13));
    strategy(g, t);
    assert.equal(s.fordTask, undefined);
    assert.equal(s.goal.x, ford.x);
    assert.ok(s.goal.z * sign > 0 && s.goal.z * sign < 4.4);
    Object.assign(enemy.men[0], pt(23 * sign, -sign * 5));
    strategy(g, t);
    assert.equal(s.target, enemy.id);
    assert.ok(s.men.every((m) => !m.route.length));
  });
}
