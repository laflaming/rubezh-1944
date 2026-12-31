import { writeFileSync } from "node:fs";
import { baseFixture, buildFacility, fund } from "./baseFixture";
import { snapshot } from "../src/save";
import { worldOf } from "../src/worlds";
import { basesOf } from "../src/supply";
const g = baseFixture(2, "district");
g.score = [3000, 3000];
for (const k of ["barracks", "support", "motor"] as const)
  buildFacility(g, g.player, k);
for (const s of g.side(g.player))
  if (!s.engineer) for (const m of s.men) m.hp = 0;
fund(g, g.player);
const b = basesOf(g.supply)[g.player];
const d = snapshot(g, {
  x: b.x,
  z: b.z,
  yaw: 0,
  zoom: 45,
  selected: [],
  fog: new Uint8Array(worldOf(g.blocks).fog ** 2),
});
writeFileSync("reports/base-static-fixture.json", JSON.stringify(d));
