import { cover } from "./combat";
import { formation, type Squad } from "./units";
import { dist, inside, pt, type Point, type Block } from "./map";

export function protectionAt(
  p: Point,
  team: number,
  enemies: Point[],
  blocks: Block[],
) {
  const threat = enemies.length
    ? enemies.reduce((a, b) => (dist(a, p) <= dist(b, p) ? a : b))
    : pt(p.x, p.z + (team ? 5 : -5));
  return cover(p, threat, blocks);
}
export function placement(
  s: Squad,
  target: Point,
  blocks: Block[],
  enemies: Point[],
) {
  if (
    s.vehicle ||
    s.house != null ||
    s.carrier != null ||
    Math.max(Math.abs(target.x), Math.abs(target.z)) > 35 ||
    blocks.some((b) => b.hp > 0 && b.kind === "house" && inside(target, b))
  )
    return;
  return formation(s, target, blocks).map(({ dest }) => ({
    dest,
    quality: protectionAt(dest, s.team, enemies, blocks),
  }));
}
