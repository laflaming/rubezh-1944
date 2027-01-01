import { writeFileSync } from "node:fs";
import { snapshot } from "../src/save";
import { productionOverviewScene } from "./productionOverviewScene";
const cases = [
  [2, 320, 568],
  [0, 740, 360],
].map(([army, width, height]) => {
  const f = productionOverviewScene(army, true);
  return { width, height, save: snapshot(f.g, f.view) };
});
writeFileSync(
  "reports/production-overview-static-fixtures.json",
  JSON.stringify(cases),
);
