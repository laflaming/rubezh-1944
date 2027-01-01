import { writeFileSync } from "node:fs";
import { snapshot } from "../src/save";
import { orderReasonsScene } from "./orderReasonsScene";
const cases = [
  [2, 320, 568],
  [0, 740, 360],
].map(([army, width, height]) => {
  const f = orderReasonsScene(army, "missing");
  return { width, height, expected: f.expected, save: snapshot(f.g, f.view) };
});
writeFileSync(
  "reports/order-reasons-static-fixtures.json",
  JSON.stringify(cases),
);
