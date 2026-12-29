import test from "node:test";
import assert from "node:assert/strict";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { pt, dist } from "../src/map";
import { bindWorld } from "../src/worlds";
import { hullRadius, type Chassis } from "../src/weapons";
import { Battle } from "../src/combat";
import { snapshot, restore } from "../src/save";

const blocks = () =>
  bindWorld([{ x: -70, z: -70, w: 2, d: 2, hp: 300, kind: "house" }], "forest");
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
    test(`actual heavy hull clearance for every approach ${army}/${kind}`, () => {
      for (const axis of [0, Math.PI / 4, Math.PI / 2])
        for (const offset of [0, 0.25, 0.5, 0.75])
          for (const dead of [false, true]) {
            const map = blocks(),
              s = tank(0, 4, 5.13, 15.27, kind, army),
              m = s.men[0],
              forward = pt(Math.sin(axis), Math.cos(axis)),
              side = pt(Math.cos(axis), -Math.sin(axis));
            m.angle = axis;
            const goal = pt(m.x + forward.x * 30, m.z + forward.z * 30),
              park = tank(
                0,
                5,
                m.x + forward.x * 15 + side.x * offset,
                m.z + forward.z * 15 + side.z * offset,
                "heavy",
                2,
              ),
              initial = pt(park.men[0].x, park.men[0].z);
            if (dead) park.men[0].hp = 0;
            order(s, goal, map);
            for (let i = 0; i < 800; i++) {
              drive(s, map, [s, park], 0.05);
              assert.ok(
                dist(m, park.men[0]) >=
                  hullRadius(kind) + hullRadius("heavy") + 0.12 - 1e-8,
                `contact ${army}/${kind}/${axis}/${offset}/${dead}`,
              );
              if (
                !m.route.length &&
                Math.abs(s.vehicle!.speed) < 0.05 &&
                dist(m, goal) < 0.75
              )
                break;
            }
            assert.ok(
              dist(m, goal) < 0.75 && !m.route.length,
              `arrival ${army}/${kind}/${axis}/${offset}/${dead}: ${JSON.stringify(m)}`,
            );
            assert.deepEqual(pt(park.men[0].x, park.men[0].z), initial);
          }
    });
  }
test("blocked hull detour persists and resumes exactly after loading", () => {
  const g = new Battle(blocks(), 0, 0, Math.random, true, false, false, [2, 1]);
  g.next = 1e6;
  for (const s of g.squads) for (const m of s.men) m.hp = 0;
  const s = tank(0, 4, 5.13, 15.27, "light", 2),
    park = tank(0, 5, 5.13, 30.27, "heavy", 1);
  park.men[0].hp = 0;
  s.men[0].angle = 0;
  g.squads[4] = s;
  g.squads[5] = park;
  order(s, pt(5.13, 45.27), g.blocks);
  for (let i = 0; i < 300 && !s.vehicle!.recovery; i++)
    drive(s, g.blocks, g.squads, 0.05);
  assert(s.vehicle!.recovery);
  const view = {
    x: 5,
    z: 30,
    yaw: 0,
    zoom: 40,
    selected: [4],
    fog: new Uint8Array(256 ** 2),
  };
  const copy = restore(snapshot(g, view));
  for (let i = 0; i < 700; i++) {
    drive(s, g.blocks, g.squads, 0.05);
    drive(copy.squads[4], copy.blocks, copy.squads, 0.05);
  }
  assert.deepEqual(snapshot(g, view).state, snapshot(copy, view).state);
  assert(dist(s.men[0], s.goal) < 0.75);
});
