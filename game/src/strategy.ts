import { repairCrew } from "./engineer";
import { baseAI } from "./base";
import { recoverCoveredArmor } from "./coverRecovery";
import { mortarAI, mortarRules } from "./mortar";
import { atGunAI, atGunRules } from "./atGun";
import { engineerAI } from "./engineer";
import { guardResource } from "./resourceGuard";
import { decisionContacts } from "./decisionContacts";
import { worldOf, type World } from "./worlds";
import { armyOf } from "./armies";
import { engageArmor } from "./engagement";
import { defender, rememberFord } from "./fordMemory";
import { relief } from "./relief";
import { opening, openingGoal } from "./opening";
import { escapeBarrage, warnedZones } from "./barrageEscape";
import { operatorOf, face, withinArc } from "./support";
import { resetBounds } from "./cohesion";
import { defendHouse } from "./garrison";
import { pickup, drop } from "./transport";
import {
  rocketRange,
  spec,
  reinforcement,
  dangerRadius,
  hullRadius,
} from "./weapons";
import { vehiclePath } from "./mobility";
import { react, guardFord } from "./tactics";
import type { Battle } from "./combat";
import { clear, dist, pt, type Point } from "./map";
import { alive, center, order, type Squad } from "./units";
import {
  costs,
  basesOf,
  request,
  supplied,
  connected,
  resourceOf,
  type Supply,
} from "./supply";
function damagedSystems(s: Squad) {
  const v = s.vehicle;
  return s.men[0].hp < 100 && !!v && (v.engine || v.tracks || v.gun);
}
function deliverySector(
  map: Supply,
  links: NonNullable<World["links"]>,
  team: number,
  index: number,
) {
  const node = map.nodes[index];
  return (
    index >= 2 &&
    node.z * (team ? -1 : 1) > 0 &&
    node.owner !== team &&
    !node.contested &&
    links.some(
      ([a, b]) =>
        (a === index && connected(map, team, b)) ||
        (b === index && connected(map, team, a)),
    )
  );
}

function deliveryPoint(node: { x: number; z: number }, sign: number) {
  return pt(node.x, node.z + sign * 1.1);
}

