import { baseFixture, buildFacility, fund } from "./baseFixture";
import { request } from "../src/supply";
import { worlds } from "../src/worlds";
export function productionOverviewScene(army = 2, delayed = false) {
  const g = baseFixture(army),
    t = g.player;
  g.score = [3000, 3000];
  for (const kind of ["barracks", "support", "motor"] as const)
    buildFacility(g, t, kind);
  for (const s of g.side(t)) if (!s.engineer) for (const m of s.men) m.hp = 0;
  fund(g, t);
  for (const unit of ["engineer", "infantry", "mortar", "scout"] as const) {
    const error = request(g, t, unit);
    if (error) throw Error(error);
  }
  if (delayed)
    for (const f of g.base!.facilities)
      if (f.team === t && f.queue) f.queue.due += 60;
  const s = g.side(t).find((s) => s.engineer)!;
  return {
    g,
    t,
    view: {
      x: 0,
      z: worlds.crossing.hub * (t ? -1 : 1),
      yaw: 0.27 + Math.PI * t,
      zoom: 38,
      selected: [s.id],
      fog: new Uint8Array(worlds.crossing.fog ** 2),
    },
  };
}
