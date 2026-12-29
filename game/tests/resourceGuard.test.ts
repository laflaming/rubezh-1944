import test from "node:test";
import assert from "node:assert/strict";
import { resourceGuardScene } from "./resourceGuardScene";
import { guardResource, resourceApproach } from "../src/resourceGuard";
import { alive, center, march } from "../src/units";
import { clear, dist, pt, free } from "../src/map";
import { strategy } from "../src/strategy";
import { relief } from "../src/relief";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";
import { spec } from "../src/weapons";
import { armyOf } from "../src/armies";
import { createMap } from "../src/maps";
import { defender, resourceDefenders } from "../src/fordMemory";

for (const team of [0, 1])
  for (const index of [5, 6, 7, 8])
    test(`resource withdrawal is local on both strategic maps: team ${team} sector ${index}`, () => {
      for (const world of ["railway", "farmland"] as const) {
        const { g, s, enemy, node } = resourceGuardScene(team, world, index),
          before = { ...center(s) },
          positions = alive(s).map((m) => pt(m.x, m.z)),
          bank = { ...g.supply!.teams[team] };
        assert(guardResource(g, s, [enemy], index));
        assert.equal(s.fordTask?.index, index);
        assert.equal(s.fordTask?.last?.id, enemy.id);
        assert(dist(s.goal, before) <= 18.01);
        assert(dist(s.goal, node) < 30);
        assert(Math.abs(s.goal.z) > 25);
        assert.deepEqual(g.supply!.teams[team], bank);
        for (const m of alive(s)) {
          assert(m.route.length);
          assert.deepEqual(pt(m.x, m.z), positions[s.men.indexOf(m)]);
          const end = m.route.at(-1)!;
          assert(free(end, g.blocks));
          assert(
            dist(end, enemy.men[0]) > spec(armyOf(enemy), "heavy").range + 1 ||
              !clear(end, enemy.men[0], g.blocks),
          );
        }
      }
    });

test("strategy requests local armour support for a defended resource", () => {
  for (const team of [0, 1]) {
    const { g, s, enemy, support, node, index } = resourceGuardScene(team);
    strategy(g, team);
    assert.equal(s.fordTask?.index, index);
    assert.equal(support.target, enemy.id);
    assert(dist(support.goal, node) <= 6.01);
    assert(Math.abs(support.goal.z) > 40);
  }
});

test("every soldier actually reaches the planned withdrawal", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  assert(guardResource(g, s, [enemy], index));
  const ends = alive(s).map((m) => ({ ...m.route.at(-1)! }));
  for (let i = 0; i < 500; i++) march(g.squads, g.blocks, 0.05);
  alive(s).forEach((m, i) => assert(dist(m, ends[i]) < 0.7));
});

test("support approaches its own side of the actual sector independently of player side", () => {
  for (const team of [0, 1]) {
    const { g, s, enemy, support, node, index } = resourceGuardScene(team);
    assert(guardResource(g, s, [enemy], index));
    const a = relief(g, support, [s], [enemy], new Set())!;
    g.player = 1 - g.player;
    const b = relief(g, support, [s], [enemy], new Set())!;
    assert.deepEqual(a, b);
    assert.deepEqual(a.point, resourceApproach(g, index, team, 6));
    assert(dist(a.point!, node) <= 6.001);
    const used = new Set<number>();
    assert(relief(g, support, [s], [enemy], used));
    assert.equal(relief(g, support, [s], [enemy], used), undefined);
  }
});

test("unseen armour cannot create or steer a withdrawal", () => {
  const { g, s, enemy, index } = resourceGuardScene(),
    before = { ...s.goal };
  assert(!guardResource(g, s, [], index));
  assert.deepEqual(s.goal, before);
  assert.equal(s.fordTask, undefined);
  Object.assign(enemy.men[0], pt(100, 100));
  assert(!guardResource(g, s, [enemy], index));
  assert.deepEqual(s.goal, before);
});

for (const why of [
  "easy",
  "tactical",
  "mg",
  "vehicle",
  "boarding",
  "house",
  "depleted",
  "stress",
  "morale",
  "depot",
  "owned",
] as const)
  test(`resource guard preserves prior rules when ${why}`, () => {
    const { g, s, enemy, index, node } = resourceGuardScene(),
      before = { ...s.goal };
    if (why === "easy") g.level = 0;
    if (why === "tactical") g.level = 1;
    if (why === "mg") s.mg = true;
    if (why === "vehicle") s.vehicle = g.squads[4].vehicle;
    if (why === "boarding") s.boarding = 4;
    if (why === "house") s.house = 0;
    if (why === "depleted") s.men.slice(2).forEach((m) => (m.hp = 0));
    if (why === "stress") s.stress = 0.8;
    if (why === "morale") s.morale = 0.2;
    if (why === "depot") g.supply!.nodes[0].contested = true;
    if (why === "owned") node.owner = s.team;
    assert(!guardResource(g, s, [enemy], index));
    assert.deepEqual(s.goal, before);
  });

