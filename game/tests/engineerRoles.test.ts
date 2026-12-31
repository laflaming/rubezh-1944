import test from "node:test";
import assert from "node:assert/strict";
import { engineerScene as rawScene } from "./engineerScene";
function engineerScene(...args: Parameters<typeof rawScene>) {
  const f = rawScene(...args);
  f.g.supply!.nodes[f.s.team].x = -8;
  f.g.supply!.nodes[f.s.team].z = f.point.z;
  return f;
}
import { alive } from "../src/units";
import { startEngineeringRepair, cancelEngineering } from "../src/engineer";

test("a tank repair flag never heals without a working engineer, including after loading", () => {
  const { g, s, car } = engineerScene();
  for (const m of s.men) m.hp = 0;
  car.vehicle!.repair = true;
  const before = car.men[0].hp;
  for (let i = 0; i < 20; i++) g.step();
  assert.equal(car.men[0].hp, before);
});
test("stopping engineers stops all healing of a tank", () => {
  const { g, s, car } = engineerScene();
  assert.equal(startEngineeringRepair(g, s, car), "");
  for (let i = 0; i < 20; i++) g.step();
  assert(car.men[0].hp > 40);
  cancelEngineering(g, s);
  const hp = car.men[0].hp;
  for (let i = 0; i < 20; i++) g.step();
  assert.equal(car.men[0].hp, hp);
});

import {
  startFieldWork,
  fieldWorkStep,
  upgradeEngineer,
  startFieldTarget,
  detonate,
  engineerSpecial,
  fieldIncome,
  engineerCombat,
  upgradeFieldBuilding,
  obscured,
} from "../src/fieldEngineering";
import { snapshot, restore } from "../src/save";
import { place } from "./repairSupplyFixture";
import { pt, free } from "../src/map";
import { request, supplied } from "../src/supply";
for (const army of [0, 1, 2] as const)
  for (const team of [0, 1]) {
    test(`only actual engineers restore tanks and their damaged systems ${army}/${team}`, () => {
      const { g, s, car, bank, view } = engineerScene(army, team);
      bank.ammo = 150;
      assert.equal(request(g, team, "repair", car), "");
      assert.equal(s.engineer!.job?.kind, "repair");
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 220; i++) {
        g.step();
        copy.step();
      }
      assert.equal(car.men[0].hp, 100);
      assert(!car.vehicle!.engine && !car.vehicle!.tracks && !car.vehicle!.gun);
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });
    test(`engineer field repairs remain possible after supply is cut ${army}/${team}`, () => {
      const { g, s, car } = engineerScene(army, team);
      g.supply!.nodes[team].owner = 1 - team;
      assert.equal(startEngineeringRepair(g, s, car), "");
      for (let i = 0; i < 20; i++) g.step();
      assert(car.men[0].hp > 45);
    });
    test(`wire, mines, sweeper and safe removal preserve faction/side ${army}/${team}`, () => {
      const { g, s, point, bank } = engineerScene(army, team);
      bank.ammo = 180;
      assert.equal(startFieldWork(g, s, "wire", point), "");
      fieldWorkStep(g, 8);
      const wire = g.blocks.at(-1)!;
      assert.equal(wire.fieldType, "wire");
      assert(!free(point, g.blocks));
      assert.equal(upgradeEngineer(g, s, "sweeper"), "");
      assert.equal(upgradeEngineer(g, s, "flamer"), "Комплект уже установлен");
      assert.equal(startFieldTarget(g, s, "cut", g.blocks.length - 1), "");
      fieldWorkStep(g, 5);
      assert.equal(wire.hp, 0);
      const before = bank.ammo;
      assert.equal(startFieldWork(g, s, "atMine", point), "");
      fieldWorkStep(g, 9);
      assert.equal(bank.ammo, before - (army === 0 ? 10 : 50));
      const d = g.fieldEngineering!.devices.at(-1)!;
      d.team = 1 - team;
      d.revealed = 1 << (1 - team);
      fieldWorkStep(g, 0);
      assert(d.revealed & (1 << team));
      assert.equal(startFieldTarget(g, s, "disarm", d.id), "");
      fieldWorkStep(g, 7);
      assert(!d.active);
    });
  }
