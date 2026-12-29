import assert from "node:assert/strict";
import test from "node:test";
import { tank, drive } from "../src/armor";
import { order, recruit } from "../src/units";
import { pt, dist, free, type Point } from "../src/map";
import { bindWorld } from "../src/worlds";
import { hullRadius, type Chassis } from "../src/weapons";
import { localTraffic } from "../src/localTraffic";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";
function setup(army: 0 | 1 | 2 = 2, kind: Chassis = "armor", east = false) {
  const local = (x: number, z: number) =>
    pt(25 + (east ? z : x), 35 + (east ? x : z));
  const blocks = bindWorld(
    [-1, 1].map((side) => ({
      ...local(side * 10, 0),
      w: east ? 20 : 15,
      d: east ? 15 : 20,
      hp: 300,
      kind: "house",
    })),
    "forest",
  );
  const a = tank(0, 4, local(0, 16).x, local(0, 16).z, kind, army),
    b = tank(0, 6, local(0, -16).x, local(0, -16).z, kind, army);
  a.men[0].angle = east ? -Math.PI / 2 : Math.PI;
  b.men[0].angle = east ? Math.PI / 2 : 0;
  order(a, local(0, -16), blocks);
  order(b, local(0, 16), blocks);
  return { all: [a, b], blocks, local };
}
for (const army of [0, 1, 2] as const)
  for (const kind of [
    "armor",
    "light",
    "scout",
    "carrier",
    "heavy",
    "destroyer",
  ] as Chassis[]) {
    if (
      (army === 0 && kind === "heavy") ||
      (army === 1 && kind === "destroyer")
    )
      continue;
    for (const east of [false, true])
      for (const reverseOrder of [false, true])
        test(`local passage ${army}/${kind}/${east}/${reverseOrder}`, () => {
          const { all, blocks } = setup(army, kind, east),
            goals = all.map((s) => ({ ...s.goal }));
          let used = false;
          for (let i = 0; i < 1100; i++) {
            for (const s of reverseOrder ? [...all].reverse() : all) {
              drive(s, blocks, all, 0.05);
              used ||= !!s.vehicle!.traffic?.frame;
              assert(free(s.men[0], blocks, hullRadius(kind) - 0.12));
            }
            assert(
              dist(all[0].men[0], all[1].men[0]) >=
                2 * hullRadius(kind) + 0.12 - 1e-8,
            );
            if (
              all.every(
                (s) =>
                  !s.men[0].route.length &&
                  Math.abs(s.vehicle!.speed) < 0.05 &&
                  dist(s.men[0], s.goal) < 0.75,
              )
            )
              break;
          }
          assert(used);
          assert.deepEqual(
            all.map((s) => s.goal),
            goals,
          );
          assert(
            all.every(
              (s) => dist(s.men[0], s.goal) < 0.75 && !s.vehicle!.traffic,
            ),
          );
        });
  }
function contact() {
  const x = setup();
  for (let i = 0; i < 240 && !x.all.some((s) => s.vehicle!.traffic); i++)
    for (const s of x.all) drive(s, x.blocks, x.all, 0.05);
  assert(x.all.some((s) => s.vehicle!.traffic?.frame));
  return x;
}
for (const east of [false, true])
  test(`local frame saves and resumes exactly ${east}`, () => {
    const { all, blocks } = setup(2, "armor", east),
      g = new Battle(blocks, 0, 0, Math.random, true, false, false, [2, 1]);
    g.squads = all;
    for (let i = 0; i < 240 && !all.some((s) => s.vehicle!.traffic); i++)
      for (const s of all) drive(s, blocks, all, 0.05);
    assert(all.some((s) => s.vehicle!.traffic?.frame));
    const view = {
        x: 25,
        z: 35,
        yaw: 0,
        zoom: 44,
        selected: [4],
        fog: new Uint8Array(256 ** 2),
      },
      copy = restore(snapshot(g, view));
    for (let i = 0; i < 1000; i++) {
      for (const s of all) drive(s, blocks, all, 0.05);
      for (const s of copy.squads) drive(s, copy.blocks, copy.squads, 0.05);
    }
    assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
    assert(all.every((s) => dist(s.men[0], s.goal) < 0.75));
  });
test("new order cancels a local bay and restores direct control", () => {
  const { all, blocks } = contact(),
    s = all.find((s) => s.vehicle!.traffic)!;
  order(s, pt(4, 10), blocks);
  assert.equal(s.vehicle!.traffic, undefined);
  assert.equal(s.vehicle!.recovery, undefined);
  assert.equal(s.vehicle!.reverse, false);
  assert.deepEqual(s.goal, pt(4, 10));
});
test("destroyed participant releases its waiting ally", () => {
  const { all, blocks } = contact(),
    s = all.find((s) => s.vehicle!.traffic)!,
    other = all.find((u) => u !== s)!;
  other.men[0].hp = 0;
  drive(s, blocks, all, 0.05);
  assert.equal(s.vehicle!.traffic, undefined);
});
for (const reason of ["enemy", "parked", "wreck", "same-direction"] as const)
  test(`no local cooperation with ${reason}`, () => {
    const { all, blocks } = setup();
    const a = all[0],
      b = all[1];
    Object.assign(a.men[0], pt(25, 38));
    Object.assign(b.men[0], pt(25, 32));
    order(a, pt(25, 19), blocks);
    order(b, pt(25, 51), blocks);
    if (reason === "enemy") b.team = 1;
    if (reason === "parked") b.men[0].route = [];
    if (reason === "wreck") b.men[0].hp = 0;
    if (reason === "same-direction") order(b, pt(25, 19), blocks);
    localTraffic(a, all, blocks);
    assert(all.every((s) => !s.vehicle!.traffic));
  });
