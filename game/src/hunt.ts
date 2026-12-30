import { worldOf } from "./worlds";
import { mortarAI } from "./mortar";
import { atGunAI } from "./atGun";
import { engineerAI } from "./engineer";
import { engageArmor } from "./engagement";
import { armyOf } from "./armies";
import type { Battle } from "./combat";
import { center, alive, order } from "./units";
import { pt, dist, clear } from "./map";
import { spec, rifles } from "./weapons";

export function hunt(g: Battle, team: number) {
  const contacts = g.contacts(team),
    sign = team ? -1 : 1;
  const world = worldOf(g.blocks);
  const own = g.side(team);
  const escort = own.find((unit) => unit.vehicle);
  for (const [i, s] of own.entries()) {
    if (s.engineer && engineerAI(g, s, contacts)) continue;
    if (s.atGun) {
      atGunAI(g, s, contacts);
      continue;
    }
    if (s.mortar) {
      mortarAI(g, s, contacts);
      continue;
    }
    const pos = center(s);
    const score = (u: typeof s) =>
      dist(center(u), pos) -
      (u.vehicle && s.vehicle ? 18 : 0) +
      (u.vehicle && !s.vehicle ? 6 : 0);
    const foe = contacts.slice().sort((a, b) => score(a) - score(b))[0];
    const waypoints =
      world.id === "crossing"
        ? [
            pt(0, sign * 2),
            pt(0, -sign * 19),
            pt(20, -sign * 23),
            pt(23, 0),
            pt(20, sign * 24),
            pt(0, sign * 28),
            pt(-24, sign * 23),
            pt(-23, 0),
            pt(-23, -sign * 22),
            pt(-3, -sign * 30),
          ]
        : [
            pt(0, sign * 2),
            pt(0, -sign * world.hub),
            pt(world.crossings[2], -sign * (world.hub + 6)),
            pt(world.crossings[2], 0),
            pt(world.crossings[2], sign * world.hub),
            pt(0, sign * (world.base - 2)),
            pt(world.crossings[0], sign * world.hub),
            pt(world.crossings[0], 0),
            pt(world.crossings[0], -sign * world.hub),
            pt(0, -sign * world.base),
          ];
    if (s.vehicle?.coverMove && engageArmor(g, s, contacts)) continue;
    if (
      g.level > 0 &&
      spec(g.armies[team]).penetration < spec(g.armies[1 - team]).penetration &&
      g.time < 40 &&
      s.vehicle &&
      pos.z * sign > -8 &&
      (!foe || dist(pos, center(foe)) > spec(armyOf(s), s.vehicle?.kind).range)
    ) {
      const ford = pt(
        world.crossings[team ? 0 : 2],
        sign *
          (Math.abs(pos.x) < Math.abs(world.crossings[team ? 0 : 2]) - 4
            ? 6
            : -10),
      );
      if (dist(s.goal, ford) > 1 || !alive(s)[0].route.length)
        order(s, ford, g.blocks);
      continue;
    }
    if (foe) {
      if (engageArmor(g, s, contacts)) continue;
      s.target = foe.id;
      const enemy = center(foe),
        reach = s.vehicle
          ? spec(armyOf(s), s.vehicle?.kind).range
          : foe.vehicle
            ? 9
            : rifles[armyOf(s)].range;
      const gap = dist(pos, enemy);
      // Only the leading survivor carries the anti-armour weapon.
      const shooters =
        !s.vehicle && foe.vehicle ? alive(s).slice(0, 1) : alive(s);
      const engagement = shooters.some((m) =>
        alive(foe).some((n) => dist(m, n) < reach && clear(m, n, g.blocks)),
      );
      if (
        !s.vehicle &&
        g.level > 0 &&
        i === 1 &&
        gap > 16 &&
        Math.abs(pos.x) > 12 &&
        Math.sign(pos.z) === sign
      ) {
        const flank = pt(
          pos.x < 0 ? world.crossings[0] : world.crossings[2],
          -sign * 12,
        );
        if (dist(s.goal, flank) > 2) order(s, flank, g.blocks);
        continue;
      }
      // Wait outside enemy fire until the tank has caught up with the scouts.
      if (
        g.level > 0 &&
        !s.vehicle &&
        i === 0 &&
        escort &&
        g.time < 23 &&
        gap > 19 &&
        (dist(pos, center(escort)) > 6 ||
          contacts.some((u) => u.vehicle && u.men[0].hp > 45))
      ) {
        for (const m of alive(s)) m.route = [];
        s.goal = pos;
        continue;
      }
      if (engagement && gap < reach + 1) {
        for (const m of alive(s)) m.route = [];
        s.goal = pos;
      } else {
        const target =
          s.vehicle && g.level > 0 && g.time < 80
            ? pt(
                enemy.x + (pos.x - enemy.x) * 0.46,
                enemy.z + (pos.z - enemy.z) * 0.46,
              )
            : enemy;
        if (dist(target, s.goal) > 3 || !alive(s).some((m) => m.route.length))
          order(s, target, g.blocks);
        s.target = foe.id;
      }
    } else if (!alive(s).some((m) => m.route.length)) {
      if (s.patrol === 0) s.patrol = i === 1 ? (team ? 3 : 7) : 0;
      order(s, waypoints[s.patrol % waypoints.length], g.blocks);
      s.patrol++;
    }
  }
}
