import test from "node:test";
import assert from "node:assert/strict";
import { engineerScene } from "./engineerScene";
import {
  startSandbags,
  buildStatus,
  engineering,
  cancelEngineering,
  engineerRules,
  startEngineeringRepair,
  engineerAI,
  recruitEngineer,
} from "../src/engineer";
import { snapshot, restore } from "../src/save";
import { pt, dist, free } from "../src/map";
import { order, alive, center } from "../src/units";
import { request, costs, logistics, population, supplied } from "../src/supply";
import { cover } from "../src/combat";
import { blast } from "../src/destruction";
import { place } from "./repairSupplyFixture";
import { sceneryCache } from "../src/scenery";
import { strategy } from "../src/strategy";
import type { Army } from "../src/armies";

for (const army of [0, 1, 2] as Army[])
  for (const team of [0, 1]) {
    test(`engineer production preserves price, crew, army and capacity ${army}/${team}`, () => {
      const { g, bank } = engineerScene(army, team),
        pop = population(g, team),
        count = g.squads.length;
      assert.equal(request(g, team, "engineer"), "");
      assert.equal(bank.men, 500 - costs.engineer.men);
      assert.equal(population(g, team), pop + 4);
      g.time += costs.engineer.time - 0.01;
      logistics(g, 0);
      assert.equal(g.squads.length, count);
      g.time += 0.01;
      logistics(g, 0);
      const s = g.squads.at(-1)!;
      assert(s.engineer);
      assert.equal(s.army, army);
      assert.equal(s.team, team);
      assert.equal(s.men.length, 4);
      assert.equal(population(g, team), pop + 4);
    });
    test(`sandbags pay once, complete and restore exactly ${army}/${team}`, () => {
      const { g, s, bank, point, view } = engineerScene(army, team),
        count = g.blocks.length;
      assert.equal(startSandbags(g, s, point), "");
      assert.equal(bank.men, 500 - engineerRules.cost);
      for (let i = 0; i < 30; i++) g.step();
      assert.equal(g.blocks.length, count);
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 160; i++) {
        g.step();
        copy.step();
      }
      assert.equal(g.blocks.length, count + 1);
      assert.equal(s.engineer!.job, undefined);
      const b = g.blocks.at(-1)!;
      assert.equal(b.fieldwork, team);
      assert.equal(b.kind, "wall");
      assert.equal(b.hp, engineerRules.hp);
      assert.equal(g.revision, 1);
      assert(!free(point, g.blocks));
      assert(
        cover(pt(point.x, point.z + 1), pt(point.x, point.z - 4), g.blocks) >
          0.5,
      );
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });
    test(`engineers accelerate normal paid supplied repair and restore ${army}/${team}`, () => {
      const { g, s, car, bank, view } = engineerScene(army, team);
      assert(supplied(g.supply!, team, car.men[0]));
      assert.equal(startEngineeringRepair(g, s, car), "");
      assert.equal(bank.fuel, 48 - costs.repair.fuel);
      assert(car.vehicle!.repair);
      for (let i = 0; i < 20; i++) g.step();
      assert(
        car.men[0].hp > 45.8,
        "repair assistance adds to the normal four HP/s",
      );
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 220; i++) {
        g.step();
        copy.step();
      }
      assert.equal(car.men[0].hp, 100);
      assert.equal(car.vehicle!.repair, false);
      assert.equal(car.vehicle!.gun, false);
      assert.equal(s.engineer!.job, undefined);
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });
  }
