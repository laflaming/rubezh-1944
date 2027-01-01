import type { Battle } from "./combat";
import { costs } from "./supply";
import {
  facilityReady,
  facilityName,
  type FacilityKind,
  type ProductionUnit,
} from "./base";
import { actionLabels } from "./actionLabels";
export type ProductionRow = {
  key: string;
  kind?: FacilityKind;
  facility: string;
  unit: ProductionUnit;
  label: string;
  remaining: number;
  progress: number;
  waiting: boolean;
};
// A read-only view over the saved queues, including the legacy HQ queue.
export function productionQueues(g: Battle, team = g.player): ProductionRow[] {
  if (!g.supply) return [];
  const names = actionLabels(g.armies[team]);
  const row = (
    key: string,
    facility: string,
    q: { unit: ProductionUnit; due: number },
    kind?: FacilityKind,
  ): ProductionRow => {
    const left = q.due - g.time;
    return {
      key,
      kind,
      facility,
      unit: q.unit,
      label: names[q.unit],
      remaining: Math.max(0, Math.ceil(left)),
      progress: Math.min(1, Math.max(0, 1 - left / costs[q.unit].time)),
      waiting: left <= 0,
    };
  };
  if (!g.base) {
    const q = g.supply.teams[team].queue;
    return q ? [row("legacy", "Штаб", q)] : [];
  }
  return g.base.facilities
    .filter((f) => f.team === team && facilityReady(g, f) && f.queue)
    .map((f) =>
      row(`facility-${f.id}`, facilityName(g, team, f.kind), f.queue!, f.kind),
    );
}
