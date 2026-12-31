import { obscured } from "./fieldEngineering";
import { construction } from "./base";
import { marchContacts } from "./marchContact";
import { mortarStep, mortarAI } from "./mortar";
import { atGunStep, atGunAI } from "./atGun";
import { engineering, engineerAI } from "./engineer";
import { aiAntiTank } from "./antiTank";
import type { RecoveryCourse } from "./recoveryCourse";
import { armyOf, type Army } from "./armies";
import { bindWorld, worldOf, type WorldId } from "./worlds";
import { transportCourseStep, type TransportCourse } from "./transportCourse";
import type { SupplyCourse } from "./supplyCourse";
import { courseStep, type ArmorCourse } from "./armorCourse";
import { retrieve, approach } from "./retrieve";
import { deploy, beltDuration, supportGun, withinArc } from "./support";
import { recover, accuracy } from "./cohesion";
import { houses } from "./garrison";
import { exposure, muzzleHeight, shotOrigin } from "./posture";
import { transport } from "./transport";
import { hunt } from "./hunt";
import { createSupply, logistics, type Supply } from "./supply";
import { strategy } from "./strategy";
import { type Point, type Block, pt, clear, dist, inside, nearby } from "./map";
import { type Squad, alive, center, order, march, recruit } from "./units";
import { rifles, sight, rocketPower, rocketRange } from "./weapons";
import { type Shell, fire, resolve, armorAI, penetrate, tank } from "./armor";
export function cover(m: Point, enemy: Point, blocks: Block[]) {
  const port = (m as import("./units").Man).port;
  if (port) {
    const h = blocks[port.index];
    if (h?.hp > 0 && (enemy.z - m.z) * port.sign > 0)
      return h.hp > 130 ? 0.76 : 0.48;
  }
  let len = dist(m, enemy);
  if (!len) return 0;
  for (let step = 0.25; step <= Math.min(2, len); step += 0.25) {
    let p = pt(
      m.x + (step * (enemy.x - m.x)) / len,
      m.z + (step * (enemy.z - m.z)) / len,
    );
    for (let b of nearby(p, blocks, 0.08))
      if (inside(p, b, 0.08)) {
        if (b.hp <= 0) return 0.3;
        if (b.kind === "fence") return 0.19;
        if (b.kind == "wall") return b.hp <= 60 ? 0.39 : 0.62;
      }
  }
  return 0;
}
export function visible(p: Point, friends: Squad[], blocks: Block[]) {
  return friends.some((s) =>
    alive(s).some(
      (m) =>
        dist(m, p) < sight(s.vehicle?.kind) &&
        !obscured(m, p, blocks) &&
        clear(m, p, blocks),
    ),
  );
}
export type Shot = {
  from: Point;
  to: Point;
  hit: boolean;
  age: number;
  breakage?: boolean;
  muzzle?: number;
  chest?: number;
  kind?: "impact" | "cannon" | "bounce" | "rocket" | "flame";
};
export class Battle {
  supply?: Supply;
  annihilation = false;
  armorCourse?: ArmorCourse;
  supplyCourse?: SupplyCourse;
  recoveryCourse?: RecoveryCourse;
  transportCourse?: TransportCourse;
  declare fieldEngineering?: import("./fieldEngineering").FieldState;
  declare base?: import("./base").BaseState;
  tutorial = -1;
  lesson = 0;
  trainee = -1;
  seed = Math.floor(Math.random() * 2147483646) + 1;
  random: () => number;
  revision = 0;
  craters: Point[] = [];
  time = 0;
  zone = 0;
  score = [90, 90];
  winner = -1;
  shots: Shot[] = [];
  shells: Shell[] = [];
  next = 0;
  squads = [
    recruit(0, 0, 19, 0),
    recruit(0, -5, 22, 1),
    recruit(1, 0, -19, 2),
    recruit(1, 5, -22, 3),
  ];
  constructor(
    public blocks: Block[],
    public player = 0,
    public level = 1,
    random = Math.random,
    public mechanized = false,
    territory = false,
    public breakthrough = false,
    public armies: [Army, Army] = [0, 1],
    public worldId: WorldId = worldOf(blocks).id,
  ) {
    bindWorld(blocks, worldId);
    const world = worldOf(blocks);
    for (const s of this.squads) {
      const sign = s.team ? -1 : 1;
      const z = sign * (world.hub + (s.id % 2 ? 7 : 4)),
        shift = z - s.men[0].z;
      for (const m of s.men) m.z += shift;
      s.goal.z = z;
      s.army = armies[s.team];
      for (const m of s.men) m.ammo = rifles[s.army].mag;
    }
    this.random =
      random === Math.random
        ? () => (this.seed = (this.seed * 16807) % 2147483647) / 2147483647
        : random;
    if (territory || breakthrough) {
      this.supply = createSupply(worldId);
      this.score = [120, 120];
      this.mechanized = true;
    }
    if (this.mechanized)
      this.squads.push(
        tank(
          0,
          4,
          4,
          world.hub + 5,
          breakthrough ? "destroyer" : "armor",
          armies[0],
        ),
        tank(
          1,
          5,
          -4,
          -world.hub - 5,
          breakthrough ? "heavy" : "armor",
          armies[1],
        ),
      );
  }
  side(t: number) {
    return this.squads.filter((s) => s.team == t && alive(s).length);
  }
  contacts(t: number) {
    const own = this.side(t);
    return this.side(1 - t)
      .map((s) => ({
        ...s,
        men: alive(s).filter((m) => visible(m, own, this.blocks)),
      }))
      .filter((s) => s.men.length > 0)
      .map((s) =>
        s.mg
          ? {
              ...s,
              retrieval:
                s.retrieval && visible(s.retrieval, own, this.blocks)
                  ? s.retrieval
                  : undefined,
              gunner: s.men.indexOf(this.squads[s.id].men[s.gunner]),
            }
          : s,
      );
  }
  seen(s: Squad, t: number) {
    return alive(s).some((m) => visible(m, this.side(t), this.blocks));
  }
  think(team: number) {
    if (this.annihilation) return hunt(this, team);
    if (this.supply) return strategy(this, team);
    let foes = this.contacts(team);
    let own = this.side(team),
      sign = team ? -1 : 1;
    for (let [i, s] of own.entries()) {
      if (s.engineer && engineerAI(this, s, foes)) continue;
      if (s.atGun) {
        atGunAI(this, s, foes);
        continue;
      }
      if (s.mortar) {
        mortarAI(this, s, foes);
        continue;
      }
      if (s.vehicle) {
        armorAI(this, s);
        continue;
      }
      let c = center(s),
        near = foes
          .slice()
          .sort((a, b) => dist(center(a), c) - dist(center(b), c))[0];
      let retreating = false;
      let dest = pt(0, sign * 1.6);
      if (this.level && i > 0) dest = pt(-6 * sign, 6 * sign);
      if (this.level && i === 0 && this.time < 4) dest = pt(1 * sign, 5 * sign);
      if (
        i > 0 &&
        this.level &&
        near &&
        alive(s).length <= 2 &&
        own.length > 1 &&
        this.time < 36
      ) {
        dest = pt(0, sign * (worldOf(this.blocks).hub + 3));
        retreating = true;
      } else if (
        this.level == 2 &&
        near &&
        i > 0 &&
        this.time < 30 &&
        cover(center(near), c, this.blocks) > 0
      )
        dest = pt(worldOf(this.blocks).crossings[2] * sign, -sign * 5);
      else if (i > 0 && (this.zone * sign < -0.3 || this.time >= 36))
        dest = pt(2 * sign, sign * 2);
      if (retreating) s.marchContact = undefined;
      if (
        !(s.marchContact && dist(s.goal, dest) < 1.1) &&
        (dist(s.goal, dest) > 1.1 ||
          (!alive(s).some((m) => m.route.length) && dist(c, dest) > 3))
      )
        order(s, dest, this.blocks);
      if (retreating) s.forceMarch = true;
      if (near) s.target = near.id;
    }
  }
  step(dt = 0.05) {
    if (this.winner >= 0) return;
    this.time += dt;
    this.shots = this.shots.filter(
      (f) =>
        (f.age += dt) <
        (f.kind === "impact" || f.kind === "bounce" ? 1.2 : 0.18),
    );
    if (this.time >= this.next && (this.tutorial < 0 || this.tutorial >= 2)) {
      this.think(1 - this.player);
      this.next = this.time + [5, 2.5, 1.25][this.level];
    }
    marchContacts(this);
    for (const b of march(this.squads, this.blocks, dt)) {
      this.revision++;
      this.shots.push({
        from: pt(b.x, b.z),
        to: pt(b.x, b.z),
        kind: "impact",
        age: 0,
        hit: false,
        breakage: true,
      });
    }
    houses(this);
    transport(this);
    this.shells = this.shells.filter((f) => {
      if ((f.age += dt) < f.duration) return true;
      resolve(this, f);
      return false;
    });
    houses(this);
    const priority = Math.round(this.time * 20) % 2;
    for (let s of [...this.side(priority), ...this.side(1 - priority)]) {
      if (s.vehicle) {
        if (alive(s).length) fire(this, s, dt);
        continue;
      }
      recover(s, dt, (this.supply?.teams[s.team].rallyUntil ?? 0) > this.time);
      if (s.engineer?.job || s.engineer?.work) continue;
      if (s.atGun) {
        atGunStep(this, s, dt);
        continue;
      }
      if (s.mortar) {
        mortarStep(this, s, dt);
        continue;
      }
      aiAntiTank(this, s);
      if (s.mg) {
        retrieve(s, this.blocks, this.squads);
        approach(s, dt);
      }
      const operator = deploy(s, dt),
        foes = this.side(1 - s.team).map((f) => ({ f, men: alive(f) }));
      for (let m of alive(s)) {
        const automatic = m === operator;
        const gun = automatic ? supportGun : rifles[armyOf(s)];
        m.hit = Math.max(0, m.hit - dt);
        m.reload = Math.max(0, m.reload - dt);
        m.kick = Math.max(0, m.kick - dt * 5);
        if (
          (m.cool -= dt) > 0 ||
          (s.mg && m === s.men[s.gunner] && s.strength >= 2 && !automatic) ||
          m.walk > 0.2 ||
          (m.route.length && !m.covering)
        )
          continue;
        let best = Infinity,
          target: import("./units").Man | undefined,
          unit: Squad | undefined;
        for (let { f, men } of foes)
          for (let n of men) {
            if (n.hp <= 0 || (automatic && !withinArc(s.axis, m, n))) continue;
            let d = dist(m, n),
              v = d - (s.target == f.id ? 35 : 0);
            if (f.vehicle && (s.mg || m !== alive(s)[0] || d > rocketRange))
              continue;
            if (d < gun.range && v < best && clear(m, n, this.blocks)) {
              best = v;
              target = n;
              unit = f;
            }
          }
        if (!target || !unit) {
          if (automatic) s.burst = 0;
          m.cool = 0.2;
          continue;
        }
        m.kick = 1;
        m.alert = 3.5;
        let n = target;
        m.angle = Math.atan2(n.x - m.x, n.z - m.z);
        if (unit.vehicle) {
          const hit = penetrate(unit, m, rocketPower, 29, this.random);
          this.shots.push({
            from: shotOrigin(m),
            to: pt(n.x, n.z),
            kind: "rocket",
            muzzle: muzzleHeight(m),
            age: 0,
            hit,
          });
          if (hit) s.xp += 2;
          m.cool = 6;
          continue;
        }
        let protection = cover(n, m, this.blocks);
        let chance =
          (this.supply?.teams[s.team].trained ? 1.12 : 1) *
          (0.84 - 0.021 * dist(m, n)) *
          (1 - 0.62 * s.stress) *
          (1 - protection) *
          exposure(n) *
          (1 - 0.12 * m.fatigue) *
          accuracy(s) *
          (automatic ? 0.69 : 1);
        let hit = this.random() < chance;
        n.alert = 3.5;
        unit.stress = Math.min(
          1,
          unit.stress + (automatic ? 0.108 : 0.062) * (1 - protection),
        );
        if (hit) {
          n.hp -= gun.damage * (1 - protection * 0.52);
          n.hit = 0.18;
          s.xp++;
        }
        this.shots.push({
          from: shotOrigin(m),
          muzzle: muzzleHeight(m),
          chest: muzzleHeight(n) - 0.1,
          to: pt(n.x + (hit ? 0 : this.random() * 2 - 1), n.z),
          age: 0,
          hit,
        });
        if (automatic) {
          s.burst++;
          m.cool = 0.15;
          if (s.burst >= 4) {
            s.burst = 0;
            m.cool = gun.delay * (1 + s.stress);
          }
          if (--s.belt <= 0) {
            s.belt = gun.mag;
            s.burst = 0;
            m.reload = 2.6;
            s.beltTime = m.cool = beltDuration;
          }
          continue;
        }
        m.cool = (gun.delay + this.random() * 0.5) * (1 + s.stress);
        if (--m.ammo <= 0) {
          m.reload = 2.6;
          m.cool += 2.6;
          m.ammo = gun.mag;
        }
      }
    }
    transport(this);
    engineering(this, dt);
    construction(this, dt);
    transportCourseStep(this);
    courseStep(this);
    if (this.supply) return logistics(this, dt);
    if (this.annihilation) {
      const a = this.side(0).length,
        b = this.side(1).length;
      if (!a || !b) this.winner = a ? 0 : b ? 1 : 2;
      return;
    }
    if (
      this.tutorial === 2 &&
      this.side(this.player).some((s) =>
        alive(s).some((m) => Math.hypot(m.x, m.z) < 4.4),
      )
    )
      this.tutorial = 3;
    let count = [0, 1].map(
      (i) =>
        this.side(i)
          .flatMap(alive)
          .filter((m) => Math.hypot(m.x, m.z) < 4.4).length,
    );
    if (!count[0] || !count[1])
      this.zone = Math.max(
        -1,
        Math.min(1, this.zone + Math.sign(count[0] - count[1]) * dt * 0.17),
      );
    for (let i of [0, 1]) {
      if (this.zone == (i ? 1 : -1))
        this.score[i] = Math.max(0, this.score[i] - dt);
    }
    const lost = [0, 1].map((i) => !this.side(i).length || this.score[i] <= 0);
    if (lost[0] || lost[1])
      this.winner = lost[0] && lost[1] ? 2 : lost[0] ? 1 : 0;
  }
}
