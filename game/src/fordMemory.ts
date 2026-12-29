import { armyOf } from "./armies";
import { visible, type Battle } from "./combat";
import { clear, dist, pt, type Point } from "./map";
import { center, alive, type Squad } from "./units";
import { spec } from "./weapons";

export type LastSighting = Point & { id: number; until: number };

export function defender(g: Battle, ford: Point, contacts: Squad[]) {
  return contacts.find(
    (u) =>
      u.vehicle &&
      dist(center(u), ford) < spec(armyOf(u), u.vehicle.kind).range &&
      clear(center(u), ford, g.blocks),
  );
}

// A tree may hide the pole while the ranks capturing around it remain exposed.
export function resourceDefenders(
  g: Battle,
  sector: Point,
  contacts: Squad[],
  positions: Point[] = [],
) {
  const area = [...positions];
  for (const x of [-3, 0, 3])
    for (const z of [-3, 0, 3]) area.push(pt(sector.x + x, sector.z + z));
  return contacts.filter(
    (u) =>
      u.vehicle &&
      area.some(
        (p) =>
          dist(center(u), p) < spec(armyOf(u), u.vehicle!.kind).range &&
          clear(center(u), p, g.blocks),
      ),
  );
}

// Copy the observed position. Tracking a live Man here would reveal movement through fog.
export function rememberFord(g: Battle, s: Squad, contacts: Squad[]) {
  const task = s.fordTask;
  if (!task || !g.supply) return;
  const enemy =
    task.index >= 5
      ? resourceDefenders(g, g.supply.nodes[task.index], contacts, alive(s))[0]
      : defender(g, g.supply.nodes[task.index], contacts);
  if (enemy) {
    const p = center(enemy);
    task.last = { ...pt(p.x, p.z), id: enemy.id, until: g.time + 9 };
    return;
  }
  const last = task.last;
  if (
    last &&
    (last.until <= g.time ||
      contacts.some((u) => u.id === last.id) ||
      visible(last, g.side(s.team), g.blocks))
  )
    task.last = undefined;
}
