import { armyOf, type Army } from "./armies";
import { visible, type Battle } from "./combat";
import { alive, center, order, recruit, type Squad } from "./units";
import {
  pt,
  dist,
  clear,
  free,
  path,
  slot,
  type Point,
  type Block,
} from "./map";
import { withinArc } from "./support";
import { wrap, intercept } from "./armor";
import { impactPoint } from "./destruction";
import { resetBounds } from "./cohesion";
import { worldOf } from "./worlds";

export const atGunSpecs = [
  { name: "57-мм M1", range: 31, penetration: 106, damage: 44, reload: 4.6 },
  { name: "PaK 40", range: 32, penetration: 124, damage: 52, reload: 5.2 },
  { name: "ЗиС-3", range: 31, penetration: 112, damage: 49, reload: 5 },
];
export const atGunRules = {
  setup: 2.8,
  minimum: 3,
  ammo: 2,
  radius: 1.05,
  speed: 0.52,
  turn: 1.05,
};
export type AtGunState = { setup: number; cooldown: number };

export function recruitAtGun(
  team: number,
  x: number,
  z: number,
  id: number,
  army: Army,
) {
  const s = recruit(team, x, z, id, false, army);
  s.men = s.men.slice(0, 3);
  s.men.forEach((m, i) =>
    Object.assign(
      m,
      pt(
        x + (i ? (i === 1 ? -0.8 : 0.8) : 0),
        z + (i ? (team ? -1 : 1) * 1.2 : 0),
      ),
    ),
  );
  s.strength = 3;
  s.atGun = { setup: 0, cooldown: 0 };
  return s;
}
export function gunRoute(from: Point, to: Point, blocks: Block[]) {
  const route = path(from, to, blocks, atGunRules.radius, dist(from, to) + 80);
  if (!route.length || dist(route.at(-1)!, to) > 1) return [];
  const entry = slot(from, blocks, [], atGunRules.radius);
  if (route.length && dist(from, entry) > 0.05 && dist(route[0], entry) > 0.01)
    route.unshift(entry);
  return route;
}
export function faceGun(s: Squad, p: Point) {
  const m = alive(s)[0];
  if (
    !s.atGun ||
    !m ||
    !Number.isFinite(p.x + p.z) ||
    s.carrier != null ||
    s.boarding != null ||
    dist(m, p) < 0.25
  )
    return false;
  const axis = Math.atan2(p.x - m.x, p.z - m.z);
  if (
    Math.abs(wrap(axis - s.axis)) > 0.01 ||
    alive(s).some((n) => n.route.length)
  )
    s.atGun.setup = 0;
  s.axis = axis;
  s.target = -1;
  s.marchContact = undefined;
  resetBounds(s);
  alive(s).forEach((n) => (n.route = []));
  s.goal = center(s);
  return true;
}
export function targetGun(g: Battle, s: Squad, target: Squad) {
  if (g.winner >= 0 || !s.atGun || alive(s).length < 2)
    return "Нужны два бойца";
  if (!target.vehicle || target.team === s.team || !g.seen(target, s.team))
    return "Нужна видимая вражеская машина";
  if (!faceGun(s, target.men[0])) return "Приказ недоступен";
  s.target = target.id;
  return "";
}
export function atGunLabel(g: Battle, s: Squad) {
  const v = s.atGun!;
  if (alive(s).some((m) => m.route.length || m.walk > 0.2)) return "Перекатка";
  if (alive(s).length < 2) return "Нужны два бойца";
  if (alive(s).filter((n) => dist(n, alive(s)[0]) < 3.5).length < 2)
    return "Ожидание расчёта";
  if (s.stress >= 0.75) return "Подавлен";
  if (dist(alive(s)[0], s.goal) > 2) return "Нет пути";
  if (v.setup < atGunRules.setup)
    return "Установка " + Math.ceil(atGunRules.setup - v.setup) + " с";
  if ((g.supply?.teams[s.team].ammo ?? 0) < atGunRules.ammo)
    return "Нет боеприпасов";
  return v.cooldown > 0
    ? "Заряжание " + Math.ceil(v.cooldown) + " с"
    : "Сектор готов";
}
export function atGunStep(g: Battle, s: Squad, dt: number) {
  const v = s.atGun!,
    crew = alive(s),
    m = crew[0];
  v.cooldown = Math.max(0, v.cooldown - dt);
  for (const n of crew) {
    n.hit = Math.max(0, n.hit - dt);
    n.kick = Math.max(0, n.kick - dt * 5);
    n.reload =
      n === crew[1] && v.setup >= atGunRules.setup
        ? Math.min(2.6, v.cooldown)
        : 0;
  }
  if (
    !m ||
    crew.length < 2 ||
    crew.filter((n) => dist(n, m) < 3.5).length < 2 ||
    s.carrier != null ||
    s.boarding != null ||
    s.house != null ||
    s.stress >= 0.75 ||
    crew.some((n) => n.route.length || n.walk > 0.2)
  ) {
    v.setup = 0;
    return;
  }
  const operator = s.men.indexOf(m);
  if (s.gunner !== operator) {
    s.gunner = operator;
    v.setup = 0;
  }
  if (v.setup < atGunRules.setup) {
    const delta = wrap(s.axis - m.angle);
    m.angle += Math.max(
      -atGunRules.turn * dt,
      Math.min(atGunRules.turn * dt, delta),
    );
    if (Math.abs(wrap(s.axis - m.angle)) > 0.08) return;
    v.setup = Math.min(atGunRules.setup, v.setup + dt);
    if (v.setup < atGunRules.setup) return;
  }
  if (
    !g.supply ||
    v.cooldown > 0 ||
    g.supply.teams[s.team].ammo < atGunRules.ammo
  )
    return;
  const cfg = atGunSpecs[armyOf(s)];
  const targets = g
    .side(1 - s.team)
    .filter(
      (u) =>
        u.vehicle &&
        dist(m, u.men[0]) >= atGunRules.minimum &&
        dist(m, u.men[0]) <= cfg.range &&
        withinArc(s.axis, m, u.men[0]) &&
        clear(m, u.men[0], g.blocks) &&
        visible(u.men[0], g.side(s.team), g.blocks),
    )
    .sort(
      (a, b) =>
        dist(m, a.men[0]) -
        (a.id === s.target ? 100 : 0) -
        (dist(m, b.men[0]) - (b.id === s.target ? 100 : 0)),
    );
  const victim = targets[0];
  if (!victim) return;
  const lead = intercept(m, victim.men[0], (victim.vehicle!.speed ?? 0) < 0);
  if (
    !withinArc(s.axis, m, lead) ||
    dist(m, lead) > cfg.range ||
    dist(m, lead) < atGunRules.minimum
  )
    return;
  const delta = wrap(Math.atan2(lead.x - m.x, lead.z - m.z) - m.angle);
  m.angle += Math.max(
    -atGunRules.turn * dt,
    Math.min(atGunRules.turn * dt, delta),
  );
  if (Math.abs(delta) > 0.08) return;
  const spread = dist(m, lead) * 0.006;
  const to = impactPoint(
    m,
    pt(
      lead.x + spread * (g.random() * 2 - 1),
      lead.z + spread * (g.random() * 2 - 1),
    ),
    g.blocks,
  );
  // Withhold the shot when friendly troops or hulls occupy the corridor or impact area.
  if (
    g.side(s.team).some(
      (u) =>
        u !== s &&
        alive(u).some((n) => {
          const dx = to.x - m.x,
            dz = to.z - m.z,
            len = dx * dx + dz * dz;
          const t = Math.max(
            0,
            Math.min(1, ((n.x - m.x) * dx + (n.z - m.z) * dz) / len),
          );
          return (
            dist(n, pt(m.x + dx * t, m.z + dz * t)) < (u.vehicle ? 2 : 1.2)
          );
        }),
    )
  )
    return;
  g.supply.teams[s.team].ammo -= atGunRules.ammo;
  v.cooldown = cfg.reload * (1 + s.stress);
  m.kick = 1;
  g.shells.push({
    kind: "atGun",
    army: armyOf(s),
    team: s.team,
    from: pt(m.x, m.z),
    to,
    age: 0,
    duration: Math.max(0.1, dist(m, to) / 55),
  });
  g.shots.push({ kind: "cannon", from: pt(m.x, m.z), to, age: 0, hit: false });
}
export function atGunAI(g: Battle, s: Squad, contacts = g.contacts(s.team)) {
  const m = alive(s)[0];
  if (!m) return;
  const sign = s.team ? -1 : 1;
  if (
    alive(s).length < 2 ||
    contacts.some((u) => !u.vehicle && dist(m, center(u)) < 12)
  ) {
    const base = pt(
      m.x,
      Math.max(
        -worldOf(g.blocks).bound + 2,
        Math.min(worldOf(g.blocks).bound - 2, m.z + sign * 12),
      ),
    );
    if (!m.route.length && free(base, g.blocks, atGunRules.radius))
      order(s, base, g.blocks);
    return;
  }
  const cfg = atGunSpecs[armyOf(s)];
  const enemy = contacts
    .filter(
      (u) =>
        u.vehicle &&
        dist(m, u.men[0]) <= cfg.range &&
        clear(m, u.men[0], g.blocks),
    )
    .sort((a, b) => dist(m, a.men[0]) - dist(m, b.men[0]))[0];
  if (enemy) {
    if (m.route.length || !withinArc(s.axis, m, enemy.men[0]))
      faceGun(s, enemy.men[0]);
    s.target = enemy.id;
    return;
  }
  if (m.route.length) return;
  const escort = g
    .side(s.team)
    .filter((u) => u !== s && !u.atGun && !u.mortar && u.carrier == null)
    .sort((a, b) => dist(m, center(a)) - dist(m, center(b)))[0];
  if (!escort) return;
  const c = center(escort),
    p = pt(c.x, c.z + sign * 10);
  if (
    dist(m, p) > 7 &&
    free(p, g.blocks, atGunRules.radius) &&
    !contacts.some((u) => dist(p, center(u)) < 14)
  )
    order(s, p, g.blocks);
}
