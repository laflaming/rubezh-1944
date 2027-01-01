import { baseFixture, buildFacility, fund } from "./baseFixture";
import { request, check, population } from "../src/supply";
import { buildingReason } from "../src/base";
import { worlds } from "../src/worlds";
export type ReasonStage = "missing" | "resources" | "ready" | "population";
export function orderReasonsScene(army = 2, stage: ReasonStage = "missing") {
  const g = baseFixture(army),
    t = g.player;
  g.score = [3000, 3000];
  if (stage !== "missing") buildFacility(g, t, "barracks");
  if (stage !== "population")
    for (const s of g.side(t)) if (!s.engineer) for (const m of s.men) m.hp = 0;
  fund(g, t);
  if (stage === "resources") g.supply!.teams[t].men = 0;
  if (stage === "population") {
    const error = request(g, t, "engineer");
    if (error) throw Error(error);
  }
  const worker = g.side(t).find((s) => s.engineer)!;
  return {
    g,
    t,
    expected: {
      unit: check(g, t, stage === "missing" ? "mortar" : "infantry", worker),
      building: buildingReason(g, t, "support"),
      population: population(g, t),
    },
    view: {
      x: 0,
      z: worlds.crossing.hub * (t ? -1 : 1),
      yaw: 0.27 + Math.PI * t,
      zoom: 38,
      selected: [worker.id],
      fog: new Uint8Array(worlds.crossing.fog ** 2),
    },
  };
}
