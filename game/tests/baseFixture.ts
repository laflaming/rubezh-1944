import { newMatch } from "../src/modes";
import { createMap } from "../src/maps";
import {
  findBuildingSite,
  startBuilding,
  facilityReady,
  type FacilityKind,
} from "../src/base";
import { alive } from "../src/units";
import type { WorldId } from "../src/worlds";
import type { Battle } from "../src/combat";
export function baseFixture(army = 2, world: WorldId = "crossing") {
  const g = newMatch(createMap(world), army, 2, 2, "infantry", {
    baseBuilding: true,
  });
  g.next = Infinity;
  g.seed = 19441018;
  for (const s of g.squads) for (const m of s.men) m.cool = 999;
  return g;
}
export function fund(g: Battle, t: number) {
  Object.assign(g.supply!.teams[t], { men: 480, ammo: 150, fuel: 150 });
}
export function buildFacility(g: Battle, t: number, kind: FacilityKind) {
  fund(g, t);
  const worker = g.side(t).find((s) => s.engineer)!;
  const p = findBuildingSite(g, t, kind);
  if (!p) throw new Error(`Нет площадки ${g.worldId}/${t}/${kind}`);
  const error = startBuilding(g, worker, kind, p);
  if (error) throw new Error(error);
  const f = g.base!.facilities.at(-1)!;
  for (let tick = 0; tick < 1600 && !facilityReady(g, f); tick++) g.step();
  if (!facilityReady(g, f))
    throw new Error(
      `Не построено ${g.worldId}/${t}/${kind}: ${JSON.stringify({ progress: f.progress, builder: f.builder, worker: alive(worker).map((m) => ({ x: m.x, z: m.z, route: m.route.length })) })}`,
    );
  return f;
}
