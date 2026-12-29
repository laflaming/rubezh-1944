import { bridgeDeck } from "./bridgeDeck";
import { height } from "./map";
import type { World } from "./worlds";

export const bootDepth = 0.3;
export const bootForward = 0.04;
export const bootHeight = 0.165;
const halfDepth = bootDepth / 2;

export function infantryFooting(
  world: World,
  x: number,
  z: number,
  angle: number,
  ground: number,
) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  function surface(lateral: number, forward: number) {
    const wx = x + lateral * cos + forward * sin;
    const wz = z - lateral * sin + forward * cos;
    return bridgeDeck(wx, wz, world, height(wx, wz));
  }

  return (side: number, footZ: number, toePitch: number) => {
    const center = footZ + bootForward;
    const heel = surface(side, center - halfDepth);
    const toe = surface(side, center + halfDepth);
    const slope = -Math.atan2(toe - heel, bootDepth);
    const tiltClearance =
      Math.abs(Math.sin(toePitch)) * halfDepth +
      (Math.cos(toePitch) - 1) * (bootHeight / 2);
    return {
      lift: (heel + toe) / 2 - ground - 0.045 + tiltClearance,
      pitch: toePitch + slope,
    };
  };
}
