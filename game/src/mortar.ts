import { armyOf, type Army } from "./armies";
import { visible, type Battle } from "./combat";
import { pt, dist, free, path, type Point } from "./map";
import { worldOf } from "./worlds";
import { alive, center, order, recruit, type Squad } from "./units";
import { resetBounds } from "./cohesion";
import { ordnance } from "./weapons";

export const mortarNames = ["81-мм M1", "81-мм GrW 34", "82-мм миномёт"];
export const mortarRules = {
  minimum: 10,
  range: 44,
  setup: 2.5,
  reload: 5.5,
  ammo: 3,
  spread: 2.2,
  splash: ordnance.mortar.splash,
};
export type MortarState = { setup: number; cooldown: number; aim?: Point };

export function recruitMortar(
  team: number,
  x: number,
  z: number,
  id: number,
  army: Army,
) {
  const s = recruit(team, x, z, id, false, army);
  s.men = s.men.slice(0, 3);
  s.strength = 3;
  s.mortar = { setup: 0, cooldown: 0 };
  return s;
}
export function packMortar(s: Squad) {
  if (!s.mortar) return;
  s.mortar.setup = 0;
  s.mortar.aim = undefined;
}
export function mortarStatus(g: Battle, s: Squad, p: Point) {
  if (!s.mortar || g.winner >= 0 || !g.supply) return "Миномёт недоступен";
  if (
    !Number.isFinite(p.x + p.z) ||
    Math.max(Math.abs(p.x), Math.abs(p.z)) > worldOf(g.blocks).bound
  )
    return "За границей карты";
  if (s.carrier != null || s.boarding != null || s.house != null)
    return "Сначала высадите расчёт";
  if (alive(s).length < 2) return "Нужны два бойца";
  const d = dist(alive(s)[0], p);
  if (d < mortarRules.minimum) return "Слишком близко";
  if (d > mortarRules.range) return "Вне дальности";
  if (!visible(p, g.side(s.team), g.blocks)) return "Нужна видимая область";
  if (s.stress >= 0.75) return "Расчёт подавлен";
  if (g.supply.teams[s.team].ammo < mortarRules.ammo)
    return "Не хватает боеприпасов";
  return "";
}
export function aimMortar(g: Battle, s: Squad, p: Point) {
  const error = mortarStatus(g, s, p);
  if (error) return error;
  s.marchContact = undefined;
  resetBounds(s);
  s.target = -1;
  s.goal = center(s);
  for (const m of alive(s)) m.route = [];
  s.mortar!.aim = pt(p.x, p.z);
  return "";
}
export function mortarLabel(g: Battle, s: Squad) {
  const v = s.mortar!;
  if (alive(s).length < 2) return "Нужны два бойца";
  if (s.boarding != null) return "Посадка";
  if (alive(s).some((m) => m.route.length || m.walk > 0.2)) return "Перенос";
  if (s.stress >= 0.75) return "Подавлен";
  if (v.setup < mortarRules.setup)
    return "Установка " + Math.ceil(mortarRules.setup - v.setup) + " с";
  if (!v.aim) return "Готов";
  return (
    mortarStatus(g, s, v.aim) ||
    (v.cooldown > 0 ? "Заряжание " + Math.ceil(v.cooldown) + " с" : "Огонь")
  );
}
export function mortarStep(g: Battle, s: Squad, dt: number) {
  const v = s.mortar!,
    crew = alive(s);
  v.cooldown = Math.max(0, v.cooldown - dt);
  for (const m of crew) {
    m.hit = Math.max(0, m.hit - dt);
    m.kick = Math.max(0, m.kick - dt * 5);
    m.reload =
      m === crew[1] && v.aim && v.setup >= mortarRules.setup
        ? Math.min(2.6, v.cooldown)
        : 0;
  }
  if (
    crew.length < 2 ||
    s.carrier != null ||
    s.boarding != null ||
    s.house != null ||
    crew.some((m) => m.route.length || m.walk > 0.2)
  ) {
    v.setup = 0;
    return;
  }
  if (s.stress >= 0.75) {
    v.setup = 0;
    return;
  }
  const operator = s.men.indexOf(crew[0]);
  if (s.gunner !== operator) {
    s.gunner = operator;
    v.setup = 0;
  }
  v.setup = Math.min(mortarRules.setup, v.setup + dt);
  if (
    !v.aim ||
    v.setup < mortarRules.setup ||
    v.cooldown > 0 ||
    mortarStatus(g, s, v.aim)
  )
    return;
  const m = crew[0],
    a = g.random() * Math.PI * 2,
    r = Math.sqrt(g.random()) * mortarRules.spread,
    bound = worldOf(g.blocks).bound;
  const to = pt(
    Math.max(-bound, Math.min(bound, v.aim.x + Math.cos(a) * r)),
    Math.max(-bound, Math.min(bound, v.aim.z + Math.sin(a) * r)),
  );
  g.supply!.teams[s.team].ammo -= mortarRules.ammo;
  v.cooldown = mortarRules.reload * (1 + s.stress);
  m.angle = Math.atan2(v.aim.x - m.x, v.aim.z - m.z);
  m.kick = 1;
  g.shells.push({
    kind: "mortar",
    army: armyOf(s),
    team: s.team,
    from: pt(m.x, m.z),
    to,
    age: 0,
    duration: 1.8 + dist(m, to) / 35,
  });
  g.shots.push({
    from: pt(m.x, m.z),
    to: pt(m.x, m.z),
    kind: "cannon",
    age: 0,
    hit: false,
    muzzle: 0.8,
  });
}