for (const reason of [
  "move",
  "cancel",
  "death",
  "suppressed",
  "hit",
  "occupied",
] as const)
  test(`unfinished fieldwork refunds exactly once after ${reason}`, () => {
    const { g, s, bank, point } = engineerScene();
    assert.equal(startSandbags(g, s, point), "");
    engineering(g, 2);
    if (reason === "move") order(s, pt(-6, 16), g.blocks);
    if (reason === "cancel") cancelEngineering(g, s);
    if (reason === "death") s.men.forEach((m) => (m.hp = 0));
    if (reason === "suppressed") s.stress = 0.8;
    if (reason === "hit") s.men[0].hit = 0.2;
    if (reason === "occupied")
      g.blocks.push({ ...point, w: 1, d: 1, hp: 100, kind: "house" });
    engineering(g, 0.05);
    assert.equal(bank.men, 500);
    assert.equal(s.engineer!.job, undefined);
    engineering(g, 20);
    cancelEngineering(g, s);
    assert.equal(bank.men, 500);
    assert(!g.blocks.some((b) => b.fieldwork === 0));
  });
test("refund survives loading a cancelled pending job", () => {
  const { g, s, bank, point, view } = engineerScene();
  startSandbags(g, s, point);
  order(s, pt(-6, 16), g.blocks);
  const copy = restore(snapshot(g, view));
  engineering(g, 0.05);
  engineering(copy, 0.05);
  assert.equal(bank.men, 500);
  assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
});
for (const reason of [
  "one crew",
  "far",
  "no men",
  "nonfinite",
  "occupied",
  "bridge",
  "limit",
  "pending overlap",
] as const)
  test(`fieldwork refuses ${reason} without charging`, () => {
    const { g, s, point, bank } = engineerScene();
    let p = point;
    if (reason === "one crew") s.men.slice(1).forEach((m) => (m.hp = 0));
    if (reason === "far") p = pt(-20, 16);
    if (reason === "no men") bank.men = engineerRules.cost - 0.1;
    if (reason === "nonfinite") p = pt(NaN, 0);
    if (reason === "occupied")
      g.blocks.push({ ...point, w: 1, d: 1, hp: 100, kind: "house" });
    if (reason === "bridge") {
      place(s, pt(0, 5));
      p = pt(0, 1);
    }
    if (reason === "limit")
      for (let i = 0; i < 6; i++)
        g.blocks.push({
          x: -24 + i * 3,
          z: 24,
          w: 2,
          d: 0.6,
          hp: 0,
          kind: "wall",
          fieldwork: 0,
        });
    if (reason === "pending overlap") {
      const other = recruitEngineer(0, -1.5, 16, g.squads.length, 2);
      g.squads.push(other);
      assert.equal(startSandbags(g, other, point), "");
    }
    const before = bank.men;
    assert(startSandbags(g, s, p));
    assert.equal(bank.men, before);
    assert.equal(s.engineer!.job, undefined);
  });
