import { armyOf } from "./armies";
import { visible, type Battle } from "./combat";
import { clear, dist, pt, type Point } from "./map";
import { center, type Squad } from "./units";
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

// Copy the observed position. Tracking a live Man here would reveal movement through fog.
export function rememberFord(g: Battle, s: Squad, contacts: Squad[]) {
  const task = s.fordTask;
  if (!task || !g.supply) return;
  const enemy = defender(g, g.supply.nodes[task.index], contacts);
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
