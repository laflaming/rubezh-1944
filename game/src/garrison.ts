import { pack } from "./support";
import { resetBounds } from "./cohesion";
import {
  clear,
  floorHeight,
  dist,
  free,
  pt,
  path,
  slot,
  type Block,
  type Point,
} from "./map";
import { alive, center, type Squad } from "./units";
import type { Battle } from "./combat";

export function nearestHouse(g: Battle, s: Squad) {
  const c = center(s);
  return g.blocks
    .filter((b) => b.kind === "house" && b.hp > 0 && dist(c, b) < 17)
    .sort((a, b) => dist(c, a) - dist(c, b))[0];
}
function door(h: Block, sign: number) {
  return pt(h.x + sign * (h.w / 2 + 1), h.z);
}
export function occupy(g: Battle, s: Squad, h: Block) {
  const idx = g.blocks.indexOf(h);
  if (
    idx < 0 ||
    h.kind !== "house" ||
    h.hp <= 0 ||
    s.vehicle ||
    s.mortar ||
    s.atGun ||
    s.carrier != null ||
    s.house != null ||
    !alive(s).length
  )
    return "Вход недоступен";
  if (
    g.squads.some(
      (u) => u.house === idx && alive(u).length && u.team === s.team,
    )
  )
    return "Дом занят";
  const c = center(s);
  const sign = [1, -1]
    .filter((k) => free(door(h, k), g.blocks))
    .sort((a, b) => dist(c, door(h, a)) - dist(c, door(h, b)))[0];
  if (!sign) return "Вход закрыт";
  const dest = door(h, sign);
  const routes = alive(s).map((m) => path(m, dest, g.blocks));
  if (routes.some((r, i) => dist(r.at(-1) ?? alive(s)[i], dest) > 1.3))
    return "Нет пути";
  resetBounds(s);
  if (s.engineer?.job) s.engineer.job.cancelled = true;
  if (s.engineer?.work) s.engineer.work.cancelled = true;
  if (s.engineer?.building != null) s.engineer.building = undefined;
  if (s.mg) pack(s);
  s.boarding = undefined;
  s.house = idx;
  s.entry = sign;
  s.goal = dest;
  s.target = -1;
  s.deadline = g.time + 30;
  alive(s).forEach((m, i) => (m.route = routes[i]));
  return "";
}
export function leave(s: Squad, blocks: Block[], destination?: Point) {
  if (s.house == null) return;
  if (s.mg) pack(s);
  const h = blocks[s.house],
    wasInside = s.inside;
  s.house = undefined;
  s.inside = false;
  const reserved: Point[] = [];
  if (h && destination && wasInside) {
    const sign = destination.x > h.x ? 1 : -1;
    if (free(door(h, sign), blocks)) s.entry = sign;
  }
  for (const m of alive(s)) {
    m.route = [];
    m.port = undefined;
    if (!wasInside || !h) continue;
    if (h.hp <= 0) {
      m.hp = Math.max(0, m.hp - 36);
      m.hit = 0.4;
      s.stress = 1;
      m.cool = Math.max(2, m.cool);
    } else {
      const p = slot(door(h, s.entry), blocks, reserved);
      reserved.push(p);
      Object.assign(m, p);
      m.cool = Math.max(1, m.cool);
    }
  }
  s.goal = center(s);
}
export function houses(g: Battle) {
  for (const s of g.squads) {
    if (s.house == null) continue;
    const h = g.blocks[s.house],
      men = alive(s);
    if (!h || h.hp <= 0 || !men.length) {
      leave(s, g.blocks);
      continue;
    }
    if (s.inside) continue;
    const atDoor = men.every((m) => dist(m, s.goal) < 1.9);
    if (
      g.time >= s.deadline ||
      (atDoor &&
        g.squads.some(
          (u) => u.inside && u.house === s.house && alive(u).length,
        ))
    ) {
      leave(s, g.blocks);
      continue;
    }
    if (!atDoor || s.stress > 0.75) continue;
    s.inside = true;
    men.forEach((m, i) => {
      const sign = (i < 3 ? 1 : -1) * (s.team ? 1 : -1);
      m.port = { index: s.house!, sign, floor: floorHeight(h) };
      m.x = h.x + [0, -1, 1, -1, 1][i] * 0.32 * h.w;
      m.z = h.z + sign * (h.d / 2 - 0.18);
      m.walk = 0;
      m.route = [];
      m.angle = sign > 0 ? 0 : Math.PI;
      if (s.mg && i === 0) s.axis = m.angle;
      m.pose = 1;
      m.cool = Math.max(m.cool, 1.1);
    });
    s.goal = center(s);
  }
}
// Take a short firing position when a nearby intact house covers the objective.
export function defendHouse(
  g: Battle,
  s: Squad,
  contacts: Squad[],
  objective: Point,
) {
  if (g.level !== 2 || s.vehicle || s.boarding != null) return false;
  if (s.house != null) {
    const h = g.blocks[s.house];
    if (
      h.hp > 130 &&
      g.time < s.holdUntil &&
      (!s.inside ||
        contacts.some((u) =>
          alive(s).some((m) =>
            alive(u).some((n) => dist(m, n) < 17 && clear(m, n, g.blocks)),
          ),
        ))
    )
      return true;
    leave(s, g.blocks);
    s.nextHold = g.time + 5;
    return false;
  }
  if (
    !contacts.length ||
    g.time < s.nextHold ||
    s.stress > 0.6 ||
    alive(s).length < 3
  )
    return false;
  const c = center(s);
  if (dist(objective, c) < 4.4) return false;
  for (const [index, b] of g.blocks.entries()) {
    if (
      b.kind !== "house" ||
      b.hp <= 130 ||
      dist(b, objective) > 13 ||
      dist(c, b) > 8
    )
      continue;
    if (![1, -1].some((k) => dist(c, door(b, k)) < 4.2)) continue;
    const sign = s.team ? 1 : -1;
    const port = {
      x: b.x,
      z: b.z + sign * (b.d / 2 - 0.18),
      port: { index, sign },
    };
    if (
      !contacts.some(
        (u) =>
          !u.vehicle &&
          alive(u).some((n) => dist(port, n) < 15 && clear(port, n, g.blocks)),
      )
    )
      continue;
    if (!occupy(g, s, b)) {
      s.holdUntil = g.time + 9;
      s.nextHold = g.time + 16;
      return true;
    }
  }
  return false;
}
