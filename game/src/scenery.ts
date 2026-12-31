import type { Block } from "./map";
import { stage } from "./destruction";

// Positions and dimensions stay fixed for a block's lifetime. Opt-in reuse
// across restored/new maps is only for immutable geometry, never live blocks.
export function sceneryCache<T>(create: (b: Block) => T, reuseLimit = 0) {
  const entries = new WeakMap<Block, { level: number; data: T }>();
  const shared = new Map<string, { level: number; data: T }>();
  return (b: Block) => {
    const level = stage(b);
    let entry = entries.get(b);
    if (!entry || entry.level !== level) {
      if (reuseLimit > 0) {
        const key = JSON.stringify([
          b.kind,
          b.x,
          b.z,
          b.w,
          b.d,
          level,
          b.fieldwork,
          b.facility,
          b.owner,
          b.unfinished,
        ]);
        entry = shared.get(key);
        if (entry) shared.delete(key);
        else entry = { level, data: create(b) };
        shared.set(key, entry);
        if (shared.size > reuseLimit)
          shared.delete(shared.keys().next().value!);
      } else entry = { level, data: create(b) };
      entries.set(b, entry);
    }
    return entry.data;
  };
}
