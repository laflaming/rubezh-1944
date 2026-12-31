import { writeFileSync } from "node:fs";
import { engineerScene } from "./engineerScene";
import { snapshot } from "../src/save";
const f = engineerScene(2);
f.bank.ammo = 180;
f.view.x = f.car.men[0].x;
writeFileSync(
  "reports/engineer-roles-static-fixture.json",
  JSON.stringify(snapshot(f.g, f.view)),
);
