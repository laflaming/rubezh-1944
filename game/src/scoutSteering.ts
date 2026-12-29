import type { Vehicle } from "./armor";

const wheelbase = 2.56;
const curvature = new WeakMap<Vehicle, number>();

export function recordScoutTurn(
  vehicle: Vehicle,
  turn: number,
  travel: number,
) {
  // At crawling speed the game can pivot the hull. Limit the visual angle
  // rather than extrapolating a tighter physical turn from that motion.
  const rate =
    Math.abs(travel) < 1e-5
      ? 0
      : (turn * Math.sign(travel)) / Math.max(0.06, Math.abs(travel));
  curvature.set(vehicle, Math.max(-0.25, Math.min(0.25, rate)));
}

export function scoutWheelAngle(vehicle: Vehicle, axle: number) {
  const turn = curvature.get(vehicle) ?? 0;
  return Math.atan2(wheelbase * turn, 1 - axle * turn);
}
