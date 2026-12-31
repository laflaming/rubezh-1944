import test from "node:test";
import assert from "node:assert/strict";
import { baseFixture, buildFacility, fund } from "./baseFixture";
import { newMatch } from "../src/modes";
import { createMap } from "../src/maps";
import { worlds, worldOf, type WorldId } from "../src/worlds";
import { alive, order } from "../src/units";
import { free, pt, dist } from "../src/map";
import { check, request, logistics, population, popCap } from "../src/supply";
import {
  findBuildingSite,
  startBuilding,
  cancelBuilding,
  cancelProduction,
  assignBuilder,
  facilityReady,
  facilitySpecs,
  construction,
  producer,
  baseAI,
} from "../src/base";
import { snapshot, restore } from "../src/save";
import { cancelEngineering } from "../src/engineer";
import { stage, blast } from "../src/destruction";

for (const world of Object.keys(worlds) as WorldId[])
  test(`${world}: fresh building mode has two clear headquarters and construction crews`, () => {
    const g = baseFixture(2, world);
    assert.equal(g.base!.facilities.length, 2);
    for (const t of [0, 1]) {
      assert.equal(population(g, t), 22);
      assert(g.side(t).some((s) => s.engineer));
      assert(producer(g, t, "engineer"));
      assert.match(check(g, t, "infantry"), /здание/);
    }
    for (const s of g.squads)
      for (const m of alive(s))
        assert(
          free(m, g.blocks, s.vehicle ? 1.83 : 0.32),
          `${s.id}/${m.x}/${m.z}`,
        );
  });
for (const army of [0, 1, 2])
  test(`army ${army}: three facilities unlock the right families and produce at their own exits`, () => {
    const g = baseFixture(army),
      t = g.player;
    const b = buildFacility(g, t, "barracks");
    assert.equal(producer(g, t, "mg"), b);
    assert.equal(producer(g, t, "mortar"), undefined);
    const s = buildFacility(g, t, "support");
    assert.equal(producer(g, t, "atGun"), s);
    const motor = buildFacility(g, t, "motor");
    assert.equal(producer(g, t, "armor"), motor);
    // Controlled losses free population for a support reinforcement.
    for (const u of g.side(t)) if (!u.engineer) for (const m of u.men) m.hp = 0;
    fund(g, t);
    assert.equal(request(g, t, "mortar"), "");
    const before = g.squads.length;
    g.time += 15;
    logistics(g, 0);
    assert.equal(g.squads.length, before + 1);
    const spawned = g.squads.at(-1)!;
    assert(spawned.mortar);
    assert.equal(spawned.army, army);
    assert(dist(spawned.men[0], g.blocks[s.block]) < 20);
  });
