import type { Point } from "./map";
import type { Squad } from "./units";

export function routeDisplay(s: Squad) {
  if (s.carrier != null || s.inside || s.boarding != null || s.retrieval)
    return;
  if (!s.men.some((m) => m.hp > 0)) return;
  const pending = s.marchContact
    ? { goal: s.marchContact.goal, caption: "После боя" }
    : s.vehicle?.traffic
      ? { goal: s.vehicle.traffic.goal, caption: "После разъезда" }
      : undefined;
  // An infantry squad has several paths. Follow the first moving survivor.
  const mover = s.men.find((m) => m.hp > 0 && m.route.length);
  const goal = pending?.goal ?? mover?.route.at(-1);
  if (!goal) return;
  const path: readonly Point[] = mover ? mover.route : [];
  return { goal, mover, path, pending };
}
