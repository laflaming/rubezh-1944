import type { Man } from "./units";
import { setupTime } from "./support";

const smooth = (v: number) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};

// Local coordinates follow the soldier. Blend to the shoulder before the legs open.
export function gunPose(m: Man, setup: number, sy: number, sz: number) {
  const stride = Math.min(1, m.walk / 2.6);
  const carry = m.port
    ? 0
    : (1 - smooth(setup / (setupTime * 0.38))) * (1 - smooth(m.pose - 1));
  const sway = carry * stride * Math.sin(m.phase);
  const lower = carry * 0.265 + sway * 0.045;
  const y = sy - 0.148 * carry + 0.014 * sway;
  const z = sz - 0.055 * carry - 0.027 * m.kick;
  const sin = Math.sin(lower),
    cos = Math.cos(lower);
  const feed =
    Math.sin(Math.PI * Math.min(1, Math.max(0, m.reload / 2.6))) * (1 - carry);
  function point(distance: number, up = 0) {
    return {
      y: y - distance * sin + up * cos,
      z: z + distance * cos + up * sin,
    };
  }
  function arm(side: number) {
    const right = side > 0;
    const grip = point(
      right ? 0.26 : 0.575 - 0.135 * feed,
      right ? -0.105 : -0.063 - 0.095 * feed,
    );
    const hand = { x: right ? 0.11 : 0.04 - 0.135 * feed, ...grip };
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
  return { y, z, lower, point, arm };
}
