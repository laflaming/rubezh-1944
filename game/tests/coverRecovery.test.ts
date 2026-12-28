import test from "node:test";
import assert from "node:assert/strict";
import type { Army } from "../src/armies";
import { recoveryScene } from "./coverRecoveryScene";
import { recoverCoveredArmor } from "../src/coverRecovery";
import { strategy } from "../src/strategy";
import { supplied, costs } from "../src/supply";
import { pt, dist } from "../src/map";
import { order, recruit } from "../src/units";
import { faceHull, tank } from "../src/armor";
import { bombard } from "../src/destruction";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";
const view = (g: ReturnType<typeof recoveryScene>["g"]) => ({
  x: 10,
  z: 25,
  yaw: 0.27,
  zoom: 38,
  selected: [4],
  fog: new Uint8Array(worlds[g.worldId].fog ** 2),
});
for (const army of [0, 1, 2] as Army[])
  for (const team of [0, 1])
    test(`covered medium ${army}/${team} pays once, repairs and returns to an objective`, () => {
      const { g, s, bank, sign } = recoveryScene(army, team);
      strategy(g, team);
      assert(s.vehicle!.coverMove?.service);
      assert(supplied(g.supply!, team, s.goal));
      assert(s.men[0].route.length > 0);
      const start = { ...s.men[0] },
        payments: number[] = [];
      let repairing = false,
        complete = false;
      for (let tick = 0; tick < 1000; tick++) {
        if (tick % 25 === 0) {
          const fuel = bank.fuel;
          strategy(g, team);
          if (bank.fuel < fuel - 0.1) payments.push(fuel - bank.fuel);
        }
        g.step();
        repairing ||= s.vehicle!.repair;
        if (s.men[0].hp === 100 && !s.vehicle!.repair) {
          complete = true;
          strategy(g, team);
          break;
        }
      }
      assert(complete);
      assert(repairing);
      assert.deepEqual(payments, [costs.repair.fuel]);
      assert(dist(s.men[0], start) > 3);
      assert.equal(s.vehicle!.coverMove, undefined);
      assert(
        s.goal.z * sign < 30,
        "healthy armour must receive a battle objective again",
      );
    });
for (const reason of [
  "no fuel",
  "healthy",
  "rookie",
  "tactician",
  "still moving",
  "no supply",
] as const)
  test(`cover recovery cannot start: ${reason}`, () => {
    const { g, s, bank } = recoveryScene();
    if (reason === "no fuel") bank.fuel = 11;
    if (reason === "healthy") s.men[0].hp = 100;
    if (reason === "rookie") g.level = 0;
    if (reason === "tactician") g.level = 1;
    if (reason === "still moving") s.men[0].z -= 5;
    if (reason === "no supply") g.supply = undefined;
    assert.equal(recoverCoveredArmor(g, s, []), false);
    assert(!s.vehicle!.coverMove?.service);
  });
for (const reason of [
  "cut sector",
  "barrage",
  "new firing line",
  "fuel spent",
  "deadline",
  "blocked route",
] as const)
  test(`supply journey is released after ${reason}`, () => {
    const { g, s, f, bank } = recoveryScene();
    assert(recoverCoveredArmor(g, s, []));
    let contacts: typeof g.squads = [];
    if (reason === "cut sector") g.supply!.nodes[0].owner = 1;
    if (reason === "barrage")
      g.shells.push({
        from: { ...s.goal },
        to: { ...s.goal },
        age: 0.5,
        duration: 4,
        team: 1,
        kind: "barrage",
      });
    if (reason === "new firing line") {
      Object.assign(f.men[0], pt(20, 30));
      contacts = [f];
    }
    if (reason === "fuel spent") bank.fuel = 0;
    if (reason === "deadline") g.time = s.vehicle!.coverMove!.until;
    if (reason === "blocked route") {
      const wreck = tank(0, 6, s.goal.x, s.goal.z);
      wreck.men[0].hp = 0;
      g.squads.push(wreck);
    }
    assert.equal(recoverCoveredArmor(g, s, contacts), false);
    assert.equal(s.vehicle!.coverMove, undefined);
    assert.equal(s.vehicle!.repair, false);
  });
for (const action of ["move", "turn", "fire"] as const)
  test(`manual ${action} cancels the service journey`, () => {
    const { g, s } = recoveryScene();
    assert(recoverCoveredArmor(g, s, []));
    if (action === "move") order(s, pt(-10, 18), g.blocks);
    if (action === "turn") faceHull(s, pt(-10, 18));
    if (action === "fire") assert(bombard(s, pt(0, 8), g.blocks));
    assert.equal(s.vehicle!.coverMove, undefined);
  });
test("service planning does not inspect hidden enemy positions", () => {
  const a = recoveryScene(),
    b = recoveryScene();
  assert(recoverCoveredArmor(a.g, a.s, []));
  b.g.squads.push(tank(1, 6, a.s.goal.x, a.s.goal.z));
  assert(recoverCoveredArmor(b.g, b.s, []));
  assert.deepEqual(a.s.goal, b.s.goal);
});
test("mid-service save continues exactly through paid repair", () => {
  const { g, s } = recoveryScene();
  strategy(g, 0);
  for (let i = 0; i < 20; i++) g.step();
  assert(s.vehicle!.coverMove?.service);
  const v = view(g),
    copy = restore(snapshot(g, v));
  for (let i = 0; i < 600; i++) {
    if (i % 25 === 0) {
      strategy(g, 0);
      strategy(copy, 0);
    }
    g.step();
    copy.step();
  }
  assert.equal(s.men[0].hp, 100);
  assert.deepEqual(snapshot(g, v).state, snapshot(copy, v).state);
});

test("failed service lookup has a bounded retry delay", () => {
  const { g, s } = recoveryScene();
  g.supply!.nodes[0].owner = 1;
  assert(!recoverCoveredArmor(g, s, []));
  assert.equal(s.vehicle!.coverMove!.serviceAfter, 15);
  g.supply!.nodes[0].owner = 0;
  assert(!recoverCoveredArmor(g, s, []));
  g.time = 15;
  assert(recoverCoveredArmor(g, s, []));
});
test("engine, tracks and gun faults at 80 percent health are repaired through supply", () => {
  const { g, s, bank } = recoveryScene();
  Object.assign(s.vehicle!, { engine: true, tracks: true, gun: true });
  s.men[0].hp = 80;
  strategy(g, 0);
  assert(s.vehicle!.coverMove?.service);
  let paid = 0;
  for (let tick = 0; tick < 1000 && s.men[0].hp < 100; tick++) {
    if (tick % 25 === 0) {
      const fuel = bank.fuel;
      strategy(g, 0);
      if (fuel - bank.fuel > 1) paid++;
    }
    g.step();
  }
  assert.equal(s.men[0].hp, 100);
  assert.equal(paid, 1);
  assert.equal(s.vehicle!.engine, false);
  assert.equal(s.vehicle!.tracks, false);
  assert.equal(s.vehicle!.gun, false);
});
test("old schema-one cover plan loads without the new optional phase fields", () => {
  const { g, s } = recoveryScene(0, 0, "crossing");
  const data = snapshot(g, view(g));
  assert.equal(data.schema, 1);
  assert.equal(s.vehicle!.coverMove!.service, undefined);
  assert.equal(s.vehicle!.coverMove!.serviceAfter, undefined);
  const copy = restore(data);
  strategy(copy, 0);
  assert(copy.squads[4].vehicle!.coverMove?.service);
});
