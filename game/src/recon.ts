import { visible } from "./combat";
import { dist, type Block, type Point } from "./map";
import { center, type Squad } from "./units";

export type Report = Point & {
  id: number;
  time: number;
  vehicle: boolean;
  port?: { index: number; sign: number };
};
export const lifetime = 9;
export function reportBook(saved: Report[] = []) {
  return new Map(saved.map((r) => [r.id, { ...r }]));
}
// Only accept already filtered contacts. No hidden unit state is consulted.
export function observe(
  book: Map<number, Report>,
  contacts: Squad[],
  own: Squad[],
  blocks: Block[],
  time: number,
) {
  const current = new Set<number>();
  for (const s of contacts) {
    if (!s.men.length) continue;
    current.add(s.id);
    const c = center(s);
    // A squad centroid can fall behind a wall. Remember a real sighting instead.
    const m = s.men.reduce((a, b) => (dist(a, c) <= dist(b, c) ? a : b));
    book.set(s.id, {
      id: s.id,
      x: m.x,
      z: m.z,
      time,
      vehicle: !!s.vehicle,
      port: m.port && { index: m.port.index, sign: m.port.sign },
    });
  }
  const lost: Report[] = [];
  for (const [id, r] of book) {
    if (current.has(id)) continue;
    if (time < r.time || time - r.time >= lifetime || visible(r, own, blocks))
      book.delete(id);
    else lost.push(r);
  }
  return lost;
}
