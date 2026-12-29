// Local +Z points forward. The lower run moves backwards relative to the hull.
// A positive yaw carries the left track farther than the right one.
export function treadTravel(
  distance: number,
  yaw: number,
  side: number,
  scaleX: number,
  scaleZ: number,
) {
  return (distance - side * 1.19 * scaleX * yaw) / scaleZ;
}
function trackLoop(
  end: number,
  radius: number,
  centerY: number,
  count: number,
) {
  const straight = 2 * end;
  const arc = Math.PI * radius;
  const length = 2 * (straight + arc);
  return {
    count,
    length,
    pitch: length / count,
    pose(distance: number) {
      let t = ((distance % length) + length) % length;
      if (t < straight) return { z: end - t, y: centerY - radius, angle: 0 };
      t -= straight;
      if (t < arc) {
        const a = t / radius;
        return {
          z: -end - radius * Math.sin(a),
          y: centerY - radius * Math.cos(a),
          angle: a,
        };
      }
      t -= arc;
      if (t < straight)
        return { z: t - end, y: centerY + radius, angle: Math.PI };
      const a = (t - straight) / radius;
      return {
        z: end + radius * Math.sin(a),
        y: centerY + radius * Math.cos(a),
        angle: Math.PI + a,
      };
    },
  };
}

const standard = trackLoop(2.16, 0.47, 0.54, 50);
export const {
  length: loopLength,
  count: linkCount,
  pitch,
  pose: linkPose,
} = standard;
export const lightTrack = trackLoop(1.73, 0.42, 0.46, 42);
