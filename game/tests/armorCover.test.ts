import { addRepairCrew } from "./repairCrewFixture";
import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { pt, dist, clear, free } from "../src/map";
import { engageArmor } from "../src/engagement";
import { order, recruit, type Squad } from "../src/units";
import { faceHull, tank } from "../src/armor";
import { hullRadius } from "../src/weapons";
import { snapshot, restore } from "../src/save";
import { bombard } from "../src/destruction";
import { request } from "../src/supply";
function scene() {
  const g = new Battle(
    bindWorld([{ x: 7, z: 15, w: 6, d: 6, hp: 300, kind: "house" }], "forest"),
    0,
    2,
    Math.random,
    true,
    true,
    false,
    [2, 1],
  );
  g.next = Infinity;
  for (const s of g.squads.slice(0, 4)) for (const m of s.men) m.hp = 0;
  const s = g.squads[4],
    f = g.squads[5];
  Object.assign(s.men[0], pt(0, 18), { angle: Math.PI, cool: 100 });
  Object.assign(f.men[0], pt(0, 0), { angle: 0, cool: 100 });
  s.goal = pt(20, 18);
  return { g, s, f };
}
const coverPoint = (s: Squad) => s.vehicle?.coverMove?.point;
test("a weak medium reaches a real house shadow with its full hull", () => {
  const { g, s, f } = scene();
  assert(engageArmor(g, s, [f]));
  const plan = s.vehicle!.coverMove!;
  assert(plan);
  assert(dist(s.men[0], plan.point) <= 22);
  assert(s.vehicle!.reverse);
  for (let i = 0; g.time < plan.until - 1 && i < 440; i++) {
    if (i % 25 === 0) engageArmor(g, s, g.contacts(0));
    g.step();
  }
  assert(dist(s.men[0], plan.point) < 0.2);
  assert(free(s.men[0], g.blocks, hullRadius("armor")));
  const m = s.men[0],
    r = hullRadius("armor");
  for (const p of [
    m,
    pt(m.x + r, m.z),
    pt(m.x - r, m.z),
    pt(m.x, m.z + r),
    pt(m.x, m.z - r),
  ])
    assert(!clear(p, f.men[0], g.blocks));
  assert(engageArmor(g, s, []));
  assert.equal(s.target, -1);
  g.time = plan.until + 0.1;
  engageArmor(g, s, []);
  assert.equal(s.vehicle!.coverMove, undefined);
});
test("hidden, broadside, almost destroyed and weaker enemies do not trigger cover", () => {
  for (const reason of ["hidden", "side", "dying", "weak"]) {
    const { g, s, f } = scene();
    if (reason === "side") f.men[0].angle = Math.PI / 2;
    if (reason === "dying") f.men[0].hp = 30;
    if (reason === "weak") f.vehicle!.kind = "light";
    engageArmor(g, s, reason === "hidden" ? [] : [f]);
    assert.equal(s.vehicle!.coverMove, undefined);
  }
});
test("new tactical cover is restricted to veteran AI", () => {
  for (const level of [0, 1]) {
    const { g, s, f } = scene();
    g.level = level;
    engageArmor(g, s, [f]);
    assert.equal(s.vehicle!.coverMove, undefined);
  }
});
test("wreck, infantry, deep water and announced barrage exclude cover endpoints", () => {
  for (const reason of ["wreck", "infantry", "water", "barrage"]) {
    const { g, s, f } = scene();
    engageArmor(g, s, [f]);
    const p = { ...s.vehicle!.coverMove!.point };
    s.vehicle!.coverMove = undefined;
    s.vehicle!.coverAfter = 0;
    if (reason === "wreck") {
      const w = tank(0, 6, p.x, p.z);
      w.men[0].hp = 0;
      g.squads.push(w);
    }
    if (reason === "infantry")
      g.squads.push(recruit(0, p.x, p.z, g.squads.length));
    if (reason === "barrage")
      g.shells.push({
        from: p,
        to: p,
        team: 1,
        kind: "barrage",
        age: 0.2,
        duration: 3,
      });
    if (reason === "water") {
      g.worldId = "valley";
      g.blocks = bindWorld([...g.blocks], "valley");
      g.blocks[0].z = -8;
      Object.assign(s.men[0], pt(0, 6));
      Object.assign(f.men[0], pt(0, -12));
    }
    engageArmor(g, s, [f]);
    const next = coverPoint(s);
    if (next) {
      if (reason === "wreck" || reason === "infantry")
        assert(dist(next, p) > 2);
      if (reason === "barrage") assert(dist(next, p) > 7);
      assert(free(next, g.blocks, hullRadius("armor")));
    }
  }
});
test("destroying the shielding house releases the timed manoeuvre", () => {
  const { g, s, f } = scene();
  engageArmor(g, s, [f]);
  g.blocks[0].hp = 0;
  engageArmor(g, s, [f]);
  assert.equal(s.vehicle!.coverMove, undefined);
});
test("an already committed withdrawal continues after a gun fault or light damage", () => {
  for (const kind of ["gun", "health"]) {
    const { g, s, f } = scene();
    engageArmor(g, s, [f]);
    const point = { ...s.goal };
    if (kind === "gun") s.vehicle!.gun = true;
    else s.men[0].hp = 40;
    assert(engageArmor(g, s, [f]));
    assert.deepEqual(s.goal, point);
    assert(s.vehicle!.coverMove);
  }
});
test("remaining grid turns do not cancel cover when the direct shortcut clips a corner", () => {
  const { g, s, f } = scene();
  engageArmor(g, s, [f]);
  const plan = s.vehicle!.coverMove!;
  Object.assign(s.men[0], pt(2, 19));
  s.men[0].route = [pt(2, 20), pt(3, 21), plan.point];
  assert(engageArmor(g, s, [f]));
  assert.equal(s.vehicle!.coverMove, plan);
});
test("a new visible firing line releases an exposed cover point", () => {
  const { g, s, f } = scene();
  engageArmor(g, s, [f]);
  Object.assign(f.men[0], pt(18, 30));
  engageArmor(g, s, [f]);
  assert.equal(s.vehicle!.coverMove, undefined);
});
test("manual move, hull turn, aimed fire and paid repair cancel the plan", () => {
  for (const action of ["move", "turn", "fire", "repair"]) {
    const { g, s, f } = scene();
    engageArmor(g, s, [f]);
    assert(s.vehicle!.coverMove);
    if (action === "move") order(s, pt(-10, 18), g.blocks);
    if (action === "turn") faceHull(s, pt(-10, 18));
    if (action === "fire") assert(bombard(s, pt(0, 8), g.blocks));
    if (action === "repair") {
      s.men[0].hp = 60;
      g.supply!.teams[0].fuel = 100;
      g.supply!.nodes[0].z = 18;
      addRepairCrew(g, s);
      assert.equal(request(g, 0, "repair", s), "");
    }
    assert.equal(s.vehicle!.coverMove, undefined);
  }
});
test("a committed cover point survives fog in ordinary, supply and hunt decisions", () => {
  for (const mode of ["normal", "supply", "hunt"]) {
    const { g, s, f } = scene();
    engageArmor(g, s, [f]);
    const p = { ...s.goal };
    for (const m of f.men) m.hp = 0;
    if (mode !== "supply") g.supply = undefined;
    g.annihilation = mode === "hunt";
    g.think(0);
    assert.deepEqual(s.goal, p);
    assert(s.vehicle!.coverMove);
  }
});
test("mid-manoeuvre save and AI continuation remain exact", () => {
  const { g, s, f } = scene();
  engageArmor(g, s, [f]);
  for (let i = 0; i < 40; i++) g.step();
  const v = {
      x: 0,
      z: 18,
      zoom: 38,
      yaw: 0.27,
      selected: [s.id],
      fog: new Uint8Array(256 ** 2),
    },
    copy = restore(snapshot(g, v));
  for (let i = 0; i < 140; i++) {
    if (i % 25 === 0) {
      engageArmor(g, s, g.contacts(0));
      engageArmor(copy, copy.squads[4], copy.contacts(0));
    }
    g.step();
    copy.step();
  }
  assert.deepEqual(snapshot(g, v).state, snapshot(copy, v).state);
});
test("the short firing-distance retreat also rejects announced artillery", () => {
  const { g, s, f } = scene();
  g.blocks.length = 0;
  s.men[0].z = 10;
  g.shells.push({
    from: pt(0, 16),
    to: pt(0, 16),
    kind: "barrage",
    team: 1,
    age: 0.2,
    duration: 4,
  });
  engageArmor(g, s, [f]);
  assert.equal(s.men[0].route.length, 0);
  assert.equal(s.vehicle!.reverse, false);
});
