import { newMatch } from "../src/modes";
import { createMap } from "../src/maps";
import { worlds, type WorldId } from "../src/worlds";
import { snapshot } from "../src/save";
export function oldCaptureSave(id: "frontier" | "district") {
  const g = newMatch(createMap(id), 2, 2, 2, "infantry"),
    w = worlds[id],
    side = id === "frontier" ? 120 : 152,
    flank = w.crossings[2];
  g.next = Infinity;
  g.seed = 19441022;
  g.supply!.layout = undefined;
  g.supply!.nodes = [
    [0, w.hub, "manpower"],
    [0, -w.hub, "manpower"],
    [-flank, 0, "victory"],
    [0, 0, "victory"],
    [flank, 0, "victory"],
    [-84, side, "ammo"],
    [84, side, "fuel"],
    [84, -side, "ammo"],
    [-84, -side, "fuel"],
  ].map(([x, z, resource], i) => ({
    x: x as number,
    z: z as number,
    resource: resource as "manpower" | "victory" | "ammo" | "fuel",
    owner: i < 2 ? i : -1,
    progress: i < 2 ? (i ? -1 : 1) : 0,
    contested: false,
  }));
  return snapshot(g, {
    x: 0,
    z: w.hub,
    yaw: 0.27,
    zoom: 90,
    selected: [0],
    fog: new Uint8Array(w.fog * w.fog),
  });
}
