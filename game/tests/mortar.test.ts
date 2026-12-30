import test from "node:test";
import assert from "node:assert/strict";
import { mortarScene } from "./mortarScene";
import {
  aimMortar,
  mortarStep,
  mortarRules,
  mortarStatus,
  packMortar,
  mortarAI,
} from "../src/mortar";
import { alive, order } from "../src/units";
import { pt, clear, dist } from "../src/map";
import { costs, request, logistics, population, check } from "../src/supply";
import { snapshot, restore } from "../src/save";
import { resolve, tank } from "../src/armor";
import { canUseAntiTank } from "../src/antiTank";
import { occupy } from "../src/garrison";
import { pickup, drop } from "../src/transport";
import { place } from "./repairSupplyFixture";
import { strategy } from "../src/strategy";
import { ordnance } from "../src/weapons";
import type { Army } from "../src/armies";

for (const army of [0, 1, 2] as Army[])
  for (const team of [0, 1]) {
    test(`mortar production, price, population and army ${army}/${team}`, () => {
      const { g } = mortarScene(army, team);
      const bank = g.supply!.teams[team];
      bank.men = 500;
      const pop = population(g, team),
        before = bank.men;
      assert.equal(request(g, team, "mortar"), "");
      assert.equal(bank.men, before - costs.mortar.men);
      assert.equal(population(g, team), pop + 4);
      assert.equal(check(g, team, "infantry"), "Штаб занят");
      const count = g.squads.length;
      g.time = costs.mortar.time - 0.1;
      logistics(g, 0);
      assert.equal(g.squads.length, count);
      g.time = costs.mortar.time;
      logistics(g, 0);
      const produced = g.squads.at(-1)!;
      assert(produced.mortar);
      assert.equal(produced.army, army);
      assert.equal(produced.team, team);
      assert.equal(produced.men.length, 3);
      assert.equal(population(g, team), pop + 4);
      assert.equal(bank.queue, null);
    });
    test(`mortar fires over cover, pays per round and preserves flight on load ${army}/${team}`, () => {
      const { g, s, enemy, view } = mortarScene(army, team);
      const p = pt(enemy.men[0].x, enemy.men[0].z);
      assert(!clear(s.men[0], p, g.blocks));
      assert.equal(aimMortar(g, s, p), "");
      const bank = g.supply!.teams[team],
        ammo = bank.ammo;
      mortarStep(g, s, mortarRules.setup - 0.01);
      assert.equal(g.shells.length, 0);
      assert.equal(bank.ammo, ammo);
      mortarStep(g, s, 0.02);
      assert.equal(g.shells.length, 1);
      assert.equal(g.shells[0].kind, "mortar");
      assert.equal(bank.ammo, ammo - mortarRules.ammo);
      assert(dist(p, g.shells[0].to) <= mortarRules.spread + 1e-8);
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 160; i++) {
        g.step();
        copy.step();
      }
      assert(
        enemy.men.some((m) => m.hp < 100),
        "area target takes blast damage",
      );
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });
  }

for (const reason of [
  "moving",
  "boarding",
  "passenger",
  "casualties",
  "suppressed",
  "ammo",
  "hidden",
] as const)
  test(`mortar holds fire while ${reason}`, () => {
    const { g, s, enemy, observer } = mortarScene();
    assert.equal(aimMortar(g, s, enemy.men[0]), "");
    s.mortar!.setup = mortarRules.setup;
    if (reason === "moving") s.men[0].route = [pt(4, 18)];
    if (reason === "boarding") s.boarding = 4;
    if (reason === "passenger") s.carrier = 4;
    if (reason === "casualties") s.men.slice(1).forEach((m) => (m.hp = 0));
    if (reason === "suppressed") s.stress = 0.8;
    if (reason === "ammo") g.supply!.teams[0].ammo = mortarRules.ammo - 0.01;
    if (reason === "hidden") observer.men.forEach((m) => (m.hp = 0));
    const ammo = g.supply!.teams[0].ammo;
    mortarStep(g, s, 0.05);
    assert.equal(g.shells.length, 0);
    assert.equal(g.supply!.teams[0].ammo, ammo);
  });

test("mortar orders enforce range, bounds, finite coordinates and current spotting", () => {
  const { g, s, observer } = mortarScene(0, 0, "railway");
  // Spot beyond the mortar's own line of sight; remove the wall for boundary checks.
  g.blocks[0].hp = 0;
  place(observer, pt(0, -25));
  const m = s.men[0];
  for (const [d, error] of [
    [9.99, "Слишком близко"],
    [10, ""],
    [44, ""],
    [44.01, "Вне дальности"],
  ] as const) {
    const p = pt(m.x, m.z - d);
    assert.equal(mortarStatus(g, s, p), error);
  }
  for (const p of [pt(NaN, 0), pt(Infinity, 0), pt(145, 0)])
    assert.equal(aimMortar(g, s, p), "За границей карты");
  assert.equal(aimMortar(g, s, pt(m.x, m.z - 40)), "");
  observer.men.forEach((m) => (m.hp = 0));
  assert.equal(mortarStatus(g, s, pt(m.x, m.z - 40)), "Нужна видимая область");
});

