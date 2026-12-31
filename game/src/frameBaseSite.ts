import { clearPlacementPoint } from "./clearPlacementPoint";
import { adjust, focus, ground, settleCamera } from "./view";
import type { Point } from "./map";
// One adjustment on entering placement. Later camera gestures remain under player control.
export function frameBaseSite(
  point: Point,
  size: { w: number; d: number },
  project: (p: Point, height?: number) => Point,
) {
  const obstacles = [
    "actions",
    "cards",
    "squadsBar",
    "mini",
    "hint",
    "score",
    "openHQ",
    "pause",
  ]
    .map((id) => document.getElementById(id)!)
    .filter((el) => !el.hidden && el.getClientRects().length > 0)
    .map((el) => el.getBoundingClientRect());
  // Reproject after translation: terrain height and perspective affect the footprint.
  for (let i = 0; i < 4; i++) {
    const centre = project(point, 0.15);
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([x, z]) =>
      project(
        { x: point.x + (x * size.w) / 2, z: point.z + (z * size.d) / 2 },
        0.15,
      ),
    );
    const target = clearPlacementPoint(
      { width: innerWidth, height: innerHeight },
      { x: centre.x, y: centre.z },
      {
        width: Math.max(
          44,
          ...corners.map((p) => 2 * Math.abs(p.x - centre.x)),
        ),
        height: Math.max(
          44,
          ...corners.map((p) => 2 * Math.abs(p.z - centre.z)),
        ),
      },
      obstacles,
    );
    if (!target || Math.hypot(target.x - centre.x, target.y - centre.z) < 0.5)
      break;
    const from = ground(centre.x, centre.z),
      to = ground(target.x, target.y);
    focus.add(from.sub(to));
    adjust();
  }
  settleCamera();
}
