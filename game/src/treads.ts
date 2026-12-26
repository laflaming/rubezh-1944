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
const end = 2.16,
  radius = 0.47,
  straight = 2 * end,
  arc = Math.PI * radius;
export const loopLength = 2 * (straight + arc);
export const linkCount = 50;
export const pitch = loopLength / linkCount;
export function linkPose(distance: number) {
  let t = ((distance % loopLength) + loopLength) % loopLength;
  if (t < straight) return { z: end - t, y: 0.54 - radius, angle: 0 };
  t -= straight;
  if (t < arc) {
    const a = t / radius;
    return {
      z: -end - radius * Math.sin(a),
      y: 0.54 - radius * Math.cos(a),
      angle: a,
    };
  }
  t -= arc;
  if (t < straight) return { z: t - end, y: 0.54 + radius, angle: Math.PI };
  const a = (t - straight) / radius;
  return {
    z: end + radius * Math.sin(a),
    y: 0.54 + radius * Math.cos(a),
    angle: Math.PI + a,
  };
}
