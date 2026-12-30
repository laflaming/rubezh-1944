import { armyOf } from "./armies";
import type { Battle } from "./combat";
import { clear, dist, pt } from "./map";
import { muzzleHeight, shotOrigin } from "./posture";
import { alive, type Squad } from "./units";

export const antiTankRange = 7;
export const antiTankAmmo = 20;
export const antiTankCooldown = 20;
const damage = 18;
const engineThreshold = 70;

export const antiTankWeapons = [
  "Липкая граната",
  "Фаустпатрон",
  "Граната РПГ-43",
] as const;

export function canUseAntiTank(battle: Battle, squad: Squad) {
  return (
    battle.winner < 0 &&
    battle.tutorial < 0 &&
    (battle.mechanized || battle.squads.some((s) => !!s.vehicle)) &&
    !squad.vehicle &&
    !squad.mg &&
    !squad.mortar &&
    !squad.atGun &&
    !squad.engineer?.job &&
    squad.house == null &&
    squad.carrier == null &&
    squad.boarding == null &&
    alive(squad).length > 0
  );
}

export function antiTankStatus(battle: Battle, squad: Squad) {
  if (!canUseAntiTank(battle, squad)) return "Приказ недоступен этому отряду";
  if (squad.stress >= 0.75) return "Отряд подавлен";
  if ((squad.nextAntiTank ?? 0) > battle.time)
    return "ПТ-приказ восстанавливается";
  const supply = battle.supply?.teams[squad.team];
  if (supply && supply.ammo < antiTankAmmo) return "Не хватает боеприпасов";
}

export function antiTankShooter(battle: Battle, squad: Squad, target: Squad) {
  const victim = target.men[0];
  if (!target.vehicle || target.team === squad.team || victim.hp <= 0) return;
  let shooter: (typeof squad.men)[number] | undefined;
  let distance = antiTankRange;
  for (const man of alive(squad)) {
    const gap = dist(man, victim);
    if (
      gap > distance ||
      (shooter && gap === distance) ||
      !clear(man, victim, battle.blocks)
    )
      continue;
    shooter = man;
    distance = gap;
  }
  return shooter;
}

export function useAntiTank(
  battle: Battle,
  squad: Squad,
  target: Squad | undefined,
) {
  const unavailable = antiTankStatus(battle, squad);
  if (unavailable) return unavailable;
  const vehicle = target?.vehicle;
  const victim = target?.men[0];
  if (
    !target ||
    !victim ||
    !vehicle ||
    target.team === squad.team ||
    victim.hp <= 0
  )
    return "Выберите вражескую машину";
  const shooter = antiTankShooter(battle, squad, target);
  if (!shooter) return "Машина вне дальности или за преградой";

  squad.nextAntiTank = battle.time + antiTankCooldown;
  const supply = battle.supply?.teams[squad.team];
  if (supply) supply.ammo -= antiTankAmmo;
  shooter.alert = 3.5;
  shooter.kick = 1;
  shooter.cool = Math.max(shooter.cool, 0.8);
  shooter.angle = Math.atan2(victim.x - shooter.x, victim.z - shooter.z);
  victim.hp = Math.max(0, victim.hp - damage);
  victim.hit = 0.45;
  vehicle.repair = false;
  if (victim.hp > 0 && victim.hp <= engineThreshold) vehicle.engine = true;
  if (victim.hp === 0) {
    vehicle.speed = 0;
    victim.route = [];
  }
  const from = shotOrigin(shooter);
  const to = pt(victim.x, victim.z);
  if (armyOf(squad) === 1)
    battle.shots.push({
      from,
      to,
      kind: "rocket",
      muzzle: muzzleHeight(shooter),
      age: 0,
      hit: true,
    });
  battle.shots.push({ from: to, to, kind: "impact", age: 0, hit: true });
  squad.xp += 2;
}

export function aiAntiTank(battle: Battle, squad: Squad) {
  if (
    squad.team === battle.player ||
    battle.level < 2 ||
    antiTankStatus(battle, squad)
  )
    return;
  for (const target of battle.side(1 - squad.team))
    if (
      target.vehicle &&
      !target.vehicle.engine &&
      target.men[0].hp <= engineThreshold + damage &&
      target.men[0].hp > damage &&
      !useAntiTank(battle, squad, target)
    )
      return;
}
