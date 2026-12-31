import { repairCrew, startEngineeringRepair } from "./engineer";
import { fieldIncome } from "./fieldEngineering";
import {
  pendingProduction,
  producer,
  productionReason,
  maintainBase,
  facilityAlive,
  type Facility,
} from "./base";
import { recoveryCourseStep } from "./recoveryCourse";
import { recruitMortar } from "./mortar";
import { recruitAtGun, atGunRules } from "./atGun";
import { recruitEngineer } from "./engineer";
import { specialAllowed } from "./armies";
import {
  worlds,
  worldOf,
  worldBases,
  legacyOperationalSites,
  legacyOperationalLinks,
  type WorldId,
  type Resource,
} from "./worlds";
import { supplyCourseStep } from "./supplyCourse";
import { cancelYield } from "./traffic";
import { pack, operatorOf } from "./support";

import type { Battle } from "./combat";
import { type Point, pt, dist, slot, free } from "./map";
import { type Squad, alive, center, recruit } from "./units";
import { hullRadius, charge, type Chassis, battery } from "./weapons";
import { visible } from "./combat";
import { tank } from "./armor";
const legacyOperational = (s: Supply) =>
  ["frontier", "district"].includes(s.worldId ?? "") &&
  s.nodes.length === 9 &&
  !s.layout;
export const sectorNames = (s?: Supply) =>
  s?.layout?.sites ??
  (s && legacyOperational(s)
    ? legacyOperationalSites
    : worlds[s?.worldId ?? "crossing"].sites);
export const supplyLinks = (s: Supply) =>
  s.layout?.links ??
  (legacyOperational(s)
    ? legacyOperationalLinks
    : worlds[s.worldId ?? "crossing"].links);
export const bases = [pt(0, 30), pt(0, -30)];
export const basesOf = (s?: Supply) =>
  worldBases(worlds[s?.worldId ?? "crossing"]);
