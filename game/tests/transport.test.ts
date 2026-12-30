import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { village, dist, pt, free } from "../src/map";
import { tank, fire } from "../src/armor";
import { alive, order } from "../src/units";
import { drop, pickup, transport } from "../src/transport";
import { population, request, logistics } from "../src/supply";
import { restore, snapshot } from "../src/save";
function start(t = 0) {
  const g = new Battle(village(), t, 1, Math.random, true, true);
  g.next = Infinity;
  assert.equal(request(g, t, "carrier"), "");
  assert.equal(population(g, t), 23);
  g.time = 9;
  logistics(g, 0);
  const car = g.squads[6],
    s = g.squads[2 * t];
  assert.equal(car.vehicle?.kind, "carrier");
  assert.equal(pickup(g, car, s), "");
  for (let j = 0; j < 320 && s.carrier == null; j++) g.step();
  assert.equal(
    s.carrier,
    6,
    JSON.stringify(s.men.map((m) => [m.x, m.z, m.route.length])),
  );
  assert.equal(car.vehicle!.passenger, s.id);
  assert.equal(population(g, t), 23);
  assert.ok(!g.side(t).includes(s));
  return { g, s, car };
}
for (const t of [0, 1])
  test("Board, move, restore and disembark " + t, () => {
    const { g, s, car } = start(t);
    assert.ok(pickup(g, car, g.squads[2 * t + 1]));
    order(car, pt(0, t ? -15 : 15), g.blocks);
    assert.ok(drop(g, car));
    for (let i = 0; i < 50; i++) g.step();
    assert.ok(s.men.every((m) => dist(m, car.men[0]) < 0.001));
    const copy = restore(
      structuredClone(
        snapshot(g, {
          x: 0,
          z: 0,
          yaw: 0,
          zoom: 46,
          selected: [6],
          fog: new Uint8Array(9216),
        }),
      ),
    );
    for (let i = 0; i < 300; i++) copy.step();
    assert.equal(copy.squads[s.id].carrier, 6);
    assert.equal(drop(copy, copy.squads[6]), "");
    const men = alive(copy.squads[s.id]);
    assert.equal(men.length, 5);
    assert.ok(
      men.every(
        (m) =>
          free(m, copy.blocks) && men.every((n) => m === n || dist(m, n) > 0.9),
      ),
    );
    assert.equal(population(copy, t), 23);
  });
test("Emergency evacuation before checking victory", () => {
  const { g, s, car } = start();
  for (const u of g.side(0)) for (const m of alive(u)) m.hp = 0;
  g.step();
  assert.equal(g.winner, -1);
  assert.equal(alive(s).length, 5);
  assert.ok(alive(s).every((m) => m.hp === 55));
  assert.equal(car.vehicle!.passenger, undefined);
  assert.ok(s.stress > 0.99);
});
test("No ghost soldiers, no remote boarding or invisible targets", () => {
  const { g, s, car } = start();
  assert.ok(pickup(g, car, g.squads[2]));
  Object.assign(car.men[0], pt(0, -10));
  transport(g);
  assert.ok(!g.contacts(1).some((u) => u.id === s.id));
  const old = s.men[0].ammo;
  g.step();
  assert.equal(s.men[0].ammo, old);
  assert.equal(drop(g, car), "");
  assert.equal(pickup(g, car, s), "");
  order(s, pt(0, 0), g.blocks);
  transport(g);
  assert.equal(s.carrier, undefined);
});
test("Carrier gun suppresses infantry without creating cannon shells", () => {
  const g = new Battle([]),
    car = tank(0, 4, 0, -10, "carrier");
  g.squads.push(car);
  fire(g, car, 0.05);
  assert.equal(g.shells.length, 0);
  assert.equal(g.shots.length, 1);
  assert.ok(g.squads[2].stress > 0);
});
import { strategy } from "../src/strategy";
test("Simultaneous battery decisions have identical targets and dispersion regardless of turn order", () => {
  function run(first: number) {
    const g = new Battle([], 0, 2, Math.random, true, true);
    g.seed = 1721;
    for (const s of g.squads) for (const m of s.men) m.z *= 0.56;
    strategy(g, first);
    strategy(g, 1 - first);
    assert.equal(g.shells.length, 8);
    assert.equal(g.seed, 1721);
    return {
      shells: g.shells.sort((a, b) => a.team - b.team),
      units: g.squads,
    };
  }
  assert.deepEqual(run(0), run(1));
});
test("AI gives a transport a pickup and unloads at its destination", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.next = Infinity;
  assert.equal(request(g, 0, "carrier"), "");
  g.time = 10;
  logistics(g, 0);
  const car = g.squads[6];
  strategy(g, 0);
  for (let i = 0; i < 200 && car.vehicle!.passenger == null; i++) g.step();
  const id = car.vehicle!.passenger;
  assert.ok(id != null);
  strategy(g, 0);
  assert.ok(car.men[0].route.length);
  for (let i = 0; i < 800 && g.squads[id].carrier != null; i++) {
    if (i % 25 === 0) strategy(g, 0);
    g.step();
  }
  assert.equal(g.squads[id].carrier, undefined);
  assert.ok(dist(car.men[0], pt(0, 30)) > 10);
});
test("Cut-off HQ keeps repair fuel through all opening choices", () => {
  for (let seed = 1; seed <= 9; seed++) {
    const g = new Battle(village(), 0, 1, Math.random, true, true);
    g.seed = seed;
    g.supply!.nodes[0].owner = 1;
    strategy(g, 0);
    assert.ok(g.supply!.teams[0].fuel >= 12);
  }
});
for (const kind of ["wall", "fence"])
  test("Boarding respects intact " + kind, () => {
    const barrier = { kind, x: 0, z: 16, w: 8, d: 0.32, hp: 40 };
    const g = new Battle([barrier]);
    const car = tank(0, 4, 0, 14, "carrier");
    g.squads.push(car);
    const s = g.squads[0];
    s.men.forEach((m, i) => Object.assign(m, pt(i - 2, 17)));
    assert.equal(pickup(g, car, s), "");
    transport(g);
    assert.equal(s.carrier, undefined);
    assert.equal(car.vehicle!.passenger, undefined);
    barrier.hp = 0;
    transport(g);
    assert.equal(s.carrier, car.id);
  });

