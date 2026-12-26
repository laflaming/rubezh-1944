import type { Squad } from "./units";
export type Mark = {
  x: number;
  z: number;
  angle: number;
  width: number;
  tire: boolean;
};
type Sample = { x: number; z: number; remaining: number };
const spacing = 0.32;
export function dry(x: number, z: number) {
  return Math.abs(z) > (Math.abs(x) < 3.8 ? 3.85 : 3.15);
}
export function trailSampler() {
  let last = new Map<number, Sample>(),
    time = -1;
  return {
    reset() {
      last.clear();
      time = -1;
    },
    update(squads: Squad[], now: number, emit: (mark: Mark) => void) {
      // Forget missing contacts completely, including their sub-step remainder.
      const next = new Map<number, Sample>();
      if (now < time || now - time > 0.5) last.clear();
      time = now;
      for (const s of squads) {
        const m = s.men[0];
        if (!s.vehicle || !m?.hp) continue;
        const kind = s.vehicle.kind,
          tire = kind === "scout";
        const half = tire
          ? 1
          : kind === "carrier"
            ? 1.04
            : kind === "light"
              ? 1.06
              : kind === "heavy"
                ? 1.19 * 1.16
                : 1.19;
        const width = tire
          ? 0.32
          : kind === "heavy"
            ? 0.69
            : kind === "carrier" || kind === "light"
              ? 0.46
              : 0.59;
        for (const side of [-1, 1]) {
          const key = s.id * 2 + (side === 1 ? 1 : 0);
          const x = m.x + Math.cos(m.angle) * half * side,
            z = m.z - Math.sin(m.angle) * half * side;
          const old = last.get(key);
          const sample = { x, z, remaining: spacing };
          next.set(key, sample);
          if (!old) continue;
          const dx = x - old.x,
            dz = z - old.z,
            d = Math.hypot(dx, dz);
          if (d > 5) continue;
          let t = old.remaining;
          for (; t <= d; t += spacing) {
            const a = old.x + (dx * t) / d,
              b = old.z + (dz * t) / d;
            if (dry(a, b))
              emit({ x: a, z: b, width, tire, angle: Math.atan2(dx, dz) });
          }
          sample.remaining = t - d;
        }
      }
      last = next;
    },
  };
}
