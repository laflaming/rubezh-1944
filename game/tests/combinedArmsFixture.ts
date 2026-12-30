import { Battle } from "../src/combat";
import { createMap } from "../src/maps";
import { logistics, request, population, popCap, costs } from "../src/supply";
import { alive } from "../src/units";
import { worlds } from "../src/worlds";
import type { Army } from "../src/armies";

export type CombinedCase = {
  world: "farmland" | "railway";
  ally: 0 | 2;
  mode: "supply" | "breakthrough";
  profile: "standard" | "long";
  seed: number;
  player: number;
};
export const combinedCases: CombinedCase[] = [];
for (const world of ["farmland", "railway"] as const)
  for (const ally of [2, 0] as const)
    for (const mode of ["supply", "breakthrough"] as const)
      for (const profile of ["standard", "long"] as const)
        combinedCases.push({
          world,
          ally,
          mode,
          profile,
          seed: profile === "standard" ? 19440826 : 19440903,
          player: profile === "standard" ? 0 : 1,
        });
export const caseId = (c: CombinedCase) =>
  `${c.world}-${c.ally}-1-${c.mode}-${c.profile}-${c.seed}`;

// Controlled full-capacity opening: one initial rifle squad is a pre-battle casualty.
// All support crews are purchased through the real queue; no units are injected.
export function combinedArmy(c: CombinedCase) {
  const armies: [Army, Army] = [c.ally, 1];
  const g = new Battle(
    createMap(c.world),
    c.player,
    2,
    Math.random,
    true,
    true,
    c.mode === "breakthrough",
    armies,
  );
  g.next = Infinity;
  g.seed = c.seed;
  for (const id of [1, 3]) g.squads[id].men.forEach((m) => (m.hp = 0));
  for (const bank of g.supply!.teams) {
    bank.men = 480;
    bank.ammo = 120;
    bank.fuel = 80;
  }
  const stage = (
    unit: "mortar" | "atGun" | "engineer" | "mg",
    teams: number[],
  ) => {
    for (const team of teams) {
      const error = request(g, team, unit);
      if (error) throw new Error(`Подготовка ${team}/${unit}: ${error}`);
    }
    for (
      let i = 0;
      i < 2000 && teams.some((t) => g.supply!.teams[t].queue);
      i++
    ) {
      g.time += 0.05;
      logistics(g, 0.05);
    }
    if (teams.some((t) => g.supply!.teams[t].queue))
      throw new Error(`Не завершилось производство ${unit}`);
  };
  for (const kind of ["mortar", "atGun", "engineer"] as const)
    stage(kind, [0, 1]);
  stage(
    "mg",
    [0, 1].filter((t) => population(g, t) + 4 <= popCap),
  );
  const preparationSeconds = g.time;
  g.time = 0;
  g.next = 0;
  g.score = c.profile === "long" ? [1200, 1200] : [120, 120];
  g.winner = -1;
  const view = {
    x: 0,
    z: 0,
    yaw: 0.27,
    zoom: 60,
    selected: [g.side(c.player)[0].id],
    fog: new Uint8Array(worlds[c.world].fog ** 2),
  };
  return {
    g,
    view,
    preparationSeconds,
    opening: g.supply!.teams.map((bank, t) => ({
      population: population(g, t),
      squads: g.side(t).length,
      actors: g.side(t).flatMap(alive).length,
      produced: bank.produced,
      men: bank.men,
      ammo: bank.ammo,
      fuel: bank.fuel,
    })),
  };
}