for (const map of ["farmland", "railway"] as const) {
  test(`AI transport delivers to a nearby resource on ${map}`, () => {
    for (const team of [0, 1]) {
      const g = new Battle(createMap(map), team, 1, Math.random, true, true);
      g.next = Infinity;
      assert.equal(request(g, team, "carrier"), "");
      g.time = 10;
      logistics(g, 0);
      const car = g.squads[6];
      strategy(g, team);
      const sector = g.supply!.nodes.find(
        (n, i) => i >= 5 && dist(n, car.goal) <= 1.2,
      );
      assert(sector && sector.z * (team ? -1 : 1) > 0);
      const rider = g.squads.find((unit) => unit.boarding === car.id);
      assert(rider);
      let boarded = false;
      for (let i = 0; i < 1500; i++) {
        if (i % 25 === 0) strategy(g, team);
        g.step();
        if (rider.carrier === car.id) boarded = true;
        if (boarded && rider.carrier == null) break;
      }
      assert(boarded && rider.carrier == null);
      assert(dist(car.men[0], sector) < 6);
    }
  });
}

test("a loaded resource delivery redirects after capture and unloads after the supply cut", () => {
  for (const map of ["farmland", "railway"] as const) {
    for (const team of [0, 1]) {
      const g = new Battle(createMap(map), team, 1, Math.random, true, true);
      g.seed = 19440606;
      g.next = Infinity;
      assert.equal(request(g, team, "carrier"), "");
      g.time = 10;
      logistics(g, 0);
      const car = g.squads[6];
      strategy(g, team);
      const rider = g.squads.find((unit) => unit.boarding === car.id)!;
      for (let i = 0; i < 250 && rider.carrier == null; i++) g.step();
      assert.equal(rider.carrier, car.id);
      strategy(g, team);
      const deadline = car.holdUntil;
      const sector = g.supply!.nodes.find(
        (n, i) => i >= 5 && dist(n, car.goal) <= 1.2,
      )!;
      const fog = map === "farmland" ? 320 : 384;
      const view = {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 46,
        selected: [],
        fog: new Uint8Array(fog ** 2),
      };
      const loaded = restore(snapshot(g, view));
      for (const game of [g, loaded]) {
        const carrier = game.squads[car.id];
        const node = game.supply!.nodes[g.supply!.nodes.indexOf(sector)];
        node.owner = team;
        node.progress = team ? -1 : 1;
        strategy(game, team);
        assert(dist(carrier.goal, node) > 10);
        assert(carrier.men[0].route.length);
        assert.equal(carrier.holdUntil, deadline);
        assert.equal(carrier.vehicle!.passenger, rider.id);
        for (let i = 0; i < 10; i++) game.step();
        assert(Math.abs(carrier.vehicle!.speed) > 0.1);
        const headquarters = game.supply!.nodes[team];
        headquarters.owner = 1 - team;
        headquarters.progress = team ? 1 : -1;
        strategy(game, team);
        assert.equal(carrier.men[0].route.length, 0);
        assert.equal(carrier.vehicle!.passenger, rider.id);
        for (let i = 0; i < 30 && carrier.vehicle!.passenger != null; i++) {
          game.step();
          strategy(game, team);
        }
        assert.equal(carrier.vehicle!.passenger, undefined);
        assert.equal(game.squads[rider.id].carrier, undefined);
      }
      assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
    }
  }
});

