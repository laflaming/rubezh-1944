import { mkdirSync, writeFileSync } from "node:fs";
import { resourceGuardScene } from "./resourceGuardScene";
import { strategy } from "../src/strategy";
import { snapshot } from "../src/save";
import { worlds } from "../src/worlds";
import { createMap } from "../src/maps";
const { g, s, node, index } = resourceGuardScene(1);
g.blocks = createMap("railway");
strategy(g, 1);
g.next = g.time;
if (s.fordTask?.index !== index)
  throw new Error("Нет локального запроса поддержки");
const data = snapshot(g, {
  x: node.x,
  z: node.z,
  yaw: 0.27,
  zoom: 42,
  selected: [4],
  fog: new Uint8Array(worlds[g.worldId].fog ** 2).fill(255),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/resourceGuard84.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