test("legacy and tutorial matches retain the original headquarters queue", () => {
  const g = newMatch(createMap(), 2, 1, 2, "infantry");
  assert.equal(g.base, undefined);
  assert.equal(request(g, 0, "mg"), "");
  assert.equal(g.supply!.teams[0].queue!.unit, "mg");
  const course = newMatch(createMap("district"), 2, 2, 4, "supply", {
    baseBuilding: true,
  });
  assert.equal(course.base, undefined);
  assert.equal(course.worldId, "crossing");
});
test("construction pays once, pauses on Stop, resumes with no new charge and can cancel only once", () => {
  const g = baseFixture(),
    s = g.side(0).find((s) => s.engineer)!;
  fund(g, 0);
  const before = g.supply!.teams[0].men,
    p = findBuildingSite(g, 0, "barracks")!;
  assert.equal(startBuilding(g, s, "barracks", p), "");
  const f = g.base!.facilities.at(-1)!;
  assert.equal(g.supply!.teams[0].men, before - 100);
  for (let i = 0; i < 160; i++) g.step();
  cancelEngineering(g, s);
  for (const m of alive(s)) m.route = [];
  construction(g, 0);
  const progress = f.progress;
  for (let i = 0; i < 40; i++) g.step();
  assert.equal(f.progress, progress);
  assert.equal(f.builder, undefined);
  const bank = g.supply!.teams[0].men;
  assert.equal(assignBuilder(g, s, f.id), "");
  assert.equal(g.supply!.teams[0].men, bank);
  assert.equal(cancelBuilding(g, 0, f.id), "");
  const refunded = g.supply!.teams[0].men;
  assert(refunded > bank && refunded <= bank + 100);
  assert(cancelBuilding(g, 0, f.id));
  assert.equal(g.supply!.teams[0].men, refunded);
  assert.equal(g.blocks[f.block].hp, 0);
});
test("movement, losses and enemy attacks cannot advance an abandoned construction", () => {
  const g = baseFixture(),
    s = g.side(0).find((s) => s.engineer)!;
  fund(g, 0);
  assert.equal(
    startBuilding(g, s, "barracks", findBuildingSite(g, 0, "barracks")!),
    "",
  );
  const f = g.base!.facilities.at(-1)!;
  order(s, pt(0, worlds.crossing.hub), g.blocks);
  construction(g, 10);
  assert.equal(f.progress, 0);
  assert.equal(f.builder, undefined);
  assert.equal(assignBuilder(g, s, f.id), "");
  s.men.slice(1).forEach((m) => (m.hp = 0));
  construction(g, 10);
  assert.equal(f.progress, 0);
  assert.equal(f.builder, undefined);
  const money = g.supply!.teams[0].men;
  blast(g, g.blocks[f.block], 1000);
  construction(g, 0);
  assert.equal(g.blocks[f.block].hp, 0);
  assert.equal(g.supply!.teams[0].men, money);
  assert(cancelBuilding(g, 0, f.id));
});
test("separate queues reserve shared population and refund on cancellation or destruction", () => {
  const g = baseFixture();
  const barracks = buildFacility(g, 0, "barracks");
  buildFacility(g, 0, "support");
  for (const s of g.side(0)) if (!s.engineer) for (const m of s.men) m.hp = 0;
  fund(g, 0);
  assert.equal(request(g, 0, "engineer"), "");
  assert.equal(request(g, 0, "mg"), "");
  assert.equal(request(g, 0, "mortar"), "");
  assert.equal(population(g, 0), 16);
  assert(check(g, 0, "infantry").includes("очередь"));
  const bank = g.supply!.teams[0].men;
  assert.equal(cancelProduction(g, 0, barracks.id), "");
  assert.equal(g.supply!.teams[0].men, bank + 105);
  assert(cancelProduction(g, 0, barracks.id));
  assert.equal(request(g, 0, "mg"), "");
  g.blocks[barracks.block].hp = 0;
  construction(g, 0);
  assert.equal(barracks.queue, null);
  assert.equal(g.supply!.teams[0].men, bank + 105);
  assert.match(check(g, 0, "infantry"), /здание/);
  assert(population(g, 0) <= popCap);
});
test("tech prerequisites, duplicate sites, occupied ground and map edges refuse without payment", () => {
  const g = baseFixture(),
    s = g.side(0).find((s) => s.engineer)!;
  fund(g, 0);
  const bank = g.supply!.teams[0].men;
  assert.match(startBuilding(g, s, "support", pt(13, 27)), /Сначала/);
  assert(startBuilding(g, s, "barracks", pt(0, 30)));
  assert(startBuilding(g, s, "barracks", pt(99, 99)));
  assert.equal(g.supply!.teams[0].men, bank);
  const b = buildFacility(g, 0, "barracks");
  assert.equal(stage(g.blocks[b.block]), 2);
  assert(startBuilding(g, s, "barracks", pt(20, 25)));
});
test("unfinished buildings, worker assignments and concurrent queues restore deterministically", () => {
  const g = baseFixture();
  buildFacility(g, 0, "barracks");
  const s = g.side(0).find((s) => s.engineer)!;
  fund(g, 0);
  assert.equal(
    startBuilding(g, s, "support", findBuildingSite(g, 0, "support")!),
    "",
  );
  assert.equal(request(g, 0, "engineer"), "");
  assert.equal(request(g, 0, "mg"), "");
  const view = {
      x: 0,
      z: 30,
      yaw: 0.27,
      zoom: 38,
      selected: [s.id],
      fog: new Uint8Array(96 ** 2),
    },
    data = snapshot(g, view),
    loaded = restore(data);
  assert.equal(worldOf(loaded.blocks).id, "crossing");
  for (let i = 0; i < 300; i++) {
    g.step();
    loaded.step();
  }
  assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
});
test("AI can build its own tech chain instead of ordering locked units forever", () => {
  const g = baseFixture();
  g.next = 0;
  g.score = [12000, 12000];
  for (
    let i = 0;
    i < 5000 &&
    !g.base!.facilities.some(
      (f) => f.team === 1 && f.kind === "motor" && facilityReady(g, f),
    );
    i++
  ) {
    Object.assign(g.supply!.teams[1], { men: 480, ammo: 100, fuel: 150 });
    g.step();
  }
  assert(
    g.base!.facilities.some(
      (f) => f.team === 1 && f.kind === "motor" && facilityReady(g, f),
    ),
  );
});

