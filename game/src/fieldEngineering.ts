import type { Battle } from "./combat";
import { visible } from "./combat";
import { alive, center, order, type Squad } from "./units";
import {
  pt,
  dist,
  free,
  path,
  clear,
  water,
  type Point,
  type Block,
} from "./map";
import { worldOf } from "./worlds";
import { blast, stage } from "./destruction";
import { connected, population, popCap } from "./supply";
import { rank } from "./cohesion";
export type FieldKind =
  | "wire"
  | "tankTrap"
  | "position"
  | "bunker"
  | "cacheAmmo"
  | "cacheFuel"
  | "mine"
  | "atMine"
  | "demo";
export type FieldTarget =
  "cut" | "disarm" | "repairBuilding" | "salvage" | "recrew";
export type Work = {
  cancelled?: boolean;
  kind: FieldKind | FieldTarget;
  point: Point;
  target?: number;
  progress: number;
  men: number;
  ammo: number;
  seconds: number;
};
export type Device = Point & {
  id: number;
  team: number;
  kind: "mine" | "atMine" | "demo";
  active: boolean;
  armedAt: number;
  revealed: number;
};
export type FieldState = {
  devices: Device[];
  smoke: (Point & { until: number; radius: number })[];
};
export const fieldSpecs: Record<
  FieldKind,
  {
    label: string;
    men: number;
    ammo: number;
    seconds: number;
    w: number;
    d: number;
    hp: number;
  }
> = {
  wire: {
    label: "Колючая проволока",
    men: 0,
    ammo: 0,
    seconds: 7,
    w: 5,
    d: 0.4,
    hp: 65,
  },
  tankTrap: {
    label: "Противотанковые ежи",
    men: 0,
    ammo: 0,
    seconds: 9,
    w: 3,
    d: 1.2,
    hp: 250,
  },
  position: {
    label: "Огневая позиция",
    men: 125,
    ammo: 0,
    seconds: 16,
    w: 4,
    d: 3,
    hp: 400,
  },
  bunker: {
    label: "Бункер",
    men: 150,
    ammo: 0,
    seconds: 20,
    w: 4,
    d: 3,
    hp: 500,
  },
  cacheAmmo: {
    label: "Склад боеприпасов",
    men: 200,
    ammo: 0,
    seconds: 20,
    w: 2,
    d: 2,
    hp: 350,
  },
  cacheFuel: {
    label: "Топливный склад",
    men: 200,
    ammo: 0,
    seconds: 20,
    w: 2,
    d: 2,
    hp: 350,
  },
  mine: {
    label: "Противопехотная мина",
    men: 0,
    ammo: 30,
    seconds: 8,
    w: 1,
    d: 1,
    hp: 1,
  },
  atMine: {
    label: "Противотанковая мина",
    men: 0,
    ammo: 50,
    seconds: 8,
    w: 1,
    d: 1,
    hp: 1,
  },
  demo: {
    label: "Подрывной заряд",
    men: 0,
    ammo: 60,
    seconds: 10,
    w: 1,
    d: 1,
    hp: 1,
  },
};
const state = (g: Battle) =>
  (g.fieldEngineering ??= { devices: [], smoke: [] });
export const fieldLabel = (k: Work["kind"]) =>
  k in fieldSpecs
    ? fieldSpecs[k as FieldKind].label
    : {
        cut: "Кусачки",
        disarm: "Разминирование",
        repairBuilding: "Ремонт здания",
        salvage: "Сбор обломков",
        recrew: "Занять орудие",
      }[k as FieldTarget];
const buildingMax = (b: Block) =>
  b.maxHp ??
  (b.facility
    ? { hq: 700, barracks: 450, support: 500, motor: 650 }[b.facility]
    : b.fieldwork != null
      ? 140
      : b.kind === "house"
        ? 300
        : 140);