test("move and stop cancel area fire without resetting the reload", () => {
  const { g, s, enemy } = mortarScene();
  aimMortar(g, s, enemy.men[0]);
  mortarStep(g, s, 3);
  const cooldown = s.mortar!.cooldown;
  order(s, pt(4, 18), g.blocks, true);
  assert.equal(s.mortar!.aim, undefined);
  assert.equal(s.mortar!.setup, 0);
  assert.equal(s.bounding, false);
  assert.equal(s.mortar!.cooldown, cooldown);
  s.men.forEach((m) => {
    m.route = [];
    m.walk = 0;
  });
  aimMortar(g, s, enemy.men[0]);
  packMortar(s);
  mortarStep(g, s, 3);
  assert.equal(g.shells.length, 1);
});

test("a surviving assistant redeploys after losing the mortar operator", () => {
  const { g, s, enemy } = mortarScene();
  aimMortar(g, s, enemy.men[0]);
  s.mortar!.setup = mortarRules.setup;
  s.men[0].hp = 0;
  mortarStep(g, s, 0.05);
  assert.equal(g.shells.length, 0);
  assert.equal(s.gunner, 1);
  mortarStep(g, s, mortarRules.setup);
  assert.equal(g.shells.length, 1);
});

test("mortar cannot enter houses or use infantry anti-tank weapons", () => {
  const { g, s } = mortarScene();
  assert.equal(occupy(g, s, g.blocks[0]), "Вход недоступен");
  assert.equal(canUseAntiTank(g, s), false);
});

test("mortar transports packed and requires deployment after unloading", () => {
  const { g, s, enemy } = mortarScene();
  aimMortar(g, s, enemy.men[0]);
  s.mortar!.setup = mortarRules.setup;
  const car = tank(0, g.squads.length, 0, 20, "carrier", 2);
  g.squads.push(car);
  assert.equal(pickup(g, car, s), "");
  assert.equal(s.mortar!.aim, undefined);
  assert.equal(s.mortar!.setup, 0);
  // Exercise unload with a packed passenger, independent of walking to the ramp.
  s.boarding = undefined;
  s.carrier = car.id;
  car.vehicle!.passenger = s.id;
  assert.equal(drop(g, car), "");
  assert.equal(s.carrier, undefined);
  assert.equal(s.mortar!.setup, 0);
});

test("mortar blast hurts infantry and structures, but is weak against armour", () => {
  const { g, enemy } = mortarScene();
  const p = pt(0, -6);
  const car = tank(1, g.squads.length, p.x, p.z, "heavy", 1);
  g.squads.push(car);
  const wall = { ...p, kind: "wall", hp: 100, w: 1, d: 1 };
  g.blocks.push(wall);
  wall.x = 2;
  resolve(g, {
    kind: "mortar",
    team: 0,
    from: pt(0, 18),
    to: p,
    age: 3,
    duration: 3,
  });
  assert(enemy.men.some((m) => m.hp < 100));
  assert.equal(car.men[0].hp, 94);
  assert.equal(car.vehicle!.tracks, false);
  assert(wall.hp < 100);
  assert.equal(ordnance.mortar.splash, mortarRules.splash);
});

test("mortar AI uses visible targets and refuses friendly fire", () => {
  const { g, s, enemy, observer } = mortarScene();
  mortarAI(g, s);
  assert(s.mortar!.aim);
  assert.equal(
    g.shells.length,
    0,
    "AI issues an order, deployment owns firing",
  );
  place(observer, pt(0, -6));
  mortarAI(g, s);
  assert.equal(s.mortar!.aim, undefined);
});

test("hidden enemy positions do not affect mortar AI", () => {
  const a = mortarScene(),
    b = mortarScene();
  for (const f of [a, b]) {
    f.observer.men.forEach((m) => (m.hp = 0));
    f.enemy.men.forEach((m) => (m.hp = 0));
  }
  place(b.g.squads[3], pt(-29, -29));
  mortarAI(a.g, a.s);
  mortarAI(b.g, b.s);
  assert.deepEqual(a.s, b.s);
});

test("strategy retains a mortar fire mission instead of an infantry capture order", () => {
  const { g, s } = mortarScene();
  const bank = g.supply!.teams[0];
  bank.men = bank.fuel = 0;
  strategy(g, 0);
  assert(s.mortar!.aim);
  assert(
    bank.ammo >= mortarRules.ammo,
    "off-map barrage leaves ammunition for the mortar",
  );
  assert.equal(s.men[0].route.length, 0);
});

test("AI orders its first mortar after establishing infantry support", () => {
  const { g, s } = mortarScene();
  s.men.forEach((m) => (m.hp = 0));
  g.squads[1].mg = true;
  g.time = 40;
  const bank = g.supply!.teams[0];
  bank.men = costs.mortar.men;
  bank.ammo = 30;
  bank.fuel = 0;
  strategy(g, 0);
  assert.equal(bank.queue?.unit, "mortar");
  assert.equal(bank.men, 0);
});

test("old saves without mortar state still load; pending production survives loading", () => {
  const { g, view } = mortarScene();
  const old = snapshot(g, view);
  for (const s of old.state.squads) delete s.mortar;
  assert(restore(old).squads.every((s) => s.mortar == null));
  g.supply!.teams[0].men = 500;
  request(g, 0, "mortar");
  const copy = restore(snapshot(g, view));
  copy.time = costs.mortar.time;
  logistics(copy, 0);
  assert(copy.squads.at(-1)!.mortar);
});