test("fieldwork orientation and render cache distinguish sandbags from masonry", () => {
  const { g, s } = engineerScene();
  assert.equal(startSandbags(g, s, pt(-4, 16)), "");
  engineering(g, 8);
  const b = g.blocks.at(-1)!;
  assert(b.d > b.w);
  assert.equal(b.fieldwork, 0);
  const cache = sceneryCache(
    (b) => (b.fieldwork == null ? "stone" : "bags"),
    10,
  );
  assert.equal(cache({ ...b, fieldwork: undefined }), "stone");
  assert.equal(cache({ ...b }), "bags");
});
test("engineers join a paid repair without charging or stacking", () => {
  const { g, s, car, bank } = engineerScene();
  assert.equal(request(g, 0, "repair", car), "");
  const fuel = bank.fuel;
  assert.equal(startEngineeringRepair(g, s, car), "");
  assert.equal(bank.fuel, fuel);
  const other = recruitEngineer(0, 0, 16, g.squads.length, 2);
  g.squads.push(other);
  assert.equal(
    startEngineeringRepair(g, other, car),
    "У машины уже есть расчёт",
  );
  assert.equal(bank.fuel, fuel);
  cancelEngineering(g, s);
  assert(car.vehicle!.repair);
  assert.equal(bank.fuel, fuel);
});
test("engineering never starts free or disconnected repair", () => {
  const { g, s, car, bank } = engineerScene();
  bank.fuel = 0;
  assert.equal(startEngineeringRepair(g, s, car), "Не хватает топлива");
  assert(!car.vehicle!.repair);
  bank.fuel = 48;
  g.supply!.nodes[0].owner = 1;
  assert.equal(
    startEngineeringRepair(g, s, car),
    "Нужна база или связанный сектор",
  );
  assert.equal(bank.fuel, 48);
});
test("supply loss cancels assistance without healing for free", () => {
  const { g, s, car } = engineerScene();
  startEngineeringRepair(g, s, car);
  Object.assign(g.supply!.nodes[0], { owner: 1, progress: -1 });
  const hp = car.men[0].hp;
  engineering(g, 1);
  assert.equal(car.men[0].hp, hp);
  assert.equal(s.engineer!.job, undefined);
  g.step();
  assert(!car.vehicle!.repair);
});
test("moving vehicle stops assistance without an extra repair tick", () => {
  const { g, s, car } = engineerScene();
  startEngineeringRepair(g, s, car);
  order(car, pt(8, 16), g.blocks);
  const hp = car.men[0].hp;
  engineering(g, 1);
  assert.equal(car.men[0].hp, hp);
  assert.equal(s.engineer!.job, undefined);
});
test("combat deaths clear fieldwork escrow before battle termination", () => {
  const { g, s, bank, point } = engineerScene();
  bank.men = 300;
  startSandbags(g, s, point);
  for (const u of g.squads)
    if (u.team === 0 && u !== s) u.men.forEach((m) => (m.hp = 0));
  s.men.forEach((m) => (m.hp = 1));
  place(g.squads[2], pt(0, 20));
  g.squads[2].men.forEach((m) => (m.cool = 0));
  g.random = () => 0;
  g.step();
  assert.equal(alive(s).length, 0);
  assert.equal(s.engineer!.job, undefined);
  assert(bank.men >= 300);
  assert(!g.blocks.some((b) => b.fieldwork === 0));
});
test("engineer interruption leaves the vehicle's paid normal repair running", () => {
  const { g, s, car } = engineerScene();
  startEngineeringRepair(g, s, car);
  order(s, pt(-6, 16), g.blocks);
  engineering(g, 0.05);
  assert.equal(s.engineer!.job, undefined);
  assert(car.vehicle!.repair);
  const hp = car.men[0].hp;
  g.step();
  assert(car.men[0].hp > hp);
});
test("completed sandbags are destructible and cannot refund their price", () => {
  const { g, s, bank, point } = engineerScene();
  startSandbags(g, s, point);
  engineering(g, 8);
  const men = bank.men;
  cancelEngineering(g, s);
  assert.equal(bank.men, men);
  blast(g, point, 200);
  assert.equal(g.blocks.at(-1)!.hp, 0);
});
test("engineer AI assists a damaged tank and can build at a quiet friendly sector", () => {
  const { g, s, car, point } = engineerScene();
  assert(engineerAI(g, s, []));
  assert.equal(s.engineer!.job?.kind, "repair");
  cancelEngineering(g, s);
  car.men[0].hp = 100;
  car.vehicle!.repair = false;
  assert(engineerAI(g, s, []));
  assert.equal(s.engineer!.job?.kind, "sandbags");
});
test("AI requests one engineer after developing its force", () => {
  const { g, s, bank } = engineerScene();
  s.men.forEach((m) => (m.hp = 0));
  g.time = 70;
  bank.men = 130;
  bank.fuel = 0;
  strategy(g, 0);
  assert.equal(bank.queue?.unit, "engineer");
});
test("old snapshots without engineering still load", () => {
  const { g, view } = engineerScene();
  const old = snapshot(g, view);
  old.state.squads.forEach((s) => delete s.engineer);
  assert(restore(old).squads.every((s) => s.engineer == null));
});
