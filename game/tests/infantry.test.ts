import { defendHouse } from "../src/garrison";
import test from "node:test";
import assert from "node:assert/strict";
import { Battle, cover } from "../src/combat";
import { village, clear, free, pt, dist, inside } from "../src/map";
import { order, alive } from "../src/units";
import { posture, exposure, muzzleHeight } from "../src/posture";
import { nearestHouse, occupy, leave, houses } from "../src/garrison";
import { blast } from "../src/destruction";
import { restore, snapshot } from "../src/save";
function setup(t = 0) {
  const g = new Battle(village(), t, 1, () => 0.5);
  g.next = Infinity;
  const s = g.squads[t * 2],
    h = nearestHouse(g, s)!;
  assert.equal(occupy(g, s, h), "");
  assert.ok(!s.inside);
  for (let i = 0; i < 300 && !s.inside; i++) g.step();
  assert.ok(s.inside);
  return { g, h, s, m: s.men[0] };
}
for (const t of [0, 1])
  test("Garrison through side door, directional fire, exit " + t, () => {
    const { g, s, h, m } = setup(t);
    assert.ok(s.men.every((n) => inside(n, h)));
    const sign = m.port!.sign,
      p = pt(m.x, m.z + sign * 5);
    assert.ok(clear(m, p, g.blocks) && clear(p, m, g.blocks));
    assert.ok(!clear(m, pt(m.x, m.z - sign * 10), g.blocks));
    assert.ok(!clear(m, pt(m.x + 10, m.z), g.blocks));
    assert.equal(cover(m, p, g.blocks), 0.76);
    assert.ok(occupy(g, g.squads[t * 2 + 1], h));
    assert.equal(new Set(s.men.map((n) => n.port!.floor)).size, 1);
    leave(s, g.blocks);
    assert.ok(
      s.men.every(
        (n) =>
          !n.port &&
          free(n, g.blocks) &&
          s.men.every((q) => q === n || dist(q, n) > 0.88),
      ),
    );
  });