test("simultaneous transport orders reserve separate sectors and restore pending assignments", () => {
  for (const map of ["farmland", "railway"] as const) {
    for (const team of [0, 1]) {
      const blocks = createMap(map);
      const g = new Battle(blocks, team, 1, Math.random, true, true);
      g.seed = 19440606;
      g.next = Infinity;
      const base = g.supply!.nodes[team];
      const sign = team ? -1 : 1;
      const cars = [-1, 1].map((side, i) =>
        tank(team, 6 + i, -3 + side * 2.2, base.z + sign * 11, "carrier"),
      );
      g.squads.push(...cars);
      for (let i = 0; i < 2; i++) {
        const unit = g.squads[team * 2 + i];
        for (const man of unit.men)
          Object.assign(man, pt(cars[i].men[0].x + 2, cars[i].men[0].z));
      }
      strategy(g, team);
      const riders = cars.map((car) =>
        g.squads.find((unit) => unit.boarding === car.id),
      );
      assert(riders.every(Boolean));
      assert(dist(cars[0].goal, cars[1].goal) > 10);
      const fog = map === "farmland" ? 320 : 384;
      const view = {
        x: 0,
        z: 0,
        yaw: 0,
        zoom: 46,
        selected: [],
        fog: new Uint8Array(fog ** 2),
      };
      const loaded = restore(snapshot(g, view));
      const firstGoal = cars[0].goal;
      for (const game of [g, loaded]) {
        const [first, second] = cars.map((car) => game.squads[car.id]);
        const secondRider = game.squads[riders[1]!.id];
        secondRider.boarding = undefined;
        for (const man of secondRider.men) man.route = [];
        const firstSector = game.supply!.nodes.find(
          (n) => dist(n, first.goal) < 1.2,
        )!;
        const secondSector = game.supply!.nodes.find(
          (n) => dist(n, second.goal) < 1.2,
        )!;
        secondSector.contested = true;
        strategy(game, team);
        assert.equal(secondRider.boarding, undefined);
        assert.deepEqual(first.goal, firstGoal);
        firstSector.contested = true;
        secondSector.contested = false;
        strategy(game, team);
        assert.equal(secondRider.boarding, second.id);
      }
      assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
    }
  }
});

test("AI infantry takes nearby cover immediately after unloading at a visible contact", () => {
  for (const team of [0, 1]) {
    const sign = team ? -1 : 1;
    const wall = { ...pt(0, sign * 11), w: 8, d: 0.6, kind: "wall", hp: 100 };
    const g = new Battle([wall], 1 - team, 1, Math.random, true, true);
    g.next = Infinity;
    g.time = 20;
    const infantry = g.squads[team * 2];
    const enemy = g.squads[(1 - team) * 2];
    const car = tank(team, 4 + team, 0, sign * 13, "carrier");
    g.squads[car.id] = car;
    g.squads[5 - team].men[0].hp = 0;
    for (const man of infantry.men) Object.assign(man, pt(0, sign * 14));
    for (const man of enemy.men) Object.assign(man, pt(0, sign * 7));
    assert.equal(pickup(g, car, infantry), "");
    transport(g);
    assert.equal(infantry.carrier, car.id);
    car.holdUntil = g.time + 25;
    car.goal = pt(0, sign * 2);
    strategy(g, team);
    assert.equal(infantry.carrier, undefined);
    assert.deepEqual(infantry.goal, pt(wall.x, wall.z));
    assert.equal(infantry.target, enemy.id);
    assert(infantry.holdUntil > g.time);
    assert(infantry.men.some((man) => man.route.length));
  }
});