test("an occupied infantry bay is avoided", () => {
  const { all, blocks } = contact(),
    back = all.find((s) => s.vehicle!.traffic)!,
    bay = { ...back.vehicle!.traffic!.bay };
  const fresh = setup();
  for (const [i, s] of fresh.all.entries()) {
    Object.assign(s.men[0], pt(all[i].men[0].x, all[i].men[0].z));
    order(s, s.goal, fresh.blocks);
  }
  const inf = recruit(0, bay.x, bay.z, 7, false, 2);
  for (const m of inf.men) Object.assign(m, bay);
  localTraffic(fresh.all[0], [...fresh.all, inf], fresh.blocks);
  const yielding = fresh.all.find((s) => s.vehicle!.traffic);
  assert(yielding);
  assert(
    dist(yielding.vehicle!.traffic!.bay, bay) >
      hullRadius(yielding.vehicle!.kind) + 0.5,
  );
});
test("no partial bay order when every local pocket is blocked", () => {
  const { all, blocks } = setup();
  Object.assign(all[0].men[0], pt(25, 38));
  Object.assign(all[1].men[0], pt(25, 32));
  for (const x of [20, 30])
    for (const z of [15, 19, 23])
      blocks.push({ x, z, w: 2, d: 2, kind: "house", hp: 300 });
  for (const s of all) order(s, s.goal, blocks);
  const before = structuredClone(
    all.map((s) => ({ goal: s.goal, route: s.men[0].route })),
  );
  localTraffic(all[0], all, blocks);
  assert(all.every((s) => !s.vehicle!.traffic));
  assert.deepEqual(
    all.map((s) => ({ goal: s.goal, route: s.men[0].route })),
    before,
  );
});
for (const army of [0, 1, 2] as const)
  for (const kind of [
    "armor",
    "light",
    "scout",
    "carrier",
    "heavy",
    "destroyer",
  ] as Chassis[]) {
    if (
      (army === 0 && kind === "heavy") ||
      (army === 1 && kind === "destroyer")
    )
      continue;
    test(`diagonal local frame ${army}/${kind}`, () => {
      for (const angle of [Math.PI / 6, Math.PI / 4, Math.PI / 3]) {
        const blocks = bindWorld(
            [{ x: -70, z: -70, w: 2, d: 2, kind: "house", hp: 300 }],
            "forest",
          ),
          forward = pt(Math.sin(angle), Math.cos(angle)),
          c = pt(25.13, 35.27);
        const a = tank(
            0,
            4,
            c.x + forward.x * 16,
            c.z + forward.z * 16,
            kind,
            army,
          ),
          b = tank(
            0,
            6,
            c.x - forward.x * 16,
            c.z - forward.z * 16,
            kind,
            army,
          ),
          all = [a, b];
        a.men[0].angle = angle + Math.PI;
        b.men[0].angle = angle;
        order(a, pt(b.men[0].x, b.men[0].z), blocks);
        order(b, pt(a.men[0].x, a.men[0].z), blocks);
        a.men[0].route = [{ ...a.goal }];
        b.men[0].route = [{ ...b.goal }];
        let used = false;
        for (let i = 0; i < 1200; i++) {
          for (const s of all) {
            drive(s, blocks, all, 0.05);
            used ||= !!s.vehicle!.traffic?.frame;
          }
          assert(
            dist(a.men[0], b.men[0]) >= 2 * hullRadius(kind) + 0.12 - 1e-8,
          );
          if (
            all.every(
              (s) =>
                !s.men[0].route.length &&
                Math.abs(s.vehicle!.speed) < 0.05 &&
                dist(s.men[0], s.goal) < 0.75,
            )
          )
            break;
        }
        assert(used);
        assert(
          all.every(
            (s) => !s.vehicle!.traffic && dist(s.men[0], s.goal) < 0.75,
          ),
          `${army}/${kind}/${angle}`,
        );
      }
    });
  }
test("a local bay can resume by a clear route outside the original centre line", async () => {
  const { traffic } = await import("../src/traffic");
  const blocks = bindWorld(
      [{ x: -70, z: -70, w: 2, d: 2, kind: "house", hp: 300 }],
      "forest",
    ),
    front = tank(0, 4, 25, 45, "armor", 2),
    back = tank(0, 6, 30, 39, "armor", 2);
  order(back, pt(35, 10), blocks);
  back.men[0].route = [];
  back.vehicle!.traffic = {
    other: 4,
    lane: 0,
    goal: { ...back.goal },
    bay: pt(30, 39),
    sign: 1,
    reverse: false,
    phase: "wait",
    elapsed: 5,
    frame: { origin: pt(25, 35), forward: pt(0, 1) },
  };
  traffic(back, [front, back], blocks, 0.05);
  assert.equal(back.vehicle!.traffic, undefined);
  assert(back.men[0].route.length);
  assert(dist(back.men[0].route.at(-1)!, back.goal) < 0.75);
});
