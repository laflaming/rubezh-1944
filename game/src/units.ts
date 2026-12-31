import { cancelYield } from "./traffic";
import { atGunRules, gunRoute } from "./atGun";
import { driveCorridor } from "./vehicleSteering";
import { inheritWorld } from "./worlds";
import type { Army } from "./armies";
import { vehiclePath } from "./mobility";
import { pack } from "./support";
import { resetBounds, rotateTeams } from "./cohesion";
import { leave } from "./garrison";
import { posture } from "./posture";
import { type Vehicle, drive } from "./armor";
import {
  type Point,
  pt,
  dist,
  slot,
  path,
  free,
  type Block,
  type Reservation,
  occupied,
} from "./map";
import { hullRadius, rifles } from "./weapons";
export function recruit(
  team: number,
  x: number,
  z: number,
  id: number,
  mg = false,
  army: Army = team as Army,
) {
  return {
    salvaged: undefined as boolean | undefined,
    team,
    army,
    carrier: undefined as number | undefined,
    boarding: undefined as number | undefined,
    deadline: 0,
    vehicle: undefined as Vehicle | undefined,
    mortar: undefined as import("./mortar").MortarState | undefined,
    atGun: undefined as import("./atGun").AtGunState | undefined,
    engineer: undefined as import("./engineer").EngineerState | undefined,
    id,
    goal: pt(x, z),
    target: -1,
    marchContact: undefined as
      import("./marchContact").MarchContact | undefined,
    nextMarchFire: 0,
    nextAntiTank: undefined as number | undefined,
    forceMarch: false,
    stress: 0,
    stance: 0,
    house: undefined as number | undefined,
    inside: false,
    entry: 1,
    xp: 0,
    morale: 1,
    mg,
    axis: team ? 0 : Math.PI,
    gunner: 0,
    retrieval: undefined as import("./retrieve").Retrieval | undefined,
    setup: 0,
    belt: 24,
    beltTime: 0,
    burst: 0,
    strength: mg ? 3 : 5,
    byRush: false,
    bounding: false,
    wave: 0,
    leg: 0,
    patrol: 0,
    holdUntil: 0,
    regroupUntil: 0,
    fordAvoid: undefined as import("./relief").FordTask | undefined,
    fordTask: undefined as import("./relief").FordTask | undefined,
    nextHold: 0,
    men: Array.from({ length: mg ? 3 : 5 }, (_, i) => ({
      x: x + (team ? -1 : 1) * ((i % 3) - 1) * 1.35,
      z: z + (team ? -1 : 1) * (i >= 3 ? 1.32 : 0),
      hp: 100,
      arrivedAt: -1,
      covering: false,
      fireteam: i % 2,
      port: undefined as
        { index: number; sign: number; floor: number } | undefined,
      alert: 0,
      pose: 0,
      fatigue: 0,
      angle: team ? 0 : Math.PI,
      phase: i * 1.7,
      walk: 0,
      route: [] as Point[],
      detour: undefined as Point | undefined,
      cool: i * 0.17,
      ammo: rifles[army].mag,
      hit: 0,
      reload: 0,
      kick: 0,
    })),
  };
}
export type Squad = ReturnType<typeof recruit>;
export type Man = Squad["men"][number];
export const alive = (s: Squad) =>
  s.carrier != null ? [] : s.men.filter((m) => m.hp > 0);
