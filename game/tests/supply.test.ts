import { addRepairCrew } from "./repairCrewFixture";
import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { pt, village, dist, clear, free } from "../src/map";
import {
  connected,
  request,
  logistics,
  income,
  population,
  check,
} from "../src/supply";
import { alive, center } from "../src/units";
import { spec, dangerRadius, hullRadius } from "../src/weapons";
import { vehicleObstacles } from "../src/mobility";
import { armyOf } from "../src/armies";
function match() {
  const g = new Battle(village(), 0, 1, () => 0.53, true, true);
  g.next = Infinity;
  g.seed = 1721;
  return g;
}
test("capture, supply cut, lost score and frontline replacement", () => {
  const g = match(),
    map = g.supply!,
    s = g.squads[0];
  for (let m of s.men) Object.assign(m, pt(-23, 0));
  for (let i = 0; i < 102; i++) logistics(g, 0.05);
  assert.equal(map.nodes[2].owner, 0);
  assert(connected(map, 0, 2));
  const gross = income(map, 0);
  assert(g.score[1] < 120);
  s.men[1].hp = 0;
  assert.equal(request(g, 0, "replace", s), "");
  assert.equal(alive(s).length, 5);
  s.men[2].hp = 0;
  for (let m of g.squads[2].men) Object.assign(m, pt(0, 15));
  for (let i = 0; i < 110; i++) logistics(g, 0.05);
  assert(!connected(map, 0, 2));
  assert(income(map, 0).ammo < gross.ammo);
  const score = g.score[1];
  logistics(g, 0.1);
  assert.equal(g.score[1], score);
  assert(check(g, 0, "replace", s));
});
test("queue charges once, spawns on time and reserves capacity", () => {
  const g = match(),
    bank = g.supply!.teams[0];
  assert.equal(request(g, 0, "infantry"), "");
  assert.equal(bank.men, 45);
  assert.equal(population(g, 0), 23);
  assert(request(g, 0, "infantry"));
  assert.equal(bank.men, 45);
  g.time = 9;
  logistics(g, 0.05);
  assert.equal(g.side(0).length, 3);
  g.time = 10;
  logistics(g, 0.05);
  assert.equal(g.side(0).length, 4);
  bank.fuel = 150;
  bank.men = 480;
  assert.equal(check(g, 0, "armor"), "Лимит армии");
  assert.equal(request(g, 0, "infantry"), "");
  g.time = 21;
  logistics(g, 0.05);
  assert.equal(population(g, 0), 28);
  assert(check(g, 0, "infantry"));
});
test("repair requires supply and fuel, interruption stops repair", () => {
  const g = match(),
    tank = g.squads[4],
    bank = g.supply!.teams[0];
  tank.men[0].hp = 44;
  Object.assign(tank.men[0], pt(0, 15));
  const crew = addRepairCrew(g, tank);
  assert.equal(request(g, 0, "repair", tank), "");
  assert.equal(bank.fuel, 26);
  Object.assign(g.squads[2].men[0], pt(0, 15));
  logistics(g, 0.05);
  assert(tank.vehicle?.repair);
  assert(check(g, 0, "repair", tank));
});
test("training and rally are paid and non-stackable", () => {
  const g = match(),
    bank = g.supply!.teams[0];
  assert.equal(request(g, 0, "drill"), "");
  assert.equal(bank.ammo, 0);
  assert(check(g, 0, "drill"));
  bank.ammo = 90;
  g.squads[1].stress = 1;
  assert.equal(request(g, 0, "rally"), "");
  assert.equal(g.squads[1].stress, 0);
  assert(check(g, 0, "rally"));
});
test("AI can capture sectors and complete supply match from either bank", () => {
  for (const t of [0, 1]) {
    const g = match();
    g.next = 0;
    g.player = t;
    while (g.time < 240 && g.winner === -1) g.step();
    assert.equal(g.winner, 1 - t);
    assert(g.supply!.teams[1 - t].captured > 0);
  }
});
import { position, react } from "../src/tactics";
import { strategy } from "../src/strategy";
test("partly hidden soldiers do not affect contact position", () => {
  const g = match();
  g.blocks = [{ ...pt(0, 0), w: 4, d: 4, hp: 100, kind: "house" }];
  for (const s of g.side(0))
    for (const m of alive(s)) Object.assign(m, pt(0, 6));
  for (const s of g.side(1))
    for (const m of alive(s)) Object.assign(m, pt(0, -6));
  assert.equal(g.contacts(0).length, 0);
  Object.assign(g.squads[2].men[0], pt(6, 6));
  const list = g.contacts(0);
  assert.equal(list.length, 1);
  assert.equal(list[0].men.length, 1);
  assert.deepEqual(center(list[0]), pt(6, 6));
});
test("tactical cover is directional and time limited", () => {
  const g = match(),
    s = g.squads[0],
    foe = g.squads[2];
  for (const m of alive(s)) Object.assign(m, pt(-6, 9));
  for (const m of alive(foe)) Object.assign(m, pt(-6, 1));
  g.blocks = g.blocks.filter((b) => b.kind === "wall");
  assert(position(g, s, center(foe), pt(0, 0)));
  assert(!position(g, s, pt(-6, 13), pt(0, 0)));
  assert(react(g, s, [foe], pt(0, 0)));
  g.time = s.holdUntil + 0.1;
  assert(!react(g, s, [foe], pt(0, 0)));
});
test("defend disconnected depot and recover damaged tank", () => {
  const g = match();
  g.supply!.nodes[0].owner = 1;
  strategy(g, 0);
  assert(Math.abs(g.squads[0].goal.z - 15) < 2);
  const s = g.squads[4];
  Object.assign(s.men[0], pt(0, 30), { hp: 33 });
  addRepairCrew(g, s);
  strategy(g, 0);
  assert(s.vehicle?.repair);
});
test("Veteran armour supports the bridge and yields to a warned barrage", () => {
  const g = match();
  g.level = 2;
  g.next = Infinity;
  for (let i = 0; i < 130; i++) {
    if (i % 26 === 0) {
      for (const team of [0, 1]) {
        strategy(g, team);
        const s = g.squads[4 + team],
          goal = pt(0, team ? -6 : 6);
        if (dist(s.goal, goal) > 0.001) {
          const zones = g.shells
            .filter((f) => f.kind === "barrage" && f.age > 0)
            .map((f) => f.from);
          if (zones.some((p) => dist(center(s), p) < dangerRadius)) {
            assert(zones.every((p) => dist(s.goal, p) > dangerRadius));
            assert(
              free(
                s.goal,
                vehicleObstacles(g.blocks, s.vehicle!.kind),
                hullRadius(s.vehicle!.kind),
              ),
            );
            assert(
              s.men[0].route.length &&
                dist(s.men[0].route.at(-1)!, s.goal) < 0.01,
            );
            continue;
          }
          // Smoother motion can put the opposing tank in range earlier.
          const enemy = g.squads.find((u) => u.id === s.target);
          assert.ok(
            enemy?.vehicle && enemy.team !== team && g.seen(enemy, team),
          );
          assert.ok(clear(center(s), center(enemy), g.blocks));
          assert.ok(
            dist(center(s), center(enemy)) <=
              spec(armyOf(s), s.vehicle!.kind).range,
          );
          const c = center(s),
            e = center(enemy);
          if (s.men[0].route.length) {
            assert.equal(s.vehicle!.reverse, true);
            assert.ok(dist(s.goal, c) <= 6.01);
            assert.ok(
              (s.goal.x - c.x) * (e.x - c.x) + (s.goal.z - c.z) * (e.z - c.z) <
                0,
            );
          } else assert.ok(dist(s.goal, c) < 0.001);
          assert.ok(
            Math.abs(s.goal.x) < 3 &&
              s.goal.z * (team ? -1 : 1) > 0 &&
              Math.abs(s.goal.z) < 15,
            "support remains on its bridge bank",
          );
        } else assert.deepEqual(s.goal, goal);
      }
    }
    g.step();
  }
});
test("zero elapsed time cannot recapture an opposing depot or preserve its repair link", () => {
  const g = match(),
    s = g.squads[4],
    node = g.supply!.nodes[0];
  Object.assign(s.men[0], pt(0, 15), { hp: 60 });
  addRepairCrew(g, s);
  assert.equal(request(g, 0, "repair", s), "");
  node.owner = 1;
  node.progress = -1;
  logistics(g, 0);
  assert.equal(node.owner, 1);
  assert.equal(node.progress, -1);
  assert.equal(g.supply!.teams[0].captured, 0);
  assert.equal(s.vehicle!.repair, true);
  logistics(g, 5);
  assert.equal(node.owner, -1);
  assert.equal(node.progress, 0);
  logistics(g, 5);
  assert.equal(node.owner, 0);
  assert.equal(g.supply!.teams[0].captured, 1);
});
