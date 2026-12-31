import {
  cancelFieldWork,
  fieldWorkStep,
  engineerCombat,
  fieldAI,
  fieldLabel,
} from "./fieldEngineering";
import { facilitySpecs } from "./base";
import type { Army } from "./armies";
import { alive, center, order, recruit, type Squad } from "./units";
import { visible, type Battle } from "./combat";
import { pt, dist, free, water, type Point, type Block } from "./map";
import { worldOf } from "./worlds";
import { costs } from "./supply";
import { hullRadius, dangerRadius } from "./weapons";
import { resetBounds } from "./cohesion";

export const engineerNames = ["Тыловой эшелон", "Пионеры", "Сапёры"];
export const engineerRules = {
  cost: 20,
  seconds: 8,
  reach: 6,
  limit: 6,
  hp: 140,
  repairBonus: 6,
};
type Job = (
  | {
      kind: "sandbags";
      point: Point;
      vertical: boolean;
      progress: number;
      paid: number;
    }
  | { kind: "repair"; target: number }
) & { cancelled?: true };
export type EngineerState = {
  work?: import("./fieldEngineering").Work;
  equipment?: "sweeper" | "flamer";
  specialKind?: "aid" | "volley";
  specialUntil?: number;
  specialTarget?: number;
  nextSpecial?: number;
  nextFlame?: number;
  building?: number;
  job?: Job;
  interruptedUntil?: number;
  nextWork?: number;
  approach?: number;
};
export function recruitEngineer(
  team: number,
  x: number,
  z: number,
  id: number,
  army: Army,
) {
  const s = recruit(team, x, z, id, false, army);
  s.men = s.men.slice(0, 4);
  s.strength = 4;
  s.engineer = {};
  return s;
}
export function cancelEngineering(g: Battle, s: Squad, interrupted = false) {
  cancelFieldWork(g, s);
  const state = s.engineer,
    job = state?.job;
  if (state?.building != null) state.building = undefined;
  if (!state || !job) return;
  if (job.kind === "repair") {
    const target = g.squads[job.target];
    if (target?.vehicle) target.vehicle.repair = false;
  }
  if (job.kind === "sandbags" && g.supply)
    g.supply.teams[s.team].men += job.paid;
  state.job = undefined;
  state.approach = undefined;
  if (interrupted) state.interruptedUntil = g.time + 3;
}
function ready(g: Battle, s: Squad) {
  if (!s.engineer || g.winner >= 0) return "Работа недоступна";
  if (s.carrier != null || s.boarding != null || s.house != null)
    return "Сначала выйдите из дома или БТР";
  if (alive(s).length < 2) return "Нужны два бойца";
  if (
    g.shells.some(
      (f) =>
        f.kind === "barrage" &&
        f.age > 0 &&
        dist(center(s), f.from) < dangerRadius,
    )
  )
    return "Площадка под обстрелом";
  if (s.stress >= 0.65 || alive(s).some((m) => m.hit > 0))
    return "Расчёт под огнём";
  return "";
}
export function sandbagShape(s: Squad, p: Point): Block {
  const c = center(s),
    vertical = Math.abs(p.x - c.x) > Math.abs(p.z - c.z);
  return {
    x: p.x,
    z: p.z,
    w: vertical ? 0.65 : 4,
    d: vertical ? 4 : 0.65,
    hp: engineerRules.hp,
    kind: "wall",
    fieldwork: s.team,
  };
}
function siteReason(g: Battle, s: Squad, b: Block) {
  const world = worldOf(g.blocks);
  if (
    !Number.isFinite(b.x + b.z) ||
    Math.abs(b.x) + b.w / 2 + 0.4 > world.bound ||
    Math.abs(b.z) + b.d / 2 + 0.4 > world.bound
  )
    return "За границей карты";
  if (world.river && Math.abs(b.z) < 4.2 + b.d / 2)
    return "Нельзя строить на переправе";
  if (
    [-1, 0, 1].some((x) =>
      [-1, 0, 1].some((z) =>
        water(b.x + (x * b.w) / 2, b.z + (z * b.d) / 2, 0.3, world),
      ),
    )
  )
    return "Нужна сухая земля";
  if (!visible(b, g.side(s.team), g.blocks)) return "Нужна видимая область";
  if (
    g.blocks.some(
      (o) =>
        o.hp > 0 &&
        Math.abs(b.x - o.x) < (b.w + o.w) / 2 + 0.3 &&
        Math.abs(b.z - o.z) < (b.d + o.d) / 2 + 0.3,
    )
  )
    return "Место занято";
  const friendsAndContacts = [...g.side(s.team), ...g.contacts(s.team)];
  if (
    friendsAndContacts.some((u) =>
      alive(u).some(
        (m) =>
          Math.hypot(
            Math.max(0, Math.abs(m.x - b.x) - b.w / 2),
            Math.max(0, Math.abs(m.z - b.z) - b.d / 2),
          ) < (u.vehicle ? hullRadius(u.vehicle.kind) + 0.3 : 0.45),
      ),
    )
  )
    return "Отойдите от места постройки";
  if (
    g.squads.some(
      (u) =>
        u !== s &&
        u.team === s.team &&
        u.engineer?.job?.kind === "sandbags" &&
        !u.engineer.job.cancelled &&
        Math.abs(u.engineer.job.point.x - b.x) < 4.5 &&
        Math.abs(u.engineer.job.point.z - b.z) < 4.5,
    )
  )
    return "Рядом уже идёт постройка";
  return "";
}
export function buildStatus(g: Battle, s: Squad, p: Point) {
  const error = ready(g, s);
  if (error) return error;
  if (!g.supply) return "Нужно снабжение";
  if (s.engineer!.job || s.engineer!.work)
    return "Сначала отмените текущую работу";
  if (!Number.isFinite(p.x + p.z)) return "За границей карты";
  if (alive(s).filter((m) => dist(m, p) <= engineerRules.reach).length < 2)
    return "Подведите двух бойцов ближе: 6 м";
  const count =
    g.blocks.filter((b) => b.fieldwork === s.team).length +
    g.squads.filter(
      (u) =>
        u.team === s.team &&
        u.engineer?.job?.kind === "sandbags" &&
        !u.engineer.job.cancelled,
    ).length;
  if (count >= engineerRules.limit) return "Лимит укреплений: 6 за бой";
  if (g.supply!.teams[s.team].men < engineerRules.cost)
    return "Не хватает резервов";
  return siteReason(g, s, sandbagShape(s, p));
}
function hold(s: Squad) {
  if (s.engineer?.building != null) s.engineer.building = undefined;
  resetBounds(s);
  s.target = -1;
  s.marchContact = undefined;
  alive(s).forEach((m) => (m.route = []));
  s.goal = center(s);
}
export function startSandbags(g: Battle, s: Squad, p: Point) {
  const error = buildStatus(g, s, p);
  if (error) return error;
  const shape = sandbagShape(s, p);
  hold(s);
  g.supply!.teams[s.team].men -= engineerRules.cost;
  s.engineer!.approach = undefined;
  s.engineer!.interruptedUntil = undefined;
  s.engineer!.job = {
    kind: "sandbags",
    point: pt(p.x, p.z),
    vertical: shape.d > shape.w,
    progress: 0,
    paid: engineerRules.cost,
  };
  return "";
}
function repairReason(g: Battle, s: Squad, target: Squad) {
  if (!target.vehicle || target.team !== s.team || !alive(target).length)
    return "Нужна своя повреждённая машина";
  if (target.men[0].hp >= 100) return "Ремонт не требуется";
  if (target.men[0].hit > 0) return "Машина под огнём";
  if (target.men[0].route.length || Math.abs(target.vehicle.speed) > 0.1)
    return "Сначала остановите машину";
  if (
    alive(s).filter((m) => dist(m, target.men[0]) <= engineerRules.reach)
      .length < 2
  )
    return "Подведите двух бойцов ближе: 6 м";
  if (
    g.squads.some(
      (u) =>
        u !== s &&
        u.engineer?.job?.kind === "repair" &&
        u.engineer.job.target === target.id &&
        !u.engineer.job.cancelled,
    )
  )
    return "У машины уже есть расчёт";
  return "";
}
export function startEngineeringRepair(g: Battle, s: Squad, target: Squad) {
  const error =
    ready(g, s) ||
    (s.engineer!.job || s.engineer!.work || s.engineer!.building != null
      ? "Сначала отмените текущую работу"
      : "") ||
    repairReason(g, s, target);
  if (error) return error;
  if (!target.vehicle!.repair) {
    if (g.supply) {
      if (g.supply.teams[s.team].fuel < costs.repair.fuel) return "Не хватает топлива";
      g.supply.teams[s.team].fuel -= costs.repair.fuel;
    }
    target.vehicle!.repair = true;
    target.men[0].route = [];
    target.marchContact = undefined;
  }
  hold(s);
  s.engineer!.approach = undefined;
  s.engineer!.interruptedUntil = undefined;
  s.engineer!.job = { kind: "repair", target: target.id };
  return "";
}
export function engineering(g: Battle, dt: number) {
  fieldWorkStep(g, dt);
  engineerCombat(g, dt);
  const assisted = new Set<number>();
  for (const s of g.squads) {
    const state = s.engineer,
      job = state?.job;
    if (!state || !job) continue;
    if (
      job.cancelled ||
      ready(g, s) ||
      alive(s).some((m) => m.route.length || m.walk > 0.2)
    ) {
      cancelEngineering(g, s, true);
      continue;
    }
    for (const m of alive(s)) m.reload = (g.time * 2 + m.fireteam * 0.4) % 2.6;
    if (job.kind === "sandbags") {
      const b: Block = {
        ...job.point,
        w: job.vertical ? 0.65 : 4,
        d: job.vertical ? 4 : 0.65,
        hp: engineerRules.hp,
        kind: "wall",
        fieldwork: s.team,
      };
      if (
        alive(s).filter((m) => dist(m, job.point) <= engineerRules.reach)
          .length < 2 ||
        siteReason(g, s, b)
      ) {
        cancelEngineering(g, s, true);
        continue;
      }
      job.progress += (dt * alive(s).length) / 4;
      if (job.progress >= engineerRules.seconds) {
        g.blocks.push(b);
        g.revision++;
        state.job = undefined;
      }
    } else {
      const target = g.squads[job.target];
      if (
        !target ||
        !target.vehicle?.repair ||
        repairReason(g, s, target) ||
        target.men[0].hit > 0 ||
        assisted.has(target.id)
      ) {
        cancelEngineering(g, s, target?.men[0].hp !== 100);
        continue;
      }
      assisted.add(target.id);
      target.men[0].hp = Math.min(
        100,
        target.men[0].hp + dt * engineerRules.repairBonus,
      );
      if (target.men[0].hp >= 100) {
        target.vehicle.engine =
          target.vehicle.tracks =
          target.vehicle.gun =
          target.vehicle.repair =
            false;
        state.job = undefined;
      }
    }
  }
}
export function engineerLabel(g: Battle, s: Squad) {
  const state = s.engineer!;
  const building =
    state.building == null ? undefined : g.base?.facilities[state.building];
  if (building && g.blocks[building.block]?.hp > 0)
    return `Стройка ${Math.floor((building.progress / facilitySpecs[building.kind].time) * 100)}%`;
  if (state.work)
    return (
      fieldLabel(state.work.kind) +
      " " +
      Math.floor(Math.min(1, state.work.progress / state.work.seconds) * 100) +
      "%"
    );
  if (state.job?.kind === "sandbags")
    return `Мешки ${Math.floor(Math.min(1, state.job.progress / engineerRules.seconds) * 100)}%`;
  if (state.job?.kind === "repair") return "Ремонт техники";
  if ((state.interruptedUntil ?? 0) > g.time) return "Работа прервана";
  return alive(s).length < 2 ? "Нужны два бойца" : "Готов к работе";
}
export function engineerAI(g: Battle, s: Squad, contacts = g.contacts(s.team)) {
  const state = s.engineer!;
  if (
    state.job?.kind === "repair" &&
    !g.squads[state.job.target]?.vehicle?.repair
  )
    cancelEngineering(g, s);
  if (state.job || state.work || state.building != null) return true;
  if (fieldAI(g, s, contacts)) return true;
  if (ready(g, s) || contacts.some((u) => dist(center(u), center(s)) < 14)) {
    state.approach = undefined;
    return false;
  }
  const damaged = g
    .side(s.team)
    .filter((u) => u.vehicle && u.men[0].hp < 95 && !u.men[0].route.length)
    .sort((a, b) => dist(center(s), a.men[0]) - dist(center(s), b.men[0]))[0];
  if (damaged && dist(center(s), damaged.men[0]) < 30) {
    if (!startEngineeringRepair(g, s, damaged)) return true;
    const p = pt(damaged.men[0].x + 4.5, damaged.men[0].z);
    if (
      dist(center(s), damaged.men[0]) > engineerRules.reach &&
      free(p, g.blocks)
    ) {
      if (!alive(s).some((m) => m.route.length) || dist(s.goal, p) > 2)
        order(s, p, g.blocks);
      state.approach = damaged.id;
      return true;
    }
  }
  state.approach = undefined;
  if ((state.nextWork ?? 0) > g.time) return false;
  state.nextWork = g.time + 5;
  if (
    g.supply?.nodes.some(
      (n) => n.owner === s.team && !n.contested && dist(center(s), n) < 3.5,
    )
  ) {
    const c = center(s),
      p = pt(c.x, c.z + (s.team ? 1 : -1) * 4.5);
    if (!startSandbags(g, s, p)) return true;
  }
  return false;
}

export function repairCrew(g: Battle, target: Squad) {
  return g
    .side(target.team)
    .filter(
      (s) =>
        s.engineer &&
        !s.engineer.job &&
        !s.engineer.work &&
        s.engineer.building == null &&
        !ready(g, s) &&
        alive(s).filter((m) => dist(m, target.men[0]) <= engineerRules.reach)
          .length >= 2,
    )
    .sort(
      (a, b) =>
        dist(center(a), center(target)) - dist(center(b), center(target)),
    )[0];
}
