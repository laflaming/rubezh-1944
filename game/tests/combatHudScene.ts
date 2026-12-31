import { engineerScene } from "./engineerScene";
import { recruitMortar } from "../src/mortar";
import { recruitAtGun } from "../src/atGun";
import { place } from "./repairSupplyFixture";
import { pt } from "../src/map";

export function combatHudScene() {
  const f = engineerScene(2, 0, "crossing");
  const z = f.s.men[0].z;
  f.g.blocks.push({ x: 7, z: z + 4, w: 4, d: 4, hp: 300, kind: "house" });
  place(f.g.squads[0], pt(0, z + 4));
  const mortar = recruitMortar(0, 10, z, f.g.squads.length, 2);
  f.g.squads.push(mortar);
  const gun = recruitAtGun(0, 16, z, f.g.squads.length, 2);
  f.g.squads.push(gun);
  for (const s of f.g.squads) for (const m of s.men) m.cool = 999;
  return {
    ...f,
    roles: {
      infantry: 0,
      engineer: f.s.id,
      vehicle: f.car.id,
      mortar: mortar.id,
      gun: gun.id,
    },
  };
}