test("a warned barrage cannot become the withdrawal corridor", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  g.shells.push({
    team: 1,
    kind: "barrage",
    age: 2,
    duration: 3,
    from: center(s),
    to: center(s),
  });
  assert(!guardResource(g, s, [enemy], index));
  assert.equal(s.fordTask, undefined);
});

test("a closed obstacle ring yields no partial route or partial order", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  const c = center(s),
    before = structuredClone(s.men.map((m) => m.route));
  for (const [x, z, w, d] of [
    [0, -3, 8, 1],
    [0, 3, 8, 1],
    [-3, 0, 1, 8],
    [3, 0, 1, 8],
  ])
    g.blocks.push({ x: c.x + x, z: c.z + z, w, d, hp: 300, kind: "wall" });
  assert(!guardResource(g, s, [enemy], index));
  assert.equal(s.fordTask, undefined);
  assert.deepEqual(
    s.men.map((m) => m.route),
    before,
  );
});

test("an immediate close anti-tank shot remains available", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  enemy.vehicle!.kind = "scout";
  Object.assign(enemy.men[0], pt(center(s).x, center(s).z - 6));
  s.men[0].cool = 0;
  assert(guardResource(g, s, [enemy], index));
  assert.equal(s.target, enemy.id);
  assert.equal(s.fordTask, undefined);
  assert(alive(s).every((m) => !m.route.length));
});

test("task and copied sighting survive loading and movement resumes exactly", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  assert(guardResource(g, s, [enemy], index));
  const data = snapshot(g, {
    x: 0,
    z: 68,
    yaw: 0.27,
    zoom: 30,
    selected: [s.id],
    fog: new Uint8Array(worlds[g.worldId].fog ** 2),
  });
  const copy = restore(structuredClone(data));
  assert.deepEqual(copy.squads[s.id].fordTask, s.fordTask);
  const seen = { ...s.fordTask!.last! };
  enemy.men[0].x += 20;
  assert.deepEqual(s.fordTask!.last, seen);
  enemy.men[0].x -= 20;
  for (let i = 0; i < 80; i++) {
    g.step();
    copy.step();
  }
  assert.deepEqual(copy.squads[s.id], s);
});

test("deadline and capture release the resource assignment", () => {
  for (const why of ["deadline", "capture"]) {
    const { g, s, enemy, node, index } = resourceGuardScene();
    assert(guardResource(g, s, [enemy], index));
    if (why === "deadline") g.time = 53;
    else node.owner = s.team;
    strategy(g, s.team);
    assert.equal(s.fordTask, undefined);
  }
});

test("a cleared resource is approached again from its own side", () => {
  for (const team of [0, 1]) {
    const { g, s, enemy, node, index } = resourceGuardScene(team);
    assert(guardResource(g, s, [enemy], index));
    const until = s.fordTask!.until;
    g.time = 36;
    enemy.men[0].hp = 0;
    strategy(g, team);
    assert.equal(s.fordTask?.until, until);
    assert(dist(s.goal, node) < 1.2);
    assert(Math.abs(s.goal.z) > 40);
    assert(alive(s).some((m) => m.route.length));
  }
});

test("new local withdrawal does not extend an existing task deadline", () => {
  const { g, s, enemy, index } = resourceGuardScene();
  assert(guardResource(g, s, [enemy], index));
  const until = s.fordTask!.until;
  g.time += 6;
  assert(guardResource(g, s, [enemy], index));
  assert.equal(s.fordTask!.until, until);
});

test("a tree hiding only the flag does not send the exposed capture ranks back", () => {
  const { g, s, enemy, node, team } = resourceGuardScene(1);
  g.blocks.push({
    x: node.x,
    z: (node.z + enemy.men[0].z) / 2,
    w: 1.2,
    d: 1.2,
    hp: 65,
    kind: "tree",
  });
  assert.equal(defender(g, node, [enemy]), undefined);
  assert(resourceDefenders(g, node, [enemy]).includes(enemy));
  assert(guardResource(g, s, [enemy], 7));
  assert.equal(s.fordTask?.index, 7);
  g.time += 6;
  relief(g, s, [s], [enemy], new Set());
  assert.equal(s.fordTask?.index, 7);
  assert(dist(s.goal, node) > 4);
});

test("moving friendly support does not strand a withdrawing rank inside an oversized hull obstacle", () => {
  const { g, s, enemy, team } = resourceGuardScene(1);
  g.blocks = createMap("railway");
  strategy(g, team);
  g.next = g.time;
  for (let i = 0; i < 180; i++) g.step();
  assert(
    alive(s).every(
      (m) =>
        dist(m, enemy.men[0]) > spec(armyOf(enemy), "heavy").range + 1 ||
        !clear(m, enemy.men[0], g.blocks),
    ),
  );
});
