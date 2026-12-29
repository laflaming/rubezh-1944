const cycle = 2 * Math.PI;

export function infantryGait(phase: number, speed: number, pose: number) {
  const progress = phase / cycle;
  const motion = Math.min(1, Math.max(0, speed / 0.65));
  const kneel = Math.min(1, pose);
  const prone = Math.max(0, pose - 1);
  const stride = 0.38 - 0.12 * kneel - 0.08 * prone;
  const lift = 0.19 - 0.06 * kneel - 0.08 * prone;
  const rise = (0.5 - 0.5 * Math.cos(2 * phase)) * motion;
  const hip =
    0.91 - 0.37 * kneel - 0.34 * prone + (0.031 - 0.022 * prone) * rise;
  const back = -0.14 * kneel - 0.08 * prone;
  const lean = motion * (0.07 + 0.24 * kneel) * (1 - prone);

  function leg(side: number) {
    const offset = progress + (side === 1 ? 0 : 0.5);
    const step = offset - Math.floor(offset);
    // The planted foot moves back linearly relative to the advancing body.
    // Only the forward half of the cycle lifts it from the ground.
    const swing = Math.max(0, 2 * step - 1);
    const advance =
      step < 0.5 ? 1 - 4 * step : 2 * swing * swing * (3 - 2 * swing) - 1;
    const clearance = lift * Math.sin(Math.PI * swing) ** 2 * motion;
    const front = side === 1;
    const restingKneeY =
      (0.485 - (front ? 0.035 : 0.36) * kneel) * (1 - prone) + 0.124 * prone;
    const restingKneeZ =
      (0.065 + (front ? 0.24 : -0.08) * kneel) * (1 - prone) - 0.62 * prone;
    const restingFootZ =
      (front ? 0.29 : -0.47) * kneel * (1 - prone) - 1.04 * prone;
    const activeKneeY = (0.49 - 0.23 * kneel) * (1 - prone) + 0.124 * prone;
    const activeKneeZ = (0.1 + 0.04 * kneel) * (1 - prone) - 0.62 * prone;
    return {
      kneeY:
        restingKneeY + (activeKneeY - restingKneeY) * motion + 0.66 * clearance,
      kneeZ:
        restingKneeZ +
        (activeKneeZ - restingKneeZ + stride * advance * 0.6) * motion +
        clearance * 0.46,
      footY: 0.095 + clearance,
      footZ:
        restingFootZ * (1 - motion) +
        (back - 0.82 * prone + stride * advance) * motion,
      toe: 0.38 * prone + clearance * (0.9 - 2 * swing),
    };
  }

  return { hip, back, lean, kneel, prone, leg };
}
