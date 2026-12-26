import { graspTime, liftTime } from "./retrieve";
import type { Man } from "./units";
import { setupTime, beltDuration } from "./support";

const smooth = (v: number) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};

// Local coordinates follow the soldier. Blend to the shoulder before the legs open.
export function gunPose(
  m: Man,
  setup: number,
  sy: number,
  sz: number,
  beltTime = (m.reload * beltDuration) / 2.6,
  lifting = false,
) {
  const stride = Math.min(1, m.walk / 2.6);
  const carry = m.port
    ? 0
    : (1 - smooth(setup / (setupTime * 0.38))) * (1 - smooth(m.pose - 1));
  const sway = carry * stride * Math.sin(m.phase);
  const lower = lifting ? 0 : carry * 0.265 + sway * 0.045;
  const lift = lifting
    ? 1 -
      smooth((setup - 0.4) / (graspTime - 0.4)) +
      smooth((setup - graspTime) / (liftTime - graspTime))
    : 1;
  const y = 0.2 + (sy - 0.148 * carry + 0.014 * sway - 0.2) * lift;
  const z = (sz - 0.055 * carry - 0.027 * m.kick) * lift;
  const sin = Math.sin(lower),
    cos = Math.cos(lower);
  // Unlock, remove the empty box, lift the replacement and close the feed cover.
  const phase = 1 - Math.max(0, Math.min(1, beltTime / beltDuration));
  const ramp = (a: number, b: number) => smooth((phase - a) / (b - a));
  const reach = (ramp(0, 0.15) - ramp(0.81, 1)) * (1 - carry);
  const out = (ramp(0.18, 0.43) - ramp(0.49, 0.74)) * (1 - carry);
  const lid = (ramp(0.04, 0.18) - ramp(0.74, 0.9)) * (1 - carry);
  const box = {
    x: -0.05 - 0.29 * out,
    distance: 0.54 - 0.235 * out,
    up: -0.09 - 0.093 * out,
    fresh: phase >= 0.46 || beltTime <= 0,
    lid,
  };
  function point(distance: number, up = 0) {
    return {
      y: y - distance * sin + up * cos,
      z: z + distance * cos + up * sin,
    };
  }
  function arm(side: number) {
    const right = side > 0;
    const grip = right
      ? point(0.26, -0.105)
      : point(
          0.575 + reach * (box.distance - 0.575),
          -0.063 + reach * (box.up + 0.063),
        );
    const hand = {
      x: right ? 0.11 : 0.04 + reach * (box.x - 0.135 - 0.04),
      ...grip,
    };
    // Two rigid segments, with the elbow pulled down and out to clear the chest.
    const dx = hand.x - side * 0.2,
      dy = hand.y - sy,
      dz = hand.z - sz;
    const length = Math.hypot(dx, dy, dz);
    const ux = dx / length,
      uy = dy / length,
      uz = dz / length;
    const poleX = side * (0.55 + 0.5 * smooth(m.pose - 1)),
      poleY = -1 + 0.55 * smooth(m.pose - 1);
    const dot = ux * poleX + uy * poleY;
    const px = poleX - dot * ux,
      py = poleY - dot * uy,
      pz = -dot * uz;
    const offset =
      Math.sqrt(Math.max(0, 0.343 ** 2 - length ** 2 / 4)) /
      Math.hypot(px, py, pz);
    const elbow = {
      x: side * 0.2 + dx / 2 + px * offset,
      y: sy + dy / 2 + py * offset,
      z: sz + dz / 2 + pz * offset,
    };
    return { hand, elbow };
  }
  return { y, z, lower, point, arm, box };
}
