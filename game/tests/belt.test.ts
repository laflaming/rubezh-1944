import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { recruit } from "../src/units";
import { village } from "../src/map";
import { snapshot, restore } from "../src/save";
import { gunPose } from "../src/carry";
import { beltDuration, setupTime, gunReady, pack } from "../src/support";

function fixture() {
  const g = new Battle([], 0, 1, () => 0.99),
    s = recruit(0, 0, 10, 0, true);
  g.squads = [s, recruit(1, 0, -10, 1)];
  g.next = Infinity;
  s.setup = setupTime;
  s.belt = 1;
  g.step();
  assert.equal(s.beltTime, beltDuration);
  return { g, s };
}
for (const replace of [false, true])
  test(
    "Belt change blocks second burst for the full delay, replacement " +
      replace,
    () => {
      const { g, s } = fixture();
      if (replace) s.men[0].hp = 0;
      for (let i = 0; i < 73; i++) {
        g.step();
        assert.equal(s.belt, 24);
        assert.ok(!gunReady(s));
      }
      assert.equal(s.gunner, Number(replace));
      g.step();
      g.step();
      assert.ok(gunReady(s));
      assert.equal(s.belt, 23);
    },
  );
test("A packed gun and a restored game retain the remaining delay", () => {
  const { g, s } = fixture();
  for (let i = 0; i < 24; i++) g.step();
  pack(s);
  assert.ok(s.beltTime > 2);
  g.blocks = village();
  const save = snapshot(g, {
    x: 0,
    z: 0,
    zoom: 10,
    yaw: 0,
    selected: [0],
    fog: new Uint8Array(9216),
  });
  assert.equal(restore(structuredClone(save)).squads[0].beltTime, s.beltTime);
  const legacy = structuredClone(save);
  Reflect.deleteProperty(legacy.state.squads[0], "beltTime");
  assert.equal(restore(legacy).squads[0].beltTime, s.beltTime);
});
test("Box stays in the supporting hand through removal and insertion", () => {
  const m = recruit(0, 0, 0, 0, true).men[0];
  m.pose = 2;
  const pose = (t: number) =>
    gunPose(m, setupTime, 0.34, 0.2, (1 - t) * beltDuration);
  const start = pose(0),
    end = pose(1);
  assert.equal(start.box.lid, 0);
  assert.equal(end.box.lid, 0);
  assert.equal(start.box.fresh, false);
  assert.equal(end.box.fresh, true);
  assert.ok(pose(0.46).box.x < -0.3);
  for (let i = 18; i <= 74; i++) {
    const gun = pose(i / 100),
      box = gun.box,
      h = gun.arm(-1).hand;
    assert.equal(box.lid, 1);
    assert.ok(Math.abs(h.x - box.x + 0.135) < 1e-8);
    assert.ok(Math.abs(h.z - gun.point(box.distance).z) < 1e-8);
    assert.deepEqual(gun.arm(1), start.arm(1));
    assert.deepEqual(gun.point(1.18), start.point(1.18));
  }
});
import { request } from "../src/supply";
import { deploy, operatorOf } from "../src/support";
for (const immediate of [false, true])
  test(
    "Replacements cannot steal a live operator's weapon " + immediate,
    () => {
      const g = new Battle(village(), 0, 1, Math.random, true, true),
        s = recruit(0, 0, 15, 6, true);
      g.squads.push(s);
      deploy(s, 2);
      s.men[0].hp = 0;
      if (!immediate) deploy(s, 2);
      assert.equal(request(g, 0, "replace", s), "");
      assert.equal(operatorOf(s), s.men[1]);
      assert.equal(deploy(s, 0.05), immediate ? undefined : s.men[1]);
      assert.equal(deploy(s, 2), s.men[1]);
    },
  );
