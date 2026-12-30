import test from "node:test";
import assert from "node:assert/strict";
import { atGunScene } from "./atGunScene";
import {
  atGunStep,
  atGunRules,
  atGunSpecs,
  faceGun,
  targetGun,
  gunRoute,
  atGunAI,
  recruitAtGun,
} from "../src/atGun";
import { alive, order, march } from "../src/units";
import { pt, dist, free } from "../src/map";
import { costs, request, logistics, population } from "../src/supply";
import { snapshot, restore } from "../src/save";
import { canUseAntiTank } from "../src/antiTank";
import { occupy } from "../src/garrison";
import { pickup } from "../src/transport";
import { tank } from "../src/armor";
import { place } from "./repairSupplyFixture";
import { strategy } from "../src/strategy";
import { bindWorld } from "../src/worlds";
import { createMap } from "../src/maps";
import type { Army } from "../src/armies";

for (const army of [0, 1, 2] as Army[])
  for (const team of [0, 1]) {
    test(`AT gun paid production and capacity ${army}/${team}`, () => {
      const { g } = atGunScene(army, team);
      const bank = g.supply!.teams[team];
      bank.men = 500;
      const pop = population(g, team),
        count = g.squads.length;
      assert.equal(request(g, team, "atGun"), "");
      assert.equal(bank.men, 500 - costs.atGun.men);
      assert.equal(population(g, team), pop + 5);
      g.time = costs.atGun.time - 0.01;
      logistics(g, 0);
      assert.equal(g.squads.length, count);
      g.time = costs.atGun.time;
      logistics(g, 0);
      const produced = g.squads.at(-1)!;
      assert(produced.atGun);
      assert.equal(produced.men.length, 3);
      assert.equal(produced.army, army);
      assert.equal(produced.team, team);
      assert.equal(population(g, team), pop + 5);
    });
    test(`AT gun fires, penetrates and resumes in-flight save ${army}/${team}`, () => {
      const { g, s, enemy, view } = atGunScene(army, team);
      const bank = g.supply!.teams[team],
        ammo = bank.ammo;
      atGunStep(g, s, atGunRules.setup - 0.01);
      assert.equal(g.shells.length, 0);
      atGunStep(g, s, 0.02);
      assert.equal(g.shells.length, 1);
      assert.equal(g.shells[0].kind, "atGun");
      assert.equal(bank.ammo, ammo - atGunRules.ammo);
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 160; i++) {
        g.step();
        copy.step();
      }
      assert(enemy.men[0].hp < 100);
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });
  }

for (const reason of [
  "moving",
  "suppressed",
  "ammo",
  "one crew",
  "distant crew",
  "outside arc",
  "too close",
  "out of range",
  "obstruction",
  "friendly corridor",
  "hidden",
] as const)
  test(`AT gun withholds fire: ${reason}`, () => {
    const { g, s, enemy } = atGunScene();
    if (reason === "moving") s.men[0].route = [pt(0, 12)];
    if (reason === "suppressed") s.stress = 0.8;
    if (reason === "ammo") g.supply!.teams[0].ammo = atGunRules.ammo - 0.01;
    if (reason === "one crew") s.men.slice(1).forEach((m) => (m.hp = 0));
    if (reason === "distant crew")
      s.men.slice(1).forEach((m) => Object.assign(m, pt(18, 18)));
    if (reason === "outside arc") place(enemy, pt(20, 16));
    if (reason === "too close") place(enemy, pt(0, 14));
    if (reason === "out of range") place(enemy, pt(0, -20));
    if (reason === "obstruction")
      g.blocks.push({ x: 0, z: 2, w: 8, d: 2, hp: 300, kind: "house" });
    if (reason === "friendly corridor") place(g.squads[0], pt(0, 4));
    if (reason === "hidden") place(enemy, pt(0, -15));
    const ammo = g.supply!.teams[0].ammo;
    for (let i = 0; i < 100; i++) atGunStep(g, s, 0.05);
    assert.equal(g.shells.length, 0);
    assert.equal(g.supply!.teams[0].ammo, ammo);
  });

test("visible observer allows a long direct shot, but does not bypass a building", () => {
  const { g, s, enemy } = atGunScene(0, 0, "railway");
  place(enemy, pt(0, -15));
  place(g.squads[0], pt(10, -14));
  atGunStep(g, s, 3);
  assert.equal(g.shells.length, 1);
  g.shells = [];
  s.atGun!.cooldown = 0;
  g.blocks.push({ x: 0, z: 2, w: 8, d: 2, hp: 300, kind: "house" });
  atGunStep(g, s, 3);
  assert.equal(g.shells.length, 0);
});

test("sector rotation redeploys and never bypasses reload", () => {
  const { g, s } = atGunScene();
  atGunStep(g, s, 3);
  const cooldown = s.atGun!.cooldown;
  assert(faceGun(s, pt(20, 16)));
  assert.equal(s.atGun!.setup, 0);
  assert.equal(s.atGun!.cooldown, cooldown);
  assert.equal(s.target, -1);
  assert.equal(faceGun(s, pt(NaN, 0)), false);
  atGunStep(g, s, 0.1);
  assert.equal(g.shells.length, 1);
});

