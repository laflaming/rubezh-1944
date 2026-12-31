import { readFileSync, writeFileSync } from "node:fs";
import { baseFixture, fund } from "./baseFixture";
import { findBuildingSite } from "../src/base";
import { snapshot } from "../src/save";
import { worlds, type WorldId } from "../src/worlds";
const cases = JSON.parse(readFileSync("reports/base-framing.json", "utf8")) as {
  army: number;
  world: WorldId;
  width: number;
  height: number;
  center: { x: number; y: number };
}[];
const fixtures = cases
  .filter((c) => c.width === 568 || c.width === 320)
  .map((c) => {
    const g = baseFixture(c.army, c.world);
    fund(g, g.player);
    const p = findBuildingSite(g, g.player, "barracks")!,
      s = g.side(g.player).find((s) => s.engineer)!;
    return {
      width: c.width,
      height: c.height,
      at: c.center,
      save: snapshot(g, {
        x: p.x,
        z: p.z,
        yaw: 0.27 + Math.PI * g.player,
        zoom: 38,
        selected: [s.id],
        fog: new Uint8Array(worlds[c.world].fog ** 2),
      }),
    };
  });
writeFileSync(
  "reports/base-framing-static-fixtures.json",
  JSON.stringify(fixtures),
);
