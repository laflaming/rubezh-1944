import type { Battle } from "./combat";
import { visible } from "./combat";
import {
  type Block,
  type Point,
  pt,
  dist,
  free,
  path,
  slot,
  water,
} from "./map";
import { worldOf, inheritWorld } from "./worlds";
import { alive, center, order } from "./units";
import type { Squad } from "./units";
import { recruitEngineer } from "./engineer";
import { basesOf, costs, request } from "./supply";
import type { Chassis } from "./weapons";
export type ProductionUnit =
  Chassis | "infantry" | "mg" | "mortar" | "atGun" | "engineer";
export type FacilityKind = "hq" | "barracks" | "support" | "motor";
export type Price = { men: number; ammo: number; fuel: number };
export type FacilityQueue = Price & { unit: ProductionUnit; due: number };
export type Facility = {
  id: number;
  team: number;
  kind: FacilityKind;
  block: number;
  progress: number;
  builder?: number;
  queue: FacilityQueue | null;
  paid: Price;
  cancelled?: boolean;
};
export type BaseState = { facilities: Facility[] };
export const facilitySpecs = {
  hq: {
    men: 150,
    ammo: 0,
    fuel: 0,
    time: 24,
    w: 6,
    d: 5,
    hp: 700,
    requires: undefined as FacilityKind | undefined,
  },
  barracks: {
    men: 100,
    ammo: 0,
    fuel: 0,
    time: 20,
    w: 6,
    d: 5,
    hp: 450,
    requires: undefined as FacilityKind | undefined,
  },
  support: {
    men: 140,
    ammo: 0,
    fuel: 25,
    time: 28,
    w: 7,
    d: 5,
    hp: 500,
    requires: "barracks" as FacilityKind | undefined,
  },
  motor: {
    men: 200,
    ammo: 0,
    fuel: 55,
    time: 36,
    w: 8,
    d: 6,
    hp: 650,
    requires: "support" as FacilityKind | undefined,
  },
};
const factionNames = [
  {
    hq: "Командный пункт",
    barracks: "Казармы",
    support: "Центр поддержки",
    motor: "Танковый парк",
  },
  {
    hq: "Комендатура",
    barracks: "Пехотные казармы",
    support: "Оружейная рота",
    motor: "Бронетанковый цех",
  },
  {
    hq: "Полевой штаб",
    barracks: "Стрелковые казармы",
    support: "Батальон поддержки",
    motor: "Танковый завод",
  },
];
export const facilityName = (g: Battle, t: number, kind: FacilityKind) =>
  factionNames[g.armies[t]][kind];
export function unitFacility(unit: string): FacilityKind | undefined {
  if (unit === "engineer") return "hq";
  if (unit === "infantry" || unit === "mg") return "barracks";
  if (unit === "mortar" || unit === "atGun") return "support";
  if (
    ["scout", "light", "carrier", "armor", "destroyer", "heavy"].includes(unit)
  )
    return "motor";
}
export const facilityAlive = (g: Battle, f: Facility) =>
  g.blocks[f.block]?.hp > 0;
export const facilityReady = (g: Battle, f: Facility) =>
  facilityAlive(g, f) && !g.blocks[f.block].unfinished;
export function producer(g: Battle, t: number, unit: string) {
  return g.base?.facilities.find(
    (f) => f.team === t && f.kind === unitFacility(unit) && facilityReady(g, f),
  );
}
export const pendingProduction = (g: Battle, t: number) =>
  g.base?.facilities
    .filter((f) => f.team === t && f.queue)
    .map((f) => f.queue!) ?? [];
