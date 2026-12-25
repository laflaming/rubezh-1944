import type { Battle } from "./combat";
import type { Squad } from "./units";
import { connected } from "./supply";

export type Opening = "bridge" | "screen" | "flank";
export function opening(g: Battle, t: number): Opening {
  if (!g.supply || !g.breakthrough || !g.level || g.time >= 14) return "bridge";
  // Save once. Combat consumes the battle seed independently after deployment.
  const bank = g.supply!.teams[t];
  if (!bank.opening) {
    const roll =
      (Math.imul(g.seed ^ (t ? 0x5963 : 0x2971), t ? 22695477 : 1664525) >>>
        0) /
      4294967296;
    bank.opening = roll < 0.34 ? "bridge" : roll < 0.67 ? "screen" : "flank";
  }
  return bank.opening;
}
export function openingGoal(g: Battle, s: Squad) {
  const t = s.team,
    map = g.supply;
  if (
    !map ||
    s.id !== t * 2 ||
    s.vehicle ||
    s.house != null ||
    !connected(map, t, t) ||
    s.stress > 0.45
  )
    return;
  const plan = opening(g, t),
    sign = t ? -1 : 1;
  if (plan === "screen" && g.time < 8) {
    const wall = g.blocks.find(
      (b) =>
        b.kind === "wall" && b.x === -6 * sign && b.z === 6 * sign && b.hp > 60,
    );
    if (wall) return { point: wall, index: 3 };
  }
  if (plan === "flank") {
    const index = t ? 2 : 4,
      ford = map.nodes[index];
    if (ford.owner !== t && !ford.contested) return { point: ford, index };
  }
}