// Only visible contacts guide positioning and fire; unseen units never affect planning.
export function mortarAI(g: Battle, s: Squad, contacts = g.contacts(s.team)) {
  const m = alive(s)[0];
  if (!m || s.carrier != null || s.boarding != null) return;
  const near = contacts.find((u) => dist(m, center(u)) < 14);
  if (near || alive(s).length < 2) {
    const sign = s.team ? -1 : 1;
    const p = pt(
      m.x,
      Math.min(
        worldOf(g.blocks).bound - 2,
        Math.max(-worldOf(g.blocks).bound + 2, m.z + sign * 12),
      ),
    );
    if (!m.route.length && free(p, g.blocks)) order(s, p, g.blocks);
    packMortar(s);
    return;
  }
  const target = contacts
    .filter((u) => !u.vehicle)
    .flatMap(alive)
    .filter(
      (p) =>
        !mortarStatus(g, s, p) &&
        !g
          .side(s.team)
          .some((u) =>
            alive(u).some(
              (n) => dist(n, p) < mortarRules.splash + mortarRules.spread,
            ),
          ),
    )
    .sort((a, b) => dist(m, a) - dist(m, b))[0];
  if (target) {
    if (!s.mortar!.aim || dist(s.mortar!.aim, target) > 2)
      aimMortar(g, s, target);
    return;
  }
  s.mortar!.aim = undefined;
  if (m.route.length) return;
  const escort = g
    .side(s.team)
    .filter(
      (u) => u !== s && !u.mortar && !u.atGun && !u.mg && u.carrier == null,
    )
    .sort((a, b) => dist(m, center(a)) - dist(m, center(b)))[0];
  if (!escort) return;
  const c = center(escort),
    p = pt(c.x, c.z + (s.team ? -18 : 18));
  if (
    dist(m, p) < 6 ||
    !free(p, g.blocks) ||
    Math.max(Math.abs(p.x), Math.abs(p.z)) > worldOf(g.blocks).bound ||
    contacts.some((u) => dist(p, center(u)) < 18)
  )
    return;
  const route = path(m, p, g.blocks);
  if (route.length && dist(route.at(-1)!, p) < 1) order(s, p, g.blocks);
}