export function center(s: Squad) {
  let a = alive(s);
  return a.length
    ? a.reduce(
        (p, m) => pt(p.x + m.x / a.length, p.z + m.z / a.length),
        pt(0, 0),
      )
    : s.goal;
}
export function order(
  s: Squad,
  p: Point,
  blocks: Block[],
  bounds = false,
  reserved: Reservation[] = [],
) {
  if (s.carrier != null) return;
  if (s.engineer) {
    if (s.engineer.building != null) s.engineer.building = undefined;
    if (s.engineer.job) s.engineer.job.cancelled = true;
    if (s.engineer.work) s.engineer.work.cancelled = true;
    s.engineer.approach = undefined;
  }
  if (s.mortar) {
    s.mortar.aim = undefined;
    s.mortar.setup = 0;
    bounds = false;
  }
  if (s.atGun) {
    s.atGun.setup = 0;
    bounds = false;
    const m = alive(s)[0];
    if (m && dist(m, p) > 0.25) s.axis = Math.atan2(p.x - m.x, p.z - m.z);
  }
  s.marchContact = undefined;
  s.nextMarchFire = 0;
  s.forceMarch = false;
  p = pt(p.x, p.z);
  if (s.mg) {
    pack(s);
    const c = center(s);
    if (dist(c, p) > 0.25) s.axis = Math.atan2(p.x - c.x, p.z - c.z);
  }
  leave(s, blocks, p);
  resetBounds(s);
  s.bounding = bounds && !s.vehicle && alive(s).length > 1;
  s.boarding = undefined;
  s.goal = p;
  s.target = -1;
  if (s.vehicle) {
    cancelYield(s);
    s.vehicle.coverMove = undefined;
    s.vehicle.aim = undefined;
    s.vehicle.facing = undefined;
    s.vehicle.reverse = s.vehicle.repair = false;
    s.men[0].route = vehiclePath(
      s.men[0],
      p,
      blocks,
      s.vehicle.kind,
      hullRadius(s.vehicle.kind),
    );
    return;
  }
  if (s.atGun) {
    const crew = alive(s),
      m = crew[0];
    if (!m) return;
    m.route = gunRoute(m, p, blocks);
    for (const [i, n] of crew.entries()) {
      if (!i) continue;
      const dest = pt(
        p.x + (i === 1 ? -0.8 : 0.8),
        p.z + (s.team ? -1 : 1) * 1.2,
      );
      n.route = m.route.length ? path(n, dest, blocks) : [];
    }
    return;
  }
  for (const { m, dest } of formation(s, p, blocks, reserved))
    m.route = path(m, dest, blocks);
}
export function formation(
  s: Squad,
  p: Point,
  blocks: Block[],
  reserved: Reservation[] = [],
) {
  const wall = blocks.find(
    (b) => b.hp > 0 && b.kind == "wall" && dist(p, b) < 3.8,
  );
  const from = center(s);
  return alive(s).map((m, i) => {
    let dest = pt(
      p.x + (s.team ? -1 : 1) * ((i % 3) - 1) * 1.3,
      p.z +
        (s.team ? -1 : 1) * Math.floor(i / 3) * (s.stance === 2 ? 2.45 : 1.45),
    );
    if (wall) {
      const t = i - (s.mg ? 1 : 2),
        horizontal = wall.w > wall.d;
      const sign =
        (horizontal ? from.z - wall.z : from.x - wall.x) > 0 ? 1 : -1;
      dest = horizontal
        ? pt(wall.x + t, wall.z + sign)
        : pt(wall.x + sign, wall.z + t);
      // Prefer another rank on the approach side over a slot beyond the wall.
      for (let rank = 0; rank < 6; rank++) {
        if (!occupied(dest, reserved)) break;
        dest = horizontal
          ? pt(dest.x, dest.z + sign)
          : pt(dest.x + sign, dest.z);
      }
    }
    dest = slot(dest, blocks, reserved);
    reserved.push(dest);
    return { m, dest };
  });
}
export function march(squads: Squad[], blocks: Block[], dt: number) {
  const crushed: Block[] = [];
  for (const s of squads)
    if (s.vehicle && alive(s).length)
      crushed.push(...drive(s, blocks, squads, dt));
  for (const s of squads) if (s.bounding) rotateTeams(s, dt);
  const hulls = squads.filter((s) => s.vehicle).map((s) => s.men[0]);
  let all = squads.filter((s) => !s.vehicle).flatMap(alive);
  for (let s of squads)
    for (let m of alive(s)) {
      if (s.vehicle) continue;
      const gunLeader = !!s.atGun && m === alive(s)[0];
      const clearance = gunLeader ? atGunRules.radius : 0.24;
      posture(m, s, blocks, dt);
      if (s.inside || m.covering) continue;
      if (m.route.length && m.pose > 1) {
        m.walk = 0;
        continue;
      }
      for (const hull of hulls) {
        const d = dist(m, hull);
        if (d < 1.72) {
          let dir = Math.atan2(m.x - hull.x, m.z - hull.z);
          let next = pt(m.x + Math.sin(dir) * 0.24, m.z + Math.cos(dir) * 0.24);
          if (
            free(next, blocks, gunLeader ? clearance : 0.22) &&
            (!gunLeader || driveCorridor(m, next, blocks, clearance))
          )
            Object.assign(m, next);
        }
      }
      while (
        m.route.length &&
        dist(m, m.route[0]) <
          (gunLeader ? 0.05 : m.route.length > 1 ? 0.34 : 0.13)
      )
        m.route.shift();
      // Reroute around stationary hulls when the next waypoint is occupied.
      const waypoint = m.route[0];
      if (
        waypoint &&
        m.detour !== waypoint &&
        hulls.some(
          (h) =>
            h.walk < 0.1 &&
            dist(h, waypoint) < 1.76 + (gunLeader ? atGunRules.radius : 0),
        )
      ) {
        const obstacles = hulls
          .filter((h) => h.walk < 0.1)
          .map((h) => ({
            x: h.x,
            z: h.z,
            kind: "hull",
            hp: 1,
            w: 2.96,
            d: 2.96,
          }));
        const destination = m.route.at(-1)!,
          alternate = path(
            m,
            destination,
            inheritWorld(blocks, [...blocks, ...obstacles]),
            gunLeader ? atGunRules.radius : 0.32,
          );
        // A turning vehicle is a temporary obstacle, not a new order. The path
        // finder may snap a blocked destination elsewhere: reject that route.
        if (alternate.length && dist(alternate.at(-1)!, destination) < 0.01)
          m.route = alternate;
        m.detour = m.route[0];
      }
      const p = m.route[0];
      m.walk = 0;
      if (!p) continue;
      const d = dist(m, p);
      let vx = (p.x - m.x) / d,
        vz = (p.z - m.z) / d;
      for (let n of all)
        if (n !== m) {
          let r = dist(m, n);
          if (r < 0.82 && r > 0.001) {
            vx += ((m.x - n.x) * (0.82 - r) * 1.7) / r;
            vz += ((m.z - n.z) * (0.82 - r) * 1.7) / r;
          }
        }
      const advance = (vx * (p.x - m.x) + vz * (p.z - m.z)) / d;
      if (advance < 0.48) {
        vx += ((0.48 - advance) * (p.x - m.x)) / d + ((p.z - m.z) * 0.35) / d;
        vz += ((0.48 - advance) * (p.z - m.z)) / d - ((p.x - m.x) * 0.35) / d;
      }
      let speed =
        (2.85 + 0.14 * Math.cos(m.phase)) *
        (1 - 0.72 * s.stress) *
        (1 - 0.21 * m.fatigue) *
        (s.atGun ? atGunRules.speed * (alive(s).length < 2 ? 0.5 : 1) : 1) *
        (s.bounding ? 1.19 : s.stance ? 0.78 : 1);
      let next = pt(m.x + vx * speed * dt, m.z + vz * speed * dt);
      if (!free(next, blocks, clearance) || dist(next, p) >= d) {
        next = pt(
          m.x + ((p.x - m.x) / d) * Math.min(speed * dt, d),
          m.z + ((p.z - m.z) / d) * Math.min(speed * dt, d),
        );
      }
      if (
        gunLeader &&
        (!driveCorridor(m, next, blocks, clearance) ||
          hulls.some((h) => dist(next, h) < 1.72 + clearance))
      ) {
        m.walk = 0;
        continue;
      }
      if (!free(next, blocks, gunLeader ? clearance : 0.21)) {
        m.route = path(
          m,
          m.route.at(-1) ?? s.goal,
          blocks,
          gunLeader ? clearance : 0.32,
        );
        continue;
      }
      m.walk = dist(m, next) / dt;
      m.phase += m.walk * dt * 4.1;
      m.angle = Math.atan2(vx, vz);
      Object.assign(m, next);
    }
  return crushed;
}
