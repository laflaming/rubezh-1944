import type { Battle } from "./combat";
import { alive } from "./units";

export function controlGroups(saved?: number[][]) {
  return Array.from({ length: 3 }, (_, i) =>
    Array.isArray(saved?.[i]) ? [...saved[i]] : [],
  );
}

// Keep original IDs in storage so passengers rejoin after disembarking.
export function available(g: Battle, ids: number[]) {
  const members = new Set<number>();
  for (const id of ids) {
    if (!Number.isSafeInteger(id)) continue;
    const unit = g.squads[id];
    if (!unit || unit.team !== g.player || !unit.men.some((m) => m.hp > 0))
      continue;
    const target = g.squads[unit.carrier ?? id];
    if (target?.team === g.player && alive(target).length)
      members.add(target.id);
  }
  return [...members];
}
