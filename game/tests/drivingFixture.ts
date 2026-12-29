import { writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { tank, drive } from "../src/armor";
import { order } from "../src/units";
import { pt, dist, free } from "../src/map";
import { hullRadius } from "../src/weapons";
import { vehicleObstacles } from "../src/mobility";
import { snapshot } from "../src/save";
import assert from "node:assert/strict";
for (const army of [0, 1, 2] as const) {
  const g = new Battle(
    createMap("railway"),
    0,
    0,
    Math.random,
    true,
    false,
    false,
    [army, 1],
  );
  g.seed = 19440623;
  g.next = 1e6;
  g.tutorial = -1;
  for (const s of g.squads)
    for (const m of s.men) {
      m.hp = 0;
      m.cool = 999;
    }
  g.squads[2].men[0].hp = 100;
  Object.assign(g.squads[2].men[0], pt(110, -110));
  g.squads[2].goal = pt(110, -110);
  const starts: { x: number; z: number }[] = [];
  for (const [index, kind] of (
    ["armor", "scout", "carrier"] as const
  ).entries()) {
    const id = [4, 6, 7][index],
      radius = hullRadius(kind);
    let chosen;
    search: for (const z of [60, 80, 40, 100])
      for (let x = -100; x < 100; x += 10) {
        const from = pt(x + 0.13, z + 0.27),
          to = pt(x + 3, z + 18);
        if (
          starts.some((p) => dist(p, from) < 25) ||
          !free(from, vehicleObstacles(g.blocks, kind), radius) ||
          !free(to, vehicleObstacles(g.blocks, kind), radius)
        )
          continue;
        const s = tank(0, id, from.x, from.z, kind, army);
        s.men[0].angle = index === 1 ? Math.PI : 0;
        order(s, to, g.blocks);
        s.vehicle!.reverse = index === 1;
        const check = structuredClone(s);
        for (let i = 0; i < 320; i++) drive(check, g.blocks, [check], 0.05);
        if (dist(check.men[0], to) > 0.3) continue;
        chosen = s;
        starts.push(from);
        break search;
      }
    assert(chosen);
    chosen.men[0].cool = 999;
    if (id === 4) g.squads[4] = chosen;
    else g.squads.push(chosen);
  }
  const view = {
    x: starts[0].x,
    z: starts[0].z + 8,
    yaw: 0.25,
    zoom: 43,
    selected: [4],
    fog: new Uint8Array(384 ** 2).fill(1),
  };
  const data = snapshot(g, view);
  writeFileSync(
    `reports/driving86-fixture-${army}.json`,
    JSON.stringify({
      ...data,
      view: { ...data.view, fog: Array.from(data.view.fog) },
    }),
  );
  console.log(
    JSON.stringify({
      army,
      vehicles: g.squads
        .filter((s) => s.team === 0 && s.vehicle && s.men[0].hp > 0)
        .map((s) => ({
          id: s.id,
          kind: s.vehicle!.kind,
          start: pt(s.men[0].x, s.men[0].z),
          goal: s.goal,
          reverse: s.vehicle!.reverse,
        })),
    }),
  );
}
