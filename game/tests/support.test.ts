import test from "node:test";
import assert from "node:assert/strict";
import { Battle, visible } from "../src/combat";
import { village, pt } from "../src/map";
import { request, logistics, population, check } from "../src/supply";
import { tank, fire, resolve } from "../src/armor";
import { spec } from "../src/weapons";
import { snapshot, restore } from "../src/save";
import { strategy } from "../src/strategy";
import { explored, reveal } from "../src/fog";
function game() {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.next = Infinity;
  g.seed = 554;
  return g;
}
for (const t of [0, 1])
  for (const kind of ["light", "scout"] as const) {
    test("Production and firing profile " + spec(t, kind).name, () => {
      const g = game();
      assert.equal(request(g, t, kind), "");
      const pop = kind === "light" ? 24 : 22;
      assert.equal(population(g, t), pop);
      g.time = 14;
      logistics(g, 0.05);
      assert.equal(population(g, t), pop);
      const s = g.squads[6];
      assert.equal(s.vehicle?.kind, kind);
      assert.equal(check(g, t, "scout"), "Максимум две машины");
      g.blocks = [];
      const sign = t ? -1 : 1;
      Object.assign(s.men[0], pt(0, sign * 10));
      const other = g.squads[t ? 4 : 5];
      Object.assign(other.men[0], pt(0, 0));
      fire(g, s, 0.05);
      assert.equal(g.shells[0].kind, kind);
      assert.equal(s.men[0].cool, spec(t, kind).delay);
      const target = g.shells[0].to;
      const wall = { ...target, kind: "wall", w: 1, d: 1, hp: 105 };
      g.blocks.push(wall);
      resolve(g, g.shells[0]);
      assert.equal(wall.hp, kind === "light" ? 51 : 77);
    });
  }
test("Scout sight extends both contacts and fog but respects houses", () => {
  const s = tank(0, 0, 0, 0, "scout"),
    p = pt(0, -35);
  assert(!visible(p, [tank(0, 0, 0, 0)], []));
  assert(visible(p, [s], []));
  explored.fill(0);
  reveal([s], []);
  assert.equal(explored[48 + 96 * 13], 255);
  const blocks = [{ ...pt(0, -10), w: 6, d: 5, hp: 100, kind: "house" }];
  assert(!visible(p, [s], blocks));
  reveal([s], blocks);
  assert.equal(explored[48 + 96 * 13], 108);
});
test("Barrage rejects hidden ground, pays once, persists, then strikes friendly troops", () => {
  const g = game(),
    bank = g.supply!.teams[0];
  assert.ok(request(g, 0, "barrage", undefined, pt(0, -32)));
  assert.equal(bank.ammo, 45);
  const m = g.squads[0].men[0];
  assert.equal(request(g, 0, "barrage", undefined, m), "");
  assert.equal(bank.ammo, 0);
  assert.equal(g.shells.length, 4);
  bank.ammo = 90;
  assert.ok(request(g, 0, "barrage", undefined, m));
  assert.equal(bank.ammo, 90);
  for (let i = 0; i < 79; i++) g.step();
  assert.equal(m.hp, 100);
  const copy = restore(
    structuredClone(
      snapshot(g, {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 30,
        selected: [0],
        fog: new Uint8Array(9216),
      }),
    ),
  );
  for (let i = 0; i < 60; i++) {
    g.step();
    copy.step();
  }
  assert.equal(g.shells.length, 0);
  assert.ok(m.hp < 100);
  assert.ok(g.craters.length > 0);
  assert.equal(JSON.stringify(copy), JSON.stringify(g));
  g.time = 49;
  assert.equal(check(g, 0, "barrage"), "");
});
test("AI calls fire only against exposed clusters away from friendly troops", () => {
  const g = game();
  g.blocks = [];
  strategy(g, 1);
  assert.equal(g.shells.length, 0);
  for (const m of g.squads[0].men) Object.assign(m, pt(0, -5));
  strategy(g, 1);
  assert.equal(g.shells.length, 4);
  assert.equal(g.shells[0].team, 1);
});
test("Replacement becomes an AI artillery contact only after the current tick", () => {
  const g = game();
  g.blocks = [];
  const s = g.squads[0];
  for (const [i, m] of s.men.entries())
    Object.assign(m, pt(i - 2, 15), { hp: i < 3 ? 100 : 0 });
  for (const m of g.squads[2].men) Object.assign(m, pt(0, 0));
  for (const m of g.squads[1].men) Object.assign(m, pt(33, 33));
  assert.equal(request(g, 0, "replace", s), "");
  strategy(g, 1);
  assert.equal(g.shells.length, 0);
  g.time += 0.05;
  strategy(g, 1);
  assert.equal(g.shells.filter((f) => f.kind === "barrage").length, 4);
});
