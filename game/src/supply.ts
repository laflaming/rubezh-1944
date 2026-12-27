import { supplyCourseStep } from "./supplyCourse";
import { cancelYield } from "./traffic";
import { pack, operatorOf } from "./support";
import { L } from "./lang";
import type { Battle } from "./combat";
import { type Point, pt, dist, slot, free } from "./map";
import { type Squad, alive, center, recruit } from "./units";
import {
  reinforcement,
  hullRadius,
  charge,
  type Chassis,
  battery,
} from "./weapons";
import { visible } from "./combat";
import { tank } from "./armor";
export const sectorNames = () => [
  L("Южный склад", "South depot"),
  L("Северный склад", "North depot"),
  L("Брод W", "West ford"),
  L("Мост", "Bridge"),
  L("Брод E", "East ford"),
];
export const bases = [pt(0, 30), pt(0, -30)];
export const sectorRadius = 4.4;
export const popCap = 30;
export const costs = {
  heavy: { men: 205, ammo: 0, fuel: 84, time: 22 },
  destroyer: { men: 145, ammo: 0, fuel: 52, time: 15 },
  mg: { men: 105, ammo: 0, fuel: 0, time: 11 },
  infantry: { men: 115, ammo: 0, fuel: 0, time: 10 },
  carrier: { men: 95, ammo: 0, fuel: 24, time: 9 },
  scout: { men: 85, ammo: 0, fuel: 20, time: 8 },
  light: { men: 120, ammo: 0, fuel: 35, time: 13 },
  barrage: { men: 0, ammo: 45, fuel: 0, time: 0 },
  armor: { men: 150, ammo: 0, fuel: 65, time: 17 },
  replace: { men: 19, ammo: 0, fuel: 0, time: 0 },
  repair: { men: 0, ammo: 0, fuel: 12, time: 0 },
  drill: { men: 55, ammo: 45, fuel: 0, time: 0 },
  rally: { men: 0, ammo: 30, fuel: 0, time: 0 },
};
export type Action = keyof typeof costs;
type Unit = Chassis | "infantry" | "mg";
export type Sector = Point & {
  owner: number;
  progress: number;
  contested: boolean;
};
function sector(x: number, z: number, owner = -1): Sector {
  return {
    x,
    z,
    owner,
    progress: owner === -1 ? 0 : owner === 0 ? 1 : -1,
    contested: false,
  };
}
function stock() {
  return {
    men: 160,
    ammo: 45,
    fuel: 38,
    opening: undefined as import("./opening").Opening | undefined,
    trained: false,
    rallyUntil: 0,
    nextRally: 0,
    nextBarrage: 0,
    fireSeed: 0,
    queue: null as { unit: Unit; due: number } | null,
    produced: 0,
    replaced: 0,
    captured: 0,
  };
}
export function createSupply() {
  return {
    nodes: [
      sector(0, 15, 0),
      sector(0, -15, 1),
      sector(-23, 0),
      sector(0, 0),
      sector(23, 0),
    ],
    teams: [stock(), stock()],
  };
}
export type Supply = ReturnType<typeof createSupply>;
export function connected(s: Supply, team: number, index: number) {
  const hub = s.nodes[team];
  if (hub.owner !== team || hub.contested) return false;
  const node = s.nodes[index];
  if (node.owner !== team || node.contested) return false;
  return (
    index === team ||
    index >= 2 ||
    s.nodes.slice(2).some((n) => n.owner === team && !n.contested)
  );
}
export function supplied(s: Supply, team: number, p: Point) {
  return (
    dist(p, bases[team]) <= 6 ||
    s.nodes.some(
      (node, i) => connected(s, team, i) && dist(node, p) <= sectorRadius + 1,
    )
  );
}
export function income(s: Supply, team: number) {
  let men = 1,
    ammo = 0.1,
    fuel = 0.08,
    flags = 0;
  s.nodes.forEach((_, i) => {
    if (!connected(s, team, i)) return;
    if (i < 2) {
      men += 1.1;
      ammo += 0.22;
      fuel += 0.2;
    } else {
      flags++;
      men += 0.4;
      ammo += i === 2 ? 1.15 : 0.28;
      fuel += i === 4 ? 1.05 : 0.19;
    }
  });
  return { men, ammo, fuel, flags };
}
export function population(g: Battle, t: number) {
  const queue = g.supply?.teams[t].queue;
  return (
    g.squads
      .filter((s) => s.team === t && s.men.some((m) => m.hp > 0))
      .reduce(
        (n, s) =>
          n +
          (s.vehicle
            ? charge[s.vehicle.kind ?? "armor"]
            : s.mg
              ? charge.mg
              : charge.infantry),
        0,
      ) + (queue ? charge[queue.unit] : 0)
  );
}
export function check(g: Battle, t: number, a: Action, s?: Squad) {
  if (!g.supply || g.winner >= 0) return L("Бой завершён", "Match over");
  const state = g.supply.teams[t],
    price = costs[a];
  if (
    a === "heavy" ||
    a === "destroyer" ||
    a === "carrier" ||
    a === "armor" ||
    a === "mg" ||
    a === "infantry" ||
    a === "scout" ||
    a === "light"
  ) {
    if ((a === "heavy" || a === "destroyer") && a !== reinforcement(t))
      return L("Другая армия", "Wrong faction");
    if (state.queue) return L("Штаб занят", "HQ busy");
    if (population(g, t) + charge[a] > popCap)
      return L("Лимит армии", "Army limit");
    if (
      a !== "mg" &&
      a !== "infantry" &&
      g.side(t).filter((u) => u.vehicle).length >= 2
    )
      return L("Максимум две машины", "Two vehicles maximum");
  }
  if (a === "replace" || a === "repair") {
    if (!s || s.team !== t || !alive(s).length)
      return L("Выберите подразделение", "Select a unit");
    if (a === "replace" && s.house != null)
      return L("Покиньте дом", "Leave building");
    if (a === "replace" && (s.vehicle || alive(s).length === s.men.length))
      return L("Нужен неполный отряд", "Select a depleted squad");
    if (
      a === "repair" &&
      (!s.vehicle || s.men[0].hp >= 100 || s.vehicle.repair)
    )
      return L("Ремонт не требуется", "No repair needed");
    if (!supplied(g.supply, t, center(s)))
      return L(
        "Нужна база или связанный сектор",
        "Move to base or a connected sector",
      );
  }
  if (a === "barrage" && (state.nextBarrage ?? 0) > g.time)
    return (
      L("Орудия заняты", "Battery busy") +
      " · " +
      Math.ceil(state.nextBarrage - g.time) +
      L(" с", " s")
    );
  if (a === "rally" && state.nextRally > g.time)
    return L("Связь восстанавливается", "Rally cooling down");
  if (a === "drill" && state.trained)
    return L("Подготовка завершена", "Training complete");
  if (state.men < price.men)
    return L("Не хватает резервов", "Insufficient manpower");
  if (state.ammo < price.ammo)
    return L("Не хватает боеприпасов", "Insufficient ammo");
  if (state.fuel < price.fuel)
    return L("Не хватает топлива", "Insufficient fuel");
  return "";
}
export function request(
  g: Battle,
  t: number,
  a: Action,
  s?: Squad,
  target?: Point,
) {
  const reason = check(g, t, a, s);
  if (reason) return reason;
  const state = g.supply!.teams[t],
    price = costs[a];
  if (a === "barrage") {
    if (
      !target ||
      !Number.isFinite(target.x + target.z) ||
      Math.max(Math.abs(target.x), Math.abs(target.z)) > 35 ||
      !visible(target, g.side(t), g.blocks)
    )
      return L("Нужна видимая цель", "Target must be visible");
    state.nextBarrage = g.time + battery.cooldown;
    // A simultaneous fire mission must not consume the other battery's draws.
    if (!state.fireSeed)
      state.fireSeed = ((g.seed + (t + 1) * 7879) % 2147483646) + 1;
    const draw = () =>
      (state.fireSeed = (state.fireSeed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < battery.rounds; i++) {
      const angle = draw() * 2 * Math.PI,
        r = i === 0 ? 0 : Math.sqrt(draw()) * battery.spread;
      g.shells.push({
        kind: "barrage",
        team: t,
        from: pt(target.x, target.z),
        to: pt(target.x + Math.cos(angle) * r, target.z + Math.sin(angle) * r),
        age: 0,
        duration: battery.delay + i * battery.interval,
      });
    }
  }
  state.men -= price.men;
  state.ammo -= price.ammo;
  state.fuel -= price.fuel;
  if (
    a === "heavy" ||
    a === "destroyer" ||
    a === "carrier" ||
    a === "mg" ||
    a === "infantry" ||
    a === "armor" ||
    a === "light" ||
    a === "scout"
  )
    state.queue = { unit: a, due: g.time + price.time };
  if (a === "drill") state.trained = true;
  if (a === "rally") {
    state.nextRally = g.time + 35;
    state.rallyUntil = g.time + 9;
    for (const u of g.side(t)) {
      u.stress = 0;
      u.morale = Math.min(1, u.morale + 0.35);
    }
  }
  if (a === "replace" && s) {
    const i = s.men.findIndex((m) => m.hp <= 0);
    const p = slot(center(s), g.blocks, g.squads.flatMap(alive));
    if (s.mg && s.men[s.gunner]?.hp <= 0) {
      pack(s);
      s.gunner = s.men.indexOf(operatorOf(s)!);
    }
    s.men[i] = {
      ...recruit(t, p.x, p.z, s.id).men[i],
      ...p,
      arrivedAt: g.time,
      cool: 1.5,
    };
    s.strength = alive(s).length;
    s.morale = Math.min(1, s.morale + 0.08);
    state.replaced++;
  }
  if (a === "repair" && s?.vehicle) {
    cancelYield(s);
    s.vehicle.facing = undefined;
    s.vehicle.aim = undefined;
    s.vehicle.repair = true;
    s.men[0].route = [];
  }
  return "";
}
function produce(g: Battle, t: number) {
  const state = g.supply!.teams[t],
    q = state.queue;
  if (!q || g.time < q.due) return;
  const sign = t ? -1 : 1;
  const id = g.squads.length;
  for (const x of [0, -5, 4, -10, 12, -14, 16]) {
    const p = pt(x * sign, 30 * sign);
    const s =
      q.unit !== "infantry" && q.unit !== "mg"
        ? tank(t, id, p.x, p.z, q.unit)
        : recruit(t, p.x, p.z, id, q.unit === "mg");
    if (
      !s.men.every((m) =>
        free(m, g.blocks, s.vehicle ? hullRadius(s.vehicle.kind) : 0.32),
      )
    )
      continue;
    if (
      g.squads.some((o) =>
        o.men.some(
          (n) =>
            (n.hp > 0 || o.vehicle) &&
            s.men.some(
              (m) =>
                dist(m, n) <
                (s.vehicle ? hullRadius(s.vehicle.kind) + 0.06 : 0.45) +
                  (o.vehicle ? hullRadius(o.vehicle.kind) + 0.06 : 0.45),
            ),
        ),
      )
    )
      continue;
    g.squads.push(s);
    state.queue = null;
    state.produced++;
    return;
  }
}
export function logistics(g: Battle, dt: number) {
  const supply = g.supply!;
  const positions = [0, 1].map((t) => g.side(t).flatMap(alive));
  for (const n of supply.nodes) {
    const [a, b] = positions.map((list) =>
      list.some((m) => dist(n, m) <= sectorRadius),
    );
    n.contested = a && b;
    if (a === b) continue;
    const t = a ? 0 : 1;
    n.progress = Math.max(
      -1,
      Math.min(1, n.progress + ((a ? 1 : -1) * dt) / 5),
    );
    if (
      n.owner !== -1 &&
      n.owner !== t &&
      (a ? n.progress >= 0 : n.progress <= 0)
    )
      n.owner = -1;
    if (Math.abs(n.progress) === 1 && n.owner !== t) {
      n.owner = t;
      supply.teams[t].captured++;
    }
  }
  const rates = [income(supply, 0), income(supply, 1)];
  for (const t of [0, 1]) {
    const state = supply.teams[t],
      rate = rates[t];
    state.men = Math.min(480, state.men + dt * rate.men);
    state.ammo = Math.min(180, state.ammo + dt * rate.ammo);
    state.fuel = Math.min(150, state.fuel + dt * rate.fuel);
    produce(g, t);
    for (const u of g.side(t))
      if (u.vehicle?.repair && !supplied(supply, t, center(u)))
        u.vehicle.repair = false;
    const margin = rates[1 - t].flags - rate.flags;
    if (margin > 0) g.score[t] = Math.max(0, g.score[t] - dt * margin);
  }
  supplyCourseStep(g);
  g.zone = supply.nodes[3].progress;
  const lost = [0, 1].map(
    (t) => g.score[t] <= 0 || (!g.side(t).length && !supply.teams[t].queue),
  );
  if (lost[0] || lost[1]) g.winner = lost[0] && lost[1] ? 2 : lost[0] ? 1 : 0;
}