function delivery(g: Battle, car: Squad, reserved: Point[]) {
  const map = g.supply!,
    team = car.team,
    sign = team ? -1 : 1;
  const { links } = worldOf(g.blocks);
  const c = center(car);
  if (!links)
    return pt(
      map.nodes[2].owner !== team ? map.nodes[2].x : map.nodes[4].x,
      sign * 5,
    );
  const candidates = map.nodes
    .filter((_, index) => deliverySector(map, links, team, index))
    .sort((a, b) => dist(c, a) - dist(c, b));
  for (const node of candidates) {
    const point = deliveryPoint(node, sign);
    if (reserved.some((goal) => dist(goal, point) < 0.01)) continue;
    const route = vehiclePath(
      c,
      point,
      g.blocks,
      "carrier",
      hullRadius("carrier"),
    );
    if (route.length && dist(route.at(-1)!, point) < 1.5) return point;
  }
}
export function strategy(g: Battle, t: number) {
  baseAI(g, t);
  for (const s of g.side(t)) if (s.engineer) engineerAI(g, s, g.contacts(t));
  const map = g.supply!,
    bank = map.teams[t],
    own = g.side(t),
    sign = t ? -1 : 1;
  const contacts = decisionContacts(g, t);
  opening(g, t);
  const tanks = own.filter((s) => s.vehicle);
  const inf = own.filter((s) => !s.vehicle && !s.mortar && !s.atGun);
  const fireReserve =
    (own.some((s) => s.mortar) ? mortarRules.ammo * 3 : 0) +
    (own.some((s) => s.atGun) ? atGunRules.ammo * 3 : 0);
  if (
    g.level > 0 &&
    bank.ammo >= costs.barrage.ammo + fireReserve &&
    (bank.nextBarrage ?? 0) <= g.time
  ) {
    const enemies = contacts.flatMap(alive),
      friends = own.flatMap(alive);
    const target = enemies
      .filter(
        (m) =>
          m.walk < 0.35 &&
          !friends.some((f) => dist(m, f) < dangerRadius + 0.2),
      )
      .map((m) => ({
        m,
        count: enemies.filter((e) => dist(m, e) < 4 && e.walk < 0.35).length,
      }))
      .sort((a, b) => b.count - a.count)[0];
    if (target && target.count >= 4)
      request(g, t, "barrage", undefined, target.m);
  }
  if (!bank.queue) {
    if (
      g.level > 0 &&
      tanks.length === 1 &&
      inf.length >= 2 &&
      bank.produced === 0
    ) {
      // Vary the opening by battle seed, then adapt to visible armour.
      const plan = (Math.imul(g.seed ^ (t * 9973), 48271) >>> 0) % 3;
      const response = contacts.some((u) => u.vehicle)
        ? "light"
        : (["carrier", "light", "scout"] as const)[plan];
      const reserve =
        !connected(map, t, t) ||
        tanks[0].men[0].hp < 70 ||
        damagedSystems(tanks[0])
          ? costs.repair.fuel
          : 0;
      if (bank.fuel - costs[response].fuel >= reserve) request(g, t, response);
      else if (bank.fuel - costs.scout.fuel >= reserve) request(g, t, "scout");
    }
  }
  if (
    !bank.queue &&
    g.level &&
    tanks.length === 1 &&
    inf.length >= 2 &&
    inf.some((u) => dist(center(u), basesOf(map)[t]) < 11) &&
    bank.produced > 0
  )
    request(g, t, "carrier");
  if (!bank.queue) {
    if (
      g.level > 0 &&
      g.time > 30 &&
      inf.length >= 2 &&
      bank.ammo >= atGunRules.ammo * 3 &&
      contacts.some((u) => u.vehicle) &&
      !g.squads.some(
        (u) => u.team === t && u.atGun && u.men.some((m) => m.hp > 0),
      )
    )
      request(g, t, "atGun");
  }
  if (!bank.queue) {
    if (
      g.level > 0 &&
      g.time > 30 &&
      inf.length >= 2 &&
      !g.squads.some(
        (u) => u.team === t && u.engineer && u.men.some((m) => m.hp > 0),
      ) &&
      (tanks.some((u) => u.men[0].hp < 90 && supplied(map, t, u.men[0])) ||
        g.time > 65) &&
      bank.men >= costs.engineer.men + 20
    )
      request(g, t, "engineer");
  }
  if (!bank.queue) {
    const armor = g.level > 0 && !tanks.length && inf.length >= 2;
    const saving =
      armor && bank.fuel > 48 && connected(map, t, 4) && inf.length >= 3;
    const orderedSpecialist =
      armor &&
      (g.breakthrough || contacts.some((u) => u.vehicle)) &&
      !request(g, t, reinforcement(g.armies[t]));
    if (!orderedSpecialist && (!armor || (request(g, t, "armor") && !saving))) {
      const support =
        g.level > 0 &&
        inf.length >= 2 &&
        !g.squads.some(
          (u) => u.team === t && u.mg && u.men.some((m) => m.hp > 0),
        ) &&
        contacts.some((u) => !u.vehicle);
      const indirect =
        g.level > 0 &&
        g.time > 35 &&
        bank.ammo >= 30 &&
        inf.some((u) => u.mg) &&
        contacts.some((u) => !u.vehicle) &&
        !own.some((u) => u.mortar);
      request(g, t, support ? "mg" : indirect ? "mortar" : "infantry");
    }
  }
  if (g.level && own.some((s) => s.stress > 0.6 || s.morale < 0.35))
    request(g, t, "rally");
  if (g.level && inf.length >= 3 && bank.ammo > 60) request(g, t, "drill");
  const zones = warnedZones(g),
    escaping = new Set(
      own.filter((s) => escapeBarrage(g, s, zones)).map((s) => s.id),
    );
  const assigned = new Map<number, number>();
  for (const s of own.filter((u) => u.atGun)) {
    if (escaping.has(s.id)) continue;
    if (alive(s).length < s.men.length && supplied(map, t, center(s)))
      request(g, t, "replace", s);
    atGunAI(g, s, contacts);
  }
  for (const s of own.filter((u) => u.mortar)) {
    if (escaping.has(s.id)) continue;
    if (alive(s).length < s.men.length && supplied(map, t, center(s)))
      request(g, t, "replace", s);
    mortarAI(g, s, contacts);
  }
  const { links } = worldOf(g.blocks);
  const carriers = tanks.filter((u) => u.vehicle?.kind === "carrier");
  for (const car of carriers) {
    if (escaping.has(car.id)) continue;
    const c = center(car);
    const reserved = links
      ? carriers
          .filter(
            (other) =>
              other !== car &&
              !escaping.has(other.id) &&
              g.time < other.holdUntil &&
              (other.vehicle!.passenger != null ||
                inf.some(
                  (unit) =>
                    unit.boarding === other.id && g.time < unit.deadline,
                )),
          )
          .map((other) => other.goal)
      : [];
    const passenger = car.vehicle!.passenger;
    if (passenger != null) {
      const danger = contacts.some((u) => dist(c, center(u)) < 13);
      if (links && !danger && g.time < car.holdUntil) {
        const index = map.nodes.findIndex(
          (node, i) =>
            i >= 2 &&
            node.z * sign > 0 &&
            dist(car.goal, deliveryPoint(node, sign)) < 0.01,
        );
        if (index >= 0 && !deliverySector(map, links, t, index)) {
          const replacement = delivery(g, car, reserved);
          if (replacement) {
            order(car, replacement, g.blocks);
            continue;
          }
          car.holdUntil = g.time;
        }
      }
      if (danger || dist(c, car.goal) < 4 || g.time >= car.holdUntil) {
        car.men[0].route = [];
        if (!drop(g, car) && danger) {
          const infantry = g.squads[passenger];
          const position = center(infantry);
          if (zones.every((zone) => dist(position, zone) > dangerRadius + 8))
            react(g, infantry, contacts, position, true);
        }
      } else if (!car.men[0].route.length) order(car, car.goal, g.blocks);
      continue;
    }
    const rider = inf.find(
      (u) =>
        !escaping.has(u.id) &&
        dist(center(u), c) < 11 &&
        dist(c, basesOf(map)[t]) < 10 &&
        u.boarding == null &&
        (!g.level || alive(u).length > (u.mg ? 1 : 2)),
    );
    if (rider && !inf.some((u) => u.boarding === car.id)) {
      const destination = delivery(g, car, reserved);
      if (destination && !pickup(g, car, rider)) {
        car.goal = destination;
        const speed = spec(armyOf(car), "carrier").speed;
        car.holdUntil =
          g.time +
          (links
            ? Math.max(32, 24 + (dist(c, destination) / speed) * 1.8)
            : 32);
      }
    }
  }
  const covered = new Set<number>();
  for (const u of inf) {
    const task = u.fordTask;
    if (task) rememberFord(g, u, contacts);
    if (
      task &&
      (task.until <= g.time ||
        map.nodes[task.index].owner === t ||
        !connected(map, t, t) ||
        u.boarding != null ||
        u.house != null ||
        alive(u).length < 3)
    ) {
      if (task.until <= g.time)
        u.fordAvoid = { index: task.index, until: g.time + 10 };
      u.fordTask = undefined;
    }
  }
  let coveringBridge = false;
  for (const s of [...inf, ...tanks]) {
    if (escaping.has(s.id)) continue;
    if (
      s.boarding != null ||
      s.vehicle?.passenger != null ||
      inf.some((u) => u.boarding === s.id)
    )
      continue;
    if (s.vehicle) s.vehicle.facing = undefined;
    if (s.engineer && engineerAI(g, s, contacts)) continue;
    const c = center(s);
    const closest = contacts
      .slice()
      .sort((a, b) => dist(c, center(a)) - dist(c, center(b)))[0];
    function go(p: { x: number; z: number }) {
      if ((s.vehicle?.traffic || s.marchContact) && dist(s.goal, p) < 1.35)
        return;
      if (
        dist(s.goal, p) > 1.35 ||
        (!alive(s).some((m) => m.route.length) && dist(c, p) > 4.3)
      )
        order(
          s,
          p,
          g.blocks,
          g.level === 2 &&
            !s.vehicle &&
            s.stress > 0.22 &&
            s.morale >= 0.4 &&
            alive(s).length >= 3 &&
            dist(c, p) > 7 &&
            contacts.length > 0 &&
            !g.shells.some(
              (f) =>
                f.kind === "barrage" &&
                f.age > 0 &&
                dist(c, f.from) < dangerRadius,
            ),
        );
    }
    if (
      g.level &&
      s.vehicle &&
      (s.men[0].hp < 64 || damagedSystems(s)) &&
      repairCrew(g, s) &&
      !contacts.some((u) => dist(center(u), c) < 14)
    )
      request(g, t, "repair", s);
    if (g.level && supplied(map, t, c)) {
      if (!s.vehicle && alive(s).length < s.men.length)
        request(g, t, "replace", s);
      if (s.vehicle && (s.men[0].hp < 64 || damagedSystems(s))) {
        const reason = request(g, t, "repair", s);
        if (
          reason &&
          bank.fuel >= costs.repair.fuel &&
          g.side(t).some((u) => u.engineer)
        ) {
          // Stay at the service destination until a real repair crew reaches the hull.
          s.men[0].route = [];
          s.goal = center(s);
          s.vehicle.speed = 0;
          s.vehicle.coverMove = undefined;
          continue;
        }
      }
    }
    // A cut supply line or empty manpower pool must not send survivors
    // straight back to the ford while they are waiting for replacements.
    const depleted = !s.vehicle && alive(s).length <= (s.mg ? 1 : 2);
    if (
      g.level &&
      own.length > 1 &&
      depleted &&
      s.house == null &&
      supplied(map, t, c)
    ) {
      resetBounds(s);
      for (const m of alive(s)) m.route = [];
      s.goal = c;
      continue;
    }
    if (s.vehicle?.repair) continue;
    if (recoverCoveredArmor(g, s, contacts)) continue;
    if (
      g.level &&
      s.stress > 0.65 &&
      supplied(map, t, c) &&
      alive(s).length < 3
    )
      continue;
    if (
      g.level &&
      own.length > 1 &&
      (s.vehicle
        ? (s.men[0].hp < 32 ||
            (damagedSystems(s) &&
              (!closest ||
                dist(c, center(closest)) >
                  spec(armyOf(s), s.vehicle.kind).range + 2))) &&
          bank.fuel >= costs.repair.fuel
        : depleted) &&
      !supplied(map, t, c)
    ) {
      s.marchContact = undefined;
      go(
        map.nodes[t].owner === t && !map.nodes[t].contested
          ? map.nodes[t]
          : basesOf(map)[t],
      );
      s.forceMarch = true;
      if (s.vehicle) s.vehicle.reverse = true;
      continue;
    }
    if (s.retrieval) continue;
    if (
      s.mg &&
      g.level &&
      s.boarding == null &&
      s.house == null &&
      alive(s).length >= 2
    ) {
      const gunner = operatorOf(s)!;
      const enemy = contacts.find(
        (u) =>
          !u.vehicle &&
          alive(u).some(
            (m) => dist(gunner, m) < 22.5 && clear(gunner, m, g.blocks),
          ),
      );
      if (enemy) {
        for (const m of alive(s)) m.route = [];
        resetBounds(s);
        s.goal = c;
        s.target = enemy.id;
        const exposed = alive(enemy).filter(
          (m) => dist(gunner, m) < 22.5 && clear(gunner, m, g.blocks),
        );
        if (!exposed.some((m) => withinArc(s.axis, gunner, m)))
          face(s, exposed[0]);
        continue;
      }
    }
    if (engageArmor(g, s, contacts)) continue;
    // Leave room to fire again when the faster destroyer reverses.
    if (g.level && s.vehicle?.kind === "heavy") {
      const threat = contacts
        .filter(
          (u) =>
            u.vehicle?.kind === "destroyer" && clear(c, center(u), g.blocks),
        )
        .sort((a, b) => dist(c, center(a)) - dist(c, center(b)))[0];
      if (threat) {
        const enemy = center(threat),
          d = dist(c, enemy),
          stand = spec(armyOf(s), "heavy").range - 5;
        if (d > stand + 0.5) {
          order(
            s,
            pt(
              enemy.x + ((c.x - enemy.x) * stand) / d,
              enemy.z + ((c.z - enemy.z) * stand) / d,
            ),
            g.blocks,
          );
        } else {
          s.men[0].route = [];
          s.goal = c;
        }
        s.vehicle.facing = Math.atan2(enemy.x - c.x, enemy.z - c.z);
        s.target = threat.id;
        continue;
      }
    }
    if (s.vehicle?.kind === "destroyer") {
      const prey = contacts
        .filter((u) => u.vehicle && clear(c, center(u), g.blocks))
        .sort((a, b) => dist(c, center(a)) - dist(c, center(b)))[0];
      if (prey) {
        const enemy = center(prey),
          d = dist(c, enemy);
        if (d > 0.1 && d < spec(armyOf(s), "destroyer").range + 2) {
          const stand = spec(armyOf(s), "destroyer").range - 0.8;
          if (d < stand - 1.1) {
            go(
              pt(
                c.x + ((c.x - enemy.x) * (stand - d)) / d,
                c.z + ((c.z - enemy.z) * (stand - d)) / d,
              ),
            );
            s.vehicle.reverse = true;
          } else if (d <= stand + 0.6) {
            s.men[0].route = [];
            s.goal = c;
          } else {
            // Advance only as far as the firing line between AI decisions.
            order(
              s,
              pt(
                enemy.x + ((c.x - enemy.x) * stand) / d,
                enemy.z + ((c.z - enemy.z) * stand) / d,
              ),
              g.blocks,
            );
          }
          s.target = prey.id;
          continue;
        }
      }
    }
    // Infantry orders have already been assigned. A heavy tank can cover
    // the bridge from the same bank without leading the opening assault.
    if (
      s.id === 4 + t &&
      s.vehicle &&
      (coveringBridge ||
        (g.breakthrough &&
          g.level &&
          g.time < 8 &&
          s.vehicle.kind === "heavy" &&
          bank.opening === "bridge" &&
          connected(map, t, t) &&
          inf.some(
            (u) =>
              u.house == null &&
              u.boarding == null &&
              !u.mg &&
              u.stress <= 0.45 &&
              alive(u).length >= 3 &&
              dist(u.goal, map.nodes[3]) < 7,
          )))
    ) {
      go(pt(-sign * 2, sign * 10));
      continue;
    }
    if (g.time < s.regroupUntil && connected(map, t, t)) continue;
    const task = relief(g, s, inf, contacts, covered);
    if (task) {
      if (task.point) go(task.point);
      if (task.target != null) s.target = task.target;
      assigned.set(task.index, (assigned.get(task.index) ?? 0) + 1);
      continue;
    }
    // Keep an exposed ford from being vacated while a visible vehicle approaches.
    if (
      g.level &&
      !s.vehicle &&
      !s.mg &&
      s.house == null &&
      connected(map, t, t) &&
      alive(s).length >= 3
    ) {
      const held = map.nodes.find(
        (n, i) =>
          (i === 2 || i === 4) &&
          n.owner === t &&
          dist(n, c) < 5.5 &&
          defender(g, n, contacts),
      );
      if (held) {
        const index = map.nodes.indexOf(held);
        assigned.set(index, (assigned.get(index) ?? 0) + 1);
        const threat = defender(g, held, contacts)!;
        const leader = alive(s)[0];
        if (
          dist(leader, center(threat)) <= rocketRange &&
          clear(leader, center(threat), g.blocks)
        ) {
          resetBounds(s);
          for (const m of alive(s)) m.route = [];
          s.goal = c;
          s.target = threat.id;
        } else go(pt(held.x, sign * 2.7));
        continue;
      }
    }
    const start = openingGoal(g, s);
    if (start) {
      if (start.index !== 3 && guardFord(g, s, contacts, start.point)) continue;
      if (start.index === 3) coveringBridge = true;
      assigned.set(start.index, (assigned.get(start.index) ?? 0) + 1);
      if (
        start.index === 3 ||
        dist(c, start.point) < 7 ||
        !react(g, s, contacts, start.point)
      )
        go(start.point);
      continue;
    }
    let best = -Infinity,
      target = 3;
    map.nodes.forEach((n, i) => {
      let value = 0;
      if (i === t) value = connected(map, t, i) ? -30 : 100;
      else if (i === 1 - t)
        value =
          g.level === 2 &&
          map.nodes.slice(2).filter((p) => p.owner === t).length >= 2 &&
          n.owner !== t
            ? 35
            : -50;
      else {
        value = n.owner === t ? 4 : n.owner === -1 ? 32 : 40;
        if (s.vehicle?.kind === "scout" && i !== 3) value += 10;
        if (i === 3) value += g.level ? 5 : 14;
        // A medium tank can cover the bridge from its own bank. Sending it
        // through the village to an unguarded ford exposes its side on turns.
        if (
          g.level === 2 &&
          (s.vehicle?.kind === "armor" ||
            s.vehicle?.kind === "heavy" ||
            s.vehicle?.kind === "destroyer") &&
          i === 3 &&
          n.owner === -1 &&
          inf.some((u) => dist(u.goal, n) < 7)
        )
          value += 12;
        if (resourceOf(map, i) === "fuel" && !tanks.length) value += 6;
        // Approach the nearest ford before committing armour to a long cross-map detour.
        if (
          g.level === 2 &&
          i !== 3 &&
          Math.sign(n.x) === Math.sign(c.x) &&
          Math.abs(c.x) > 3
        )
          value += 5;
        if (g.level === 2 && resourceOf(map, i) === "ammo" && bank.ammo < 25)
          value += 5;
        if (
          g.level === 2 &&
          n.owner === t &&
          contacts.some((e) => dist(center(e), n) < 10)
        )
          value += 21;
        if (
          s.vehicle &&
          inf.some((u) => dist(u.goal, n) < 7) &&
          !tanks.some((u) => u !== s && dist(u.goal, n) < 8)
        )
          value += g.level ? 20 : 0;
      }
      const links = worldOf(g.blocks).links;
      if (links && n.owner !== t && i >= 2) {
        const adjacent = links.some(
          ([a, b]) =>
            (a === i && connected(map, t, b)) ||
            (b === i && connected(map, t, a)),
        );
        value += adjacent ? 22 : -18;
        if (resourceOf(map, i) === "victory") value += 8;
      }
      if (n.contested) value += 13;
      if (s.fordAvoid?.index === i && s.fordAvoid.until > g.time) value -= 100;
      // Keep objective travel costs comparable on the larger operational maps.
      // The five existing worlds retain exactly their previous distance weight.
      value -= dist(n, c) * 0.51 * Math.min(1, 144 / worldOf(g.blocks).extent);
      value -= (assigned.get(i) ?? 0) * (g.level ? 24 : 11);
      if (g.level === 2)
        value -= contacts.filter((o) => dist(center(o), n) < 8).length * 3;
      if (dist(s.goal, n) < 4.5) value += 7;
      if (value > best) {
        best = value;
        target = i;
      }
    });
    assigned.set(target, (assigned.get(target) ?? 0) + 1);
    const n = map.nodes[target];
    if ((target === 2 || target === 4) && guardFord(g, s, contacts, n))
      continue;
    if (guardResource(g, s, contacts, target)) continue;
    if (defendHouse(g, s, contacts, n)) continue;
    if (react(g, s, contacts, n)) continue;
    if (
      s.vehicle &&
      target >= 2 &&
      inf.some((u) => dist(u.goal, n) < 7) &&
      n.owner !== 1 - t
    ) {
      go(pt(n.x, n.z + sign * 6));
    } else
      go(pt(n.x + sign * (assigned.get(target)! - 1) * 1.5, n.z + sign * 1.1));
    if (closest)
      s.target = contacts.find((e) => e.vehicle && s.vehicle)?.id ?? closest.id;
  }
}
