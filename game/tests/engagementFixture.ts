import { mkdirSync, writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { pt } from "../src/map";
import { snapshot } from "../src/save";
const g = new Battle(
  bindWorld([{ x: 40, z: 40, w: 1, d: 1, hp: 65, kind: "tree" }], "forest"),
  0,
  2,
  Math.random,
  true,
  true,
  false,
  [2, 1],
);
g.seed = 19440623;
for (const s of g.squads.slice(0, 4)) for (const m of s.men) m.hp = 0;
Object.assign(g.squads[4].men[0], pt(0, 18), { angle: Math.PI, cool: 100 });
Object.assign(g.squads[5].men[0], pt(0, 0), { angle: Math.PI / 2, cool: 100 });
g.squads[4].goal = pt(0, 18);
g.squads[5].goal = pt(20, 0);
const data = snapshot(g, {
  x: 0,
  z: 8,
  zoom: 38,
  yaw: 0.27,
  selected: [4],
  fog: new Uint8Array(256 ** 2),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/engagement72.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