export function productionReason(g: Battle, t: number, unit: string) {
  if (!g.base || !unitFacility(unit)) return "";
  const f = producer(g, t, unit);
  if (!f) return "Нужно здание: " + facilityName(g, t, unitFacility(unit)!);
  return f.queue ? facilityName(g, t, f.kind) + ": очередь занята" : "";
}
const addMoney = (g: Battle, t: number, p: Price, factor = 1) => {
  const b = g.supply!.teams[t];
  for (const k of ["men", "ammo", "fuel"] as const) b[k] += p[k] * factor;
};
export function cancelProduction(g: Battle, t: number, id: number) {
  const f = g.base?.facilities[id];
  if (!f || f.team !== t || !f.queue) return "Очередь пуста";
  addMoney(g, t, f.queue);
  f.queue = null;
  return "";
}
export function maintainBase(g: Battle) {
  if (!g.base) return;
  for (const f of g.base.facilities)
    if (!facilityAlive(g, f)) {
      if (f.queue) cancelProduction(g, f.team, f.id);
      const worker = f.builder == null ? undefined : g.squads[f.builder];
      if (worker?.engineer?.building === f.id)
        worker.engineer.building = undefined;
      f.builder = undefined;
    }
}
function builderReason(g: Battle, s: Squad | undefined) {
  if (!g.base || !g.supply || g.winner >= 0) return "Строительство недоступно";
  if (!s?.engineer || !alive(s).length) return "Выберите инженеров";
  if (alive(s).length < 2) return "Нужны два бойца";
  if (s.carrier != null || s.boarding != null || s.house != null)
    return "Сначала выйдите из дома или БТР";
  if (s.stress >= 0.65 || alive(s).some((m) => m.hit > 0))
    return "Расчёт под огнём";
  if (s.engineer.job || s.engineer.work || s.engineer.building != null)
    return "Инженеры заняты";
  return "";
}
export function buildingReason(g: Battle, t: number, kind: FacilityKind) {
  if (!g.base || !g.supply || g.winner >= 0) return "Строительство недоступно";
  if (
    g.base.facilities.some(
      (f) => f.team === t && f.kind === kind && facilityAlive(g, f),
    )
  )
    return "Такое здание уже есть";
  if (g.base.facilities.filter((f) => f.team === t).length >= 32)
    return "Лимит строительных площадок за бой";
  const spec = facilitySpecs[kind],
    bank = g.supply.teams[t];
  if (
    spec.requires &&
    !g.base.facilities.some(
      (f) => f.team === t && f.kind === spec.requires && facilityReady(g, f),
    )
  )
    return "Сначала: " + facilityName(g, t, spec.requires);
  if (bank.men < spec.men) return "Не хватает резервов";
  if (bank.fuel < spec.fuel) return "Не хватает топлива";
  return "";
}
function shape(
  g: Battle,
  t: number,
  kind: FacilityKind,
  p: Point,
  unfinished = true,
): Block {
  const s = facilitySpecs[kind];
  return {
    ...pt(p.x, p.z),
    kind: "factory",
    w: s.w,
    d: s.d,
    hp: unfinished ? s.hp * 0.2 : s.hp,
    maxHp: s.hp,
    facility: kind,
    owner: t,
    unfinished,
  };
}
export function buildingSiteReason(
  g: Battle,
  t: number,
  kind: FacilityKind,
  p: Point,
  initial = false,
) {
  const b = shape(g, t, kind, p),
    w = worldOf(g.blocks),
    base = basesOf(g.supply)[t];
  if (
    !Number.isFinite(p.x + p.z) ||
    Math.abs(p.x) + b.w / 2 + 1 > w.bound ||
    Math.abs(p.z) + b.d / 2 + 1 > w.bound
  )
    return "За границей карты";
  if (dist(p, base) > 26) return "Стройте у своей базы: до 26 м";
  if (Math.abs(p.x) < 5 + b.w / 2)
    return "Оставьте центральный выезд свободным";
  if (
    [-1, 0, 1].some((x) =>
      [-1, 0, 1].some((z) =>
        water(p.x + (x * b.w) / 2, p.z + (z * b.d) / 2, 0.5, w),
      ),
    )
  )
    return "Нужна сухая земля";
  if (!initial && !visible(p, g.side(t), g.blocks))
    return "Нужна видимая область";
  if (
    g.supply!.nodes.some(
      (n) =>
        Math.hypot(
          Math.max(0, Math.abs(n.x - p.x) - b.w / 2),
          Math.max(0, Math.abs(n.z - p.z) - b.d / 2),
        ) < 6,
    )
  )
    return "Не перекрывайте сектор";
  if (
    g.blocks.some(
      (o) =>
        o.hp > 0 &&
        Math.abs(o.x - p.x) <
          (o.w + b.w) / 2 + (o.kind === "factory" ? 3 : 0.6) &&
        Math.abs(o.z - p.z) <
          (o.d + b.d) / 2 + (o.kind === "factory" ? 3 : 0.6),
    )
  )
    return "Место занято";
  const units = [...g.side(t), ...g.contacts(t)];
  if (
    units.some((s) =>
      alive(s).some(
        (m) =>
          Math.hypot(
            Math.max(0, Math.abs(m.x - p.x) - b.w / 2),
            Math.max(0, Math.abs(m.z - p.z) - b.d / 2),
          ) < (s.vehicle ? 2.1 : 0.7),
      ),
    )
  )
    return "Отведите подразделение от площадки";
  return "";
}
export function findBuildingSite(
  g: Battle,
  t: number,
  kind: FacilityKind,
  initial = false,
) {
  const base = basesOf(g.supply)[t],
    sign = t ? -1 : 1;
  for (const dz of [-3, -13, 1, -21])
    for (const dx of [-13, 13, -22, 22]) {
      const p = pt(dx * sign, base.z + dz * sign);
      if (!buildingSiteReason(g, t, kind, p, initial)) return p;
    }
  for (let dz = -20; dz <= 2; dz += 3)
    for (let dx = -24; dx <= 24; dx += 3) {
      const p = pt(dx, base.z + dz * sign);
      if (!buildingSiteReason(g, t, kind, p, initial)) return p;
    }
}
function workPoint(g: Battle, s: Squad, b: Block, blocks: Block[]) {
  const candidates = [
    pt(b.x - b.w / 2 - 2, b.z),
    pt(b.x + b.w / 2 + 2, b.z),
    pt(b.x, b.z - b.d / 2 - 2),
    pt(b.x, b.z + b.d / 2 + 2),
  ].sort((a, c) => dist(center(s), a) - dist(center(s), c));
  return candidates.find(
    (p) =>
      free(p, blocks) &&
      dist(path(center(s), p, blocks).at(-1) ?? center(s), p) < 1,
  );
}
export function assignBuilder(g: Battle, s: Squad, id: number) {
  const f = g.base?.facilities[id];
  if (!f || f.team !== s.team || !facilityAlive(g, f) || facilityReady(g, f))
    return "Нет незавершённой постройки";
  const error = builderReason(g, s);
  if (error) return error;
  if (f.builder != null && g.squads[f.builder]?.engineer?.building === id)
    return "На площадке уже есть инженеры";
  const p = workPoint(g, s, g.blocks[f.block], g.blocks);
  if (!p) return "Нет пути к площадке";
  order(s, p, g.blocks);
  s.engineer!.building = id;
  f.builder = s.id;
  return "";
}
export function buildingPlacementReason(
  g: Battle,
  s: Squad,
  kind: FacilityKind,
  p: Point,
) {
  const error =
    builderReason(g, s) ||
    buildingReason(g, s.team, kind) ||
    buildingSiteReason(g, s.team, kind, p);
  if (error) return error;
  const b = shape(g, s.team, kind, p),
    obstacles = inheritWorld(g.blocks, [...g.blocks, b]);
  if (!workPoint(g, s, b, obstacles)) return "Нет пути к площадке";
  return "";
}
export function startBuilding(
  g: Battle,
  s: Squad,
  kind: FacilityKind,
  p: Point,
) {
  const error = buildingPlacementReason(g, s, kind, p);
  if (error) return error;
  const b = shape(g, s.team, kind, p);
  const spec = facilitySpecs[kind],
    f: Facility = {
      id: g.base!.facilities.length,
      team: s.team,
      kind,
      block: g.blocks.length,
      progress: 0,
      queue: null,
      paid: { men: spec.men, ammo: 0, fuel: spec.fuel },
    };
  addMoney(g, s.team, f.paid, -1);
  g.blocks.push(b);
  g.base!.facilities.push(f);
  g.revision++;
  return assignBuilder(g, s, f.id);
}
export function cancelBuilding(g: Battle, t: number, id: number) {
  const f = g.base?.facilities[id];
  if (!f || f.team !== t || !facilityAlive(g, f) || facilityReady(g, f))
    return "Постройку нельзя отменить";
  addMoney(
    g,
    t,
    f.paid,
    Math.max(0, 1 - f.progress / facilitySpecs[f.kind].time),
  );
  f.cancelled = true;
  g.blocks[f.block].hp = 0;
  g.revision++;
  maintainBase(g);
  return "";
}
export function construction(g: Battle, dt: number) {
  if (!g.base || g.winner >= 0) return;
  maintainBase(g);
  for (const f of g.base.facilities) {
    const b = g.blocks[f.block];
    if (!facilityAlive(g, f) || !b.unfinished || f.builder == null) continue;
    const s = g.squads[f.builder];
    if (
      !s?.engineer ||
      s.engineer.building !== f.id ||
      alive(s).length < 2 ||
      s.carrier != null ||
      s.boarding != null ||
      s.house != null ||
      s.engineer.job
    ) {
      if (s?.engineer?.building === f.id) s.engineer.building = undefined;
      f.builder = undefined;
      continue;
    }
    if (s.stress >= 0.65 || alive(s).some((m) => m.hit > 0)) continue;
    const nearby = alive(s).filter((m) => dist(m, b) < 9);
    if (nearby.length < 2) continue;
    for (const m of nearby) m.route = [];
    const spec = facilitySpecs[f.kind],
      before = f.progress;
    f.progress = Math.min(spec.time, f.progress + (dt * nearby.length) / 4);
    b.hp = Math.min(
      spec.hp,
      b.hp + ((f.progress - before) / spec.time) * spec.hp * 0.8,
    );
    if (f.progress >= spec.time) {
      b.unfinished = false;
      s.engineer.building = undefined;
      f.builder = undefined;
      g.revision++;
    }
  }
}
export function enableBase(g: Battle) {
  if (!g.supply || g.tutorial >= 0 || g.base) return;
  // Reserve a small construction yard before any garrison/block indices exist.
  for (let i = g.blocks.length - 1; i >= 0; i--) {
    const b = g.blocks[i];
    if (
      [0, 1].some((t) => {
        const base = basesOf(g.supply)[t],
          sign = t ? -1 : 1;
        return (
          Math.abs(b.x) < 27 &&
          (b.z - base.z) * sign >= -19 &&
          (b.z - base.z) * sign <= 4
        );
      })
    )
      g.blocks.splice(i, 1);
  }
  g.base = { facilities: [] };
  g.score = [300, 300];
  for (const t of [0, 1]) {
    const p = findBuildingSite(g, t, "hq", true);
    if (!p) throw new Error("Нет места для штаба");
    const b = shape(g, t, "hq", p, false);
    g.base.facilities.push({
      id: g.base.facilities.length,
      team: t,
      kind: "hq",
      block: g.blocks.length,
      progress: facilitySpecs.hq.time,
      queue: null,
      paid: { men: 0, ammo: 0, fuel: 0 },
    });
    g.blocks.push(b);
    const base = basesOf(g.supply)[t],
      q = slot(base, g.blocks, g.squads.flatMap(alive), 0.8);
    g.squads.push(recruitEngineer(t, q.x, q.z, g.squads.length, g.armies[t]));
  }
  g.revision++;
}
export function baseAI(g: Battle, t: number) {
  if (!g.base) return;
  let worker = g
    .side(t)
    .find(
      (s) =>
        s.engineer &&
        !s.engineer.job &&
        !s.engineer.work &&
        s.engineer.building == null,
    );
  if (!g.side(t).some((s) => s.engineer)) {
    request(g, t, "engineer");
    return;
  }
  if (!worker || builderReason(g, worker)) return;
  const unfinished = g.base.facilities.find(
    (f) =>
      f.team === t &&
      facilityAlive(g, f) &&
      !facilityReady(g, f) &&
      f.builder == null,
  );
  if (unfinished) {
    assignBuilder(g, worker, unfinished.id);
    return;
  }
  const kind = (["hq", "barracks", "support", "motor"] as const).find(
    (k) =>
      !g.base!.facilities.some(
        (f) => f.team === t && f.kind === k && facilityAlive(g, f),
      ),
  );
  if (!kind || buildingReason(g, t, kind)) return;
  const bank = g.supply!.teams[t];
  if (
    g.side(t).some((s) => s.vehicle && s.men[0].hp < 70) &&
    bank.fuel < facilitySpecs[kind].fuel + costs.repair.fuel
  )
    return;
  const p = findBuildingSite(g, t, kind);
  if (p) startBuilding(g, worker, kind, p);
}
