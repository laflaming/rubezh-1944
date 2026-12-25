import { height } from "./map";
import type { Man } from "./units";
import { setupTime } from "./support";
// Local +Z points down the barrel. Each foot follows the terrain independently.
export function bipodFoot(
  m: Man,
  side: number,
  setup: number,
  hingeY: number,
  hingeZ: number,
  lower = 0,
) {
  const t = Math.min(1, Math.max(0, (setup / setupTime - 0.38) / 0.62));
  const opened = t * t * (3 - 2 * t);
  const foldedY = hingeY + 0.32 * Math.sin(lower) - 0.055 * Math.cos(lower);
  const x = 0.083 + side * (0.045 + 0.155 * opened),
    z =
      hingeZ -
      (0.32 * Math.cos(lower) + 0.055 * Math.sin(lower)) * (1 - opened) +
      0.055 * opened;
  const sin = Math.sin(m.angle),
    cos = Math.cos(m.angle);
  const floor =
    height(m.x + x * cos + z * sin, m.z - x * sin + z * cos) -
    height(m.x, m.z) -
    0.05;
  const y = foldedY + opened * (floor + 0.02 - foldedY);
  return { x, y, z, opened };
}