test("Firing through a window does not give sight through the building", () => {
  const { g, s, m } = setup();
  const n = g.squads[2].men[0];
  Object.assign(n, pt(m.x, m.z - 7));
  m.cool = 0;
  g.step();
  assert.ok(g.shots.some((f) => f.from.x === m.x && f.from.z === m.z));
  assert.equal(s.men[3].ammo, 8);
});
test("Rubble injures defenders once and releases them", () => {
  const { g, s, h, m } = setup();
  blast(g, h, 190);
  assert.equal(cover(m, pt(m.x, m.z - 3), g.blocks), 0.48);
  blast(g, h, 140);
  houses(g);
  houses(g);
  assert.equal(s.house, undefined);
  assert.ok(s.men.every((n) => !n.port && n.hp === 64));
  assert.equal(s.stress, 1);
  assert.ok(occupy(g, s, h));
});
test("Move order cancels entry and exits occupied building", () => {
  const { g, s, h } = setup();
  order(s, pt(1, 15), g.blocks);
  assert.ok(!s.inside);
  assert.ok(occupy(g, s, h) === "");
  order(s, pt(1, 15), g.blocks);
  assert.equal(s.house, undefined);
});
test("Save and reload window positions and standing order", () => {
  const { g, s } = setup();
  s.stance = 2;
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 20,
        selected: [s.id],
        fog: new Uint8Array(9216),
      }),
    ),
  );
  const u = copy.squads[0];
  copy.step();
  assert.equal(u.men[0].port!.index, u.house);
  assert.equal(u.stance, 2);
});
test("Prone reduces exposure, requires space and delays movement", () => {
  const g = new Battle([]),
    s = g.squads[0],
    m = s.men[0];
  g.next = Infinity;
  s.stance = 2;
  for (let i = 0; i < 22; i++) g.step();
  assert.equal(m.pose, 1);
  assert.equal(s.men[2].pose, 2);
  assert.ok(exposure(m) > exposure(s.men[2]));
  assert.ok(muzzleHeight(m) > muzzleHeight(s.men[2]));
  order(s, pt(0, 12), []);
  g.step();
  assert.equal(s.men[2].walk, 0);
  for (let i = 0; i < 12; i++) g.step();
  assert.ok(s.men[2].walk > 0);
});
test("Fatigue builds at speed and recovers at rest", () => {
  const s = new Battle([]).squads[0],
    m = s.men[0];
  m.walk = 2.7;
  for (let i = 0; i < 400; i++) posture(m, s, [], 0.05);
  assert.ok(m.fatigue > 0.6);
  m.walk = 0;
  for (let i = 0; i < 400; i++) posture(m, s, [], 0.05);
  assert.equal(m.fatigue, 0);
});
test("Automatic suppression and low wall clearance", () => {
  const s = new Battle([]).squads[0],
    m = s.men[2];
  s.stress = 1;
  for (let i = 0; i < 20; i++) posture(m, s, [], 0.05);
  assert.equal(m.pose, 2);
  for (let i = 0; i < 20; i++)
    posture(m, s, [{ kind: "wall", w: 6, d: 0.6, x: 0, z: 18, hp: 100 }], 0.05);
  assert.equal(m.pose, 1);
});
test("Veteran uses windows near a threatened sector and leaves a damaged house", () => {
  const h = { x: 0, z: 10, w: 6, d: 6, hp: 300, kind: "house" };
  const g = new Battle([h], 0, 2);
  g.next = Infinity;
  const s = g.squads[0],
    foe = g.squads[2];
  s.men.forEach((m, i) => Object.assign(m, pt(-4 - i * 0.4, 10)));
  foe.men.forEach((m, i) => Object.assign(m, pt(i - 2, 0)));
  assert.ok(!defendHouse(g, s, [], pt(0, 0)));
  assert.ok(defendHouse(g, s, [foe], pt(0, 0)));
  houses(g);
  assert.ok(s.inside);
  assert.ok(defendHouse(g, s, [foe], pt(0, 0)));
  h.hp = 119;
  assert.ok(!defendHouse(g, s, [foe], pt(0, 0)));
  assert.ok(!s.inside);
});
test("Old saves default to automatic posture without changing position", () => {
  const g = new Battle(village());
  const data = structuredClone(
    snapshot(g, {
      x: 0,
      z: 0,
      yaw: 0,
      zoom: 20,
      selected: [0],
      fog: new Uint8Array(9216),
    }),
  );
  for (const u of data.state.squads) {
    for (const k of ["stance", "entry", "inside"]) Reflect.deleteProperty(u, k);
    for (const m of u.men)
      for (const k of ["pose", "alert", "fatigue"])
        Reflect.deleteProperty(m, k);
  }
  const restored = restore(data);
  const s = restored.squads[0];
  assert.equal(s.stance, 0);
  assert.equal(s.inside, false);
  assert.equal(s.men[0].x, g.squads[0].men[0].x);
  restored.step();
  assert.equal(s.men[0].pose, 0);
  assert.equal(s.men[0].fatigue, 0);
});
test("A second side cannot displace occupants or learn about them across the map", () => {
  const { g, s, h } = setup();
  const other = g.squads[2];
  assert.equal(occupy(g, other, h), "");
  houses(g);
  assert.equal(other.house, s.house);
  assert.ok(!other.inside);
  other.men.forEach((m) => Object.assign(m, other.goal));
  houses(g);
  assert.equal(other.house, undefined);
  assert.ok(s.inside);
});
test("Prone move spaces rows and permits five low positions on level ground", () => {
  const g = new Battle([]);
  g.next = Infinity;
  const s = g.squads[0];
  s.stance = 2;
  order(s, pt(0, 12), []);
  for (let i = 0; i < 180; i++) g.step();
  assert.ok(s.men.every((m) => m.pose === 2));
});
