import { mkdirSync, writeFileSync } from "node:fs";
import { recoveryScene } from "./coverRecoveryScene";
import { recruit } from "../src/units";
import { strategy } from "../src/strategy";
import { snapshot } from "../src/save";
const { g, s } = recoveryScene();
const observer = recruit(1, 30, 28, g.squads.length);
for (const m of observer.men) m.cool = 999;
g.squads.push(observer);
g.next = g.time;
strategy(g, 0);
const data = snapshot(g, {
  x: 12,
  z: 25,
  yaw: 0.27,
  zoom: 38,
  selected: [5],
  fog: new Uint8Array(256 ** 2).fill(255),
});
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/coverRecovery82.json",
  JSON.stringify({
    ...data,
    view: { ...data.view, fog: Array.from(data.view.fog) },
  }),
);
if (!s.vehicle!.coverMove?.service)
  throw new Error("Не запланирован возврат к снабжению");