test("crew casualty requires a surviving assistant to redeploy", () => {
  const { g, s } = atGunScene();
  s.atGun!.setup = atGunRules.setup;
  s.men[0].hp = 0;
  atGunStep(g, s, 0.05);
  assert.equal(g.shells.length, 0);
  for (let i = 0; i < 150; i++) atGunStep(g, s, 0.05);
  assert.equal(s.gunner, 1);
  assert(g.shells.length > 0);
});

test("gun cannot board a carrier, garrison or use infantry AT grenades", () => {
  const { g, s } = atGunScene();
  const car = tank(0, g.squads.length, 0, 20, "carrier", 2);
  g.squads.push(car);
  assert.equal(pickup(g, car, s), "Посадка недоступна");
  const house = { x: 12, z: 12, w: 4, d: 4, hp: 300, kind: "house" };
  g.blocks.push(house);
  assert.equal(occupy(g, s, house), "Вход недоступен");
  assert.equal(canUseAntiTank(g, s), false);
});

test("gun target orders reject hidden units and retain a visible tank priority", () => {
  const { g, s, enemy } = atGunScene();
  assert.equal(targetGun(g, s, g.squads[2]), "Нужна видимая вражеская машина");
  assert.equal(targetGun(g, s, enemy), "");
  assert.equal(s.target, enemy.id);
  place(enemy, pt(0, -20));
  assert.equal(targetGun(g, s, enemy), "Нужна видимая вражеская машина");
});

for (const gap of [1.8, 2.6])
  test(`wheel clearance for ${gap} m gateway`, () => {
    const blocks = bindWorld(
      [-1, 1].map((k) => ({
        x: k * (72 + gap / 4),
        z: 0,
        w: 144 - gap / 2,
        d: 2,
        hp: 300,
        kind: "house",
      })),
      "railway",
    );
    const route = gunRoute(pt(0, 8), pt(0, -8), blocks);
    assert.equal(route.length > 0, gap > atGunRules.radius * 2);
    assert(route.every((p) => free(p, blocks, atGunRules.radius)));
  });

test("rolling is slower than infantry and reaches an unobstructed destination", () => {
  const { g, s } = atGunScene();
  g.squads[5].men[0].hp = 0;
  const start = { ...s.men[0] };
  s.atGun!.setup = atGunRules.setup;
  s.atGun!.cooldown = 4;
  order(s, pt(8, 16), g.blocks, true);
  assert.equal(s.atGun!.setup, 0);
  assert.equal(s.atGun!.cooldown, 4);
  assert.equal(s.bounding, false);
  for (let i = 0; i < 20; i++) march(g.squads, g.blocks, 0.05);
  assert(dist(s.men[0], start) < 2);
  for (let i = 0; i < 400; i++) march(g.squads, g.blocks, 0.05);
  assert(dist(s.men[0], pt(8, 16)) < 1);
});

for (const world of ["farmland", "railway"] as const)
  for (const team of [0, 1])
    test(`gun rolling and save on real strategic map ${world}/${team}`, () => {
      const blocks = createMap(world),
        sign = team ? -1 : 1;
      const route = gunRoute(pt(0, sign * 20), pt(0, -sign * 20), blocks);
      assert(route.length > 0);
      assert(route.every((p) => free(p, blocks, atGunRules.radius)));
      const { g, s, enemy, view } = atGunScene(2, team, world);
      g.blocks = blocks;
      s.men.forEach((m) => (m.z += 4 * sign));
      place(enemy, pt(100, 100 * sign));
      order(s, pt(0, -sign * 20), blocks);
      const copy = restore(snapshot(g, view));
      for (let i = 0; i < 1400; i++) {
        g.step();
        copy.step();
        assert(free(s.men[0], blocks, atGunRules.radius));
        if (!s.men[0].route.length && dist(s.men[0], s.goal) < 1) break;
      }
      assert(dist(s.men[0], s.goal) < 1);
      assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    });

test("AI buys an AT gun for visible armour and retains its task", () => {
  const { g, s, enemy } = atGunScene();
  s.men.forEach((m) => (m.hp = 0));
  place(g.squads[0], pt(9, -5));
  g.time = 40;
  const bank = g.supply!.teams[0];
  bank.men = 160;
  bank.fuel = 0;
  bank.ammo = 30;
  strategy(g, 0);
  assert.equal(bank.queue?.unit, "atGun");
  s.men.forEach((m) => (m.hp = 100));
  g.supply!.teams[0].queue = null;
  atGunAI(g, s, [enemy]);
  assert.equal(s.target, enemy.id);
});

test("hidden enemy motion does not guide AT gun positioning", () => {
  const a = atGunScene(),
    b = atGunScene();
  place(a.enemy, pt(0, -26));
  place(b.enemy, pt(-24, -26));
  atGunAI(a.g, a.s);
  atGunAI(b.g, b.s);
  assert.deepEqual(a.s, b.s);
});

test("legacy snapshots and paid AT gun queue load without schema changes", () => {
  const { g, view } = atGunScene();
  const old = snapshot(g, view);
  old.state.squads.forEach((s) => delete s.atGun);
  assert(restore(old).squads.every((s) => s.atGun == null));
  g.supply!.teams[0].men = 500;
  request(g, 0, "atGun");
  const copy = restore(snapshot(g, view));
  copy.time = costs.atGun.time;
  logistics(copy, 0);
  assert(copy.squads.at(-1)!.atGun);
});
