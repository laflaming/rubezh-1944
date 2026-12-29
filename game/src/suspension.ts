import { height } from "./map";
import type { Chassis } from "./weapons";
import { deckEnd, deckTop, deckWidth, plankSpacing } from "./bridgeDeck";
import { worlds, type World } from "./worlds";

// The timber deck is 10 cm high. Blend the lip over a wheel contact patch.
export function surface(x: number, z: number, world: World = worlds.crossing) {
  const ground = height(x, z);
  const end = deckEnd - Math.abs(z);
  if (end <= -plankSpacing / 2) return ground;
  let lip = -Infinity;
  for (const center of world.bridges)
    lip = Math.max(lip, Math.min(deckWidth / 2 - Math.abs(x - center), end));
  return (
    ground +
    Math.max(0, deckTop - ground) *
      Math.min(1, Math.max(0, 0.5 + lip / plankSpacing))
  );
}

export function runningGear(
  x: number,
  z: number,
  yaw: number,
  kind: Chassis = "armor",
  sample = surface,
) {
  const heavy = kind === "heavy",
    car = kind === "scout",
    light = kind === "light",
    carrier = kind === "carrier";
  const sx = heavy ? 1.16 : 1,
    sy = heavy ? 1.08 : 1,
    sz = heavy ? 1.14 : 1;
  const half = (car ? 1 : carrier ? 1.04 : light ? 1.06 : 1.19) * sx;
  const reach = (car ? 1.4 : light ? 1.6 : carrier ? 1.9 : 2.16) * sz;
  const sin = Math.sin(yaw),
    cos = Math.cos(yaw);
  const at = (u: number, w: number) =>
    sample(x + u * cos + w * sin, z - u * sin + w * cos);
  // Fit h = y + cross*u + along*w on symmetric support points.
  const left: number[] = [],
    right: number[] = [];
  let total = 0,
    cross = 0,
    along = 0;
  const step = reach / 3;
  for (let i = -3; i <= 3; i++) {
    const l = at(-half, i * step),
      r = at(half, i * step);
    left.push(l);
    right.push(r);
    total += l + r;
    cross += r - l;
    along += (l + r) * i;
  }
  const y = total / 14;
  cross /= 14 * half;
  along /= 56 * step;
  const pitch = -Math.atan(along),
    roll = Math.atan(cross * Math.cos(pitch));
  for (const side of [-1, 1]) {
    const offsets = side < 0 ? left : right;
    for (let i = 0; i < 7; i++) {
      const residual =
        offsets[i] - y - cross * side * half - along * (i - 3) * step;
      offsets[i] = Math.max(-0.14, Math.min(0.14, residual / sy));
    }
  }
  function offset(side: number, localZ: number) {
    const u = Math.max(0, Math.min(6, 3 + (localZ * sz) / step)),
      i = Math.min(5, Math.floor(u)),
      a = side < 0 ? left : right;
    return a[i] + (a[i + 1] - a[i]) * (u - i);
  }
  function flex(side: number, link: { y: number; z: number; angle: number }) {
    // Follow the load-bearing run, taper towards the fixed return run.
    const weight = (1 + Math.cos(link.angle)) / 2;
    if (weight < 1e-6) return;
    const gradient =
      (offset(side, link.z + 0.1) - offset(side, link.z - 0.1)) / 0.2;
    link.y += weight * offset(side, link.z);
    link.angle -= Math.atan(gradient) * weight;
  }
  return { y, pitch, roll, offset, flex };
}
