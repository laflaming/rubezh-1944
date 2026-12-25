import type { Block } from "./map";
import { stage } from "./destruction";

// Position and dimensions are fixed for a block's lifetime. Saves restore fresh blocks.
export function sceneryCache<T>(create: (b: Block) => T) {
  const entries = new WeakMap<Block, { level: number; data: T }>();
  return (b: Block) => {
    const level = stage(b);
    let entry = entries.get(b);
    if (!entry || entry.level !== level) {
      entry = { level, data: create(b) };
      entries.set(b, entry);
    }
    return entry.data;
  };
}
