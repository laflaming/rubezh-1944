import type { Battle } from "./combat";
import { armyOf } from "./armies";
import { alive, order, type Squad, type Man } from "./units";
import { pt, dist, clear, type Point } from "./map";
import { armorSide, wrap } from "./armor";
import { resetBounds } from "./cohesion";
import { face, operatorOf, supportGun, withinArc } from "./support";
import {
  automaticWeapon,
  dangerRadius,
  rifles,
  rocketRange,
  rocketPower,
  penetrationSpread,
  spec,
} from "./weapons";
import { avoidFriendlyFire } from "./tactics";

export type MarchContact = {
  goal: Point;
  bounds: boolean;
  rush: boolean;
  reverse: boolean;
  target: number;
  until: number;
  lastSeen: number;
  checkAfter: number;
};
function casemate(s: Squad) {
  return armyOf(s) === 2 && s.vehicle?.kind === "destroyer";
}
function contact(g: Battle, s: Squad, ready: boolean) {
  const men = alive(s),
    operator = s.mg && men.length >= 2 ? operatorOf(s) : undefined;
  let best: { unit: Squad; point: Man } | undefined,
    cost = Infinity;
  for (const f of g.side(1 - s.team))
    for (const n of alive(f))
      for (const m of men) {
        if (ready && m.cool > 0.2) continue;
        const automatic = m === operator,
          range = s.vehicle
            ? spec(armyOf(s), s.vehicle.kind).range
            : automatic
              ? supportGun.range
              : rifles[armyOf(s)].range,
          d = dist(m, n);
        if (
          s.vehicle &&
          f.vehicle &&
          automaticWeapon(armyOf(s), s.vehicle.kind)
        )
          continue;
        if (
          d >= range ||
          (f.vehicle &&
            !s.vehicle &&
            (s.mg ||
              m !== men[0] ||
              d > rocketRange ||
              spec(armyOf(f), f.vehicle.kind).armor[armorSide(n, m)] >
                rocketPower *
                  (penetrationSpread.min + penetrationSpread.width)))
        )
          continue;
        const score =
          d -
          (f.id === s.target ? (s.vehicle ? 40 : 35) : 0) -
          (s.vehicle && f.vehicle ? 18 : 0);
        if (score >= cost || !clear(m, n, g.blocks)) continue;
        if (
          s.vehicle &&
          !automaticWeapon(armyOf(s), s.vehicle.kind) &&
          avoidFriendlyFire(g, s, n)
        )
          continue;
        cost = score;
        best = { unit: f, point: n };
      }
  return best;
}
function needsAimPause(s: Squad, foe: { unit: Squad; point: Man }) {
  const v = s.vehicle!,
    m = s.men[0],
    n = foe.point,
    cfg = spec(armyOf(s), v.kind);
  if (casemate(s)) return true;
  const delta = Math.abs(wrap(Math.atan2(n.x - m.x, n.z - m.z) - v.turret));
  if (delta < 0.12) return false;
  const time = delta / (cfg.slew * (v.gun ? 0.36 : 1)),
    enemySpeed = foe.unit.vehicle?.speed ?? n.walk;
  const x =
    n.x +
    Math.sin(n.angle) * enemySpeed * time -
    (m.x + Math.sin(m.angle) * v.speed * time);
  const z =
    n.z +
    Math.cos(n.angle) * enemySpeed * time -
    (m.z + Math.cos(m.angle) * v.speed * time);
  return (
    Math.hypot(x, z) > cfg.range ||
    Math.abs(wrap(Math.atan2(x, z) - v.turret)) > delta * 1.45 + 0.03
  );
}
function resume(g: Battle, s: Squad, delay: number) {
  const plan = s.marchContact;
  if (!plan) return;
  order(s, plan.goal, g.blocks, plan.bounds);
  s.byRush = plan.rush;
  if (s.vehicle) s.vehicle.reverse = plan.reverse;
  s.target = plan.target;
  s.nextMarchFire = g.time + delay;
}
// Movement orders retain their destination during a short, visible contact.
// Turreted vehicles keep firing on the move when the turret can track.
// A passing contact or fixed SU-85 gun can require a short aiming stop.
// Boarding, retreat and repairs take priority.
export function marchContacts(g: Battle) {
  if (g.tutorial >= 0 && g.tutorial < 3) return;
  for (const s of g.squads) {
    if (s.engineer?.job) {
      s.marchContact = undefined;
      continue;
    }
    if (s.atGun) {
      s.marchContact = undefined;
      continue;
    }
    if (s.mortar) {
      s.marchContact = undefined;
      continue;
    }
    if (s.bounding) continue;
    let plan = s.marchContact;
    const men = alive(s),
      v = s.vehicle;
    if (!men.length) {
      s.marchContact = undefined;
      continue;
    }
    if (plan && dist(s.goal, plan.goal) > 0.1) {
      s.marchContact = undefined;
      continue;
    }
    if (
      s.forceMarch ||
      s.carrier != null ||
      s.boarding != null ||
      s.house != null ||
      s.retrieval ||
      v?.repair ||
      v?.aim
    ) {
      s.marchContact = undefined;
      continue;
    }
    const withdrawing =
      g.shells.some(
        (f) =>
          f.kind === "barrage" &&
          f.age > 0 &&
          men.some(
            (m) =>
              dist(m, f.from) < dangerRadius + (v?.passenger != null ? 6.5 : 0),
          ),
      ) ||
      g.time < s.regroupUntil ||
      s.stress > 0.75 ||
      s.morale < 0.35 ||
      !!v?.coverMove ||
      (!!v && men[0].hp < 35);
    if (withdrawing) {
      if (plan) resume(g, s, 0.5);
      continue;
    }

    if (
      v &&
      (v.traffic || g.squads.some((u) => u.vehicle?.traffic?.other === s.id))
    ) {
      s.marchContact = undefined;
      s.nextMarchFire = g.time + 0.5;
      continue;
    }
    if (plan)
      for (const m of men) {
        m.route = [];
        m.walk = 0;
      }
    if (
      !plan &&
      (!men.some((m) => m.route.length) || g.time < (s.nextMarchFire ?? 0))
    )
      continue;
    if (plan && g.time >= plan.until) {
      resume(g, s, 0.75);
      continue;
    }
    if (plan && g.time < plan.checkAfter) continue;
    const foe = contact(g, s, !plan);
    if (!foe) {
      if (plan) {
        plan.checkAfter = g.time + 0.2;
        if (g.time - plan.lastSeen >= 0.35) resume(g, s, 0.15);
      } else s.nextMarchFire = g.time + 0.2;
      continue;
    }
    if (!plan) {
      if (v && !needsAimPause(s, foe)) {
        s.nextMarchFire = g.time + 0.2;
        continue;
      }
      const ready = men.some((m) => m.cool <= 0.2);
      if (!ready) {
        s.nextMarchFire = g.time + 0.2;
        continue;
      }
      plan = {
        goal: { ...s.goal },
        bounds: s.bounding,
        rush: s.byRush,
        reverse: v?.reverse ?? false,
        target: s.target,
        until: g.time + 8,
        lastSeen: g.time,
        checkAfter: g.time + 0.2,
      };
      resetBounds(s);
      for (const m of men) {
        m.route = [];
        m.walk = 0;
      }
      s.marchContact = plan;
    }
    plan.lastSeen = g.time;
    plan.checkAfter = g.time + 0.2;
    s.target = foe.unit.id;
    if (v && casemate(s))
      v.facing = Math.atan2(foe.point.x - men[0].x, foe.point.z - men[0].z);
    else if (!v && s.mg) {
      const gunner = operatorOf(s);
      if (gunner && !withinArc(s.axis, gunner, foe.point)) face(s, foe.point);
    }
  }
}
