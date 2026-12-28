import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import type { Army } from "../src/armies";
import { engageArmor } from "../src/engagement";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
import { armorSide, drive, tank } from "../src/armor";
import { spec } from "../src/weapons";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
function duel(army: Army = 2, world: "forest" | "valley" = "forest") {
  const g = new Battle(
    bindWorld([], world),
    0,
    2,
    Math.random,
    true,
    true,
    false,
    [army, army === 1 ? 2 : 1],
  );
  g.next = Infinity;
  for (const s of g.squads.slice(0, 4)) for (const m of s.men) m.hp = 0;
  const s = g.squads[4],
    f = g.squads[5];
  Object.assign(s.men[0], pt(0, 18), { angle: Math.PI / 2 });
  Object.assign(f.men[0], pt(0, 0), { angle: 0 });
  order(s, pt(20, 18), g.blocks);
  return { g, s, f };
}
for (const army of [0, 1, 2] as Army[]) {
  test(`medium ${army} stops the objective march and faces visible armour`, () => {
    const { g, s, f } = duel(army),
      before = pt(s.men[0].x, s.men[0].z);
    assert(engageArmor(g, s, [f]));
    assert.equal(s.target, f.id);
    assert.equal(s.men[0].route.length, 0);
    for (let i = 0; i < 60; i++) drive(s, g.blocks, g.squads, 0.05);
    assert(dist(s.men[0], before) < 0.01);
    assert.equal(armorSide(s.men[0], f.men[0]), 0);
  });
}
test("short approach ends at firing range, not on the enemy hull", () => {
  const { g, s, f } = duel();
  s.men[0].z = 22;
  assert(engageArmor(g, s, [f]));
  assert(s.goal.z > 17 && s.goal.z < 20);
  for (let i = 0; i < 180; i++) drive(s, g.blocks, g.squads, 0.05);
  assert(dist(s.men[0], f.men[0]) < spec(2).range);
  assert(dist(s.men[0], f.men[0]) > 16);
});
test("a close tank reverses while keeping its front towards the threat", () => {
  const { g, s, f } = duel();
  s.men[0].z = 10;
  s.men[0].angle = Math.PI;
  assert(engageArmor(g, s, [f]));
  assert(s.vehicle!.reverse);
  assert(s.goal.z > 10 && s.goal.z <= 16);
  for (let i = 0; i < 100; i++) drive(s, g.blocks, g.squads, 0.05);
  assert(s.men[0].z > 13);
  assert.equal(armorSide(s.men[0], f.men[0]), 0);
});
test("fog, a building and an impenetrable front retain the strategic order", () => {
  for (const blocked of ["fog", "house", "heavy"]) {
    const { g, s, f } = duel(),
      goal = { ...s.goal };
    if (blocked === "house")
      g.blocks.push({ x: 0, z: 9, w: 5, d: 4, hp: 300, kind: "house" });
    if (blocked === "heavy") f.vehicle!.kind = "heavy";
    assert(!engageArmor(g, s, blocked === "fog" ? [] : [f]));
    assert.deepEqual(s.goal, goal);
  }
});
for (const state of ["repair", "engine", "tracks", "gun", "traffic"] as const)
  test(`a ${state} state is not overridden by a firing-position order`, () => {
    const { g, s, f } = duel(),
      goal = { ...s.goal };
    if (state === "traffic")
      s.vehicle!.traffic = {} as NonNullable<typeof s.vehicle>["traffic"];
    else s.vehicle![state] = true;
    assert(!engageArmor(g, s, [f]));
    assert.deepEqual(s.goal, goal);
  });
test("easy AI, damaged tanks and non-medium chassis retain their orders", () => {
  for (const reason of ["easy", "damaged", "destroyer", "carrier"]) {
    const { g, s, f } = duel(),
      goal = { ...s.goal };
    if (reason === "easy") g.level = 0;
    else if (reason === "damaged") s.men[0].hp = 30;
    else s.vehicle!.kind = reason as "destroyer" | "carrier";
    assert(!engageArmor(g, s, [f]));
    assert.deepEqual(s.goal, goal);
  }
});
test("retreat avoids an allied wreck and holds its front in range", () => {
  const { g, s, f } = duel();
  s.men[0].z = 10;
  const wreck = tank(0, 6, 0, 16);
  wreck.men[0].hp = 0;
  g.squads.push(wreck);
  assert(engageArmor(g, s, [f]));
  assert.equal(s.vehicle!.reverse, false);
  assert.equal(s.men[0].route.length, 0);
});
test("a short retreat cannot leave the map or cross deep river water", () => {
  for (const id of ["forest", "valley"] as const) {
    const { g, s, f } = duel(2, id);
    Object.assign(s.men[0], id === "forest" ? pt(0, 93) : pt(15, -5));
    Object.assign(f.men[0], id === "forest" ? pt(0, 83) : pt(15, -15));
    f.men[0].angle = 0;
    assert(engageArmor(g, s, [f]));
    assert.equal(s.men[0].route.length, 0);
    assert.equal(s.vehicle!.reverse, false);
  }
});
test("strategy, normal battle and annihilation use the same visible-contact rule", () => {
  for (const mode of ["supply", "normal", "hunt"]) {
    const { g, s, f } = duel();
    if (mode !== "supply") g.supply = undefined;
    g.annihilation = mode === "hunt";
    if (mode === "supply") strategy(g, 0);
    else g.think(0);
    assert.equal(s.target, f.id);
    assert.equal(s.men[0].route.length, 0);
  }
});
test("saved aiming and retreat continue exactly without new tactical state", () => {
  const { g, s, f } = duel();
  g.blocks.push({ x: 40, z: 40, w: 1, d: 1, hp: 65, kind: "tree" });
  s.men[0].z = 10;
  engageArmor(g, s, [f]);
  const view = {
      x: 0,
      z: 10,
      zoom: 46,
      yaw: 0.27,
      selected: [s.id],
      fog: new Uint8Array(256 ** 2),
    },
    copy = restore(snapshot(g, view));
  for (let i = 0; i < 60; i++) {
    g.step();
    copy.step();
  }
  assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
});
