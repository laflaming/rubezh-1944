import { mkdirSync, writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { bindWorld } from "../src/worlds";
import { pt } from "../src/map";
import { snapshot } from "../src/save";
const g = new Battle(
  bindWorld([{ x: 7, z: 15, w: 6, d: 6, hp: 300, kind: "house" }], "forest"),
  1,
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
Object.assign(g.squads[5].men[0], pt(0, 0), { angle: 0, cool: 100 });
g.squads[4].goal = pt(20, 18);
g.squads[5].goal = pt(0, 0);
const data = snapshot(g, {
  x: 4,
  z: 16,
  zoom: 38,
  yaw: 0.27,
  selected: [5],
  fog: new Uint8Array(256 ** 2),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/armorCover73.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
