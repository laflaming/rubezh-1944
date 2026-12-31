import { writeFileSync } from "node:fs";
import { engineerScene } from "./engineerScene";
import { snapshot } from "../src/save";
const f = engineerScene();
Object.assign(f.bank, { men: 480, ammo: 180, fuel: 150 });
f.g.supply!.nodes[0].x = -8;
f.g.supply!.nodes[0].z = f.point.z;
f.view.x = f.point.x;
f.view.z = f.point.z;
f.view.yaw = 0;
writeFileSync(
  "reports/construction-static-fixture.json",
  JSON.stringify(snapshot(f.g, f.view)),
);