export const sectorRadius = 4.4;
export const popCap = 30;
export const costs = {
  heavy: { men: 205, ammo: 0, fuel: 84, time: 22 },
  destroyer: { men: 145, ammo: 0, fuel: 52, time: 15 },
  mg: { men: 105, ammo: 0, fuel: 0, time: 11 },
  mortar: { men: 140, ammo: 0, fuel: 0, time: 14 },
  atGun: { men: 160, ammo: 0, fuel: 0, time: 16 },
  engineer: { men: 110, ammo: 0, fuel: 0, time: 12 },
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
type Unit = Chassis | "infantry" | "mg" | "mortar" | "atGun" | "engineer";
export type Sector = Point & {
  owner: number;
  progress: number;
  contested: boolean;
  resource?: Resource;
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
export function createSupply(worldId: WorldId = "crossing") {
  const world = worlds[worldId];
  return {
    worldId,
    layout:
      world.sectorScale == null
        ? undefined
        : {
            links: world.links!.map(([a, b]) => [a, b] as [number, number]),
            sites: [...world.sites],
            resourceScale: world.sectorScale,
          },
    forward: [] as (Point & { team: number })[],
    nodes: world.sectors?.map((n, i) => ({
      ...sector(n.x, n.z, i < 2 ? i : -1),
      resource: n.resource,
    })) ?? [
      sector(0, world.hub, 0),
      sector(0, -world.hub, 1),
      sector(world.crossings[0], 0),
      sector(0, 0),
      sector(world.crossings[2], 0),
    ],
    teams: [stock(), stock()],
  };
}
export type Supply = ReturnType<typeof createSupply>;
export function connected(s: Supply, team: number, index: number) {
  const links = supplyLinks(s);
  if (links) {
    const reached = new Set<number>();
    const queue = [team];
    for (const i of queue) {
      const n = s.nodes[i];
      if (!n || n.owner !== team || n.contested || reached.has(i)) continue;
      reached.add(i);
      for (const [a, b] of links) {
        const next = a === i ? b : b === i ? a : -1;
        if (next >= 0 && !reached.has(next)) queue.push(next);
      }
    }
    return reached.has(index);
  }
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
    (s.forward ?? []).some((b) => b.team === team && dist(p, b) < 8) ||
    dist(p, basesOf(s)[team]) <= 6 ||
    s.nodes.some(
      (node, i) => connected(s, team, i) && dist(node, p) <= sectorRadius + 1,
    )
  );
}
export function resourceOf(s: Supply, index: number) {
  return (
    s.nodes[index]?.resource ??
    (legacyOperational(s)
      ? index < 2
        ? "manpower"
        : index < 5
          ? "victory"
          : index === 5 || index === 7
            ? "ammo"
            : "fuel"
      : undefined) ??
    worlds[s.worldId ?? "crossing"].sectors?.[index]?.resource ??
    (index < 2
      ? "manpower"
      : index === 2
        ? "ammo"
        : index === 4
          ? "fuel"
          : "victory")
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
      const resource = resourceOf(s, i),
        strategic = !!worlds[s.worldId ?? "crossing"].links;
      if (!strategic || resource === "victory") flags++;
      const scale = i >= 5 ? (s.layout?.resourceScale ?? 1) : 1;
      men += 0.4 * scale;
      ammo += (resource === "ammo" ? 1.15 : 0.28) * scale;
      fuel += (resource === "fuel" ? 1.05 : 0.19) * scale;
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
            : s.engineer
              ? charge.engineer
              : s.atGun
                ? charge.atGun
                : s.mortar
                  ? charge.mortar
                  : s.mg
                    ? charge.mg
                    : charge.infantry),
        0,
      ) +
    (queue ? charge[queue.unit] : 0) +
    pendingProduction(g, t).reduce((sum, q) => sum + charge[q.unit], 0)
  );
}
export function check(g: Battle, t: number, a: Action, s?: Squad) {
  if (!g.supply || g.winner >= 0) return "Бой завершён";
  const state = g.supply.teams[t],
    price = costs[a];
  if (
    a === "heavy" ||
    a === "destroyer" ||
    a === "carrier" ||
    a === "armor" ||
    a === "mg" ||
    a === "mortar" ||
    a === "atGun" ||
    a === "engineer" ||
    a === "infantry" ||
    a === "scout" ||
    a === "light"
  ) {
    if ((a === "heavy" || a === "destroyer") && !specialAllowed(g.armies[t], a))
      return "Другая армия";
    const buildingError = productionReason(g, t, a);
    if (buildingError) return buildingError;
    if (!g.base && state.queue) return "Штаб занят";
    if (population(g, t) + charge[a] > popCap) return "Лимит армии";
    if (
      a !== "mg" &&
      a !== "mortar" &&
      a !== "atGun" &&
      a !== "engineer" &&
      a !== "infantry" &&
      g.side(t).filter((u) => u.vehicle).length +
        pendingProduction(g, t).filter(
          (q) =>
            !["infantry", "mg", "mortar", "atGun", "engineer"].includes(q.unit),
        ).length >=
        2
    )
      return "Максимум две машины";
  }
  if (a === "replace" || a === "repair") {
    if (!s || s.team !== t || !alive(s).length) return "Выберите подразделение";
    if (a === "replace" && s.house != null) return "Покиньте дом";
    if (a === "replace" && (s.vehicle || alive(s).length === s.men.length))
      return "Нужен неполный отряд";
    if (
      a === "repair" &&
      (!s.vehicle || s.men[0].hp >= 100 || s.vehicle.repair)
    )
      return "Ремонт не требуется";
    if (a === "repair" && !repairCrew(g, s))
      return "Нужны инженеры рядом: до 6 м";
    if (a !== "repair" && !supplied(g.supply, t, center(s)))
      return "Нужна база или связанный сектор";
  }
  if (a === "barrage" && (state.nextBarrage ?? 0) > g.time)
    return (
      "Орудия заняты" + " · " + Math.ceil(state.nextBarrage - g.time) + " с"
    );
  if (a === "rally" && state.nextRally > g.time)
    return "Связь восстанавливается";
  if (a === "drill" && state.trained) return "Подготовка завершена";
  if (state.men < price.men) return "Не хватает резервов";
  if (state.ammo < price.ammo) return "Не хватает боеприпасов";
  if (state.fuel < price.fuel) return "Не хватает топлива";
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
  if (a === "repair" && s?.vehicle) {
    const crew = repairCrew(g, s)!;
    s.marchContact = undefined;
    cancelYield(s);
    s.vehicle.aim = undefined;
    s.vehicle.facing = undefined;
    s.vehicle.coverMove = undefined;
    s.men[0].route = [];
    s.vehicle.speed = 0;
    return startEngineeringRepair(g, crew, s);
  }
  const state = g.supply!.teams[t],
    price = costs[a];
  if (a === "barrage") {
    if (
      !target ||
      !Number.isFinite(target.x + target.z) ||
      Math.max(Math.abs(target.x), Math.abs(target.z)) >
        worldOf(g.blocks).bound ||
      !visible(target, g.side(t), g.blocks)
    )
      return "Нужна видимая цель";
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
    a === "mortar" ||
    a === "atGun" ||
    a === "engineer" ||
    a === "infantry" ||
    a === "armor" ||
    a === "light" ||
    a === "scout"
  ) {
    const factory = producer(g, t, a);
    if (factory)
      factory.queue = {
        unit: a,
        due: g.time + price.time,
        men: price.men,
        ammo: price.ammo,
        fuel: price.fuel,
      };
    else state.queue = { unit: a, due: g.time + price.time };
  }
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
      ...recruit(t, p.x, p.z, s.id, false, g.armies[t]).men[i],
      ...p,
      arrivedAt: g.time,
      cool: 1.5,
    };
    s.strength = alive(s).length;
    s.morale = Math.min(1, s.morale + 0.08);
    state.replaced++;
  }
  return "";
}
function produce(g: Battle, t: number, factory?: Facility) {
  const state = g.supply!.teams[t],
    q = factory ? factory.queue : state.queue;
  if (!q || g.time < q.due) return;
  const sign = t ? -1 : 1;
  const id = g.squads.length;
  for (const x of [0, -5, 4, -10, 12, -14, 16]) {
    const origin = factory ? g.blocks[factory.block] : basesOf(g.supply)[t];
    const p = pt(
      origin.x + x * sign,
      origin.z - (factory ? sign * (g.blocks[factory.block].d / 2 + 2) : 0),
    );
    const s =
      q.unit === "engineer"
        ? recruitEngineer(t, p.x, p.z, id, g.armies[t])
        : q.unit === "atGun"
          ? recruitAtGun(t, p.x, p.z, id, g.armies[t])
          : q.unit === "mortar"
            ? recruitMortar(t, p.x, p.z, id, g.armies[t])
            : q.unit !== "infantry" && q.unit !== "mg"
              ? tank(t, id, p.x, p.z, q.unit, g.armies[t])
              : recruit(t, p.x, p.z, id, q.unit === "mg", g.armies[t]);
    if (
      !s.men.every((m) =>
        free(
          m,
          g.blocks,
          s.vehicle
            ? hullRadius(s.vehicle.kind)
            : s.atGun && m === s.men[0]
              ? atGunRules.radius
              : 0.32,
        ),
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
                (s.vehicle
                  ? hullRadius(s.vehicle.kind) + 0.06
                  : s.atGun && m === s.men[0]
                    ? atGunRules.radius
                    : 0.45) +
                  (o.vehicle
                    ? hullRadius(o.vehicle.kind) + 0.06
                    : o.atGun && n === alive(o)[0]
                      ? atGunRules.radius
                      : 0.45),
            ),
        ),
      )
    )
      continue;
    g.squads.push(s);
    if (factory) factory.queue = null;
    else state.queue = null;
    state.produced++;
    return;
  }
}
export function logistics(g: Battle, dt: number) {
  maintainBase(g);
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
    if (n.progress === (t === 0 ? 1 : -1) && n.owner !== t) {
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
    const extra = fieldIncome(g, t);
    state.ammo = Math.min(180, state.ammo + dt * extra.ammo);
    state.fuel = Math.min(150, state.fuel + dt * extra.fuel);
    produce(g, t);
    for (const f of g.base?.facilities ?? [])
      if (f.team === t && facilityAlive(g, f) && !g.blocks[f.block].unfinished)
        produce(g, t, f);
    for (const u of g.side(t))
      if (
        u.vehicle?.repair &&
        !g
          .side(t)
          .some(
            (s) =>
              s.engineer?.job?.kind === "repair" &&
              s.engineer.job.target === u.id,
          )
      )
        u.vehicle.repair = false;
    const margin = rates[1 - t].flags - rate.flags;
    if (margin > 0) g.score[t] = Math.max(0, g.score[t] - dt * margin);
  }
  supplyCourseStep(g);
  recoveryCourseStep(g);
  g.zone = supply.nodes[3].progress;
  const lost = [0, 1].map(
    (t) =>
      g.score[t] <= 0 ||
      (!g.side(t).length &&
        (g.base
          ? !g.base.facilities.some((f) => f.team === t && facilityAlive(g, f))
          : !supply.teams[t].queue)),
  );
  if (lost[0] || lost[1]) g.winner = lost[0] && lost[1] ? 2 : lost[0] ? 1 : 0;
}
