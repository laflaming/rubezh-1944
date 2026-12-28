import { writeFileSync, mkdirSync } from "node:fs";
import { newMatch } from "../src/modes";
import { createMap } from "../src/maps";
import { snapshot } from "../src/save";
import { worlds } from "../src/worlds";
const fixtures: Record<string, unknown> = {};
for (const id of ["farmland", "railway"] as const) {
  const g = newMatch(createMap(id), 2, 2, 2, "infantry");
  g.next = Infinity;
  g.seed = 19440814;
  const n = g.supply!.nodes[5];
  for (const m of g.squads[0].men)
    Object.assign(m, { x: n.x, z: n.z, route: [], cool: 1000 });
  g.squads[0].goal = { x: n.x, z: n.z };
  const save = snapshot(g, {
    x: n.x,
    z: n.z,
    yaw: 0.27,
    zoom: 38,
    selected: [0],
    fog: new Uint8Array(worlds[id].fog ** 2),
  });
  fixtures[id] = {
    ...save,
    view: { ...save.view, fog: Array.from(save.view.fog) },
  };
}
mkdirSync("reports", { recursive: true });
writeFileSync("reports/strategic76.json", JSON.stringify(fixtures));
