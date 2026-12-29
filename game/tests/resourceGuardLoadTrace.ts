import assert from "node:assert/strict";
import { resourceGuardScene } from "./resourceGuardScene";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
import { worlds } from "../src/worlds";
import { clear, dist } from "../src/map";
import { spec } from "../src/weapons";
import { writeFileSync } from "node:fs";
const rows = [];
for (const reload of [false, true]) {
  let { g } = resourceGuardScene(1);
  g.blocks = createMap("railway");
  strategy(g, 1);
  g.next = g.time;
  for (let i = 0; i < 180; i++) {
    g.step();
    if (reload && i === 9) {
      const data = snapshot(g, {
        x: 40,
        z: -68,
        yaw: 0.27,
        zoom: 42,
        selected: [4],
        fog: new Uint8Array(worlds[g.worldId].fog ** 2),
      });
      g = restore(structuredClone(data));
    }
  }
  const s = g.squads[2],
    enemy = g.squads[4];
  rows.push({
    reload,
    time: g.time,
    goal: s.goal,
    unsafe: s.men.filter(
      (m) =>
        dist(m, enemy.men[0]) <= spec(2, "heavy").range + 1 &&
        clear(m, enemy.men[0], g.blocks),
    ).length,
    positions: s.men.map((m) => ({
      x: m.x,
      z: m.z,
      head: m.route[0],
      end: m.route.at(-1),
      cachedHead: m.detour === m.route[0],
    })),
  });
}
console.log(JSON.stringify(rows));
writeFileSync(
  "reports/resourceGuard84-load-trace.json",
  JSON.stringify(rows, null, 2),
);
assert.equal(rows[0].unsafe, 0);
assert.equal(rows[1].unsafe, 0);
assert.deepEqual(rows[0].positions, rows[1].positions);