for (const kind of [
  "wire",
  "tankTrap",
  "position",
  "bunker",
  "cacheAmmo",
  "cacheFuel",
  "mine",
  "atMine",
  "demo",
] as const)
  test(`field work ${kind} pays once, saves unfinished and cancels exactly once`, () => {
    const { g, s, point, bank, view } = engineerScene(
      kind === "position" || kind === "tankTrap"
        ? 0
        : kind === "bunker"
          ? 1
          : 2,
    );
    bank.ammo = 180;
    const p = point;
    assert.equal(startFieldWork(g, s, kind, p), "");
    fieldWorkStep(g, 1);
    const copy = restore(snapshot(g, view));
    const before = bank.men,
      ammo = bank.ammo;
    cancelEngineering(g, s);
    cancelEngineering(copy, copy.squads[s.id]);
    assert(bank.men >= before && bank.ammo >= ammo);
    const paid = [bank.men, bank.ammo];
    cancelEngineering(g, s);
    assert.deepEqual([bank.men, bank.ammo], paid);
    assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
  });
test("enemy contact detonates a mine once and damages tracks, friendlies do not trigger it", () => {
  const { g, s, car, point, bank } = engineerScene();
  bank.ammo = 180;
  assert.equal(startFieldWork(g, s, "atMine", point), "");
  fieldWorkStep(g, 9);
  const d = g.fieldEngineering!.devices[0];
  g.time += 3;
  place(car, point);
  fieldWorkStep(g, 0.05);
  assert(d.active);
  const foe = g.squads.find((u) => u.vehicle && u.team !== s.team)!;
  foe.men[0].hp = 100;
  place(foe, point);
  fieldWorkStep(g, 0.05);
  assert(!d.active);
  assert(foe.men[0].hp < 100 && foe.vehicle!.tracks);
  const hp = foe.men[0].hp;
  fieldWorkStep(g, 1);
  assert.equal(foe.men[0].hp, hp);
});
test("demolition is manual, owner-controlled and consumed once", () => {
  const { g, s, point, bank } = engineerScene();
  bank.ammo = 180;
  assert.equal(startFieldWork(g, s, "demo", point), "");
  fieldWorkStep(g, 11);
  g.time += 3;
  assert(detonate(g, 1));
  assert(g.fieldEngineering!.devices[0].active);
  assert.equal(detonate(g, 0), "");
  assert(!g.fieldEngineering!.devices[0].active);
  assert(detonate(g, 0));
});
test("only engineers restore friendly buildings and destroyed sites cannot be resurrected", () => {
  const { g, s, point, bank } = engineerScene(1);
  bank.ammo = 180;
  assert.equal(startFieldWork(g, s, "bunker", point), "");
  fieldWorkStep(g, 21);
  const b = g.blocks.at(-1)!;
  assert.equal(b.fieldType, "bunker");
  b.hp = 300;
  assert.equal(
    startFieldTarget(g, s, "repairBuilding", g.blocks.length - 1),
    "",
  );
  fieldWorkStep(g, 2);
  assert(b.hp > 300);
  b.hp = 0;
  fieldWorkStep(g, 1);
  assert.equal(b.hp, 0);
  assert.equal(s.engineer!.work, undefined);
});
test("US smoke blocks sight both ways and survives loading until it expires", () => {
  const { g, s, bank, view } = engineerScene(0);
  bank.ammo = 180;
  assert.equal(engineerSpecial(g, s, "smoke", pt(0, 8)), "");
  fieldWorkStep(g, 0);
  assert(obscured(pt(0, 15), pt(0, 0), g.blocks));
  const c = restore(snapshot(g, view));
  assert(obscured(pt(0, 15), pt(0, 0), c.blocks));
  g.time += 19;
  fieldWorkStep(g, 0);
  assert(!obscured(pt(0, 15), pt(0, 0), g.blocks));
});
test("US volley suppresses only a real visible enemy while German aid heals only living friends", () => {
  const { g, s, bank } = engineerScene(0);
  bank.ammo = 180;
  const foe = g.squads.find((u) => u.team === 1 && !u.vehicle)!;
  place(foe, pt(0, 9));
  assert.equal(engineerSpecial(g, s, "volley", centerFor(foe), foe.id), "");
  const stress = foe.stress;
  engineerCombat(g, 1);
  assert(foe.stress > stress);
  const h = engineerScene(1);
  h.bank.ammo = 180;
  h.s.xp = 5;
  const u = h.g.side(0).find((u) => !u.vehicle && u !== h.s)!;
  place(u, pt(0, 19));
  u.men[0].hp = 0;
  u.men[1].hp = 40;
  assert.equal(engineerSpecial(h.g, h.s, "aid", centerFor(u), u.id), "");
  engineerCombat(h.g, 1);
  assert.equal(u.men[0].hp, 0);
  assert(u.men[1].hp > 40);
});
function centerFor(s: ReturnType<typeof engineerScene>["s"]) {
  const m = alive(s);
  return pt(
    m.reduce((v, m) => v + m.x, 0) / m.length,
    m.reduce((v, m) => v + m.z, 0) / m.length,
  );
}
test("flamethrower is a paid exclusive upgrade and burns visible infantry", () => {
  const { g, s, bank } = engineerScene(2);
  bank.ammo = 180;
  assert.equal(upgradeEngineer(g, s, "flamer"), "");
  assert.equal(bank.ammo, 120);
  const foe = g.squads.find((u) => u.team === 1 && !u.vehicle)!;
  place(foe, pt(0, 12));
  const hp = foe.men[0].hp;
  engineerCombat(g, 1);
  assert(foe.men[0].hp < hp);
  assert.equal(bank.ammo, 119);
});

