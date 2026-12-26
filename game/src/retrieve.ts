import { dist, free, pt, type Block } from "./map";
import { pack } from "./support";
import type { Squad } from "./units";
export type Retrieval = {
  x: number;
  z: number;
  angle: number;
  left: number;
  lifting: boolean;
};
export const graspTime = 0.62,
  liftTime = 1.06;

// Only a stationary field crew can return to the last firing position.
export function retrieve(s: Squad, blocks: Block[], units: Squad[]) {
  if (
    !s.mg ||
    s.retrieval ||
    s.setup <= 0 ||
    s.house != null ||
    s.boarding != null ||
    s.carrier != null ||
    s.bounding
  )
    return;
  const old = s.men[s.gunner];
  if (!old || old.hp > 0 || old.port) return;
  const crew = s.men.filter((m) => m.hp > 0);
  if (crew.length < 2 || crew.some((m) => m.route.length || m.walk > 0.2))
    return;
  for (const next of crew.sort((a, b) => dist(old, a) - dist(old, b))) {
    const d = dist(old, next);
    if (d > 3.5) break;
    const count = Math.max(1, Math.ceil(d / 0.15));
    let clear = true;
    for (let i = 0; i <= count; i++) {
      const p = pt(
        next.x + ((old.x - next.x) * i) / count,
        next.z + ((old.z - next.z) * i) / count,
      );
      if (
        !free(p, blocks, 0.25) ||
        units.some((u) => u.vehicle && dist(u.men[0], p) < 1.85)
      ) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;
    pack(s);
    s.gunner = s.men.indexOf(next);
    s.retrieval = {
      x: old.x,
      z: old.z,
      angle: old.angle,
      left: 3,
      lifting: false,
    };
    next.route = [pt(old.x, old.z)];
    return;
  }
}

export function approach(s: Squad, dt: number) {
  const r = s.retrieval;
  if (!r) return;
  const m = s.men[s.gunner];
  if (!r.lifting) r.left -= dt;
  if (
    !m ||
    m.hp <= 0 ||
    s.men.filter((n) => n.hp > 0).length < 2 ||
    s.house != null ||
    s.boarding != null ||
    r.left <= 0
  ) {
    if (m) m.route = [];
    pack(s);
    return;
  }
  if (dist(m, r) > 0.16) {
    if (!m.route.length || r.lifting) pack(s);
    return;
  }
  m.route = [];
  m.walk = 0;
  if (!r.lifting) m.angle = r.angle;
  r.lifting = true;
}