for (const world of Object.keys(worlds) as WorldId[])
  test(`${world}: both construction yards have room for the complete base`, () => {
    const g = baseFixture(2, world);
    g.score = [12000, 12000];
    for (const t of [0, 1])
      for (const kind of ["barracks", "support", "motor"] as const)
        assert(facilityReady(g, buildFacility(g, t, kind)));
  });

test("losing all squads does not end a base battle while a production building survives", () => {
  const g = baseFixture();
  for (const s of g.side(0)) for (const m of s.men) m.hp = 0;
  logistics(g, 0);
  assert.equal(g.winner, -1);
  for (const f of g.base!.facilities)
    if (f.team === 0) g.blocks[f.block].hp = 0;
  logistics(g, 0);
  assert.equal(g.winner, 1);
});

test("arriving builders do not stop the rest of their crew outside the work radius", () => {
  const g = baseFixture();
  buildFacility(g, 0, "barracks");
  fund(g, 0);
  const worker = g.side(0).find((s) => s.engineer)!;
  assert.equal(
    startBuilding(g, worker, "support", findBuildingSite(g, 0, "support")!),
    "",
  );
  const f = g.base!.facilities.at(-1)!;
  for (let tick = 0; tick < 400; tick++) g.step();
  assert.equal(
    alive(worker).filter((m) => dist(m, g.blocks[f.block]) < 9).length,
    4,
  );
});

test("independent queues cannot reserve more than the shared army limit", () => {
  const g = baseFixture();
  buildFacility(g, 0, "barracks");
  buildFacility(g, 0, "support");
  fund(g, 0);
  assert.equal(population(g, 0), 22);
  assert.equal(request(g, 0, "engineer"), "");
  assert.equal(request(g, 0, "mg"), "");
  assert.equal(population(g, 0), popCap);
  const before = g.supply!.teams[0].men;
  assert.match(request(g, 0, "mortar"), /Лимит армии/);
  assert.equal(g.supply!.teams[0].men, before);
  assert.equal(producer(g, 0, "mortar")!.queue, null);
});
test("a blocked factory exit keeps its paid queue until a free exit appears", () => {
  const g = baseFixture();
  const f = buildFacility(g, 0, "barracks");
  fund(g, 0);
  assert.equal(request(g, 0, "mg"), "");
  const b = g.blocks[f.block],
    before = g.squads.length;
  g.blocks.push({ ...pt(b.x, b.z - 5), kind: "wall", w: 60, d: 10, hp: 100 });
  const obstacle = g.blocks.at(-1)!;
  g.time = f.queue!.due + 1;
  logistics(g, 0);
  assert.equal(g.squads.length, before);
  assert(f.queue);
  const money = g.supply!.teams[0].men;
  obstacle.hp = 0;
  logistics(g, 0);
  assert.equal(g.squads.length, before + 1);
  assert.equal(f.queue, null);
  assert.equal(g.supply!.teams[0].men, money);
  logistics(g, 0);
  assert.equal(g.squads.length, before + 1);
});
