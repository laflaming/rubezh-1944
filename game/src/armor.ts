import { recordScoutTurn } from "./scoutSteering";
import { atGunSpecs } from "./atGun";
import {
  advanceDriveRoute,
  driveSpeed,
  straightDriveDistance,
  distanceToDriveSegment,
  driveCorridor,
} from "./vehicleSteering";
import { traffic, cancelYield, type YieldState } from "./traffic";
import { armyOf, type Army } from "./armies";
import { engageArmor } from "./engagement";
import { inheritWorld, worldOf } from "./worlds";
import { canCrush, vehicleObstacles, vehiclePath } from "./mobility";
import { exposure, muzzleHeight, shotOrigin } from "./posture";
import { avoidFriendlyFire } from "./tactics";
import { blast, impactPoint } from "./destruction";
import { type Point, pt, dist, free, clear, inside, type Block } from "./map";
import {
  penetrationSpread,
  hullRadius,
  battery,
  spec,
  ordnance,
  type Chassis,
  automaticWeapon,
} from "./weapons";
import { type Squad, type Man, recruit, alive, center, order } from "./units";
import { cover, type Battle } from "./combat";
export type Vehicle = {
  coverMove?: {
    point: Point;
    block: number;
    until: number;
    service?: true;
    serviceAfter?: number;
  };
  coverAfter?: number;
  traffic?: YieldState;
  trafficDelay?: number;
  recovery?: Point;
  kind?: Chassis;
  passenger?: number;
  riders?: number;
  aim?: Point;
  facing?: number;
  speed: number;
  turret: number;
  reverse: boolean;
  engine: boolean;
  tracks: boolean;
  gun: boolean;
  recoil: number;
  repair: boolean;
  blocked: number;
};
export const radius = 1.64;
export function tank(
  team: number,
  id: number,
  x: number,
  z: number,
  kind: Chassis = "armor",
  army: Army = team as Army,
) {
  const s = recruit(team, x, z, id, false, army);
  s.men = [{ ...s.men[0], x, z }];
  s.vehicle = {
    kind,
    speed: 0,
    turret: s.men[0].angle,
    reverse: false,
    engine: false,
    gun: false,
    tracks: false,
    recoil: 0,
    repair: false,
    blocked: 0,
  };
  return s;
}
export function wrap(a: number) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}
function approach(value: number, desired: number, step: number) {
  return value + Math.max(-step, Math.min(step, desired - value));
}
export function faceHull(s: Squad, point: Point) {
  const v = s.vehicle,
    m = s.men[0];
  if (!v || m.hp <= 0 || dist(m, point) < 0.75) return false;
  s.marchContact = undefined;
  cancelYield(s);
  v.coverMove = undefined;
  m.route = [];
  s.goal = pt(m.x, m.z);
  s.target = -1;
  v.aim = undefined;
  v.reverse = v.repair = false;
  v.facing = Math.atan2(point.x - m.x, point.z - m.z);
  return true;
}
export function drive(s: Squad, blocks: Block[], squads: Squad[], dt: number) {
  const v = s.vehicle!,
    m = s.men[0],
    cfg = spec(armyOf(s), v.kind),
    previousAngle = m.angle,
    animateSteering = v.kind === "scout" && armyOf(s) === 2;
  v.recoil = Math.max(0, v.recoil - dt * 1.6);
  m.hit = Math.max(0, m.hit - dt);
  m.cool -= dt;
  if (v.repair && m.hit <= 0 && Math.abs(v.speed) < 0.05) {
    m.hp = Math.min(100, m.hp + dt * 4);
    if (m.hp >= 100) v.tracks = v.engine = v.gun = v.repair = false;
  }
  const wait = traffic(s, squads, blocks, dt);
  const obstacles = vehicleObstacles(blocks, v.kind);
  const radius = hullRadius(v.kind);
  let q = advanceDriveRoute(
      m,
      m.route,
      v.speed,
      obstacles,
      radius - 0.12,
      (from, to) =>
        squads.some(
          (n) =>
            n !== s &&
            n.vehicle &&
            distanceToDriveSegment(n.men[0], from, to) <
              radius + hullRadius(n.vehicle.kind) + 0.16,
        ),
    ),
    speed = 0;
  if (!q && v.facing != null && !v.repair && Math.abs(v.speed) < 0.05) {
    m.angle = approach(
      m.angle,
      m.angle + wrap(v.facing - m.angle),
      cfg.turn * dt * (v.tracks ? 0.42 : 1),
    );
  }
  if (v.facing != null && Math.abs(wrap(v.facing - m.angle)) < 1e-6)
    v.facing = undefined;
  if (q && !wait) {
    const desired =
      Math.atan2(q.x - m.x, q.z - m.z) + (v.reverse ? Math.PI : 0);
    const delta = wrap(desired - m.angle);
    m.angle = approach(
      m.angle,
      m.angle + delta,
      cfg.turn * dt * (v.tracks ? 0.42 : 1),
    );
    const limit =
      cfg.speed *
      (v.engine ? 0.43 : 1) *
      (v.tracks ? 0.52 : 1) *
      (v.reverse ? 0.53 : 1);
    speed =
      driveSpeed(
        limit,
        cfg.turn * (v.tracks ? 0.42 : 1),
        delta,
        dist(m, q),
        straightDriveDistance(m, m.route),
      ) * (v.reverse ? -1 : 1);
  }
  if (armyOf(s) === 2 && v.kind === "destroyer")
    v.turret =
      m.angle + Math.max(-0.14, Math.min(0.14, wrap(v.turret - m.angle)));
  v.speed = approach(
    v.speed,
    speed,
    dt * (Math.abs(speed) > Math.abs(v.speed) ? 2.2 : 6),
  );
  const travel =
    Math.sign(v.speed) *
    Math.min(Math.abs(v.speed * dt), q ? dist(m, q) : Infinity);
  const p = pt(
    m.x + Math.sin(m.angle) * travel,
    m.z + Math.cos(m.angle) * travel,
  );
  const obstacle = squads.find(
    (n) =>
      n !== s &&
      n.vehicle &&
      dist(n.men[0], p) < radius + hullRadius(n.vehicle.kind) + 0.12 &&
      dist(n.men[0], p) < dist(n.men[0], m),
  );
  m.walk = 0;
  if (!driveCorridor(m, p, obstacles, radius - 0.12) || obstacle) {
    v.speed = 0;
    if (animateSteering) recordScoutTurn(v, 0, 0);
    if (++v.blocked >= 6 && !s.marchContact) {
      const detour = obstacle
        ? inheritWorld(blocks, [
            ...blocks,
            {
              ...pt(obstacle.men[0].x, obstacle.men[0].z),
              w: 2 * (hullRadius(obstacle.vehicle!.kind) + 0.24),
              d: 2 * (hullRadius(obstacle.vehicle!.kind) + 0.24),
              kind: "hull",
              hp: 1,
            },
          ])
        : blocks;
      if (obstacle) v.recovery = { ...s.goal };
      m.route = vehiclePath(
        m,
        v.traffic?.phase === "back" ? v.traffic.bay : s.goal,
        detour,
        v.kind,
        radius,
      );
      v.blocked = 0;
    }
    return [];
  }
  v.blocked = 0;
  const crushed: Block[] = [];
  if (Math.abs(travel) > 0.0001)
    for (const b of blocks)
      if (b.hp > 0 && canCrush(v.kind, b) && inside(p, b, radius - 0.12)) {
        b.hp = 0;
        crushed.push(b);
      }
  Object.assign(m, p);
  m.walk = Math.abs(v.speed);
  m.phase += travel;
  if (animateSteering) recordScoutTurn(v, m.angle - previousAngle, travel);
  return crushed;
}
export function armorSide(m: Man, source: Point) {
  const cos = Math.cos(Math.atan2(source.x - m.x, source.z - m.z) - m.angle);
  return cos > 0.64 ? 0 : cos < -0.64 ? 2 : 1;
}
export function penetrate(
  target: Squad,
  source: Point,
  power: number,
  damage: number,
  random: () => number,
) {
  const m = target.men[0],
    v = target.vehicle!;
  const armor = spec(armyOf(target), v.kind).armor[armorSide(m, source)];
  if (
    power * (penetrationSpread.min + random() * penetrationSpread.width) <
    armor
  )
    return false;
  m.hp = Math.max(0, m.hp - damage);
  m.hit = 0.45;
  v.repair = false;
  let fault = random();
  if (fault < 0.14) v.engine = true;
  else if (fault < 0.28) v.tracks = true;
  else if (fault < 0.42) v.gun = true;
  if (!m.hp) {
    v.speed = 0;
    m.route = [];
  }
  return true;
}
export type Shell = {
  army?: Army;
  kind?: Chassis | "barrage" | "mortar" | "atGun";
  from: Point;
  to: Point;
  team: number;
  age: number;
  duration: number;
};
const flightTime = (distance: number) => Math.max(0.1, distance / 55);
// Intercept at constant velocity. Iteration includes the minimum flight time.
export function intercept(origin: Point, target: Man, reverse = false) {
  const speed = target.walk * (reverse ? -1 : 1);
  const vx = Math.sin(target.angle) * speed,
    vz = Math.cos(target.angle) * speed;
  let aim: Point = target;
  for (let i = 0; i < 3; i++) {
    const t = flightTime(dist(origin, aim));
    aim = pt(target.x + vx * t, target.z + vz * t);
  }
  return aim;
}
export function fire(g: Battle, s: Squad, dt: number) {
  const v = s.vehicle!,
    m = s.men[0],
    cfg = spec(armyOf(s), v.kind);
  if (v.repair) return;
  const automatic = automaticWeapon(armyOf(s), v.kind),
    casemate = armyOf(s) === 2 && v.kind === "destroyer";
  let victim: Man | undefined, unit: Squad | undefined;
  let best = Infinity,
    enemy: Point | undefined;
  for (const f of g.side(1 - s.team))
    for (const n of alive(f)) {
      if (automatic && f.vehicle) continue;
      const d = dist(m, n),
        cost = d - (f.vehicle ? 18 : 0) - (f.id === s.target ? 40 : 0);
      if (d < cfg.range && cost < best && clear(m, n, g.blocks)) {
        best = cost;
        enemy = n;
        victim = n;
        unit = f;
      }
    }
  if (v.aim) enemy = v.aim;
  else if (victim && !automatic && victim.walk > 0.1)
    enemy = intercept(m, victim, (unit?.vehicle?.speed ?? 0) < 0);
  if (!enemy) return;
  const desired = Math.atan2(enemy.x - m.x, enemy.z - m.z);
  if (casemate) {
    if (!m.route.length && (v.aim || s.target >= 0) && v.facing == null)
      v.facing = desired;
    v.turret =
      m.angle + Math.max(-0.14, Math.min(0.14, wrap(v.turret - m.angle)));
  }
  const delta = wrap(desired - v.turret);
  v.turret = approach(
    v.turret,
    v.turret + delta,
    cfg.slew * dt * (v.gun ? 0.36 : 1),
  );
  if (casemate)
    v.turret =
      m.angle + Math.max(-0.14, Math.min(0.14, wrap(v.turret - m.angle)));
  if (
    Math.abs(casemate ? wrap(desired - v.turret) : delta) > 0.07 ||
    m.cool > 0
  )
    return;
  if (automatic && unit && victim) {
    const protection = cover(victim, m, g.blocks);
    const hit =
      g.random() <
      (m.walk > 0.2 ? 0.24 : 0.51) * (1 - protection) * exposure(victim);
    victim.alert = 3.5;
    unit.stress = Math.min(1, unit.stress + 0.14 * (1 - protection));
    if (hit) {
      victim.hp -= cfg.damage;
      victim.hit = 0.16;
    }
    g.shots.push({
      from: pt(m.x, m.z),
      to: pt(victim.x, victim.z),
      muzzle: 1.98,
      chest: muzzleHeight(victim) - 0.1,
      age: 0,
      hit,
    });
    m.cool = cfg.delay * (v.gun ? 1.7 : 1);
    return;
  }
  const spread = (0.012 + m.walk * 0.012) * dist(m, enemy);
  let to = pt(
    enemy.x + spread * (g.random() * 2 - 1),
    enemy.z + spread * (g.random() * 2 - 1),
  );
  if (!v.aim && avoidFriendlyFire(g, s, to)) return;
  if (v.aim) {
    if (m.walk > 0.1) return;
    to = v.aim;
    v.aim = undefined;
  }
  to = impactPoint(m, to, g.blocks);
  v.recoil = 0.37;
  m.cool = cfg.delay * (v.gun ? 1.7 : 1);
  g.shells.push({
    from: pt(m.x, m.z),
    to,
    age: 0,
    kind: v.kind,
    duration: flightTime(dist(m, to)),
    team: s.team,
    army: armyOf(s),
  });
  g.shots.push({ from: pt(m.x, m.z), to, hit: false, age: 0, kind: "cannon" });
}
export function resolve(g: Battle, shell: Shell) {
  const { from, to, team } = shell,
    indirect = shell.kind === "barrage" || shell.kind === "mortar",
    payload = ordnance[shell.kind ?? "armor"],
    cfg =
      shell.kind === "atGun"
        ? atGunSpecs[shell.army ?? g.armies[team]]
        : spec(
            shell.army ?? g.armies[team],
            indirect ? undefined : (shell.kind as Chassis | undefined),
          );
  let bounce = false;
  for (let s of g.squads)
    for (let m of alive(s)) {
      const d = dist(m, to);
      if (s.vehicle) {
        if (
          indirect &&
          d < (shell.kind === "mortar" ? 2 : battery.armorRadius)
        ) {
          m.hp = Math.max(
            0,
            m.hp -
              Math.round(
                shell.kind === "mortar"
                  ? 6 * (1 - d / 2)
                  : battery.armorDamage * (1 - d / battery.armorRadius),
              ),
          );
          m.hit = 0.45;
          s.vehicle.repair = false;
          if (shell.kind !== "mortar" && d < battery.trackRadius)
            s.vehicle.tracks = true;
          if (!m.hp) {
            m.route = [];
            s.vehicle.speed = 0;
          }
        } else if (!indirect && d < hullRadius(s.vehicle.kind) + 0.04)
          bounce = !penetrate(s, from, cfg.penetration, cfg.damage, g.random);
      } else if (d < payload.splash && clear(to, m, g.blocks)) {
        m.hp -= (1 - d / payload.splash) * payload.damage;
        m.hit = 0.18;
        s.stress = Math.min(1, s.stress + 0.17);
      }
    }
  const before = g.revision;
  blast(g, to, payload.blast);
  g.shots.push({
    breakage: g.revision !== before,
    from: to,
    to: from,
    kind: bounce ? "bounce" : "impact",
    age: 0,
    hit: !bounce,
  });
}
export function armorAI(g: Battle, s: Squad) {
  const v = s.vehicle!,
    m = s.men[0],
    sign = s.team ? -1 : 1;
  const threats = g.side(1 - s.team).filter((f) => g.seen(f, s.team));
  const retreat = g.level > 0 && m.hp < 35 && g.side(s.team).length > 1;
  if (engageArmor(g, s, threats)) return;
  const point = retreat
    ? pt(0, sign * (worldOf(g.blocks).hub + 3))
    : pt(0, sign * (g.side(s.team).length === 1 || g.time > 42 ? 1 : 7));
  if (retreat && dist(m, point) < 3) {
    v.repair = true;
    m.route = [];
    return;
  }
  if (dist(s.goal, point) > 1.2) {
    order(s, point, g.blocks);
    v.reverse = retreat;
  }
  s.target = threats.find((f) => f.vehicle)?.id ?? -1;
}