function available(g: Battle, s: Squad) {
  if (!s.engineer || alive(s).length < 2 || g.winner >= 0)
    return "Нужны два инженера";
  if (s.house != null || s.carrier != null || s.boarding != null)
    return "Сначала выйдите из дома или БТР";
  if (s.stress >= 0.65 || alive(s).some((m) => m.hit > 0))
    return "Расчёт под огнём";
  if (s.engineer.job || s.engineer.work || s.engineer.building != null)
    return "Инженеры заняты";
  return "";
}
export function fieldAllowed(s: Squad, k: FieldKind) {
  if (k === "position" || k === "tankTrap") return s.army === 0;
  if (k === "bunker") return s.army === 1;
  if (k === "demo") return s.army === 2;
  return true;
}
function site(g: Battle, s: Squad, k: FieldKind, p: Point) {
  const cfg = fieldSpecs[k],
    w = worldOf(g.blocks);
  if (
    !Number.isFinite(p.x + p.z) ||
    Math.max(Math.abs(p.x) + cfg.w / 2, Math.abs(p.z) + cfg.d / 2) > w.bound
  )
    return "За границей карты";
  if (w.river && Math.abs(p.z) < 4.5 + cfg.d / 2)
    return "Не перекрывайте переправу";
  if (
    !free(p, g.blocks, Math.max(cfg.w, cfg.d) / 2 + 0.4) ||
    water(p.x, p.z, 1, w)
  )
    return "Нужна свободная сухая земля";
  if (!visible(p, g.side(s.team), g.blocks)) return "Нужна видимая область";
  if (g.supply?.nodes.some((n) => dist(n, p) < 4) && !k.startsWith("cache"))
    return "Не перекрывайте флаг";
  if (
    g.squads.some((u) =>
      alive(u).some((m) => dist(m, p) < Math.max(cfg.w, cfg.d) / 2 + 0.6),
    )
  )
    return "Отведите подразделение от площадки";
  if (
    g.squads.some((u) => u.engineer?.work && dist(u.engineer.work.point, p) < 4)
  )
    return "Рядом уже идут работы";
  if (k.startsWith("cache")) {
    const n = g.supply?.nodes.findIndex(
      (n) => dist(n, p) < 9 && n.owner === s.team && !n.contested,
    );
    if (n == null || n < 0 || !connected(g.supply!, s.team, n))
      return "Нужен свой связанный сектор: до 9 м";
    if (
      g.blocks.some(
        (b) =>
          b.hp > 0 &&
          b.fieldType?.startsWith("cache") &&
          dist(b, g.supply!.nodes[n]) < 10,
      )
    )
      return "У сектора уже есть склад";
  }
  return "";
}
function approachPoint(g: Battle, s: Squad, p: Point, r = 4) {
  if (alive(s).filter((m) => dist(m, p) < 6).length >= 2) {
    return center(s);
  }
  const options = [
    pt(p.x + r, p.z),
    pt(p.x - r, p.z),
    pt(p.x, p.z + r),
    pt(p.x, p.z - r),
  ].sort((a, b) => dist(center(s), a) - dist(center(s), b));
  const dest = options.find(
    (q) =>
      free(q, g.blocks, 0.6) &&
      dist(path(center(s), q, g.blocks).at(-1) ?? center(s), q) < 1.2,
  );
  return dest;
}
function approach(g: Battle, s: Squad, p: Point, r = 4) {
  const dest = approachPoint(g, s, p, r);
  if (!dest) return false;
  if (alive(s).filter((m) => dist(m, p) < 6).length >= 2)
    for (const m of alive(s)) m.route = [];
  else order(s, dest, g.blocks);
  return true;
}
export function fieldWorkReason(g: Battle, s: Squad, k: FieldKind, p: Point) {
  const error = available(g, s);
  if (error) return error;
  if (!g.supply) return "Нужно снабжение";
  if (!fieldAllowed(s, k)) return "Другая специализация армии";
  if (
    g.blocks.filter((b) => b.fieldOwner === s.team).length +
      (g.fieldEngineering?.devices ?? []).filter((d) => d.team === s.team)
        .length +
      g.squads.filter(
        (u) =>
          u.team === s.team &&
          u.engineer?.work &&
          u.engineer.work.kind in fieldSpecs,
      ).length >=
    64
  )
    return "Лимит полевых работ: 64 за бой";
  const reason = site(g, s, k, p);
  if (reason) return reason;
  const c = fieldSpecs[k],
    bank = g.supply.teams[s.team];
  const ammo = k === "atMine" && s.army === 0 ? 10 : c.ammo;
  if (bank.men < c.men || bank.ammo < ammo) return "Не хватает ресурсов";
  if (!approachPoint(g, s, p, Math.max(c.w, c.d) / 2 + 1.5))
    return "Нет пути к площадке";
  return "";
}
export function startFieldWork(g: Battle, s: Squad, k: FieldKind, p: Point) {
  const reason = fieldWorkReason(g, s, k, p);
  if (reason) return reason;
  const c = fieldSpecs[k],
    bank = g.supply!.teams[s.team];
  const ammo = k === "atMine" && s.army === 0 ? 10 : c.ammo;
  approach(g, s, p, Math.max(c.w, c.d) / 2 + 1.5);
  bank.men -= c.men;
  bank.ammo -= ammo;
  s.engineer!.work = {
    kind: k,
    point: pt(p.x, p.z),
    progress: 0,
    men: c.men,
    ammo,
    seconds: c.seconds,
  };
  return "";
}
export function cancelFieldWork(g: Battle, s: Squad) {
  const job = s.engineer?.work;
  if (!job) return;
  if (g.supply) {
    g.supply.teams[s.team].men += job.men;
    g.supply.teams[s.team].ammo += job.ammo;
  }
  s.engineer!.work = undefined;
}
export function startFieldTarget(
  g: Battle,
  s: Squad,
  k: FieldTarget,
  id: number,
) {
  const error = available(g, s);
  if (error) return error;
  let p: Point | undefined;
  if (k === "disarm") {
    const d = state(g).devices[id];
    if (!d?.active || d.team === s.team || !(d.revealed & (1 << s.team)))
      return "Нужна обнаруженная вражеская мина";
    if (s.engineer!.equipment !== "sweeper") return "Нужен миноискатель";
    p = d;
  } else if (k === "salvage" || k === "recrew") {
    const u = g.squads[id];
    if (!u || alive(u).length) return "Нужен брошенный объект";
    if (k === "salvage" ? !u.vehicle : !u.atGun && !u.mortar && !u.mg)
      return "Неподходящая цель";
    if (u.salvaged) return "Объект уже разобран";
    if (
      k === "recrew" &&
      population(g, s.team) + 4 - (alive(s).length === 2 ? 4 : 0) > popCap
    )
      return "Лимит армии";
    p = u.men[0];
  } else {
    const b = g.blocks[id];
    if (
      !b ||
      b.hp <= 0 ||
      (k !== "repairBuilding" && !visible(b, g.side(s.team), g.blocks))
    )
      return "Нужен видимый объект";
    if (k === "cut" && b.kind !== "fence")
      return "Укажите проволоку или ограду";
    if (k === "cut" && s.engineer!.equipment !== "sweeper")
      return "Нужен комплект разминирования";
    if (
      k === "repairBuilding" &&
      (b.fieldOwner ?? b.owner ?? b.fieldwork) !== s.team
    )
      return "Нужно своё здание или укрепление";
    if (k === "repairBuilding" && b.unfinished)
      return "Сначала завершите строительство";
    if (k === "repairBuilding" && b.hp >= buildingMax(b))
      return "Ремонт не требуется";
    p = b;
  }
  if (k !== "repairBuilding" && !visible(p, g.side(s.team), g.blocks))
    return "Нужна видимая цель";
  if (
    g.squads.some(
      (u) => u.engineer?.work?.kind === k && u.engineer.work.target === id,
    )
  )
    return "У цели уже работают инженеры";
  if (!approach(g, s, p)) return "Нет пути к объекту";
  s.engineer!.work = {
    kind: k,
    target: id,
    point: pt(p.x, p.z),
    progress: 0,
    men: 0,
    ammo: 0,
    seconds:
      k === "cut" ? 4 : k === "repairBuilding" ? 1 : k === "recrew" ? 5 : 6,
  };
  return "";
}
function explode(g: Battle, d: Device) {
  d.active = false;
  blast(g, d, d.kind === "demo" ? 450 : 80);
  for (const s of g.squads)
    for (const m of alive(s)) {
      const radius = d.kind === "demo" ? 5 : 3;
      const distance = dist(m, d);
      if (distance >= radius) continue;
      const power =
        d.kind === "demo"
          ? 130
          : s.vehicle
            ? d.kind === "atMine"
              ? g.armies[d.team] === 0
                ? 28
                : 85
              : 15
            : 70;
      m.hp = Math.max(0, m.hp - power * (1 - distance / radius));
      m.hit = 0.5;
      s.stress = Math.min(1, s.stress + 0.6);
      if (s.vehicle && d.kind === "atMine") s.vehicle.tracks = true;
    }
  g.shots.push({
    from: pt(d.x, d.z),
    to: pt(d.x + 0.1, d.z + 0.1),
    hit: true,
    age: 0,
    kind: "cannon",
  });
}
export function detonate(g: Battle, t: number) {
  if (g.winner >= 0) return "Бой завершён";
  const charges = state(g).devices.filter(
    (d) => d.team === t && d.kind === "demo" && d.active && d.armedAt <= g.time,
  );
  if (!charges.length) return "Нет готовых зарядов";
  for (const d of charges) explode(g, d);
  return "";
}
export function upgradeEngineer(g: Battle, s: Squad, e: "sweeper" | "flamer") {
  const reason = available(g, s);
  if (reason) return reason;
  if (!g.supply) return "Нужно снабжение";
  if (s.engineer!.equipment) return "Комплект уже установлен";
  if (e === "flamer" && s.army === 0)
    return "Огнемёт доступен немецким и советским инженерам";
  const price = e === "sweeper" ? 30 : 60;
  if (g.supply.teams[s.team].ammo < price) return "Не хватает боеприпасов";
  g.supply.teams[s.team].ammo -= price;
  s.engineer!.equipment = e;
  return "";
}
export function engineerSpecial(
  g: Battle,
  s: Squad,
  k: "smoke" | "volley" | "aid",
  p: Point,
  target?: number,
) {
  const error = available(g, s);
  if (error) return error;
  if (
    !g.supply ||
    !Number.isFinite(p.x + p.z) ||
    dist(center(s), p) > 25 ||
    !visible(p, g.side(s.team), g.blocks)
  )
    return "Нужна видимая цель до 25 м";
  if ((s.engineer!.nextSpecial ?? 0) > g.time)
    return "Способность восстанавливается";
  if (k === "aid" ? s.army !== 1 || rank(s) < 1 : s.army !== 0)
    return k === "aid"
      ? "Нужны пионеры с первым рангом"
      : "Способность тылового эшелона США";
  const u = target == null ? undefined : g.squads[target];
  if (
    k !== "smoke" &&
    (!u ||
      !alive(u).length ||
      u.vehicle ||
      (k === "aid" ? u.team !== s.team : u.team === s.team))
  )
    return "Выберите подходящий пехотный отряд";
  const price = k === "smoke" ? 15 : k === "volley" ? 20 : 10;
  if (g.supply.teams[s.team].ammo < price) return "Не хватает боеприпасов";
  g.supply.teams[s.team].ammo -= price;
  s.engineer!.nextSpecial = g.time + 30;
  if (k === "smoke") {
    state(g).smoke.push({ ...pt(p.x, p.z), radius: 5, until: g.time + 18 });
    g.revision++;
  } else {
    s.engineer!.specialUntil = g.time + (k === "aid" ? 10 : 15);
    s.engineer!.specialTarget = u!.id;
    s.engineer!.specialKind = k;
  }
  return "";
}
export function fieldWorkStep(g: Battle, dt: number) {
  if (g.supply)
    g.supply.forward = g.blocks
      .filter((b) => b.hp > 0 && b.upgrade === "reinforce")
      .map((b) => ({ ...pt(b.x, b.z), team: b.fieldOwner! }));
  for (const s of g.squads) {
    const j = s.engineer?.work;
    if (!j) continue;
    if (
      j.cancelled ||
      alive(s).length < 2 ||
      s.house != null ||
      s.carrier != null ||
      s.boarding != null ||
      s.stress >= 0.65 ||
      alive(s).some((m) => m.hit > 0) ||
      s.engineer!.job ||
      s.engineer!.building != null
    ) {
      cancelFieldWork(g, s);
      continue;
    }
    const nearby = alive(s).filter((m) => dist(m, j.point) < 6);
    if (nearby.length < 2) {
      if (!alive(s).some((m) => m.route.length)) cancelFieldWork(g, s);
      continue;
    }
    for (const m of nearby) {
      m.route = [];
      m.reload = (g.time * 2 + m.fireteam * 0.4) % 2.6;
    }
    if (j.kind === "repairBuilding") {
      const b = g.blocks[j.target!];
      if (
        !b ||
        b.hp <= 0 ||
        (b.fieldOwner ?? b.owner ?? b.fieldwork) !== s.team
      ) {
        cancelFieldWork(g, s);
        continue;
      }
      const before = stage(b);
      b.hp = Math.min(buildingMax(b), b.hp + dt * nearby.length * 8);
      if (stage(b) !== before) g.revision++;
      if (b.hp >= buildingMax(b)) s.engineer!.work = undefined;
      continue;
    }
    j.progress += (dt * nearby.length) / 4;
    if (j.progress < j.seconds) continue;
    if (j.kind in fieldSpecs) {
      const k = j.kind as FieldKind,
        c = fieldSpecs[k];
      if (k === "mine" || k === "atMine" || k === "demo") {
        const devices = state(g).devices;
        devices.push({
          ...j.point,
          id: devices.length,
          team: s.team,
          kind: k,
          active: true,
          armedAt: g.time + 2,
          revealed: 1 << s.team,
        });
      } else {
        // Recheck the footprint at completion; neither units nor overlapping construction are displaced.
        const work = s.engineer!.work;
        s.engineer!.work = undefined;
        const error = site(g, s, k, j.point);
        s.engineer!.work = work;
        if (error) {
          cancelFieldWork(g, s);
          continue;
        }
        g.blocks.push({
          ...j.point,
          w: c.w,
          d: c.d,
          hp: c.hp,
          maxHp: c.hp,
          kind:
            k === "wire"
              ? "fence"
              : k === "bunker" || k === "position"
                ? "house"
                : "wall",
          fieldOwner: s.team,
          fieldType: k,
        });
        g.revision++;
      }
    } else if (j.kind === "disarm") {
      const d = state(g).devices[j.target!];
      if (d?.active) d.active = false;
    } else if (j.kind === "cut") {
      const b = g.blocks[j.target!];
      if (b?.kind === "fence") {
        b.hp = 0;
        g.revision++;
      }
    } else if (j.kind === "salvage") {
      const u = g.squads[j.target!];
      if (u?.vehicle && !alive(u).length && !u.salvaged) {
        u.salvaged = true;
        if (g.supply) {
          g.supply.teams[s.team].men += 30;
          g.supply.teams[s.team].fuel += 5;
        }
      }
    } else if (j.kind === "recrew") {
      const u = g.squads[j.target!];
      if (u && !alive(u).length && !u.salvaged && alive(s).length >= 2) {
        const crew = alive(s).slice(0, 2);
        for (let i = 0; i < 2; i++) {
          const m = crew[i];
          const dest = u.men[i];
          Object.assign(dest, m, {
            x: j.point.x + i * 0.4,
            z: j.point.z,
            route: [],
            port: undefined,
          });
          m.hp = 0;
        }
        u.team = s.team;
        u.army = s.army;
        u.strength = 2;
        u.gunner = 0;
        u.target = -1;
        u.house = undefined;
        u.inside = false;
        u.setup = 0;
        u.goal = center(u);
        u.belt = 0;
        u.retrieval = undefined;
        if (u.atGun) u.atGun.setup = 0;
        if (u.mortar) {
          u.mortar.setup = 0;
          u.mortar.aim = undefined;
        }
        s.strength = alive(s).length;
      }
    }
    s.engineer!.work = undefined;
  }
  const f = g.fieldEngineering;
  if (!f) return;
  const before = f.smoke.length;
  f.smoke = f.smoke.filter((c) => c.until > g.time);
  if (f.smoke.length !== before) g.revision++;
  bindSmoke(g.blocks, f.smoke);
  for (const d of f.devices) {
    if (!d.active) continue;
    for (const t of [0, 1])
      if (
        g
          .side(t)
          .some(
            (s) =>
              s.engineer?.equipment === "sweeper" &&
              s.carrier == null &&
              s.house == null &&
              alive(s).some((m) => dist(m, d) < 10) &&
              clear(center(s), d, g.blocks),
          )
      )
        d.revealed |= 1 << t;
    if (d.kind === "demo" || d.armedAt > g.time) continue;
    const guarded = g
      .side(1 - d.team)
      .some(
        (s) =>
          s.engineer?.equipment === "sweeper" &&
          s.carrier == null &&
          s.house == null &&
          alive(s).some((m) => dist(m, d) < 5),
      );
    if (
      !guarded &&
      g
        .side(1 - d.team)
        .some(
          (s) =>
            (d.kind !== "atMine" || s.vehicle) &&
            s.carrier == null &&
            alive(s).some((m) => dist(m, d) < (s.vehicle ? 2 : 0.9)),
        )
    )
      explode(g, d);
  }
}
const smokeMaps = new WeakMap<Block[], FieldState["smoke"]>();
export function bindSmoke(blocks: Block[], smoke: FieldState["smoke"]) {
  smokeMaps.set(blocks, smoke);
}
export const smokeFor = (blocks: Block[]) => smokeMaps.get(blocks) ?? [];
export function obscured(a: Point, b: Point, blocks: Block[]) {
  if (dist(a, b) < 2.5) return false;
  return smokeFor(blocks).some((c) => {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      t = Math.max(
        0,
        Math.min(
          1,
          ((c.x - a.x) * dx + (c.z - a.z) * dz) / (dx * dx + dz * dz),
        ),
      );
    return Math.hypot(a.x + t * dx - c.x, a.z + t * dz - c.z) < c.radius;
  });
}
export function engineerCombat(g: Battle, dt: number) {
  for (const s of g.side(0).concat(g.side(1))) {
    const e = s.engineer;
    if (
      !e ||
      s.carrier != null ||
      s.house != null ||
      e.job ||
      e.work ||
      e.building != null
    )
      continue;
    if (
      e.specialTarget != null &&
      (e.specialUntil ?? 0) > g.time &&
      s.stress < 0.65
    ) {
      const u = g.squads[e.specialTarget];
      if (
        u &&
        alive(u).length &&
        dist(center(s), center(u)) < 25 &&
        visible(center(u), g.side(s.team), g.blocks)
      ) {
        if (e.specialKind === "aid")
          for (const m of alive(u)) m.hp = Math.min(100, m.hp + dt * 3);
        else if (clear(center(s), center(u), g.blocks))
          u.stress = Math.min(1, u.stress + dt * 0.16);
      }
    }
    if (
      e.equipment !== "flamer" ||
      (e.nextFlame ?? 0) > g.time ||
      s.stress >= 0.65 ||
      !g.supply ||
      g.supply.teams[s.team].ammo < 1
    )
      continue;
    const enemy = g
      .contacts(s.team)
      .find((u) => !u.vehicle && dist(center(u), center(s)) < 9);
    if (!enemy) continue;
    e.nextFlame = g.time + 1;
    g.supply.teams[s.team].ammo--;
    for (const u of g.side(1 - s.team))
      for (const m of alive(u))
        if (
          dist(m, center(enemy)) < 3 &&
          dist(m, center(s)) < 10 &&
          visible(m, g.side(s.team), g.blocks)
        ) {
          m.hp = Math.max(0, m.hp - 25);
          m.hit = 0.3;
          u.stress = Math.min(1, u.stress + 0.16);
        }
    g.shots.push({
      from: pt(center(s).x, center(s).z),
      to: center(enemy),
      hit: true,
      age: 0,
      kind: "flame",
    });
  }
  for (const b of g.blocks)
    if (b.hp > 0 && b.fieldType && b.upgrade) {
      const t = b.fieldOwner!;
      const muzzle = pt(b.x, b.z + (t ? 1 : -1) * (b.d / 2 + 0.25));
      if (b.upgrade === "medical")
        for (const s of g.side(t))
          if (!s.vehicle && dist(center(s), b) < 8)
            for (const m of alive(s)) m.hp = Math.min(100, m.hp + dt * 2);
      if (
        b.upgrade === "mg" &&
        (b.nextShot ?? 0) <= g.time &&
        g.supply &&
        g.supply.teams[t].ammo >= 1
      ) {
        const u = g
          .contacts(t)
          .find(
            (u) =>
              !u.vehicle &&
              dist(center(u), b) < 25 &&
              clear(muzzle, center(u), g.blocks),
          );
        if (u) {
          b.nextShot = g.time + 0.4;
          g.supply.teams[t].ammo--;
          const m = alive(g.squads[u.id])[0];
          m.hp = Math.max(0, m.hp - 8);
          g.squads[u.id].stress = Math.min(1, g.squads[u.id].stress + 0.12);
          g.shots.push({ from: muzzle, to: pt(m.x, m.z), hit: true, age: 0 });
        }
      }
    }
}
export function upgradeFieldBuilding(
  g: Battle,
  t: number,
  id: number,
  upgrade: "mg" | "medical" | "reinforce",
) {
  const b = g.blocks[id];
  if (
    !b ||
    b.hp <= 0 ||
    b.fieldOwner !== t ||
    !["bunker", "position"].includes(b.fieldType ?? "")
  )
    return "Нужна своя огневая позиция или бункер";
  if (b.upgrade) return "Улучшение уже установлено";
  if (b.fieldType === "position" && upgrade !== "mg")
    return "Это улучшение бункера";
  if (!g.supply || g.supply.teams[t].ammo < 60) return "Нужно 60 боеприпасов";
  g.supply.teams[t].ammo -= 60;
  b.upgrade = upgrade;
  g.revision++;
  return "";
}
export function fieldIncome(g: Battle, t: number) {
  let ammo = 0,
    fuel = 0;
  for (const b of g.blocks)
    if (b.hp > 0 && b.fieldOwner === t && b.fieldType?.startsWith("cache")) {
      const n = g.supply!.nodes.findIndex(
        (n) => dist(n, b) < 10 && n.owner === t && !n.contested,
      );
      if (n >= 0 && connected(g.supply!, t, n)) {
        if (b.fieldType === "cacheAmmo") ammo += 5 / 60;
        else fuel += 3 / 60;
      }
    }
  return { ammo, fuel };
}
export function fieldAI(g: Battle, s: Squad, contacts: Squad[]) {
  if (
    !s.engineer ||
    !g.supply ||
    s.engineer?.job ||
    s.engineer?.work ||
    s.engineer?.building != null
  )
    return false;
  if (!s.engineer!.equipment && g.supply.teams[s.team].ammo >= 90)
    upgradeEngineer(g, s, "sweeper");
  const d = g.fieldEngineering?.devices.find(
    (d) =>
      d.active &&
      d.team !== s.team &&
      d.revealed & (1 << s.team) &&
      dist(center(s), d) < 12,
  );
  if (d && !startFieldTarget(g, s, "disarm", d.id)) return true;
  const b = g.blocks.findIndex(
    (b) =>
      b.hp > 0 &&
      b.hp < (b.maxHp ?? 0) &&
      (b.fieldOwner ?? b.owner ?? b.fieldwork) === s.team &&
      !b.unfinished &&
      dist(center(s), b) < 12,
  );
  if (
    b >= 0 &&
    !contacts.length &&
    !startFieldTarget(g, s, "repairBuilding", b)
  )
    return true;
  return false;
}
