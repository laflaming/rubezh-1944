import test from "node:test";
import assert from "node:assert/strict";
import {
  antiTankAmmo,
  antiTankCooldown,
  antiTankStatus,
  aiAntiTank,
  useAntiTank,
} from "../src/antiTank";
import { Battle } from "../src/combat";
import { restore, snapshot } from "../src/save";
import { worlds } from "../src/worlds";
import { pt } from "../src/map";

function scenario(player = 0, territory = true) {
  const battle = new Battle(
    [{ x: 25, z: 25, w: 1, d: 1, kind: "wall", hp: 100 }],
    player,
    2,
    Math.random,
    true,
    territory,
    false,
    [2, 1],
  );
  const squad = battle.squads[0];
  const target = battle.squads[5];
  squad.men.forEach((man, i) => Object.assign(man, pt(i * 0.4, 12)));
  Object.assign(target.men[0], pt(0, 7));
  return { battle, squad, target };
}

test("a paid anti-tank action damages the engine only once the target is damaged", () => {
  const { battle, squad, target } = scenario();
  const resources = battle.supply!.teams[0];
  const ammo = resources.ammo;
  target.vehicle!.repair = true;
  assert.equal(useAntiTank(battle, squad, target), undefined);
  assert.equal(target.men[0].hp, 82);
  assert.equal(target.vehicle!.engine, false);
  assert.equal(target.vehicle!.repair, false);
  assert.equal(resources.ammo, ammo - antiTankAmmo);
  assert.equal(squad.nextAntiTank, antiTankCooldown);
  assert(useAntiTank(battle, squad, target));
  assert.equal(target.men[0].hp, 82);
  battle.time = antiTankCooldown;
  assert.equal(useAntiTank(battle, squad, target), undefined);
  assert.equal(target.men[0].hp, 64);
  assert.equal(target.vehicle!.engine, true);
});

test("invalid attacks preserve ammunition, health and cooldown", () => {
  const { battle, squad, target } = scenario();
  const initialAmmo = battle.supply!.teams[0].ammo;
  assert(useAntiTank(battle, squad, battle.squads[4]));
  target.men[0].z = 4;
  assert(useAntiTank(battle, squad, target));
  target.men[0].z = 7;
  battle.blocks.push({ x: 0, z: 9.5, w: 6, d: 1, kind: "house", hp: 100 });
  assert(useAntiTank(battle, squad, target));
  battle.blocks.pop();
  squad.stress = 0.8;
  assert(useAntiTank(battle, squad, target));
  squad.stress = 0;
  squad.boarding = 4;
  assert(useAntiTank(battle, squad, target));
  squad.boarding = undefined;
  assert.equal(battle.supply!.teams[0].ammo, initialAmmo);
  battle.supply!.teams[0].ammo = antiTankAmmo - 1;
  assert(useAntiTank(battle, squad, target));
  assert.equal(target.men[0].hp, 100);
  assert.equal(squad.nextAntiTank, undefined);
});

test("skill cooldown and engine damage survive an ordinary save", () => {
  const { battle, squad, target } = scenario(0, false);
  target.men[0].hp = 85;
  assert.equal(useAntiTank(battle, squad, target), undefined);
  const loaded = restore(
    snapshot(battle, {
      x: 0,
      z: 10,
      yaw: 0,
      zoom: 20,
      selected: [0],
      fog: new Uint8Array(worlds.crossing.fog ** 2),
    }),
  );
  assert(antiTankStatus(loaded, loaded.squads[0]));
  assert.equal(loaded.squads[5].vehicle!.engine, true);
  loaded.time += antiTankCooldown;
  assert.equal(antiTankStatus(loaded, loaded.squads[0]), undefined);
  delete loaded.squads[0].nextAntiTank;
  assert.equal(antiTankStatus(loaded, loaded.squads[0]), undefined);
});

test("veteran AI saves the skill for a visible vehicle whose engine can be disabled", () => {
  const { battle, squad, target } = scenario(1);
  aiAntiTank(battle, squad);
  assert.equal(target.men[0].hp, 100);
  target.men[0].hp = 88;
  battle.blocks.push({ x: 0, z: 9.5, w: 6, d: 1, kind: "house", hp: 100 });
  aiAntiTank(battle, squad);
  assert.equal(target.men[0].hp, 88);
  battle.blocks.pop();
  aiAntiTank(battle, squad);
  assert.equal(target.men[0].hp, 70);
  assert.equal(target.vehicle!.engine, true);
});
