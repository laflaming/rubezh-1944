import type { Man, Squad } from "./units";
import { height, free, nearby, inside, type Block, pt } from "./map";

// Continuous pose from standing (0) through kneeling (1) to prone (2).
export function posture(m: Man, s: Squad, blocks: Block[], dt: number) {
  const moving = m.route.length > 0 && !m.covering;
  m.fatigue = Math.min(
    1,
    Math.max(
      0,
      m.fatigue +
        dt *
          (m.walk > 2 ? (s.bounding ? 0.06 : 0.037) : moving ? -0.009 : -0.077),
    ),
  );
  const bracing =
    s.mg &&
    s.men[s.gunner] === m &&
    s.strength >= 2 &&
    s.setup > 0 &&
    !s.bounding &&
    s.boarding == null;
  let goal = 0;
  if (s.inside) goal = 1;
  else if (s.engineer?.job && !moving) goal = 1;
  else if (
    ((s.mortar && s.mortar.setup > 0) || (s.atGun && s.atGun.setup > 0)) &&
    !moving
  )
    goal = 1;
  else if (moving) goal = s.stress > 0.27 || s.stance !== 0 ? 0.55 : 0;
  else if (bracing || s.stance || s.stress > 0.16 || m.alert > 0) {
    const obstacle = nearby(m, blocks, 1.25).some(
      (b) =>
        b.hp > 0 &&
        (b.kind === "wall" || b.kind === "fence") &&
        inside(m, b, 1.25),
    );
    goal = obstacle ? 1 : s.stance || (bracing || s.stress > 0.57 ? 2 : 1);
    if (goal === 2) {
      const dx = Math.sin(m.angle),
        dz = Math.cos(m.angle);
      if (
        s.men.some(
          (n) =>
            n !== m &&
            n.hp > 0 &&
            Math.abs((n.x - m.x) * dz - (n.z - m.z) * dx) < 0.48 &&
            Math.abs((n.x - m.x) * dx + (n.z - m.z) * dz) < 1.85,
        )
      )
        goal = 1;
      for (const d of [-1, -0.5, 0.5])
        if (!free(pt(m.x + d * dx, m.z + d * dz), blocks, 0.22)) {
          goal = 1;
          break;
        }
    }
  }
  m.alert = Math.max(0, m.alert - dt);
  const rate = dt * (moving ? 4 : 2.55 + 0.28 * Math.sin(m.phase));
  m.pose += Math.max(-rate, Math.min(rate, goal - m.pose));
}
export function exposure(m: Man) {
  return (
    (m.walk ? 0.8 : 1) *
    (1 - 0.085 * Math.min(m.pose, 1) - 0.165 * Math.max(0, m.pose - 1))
  );
}
export function shoulder(pose: number) {
  return 1.43 - 0.37 * Math.min(1, pose) - 0.64 * Math.max(0, pose - 1);
}

export function muzzleHeight(m: Man) {
  return shoulder(m.pose) + (m.port ? m.port.floor - height(m.x, m.z) : 0);
}
export function shotOrigin(m: Man) {
  return m.port ? { ...pt(m.x, m.z), port: m.port } : pt(m.x, m.z);
}
