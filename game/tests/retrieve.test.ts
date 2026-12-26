import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { recruit, order } from "../src/units";
import { dist, pt, village } from "../src/map";
import { restore, snapshot } from "../src/save";
import { gunReady, face, setupTime } from "../src/support";
import { retrieve } from "../src/retrieve";
import { tank } from "../src/armor";
import { pickup } from "../src/transport";
function fixture(t = 0) {
  const g = new Battle(village(), t),
    s = recruit(t, 0, t ? -15 : 15, 0, true);
  g.squads = [s, recruit(1 - t, 0, t ? 25 : -25, 1)];
  g.next = Infinity;
  s.setup = setupTime;
  s.men[0].hp = 0;
  s.men[0].angle = s.axis + 0.52;
  return { g, s };
}
for (const t of [0, 1])
  test(
    "Nearest survivor reaches weapon, rotates and deploys after loading " + t,
    () => {
      const { g, s } = fixture(t);
      s.men[2].x = -2.35;
      if (t) s.men[2].x = 2.35;
      g.step();
      assert.equal(s.gunner, 2);
      assert.ok(s.retrieval);
      const copy = restore(
        structuredClone(
          snapshot(g, {
            x: 0,
            z: 0,
            zoom: 10,
            yaw: 0,
            selected: [0],
            fog: new Uint8Array(9216),
          }),
        ),
      );
      for (let i = 0; i < 50; i++) {
        g.step();
        copy.step();
        assert.deepEqual(copy.squads[0], s);
        if (i < 32) assert.ok(!gunReady(s));
      }
      assert.ok(gunReady(s));
      assert.equal(s.retrieval, undefined);
      assert.ok(dist(s.men[0], s.men[2]) < 0.17);
      assert.ok(Math.cos(s.men[2].angle - s.axis) > 0.999);
    },
  );
test("A low wall, wreck, building, or missing assistant rules out field pickup", () => {
  for (const why of ["wall", "wreck", "house", "solo"]) {
    const { g, s } = fixture();
    if (why === "wall")
      g.blocks.push({ x: -0.7, z: 15, w: 0.2, d: 4, kind: "wall", hp: 90 });
    if (why === "wreck") {
      const car = tank(0, 2, 0, 15);
      car.men[0].hp = 0;
      g.squads.push(car);
    }
    if (why === "house") s.house = 0;
    if (why === "solo") s.men[2].hp = 0;
    retrieve(s, g.blocks, g.squads);
    assert.equal(s.retrieval, undefined, why);
  }
});
test("Move, boarding, facing and a second casualty cancel pickup", () => {
  for (const why of ["move", "board", "face", "loss"]) {
    const { g, s } = fixture();
    g.step();
    assert.ok(s.retrieval);
    if (why === "move") order(s, pt(0, 20), g.blocks);
    if (why === "face") face(s, pt(12, 13));
    if (why === "board")
      assert.equal(pickup(g, tank(0, 2, 0, 22, "carrier"), s), "");
    if (why === "loss") {
      s.men[1].hp = 0;
      g.step();
    }
    assert.equal(s.retrieval, undefined, why);
    assert.ok(!gunReady(s));
    if (why === "move") assert.ok(s.men[1].route.at(-1)!.z > 18);
  }
});
test("An observer seeing only the assistant cannot see a hidden weapon", () => {
  const { g, s } = fixture();
  g.step();
  const observer = g.squads[1];
  g.blocks = [];
  observer.men.forEach((m) => Object.assign(m, pt(29.8, 15)));
  assert.ok(s.retrieval);
  const contact = g.contacts(1)[0];
  assert.ok(contact);
  assert.equal(contact.retrieval, undefined);
  assert.ok(s.retrieval);
});
test("A blocked approach times out without cancelling the rest of the crew", () => {
  const { g, s } = fixture();
  g.step();
  const m = s.men[s.gunner];
  const original = pt(m.x, m.z);
  for (let i = 0; i < 64; i++) {
    Object.assign(m, original);
    g.step();
  }
  assert.equal(s.retrieval, undefined);
  assert.equal(m.route.length, 0);
  assert.ok(s.setup > 0);
});