test("a machine gun upgrade fires from the bunker opening rather than inside its own collision", () => {
  const { g, s, point, bank } = engineerScene(1);
  bank.ammo = 180;
  assert.equal(startFieldWork(g, s, "bunker", point), "");
  fieldWorkStep(g, 21);
  const b = g.blocks.at(-1)!;
  assert.equal(upgradeFieldBuilding(g, 0, g.blocks.length - 1, "mg"), "");
  const foe = g.squads.find((u) => u.team === 1 && !u.vehicle)!;
  place(foe, pt(point.x, point.z - 7));
  place(s, pt(point.x + 6, point.z - 5));
  const hp = foe.men[0].hp;
  engineerCombat(g, 0.5);
  assert(foe.men[0].hp < hp);
});
test("resource caches pay income only while alive in a connected owned sector", () => {
  const { g, s, point, bank } = engineerScene(2);
  bank.ammo = 180;
  assert.equal(startFieldWork(g, s, "cacheFuel", point), "");
  fieldWorkStep(g, 21);
  const b = g.blocks.at(-1)!;
  assert.equal(fieldIncome(g, 0).fuel, 3 / 60);
  g.supply!.nodes[0].owner = 1;
  assert.equal(fieldIncome(g, 0).fuel, 0);
  g.supply!.nodes[0].owner = 0;
  b.hp = 0;
  assert.equal(fieldIncome(g, 0).fuel, 0);
});
test("tank traps block hulls but leave a passage for infantry", () => {
  const { g, s, point } = engineerScene(0);
  assert.equal(startFieldWork(g, s, "tankTrap", point), "");
  fieldWorkStep(g, 10);
  assert(free(point, g.blocks, 0.32));
  assert(!free(point, g.blocks, 1.8));
});
