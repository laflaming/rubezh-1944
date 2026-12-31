export type ScreenPoint = { x: number; y: number };
export type ScreenRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};
// Find the nearest centre whose entire footprint clears the HUD and viewport.
export function clearPlacementPoint(
  viewport: { width: number; height: number },
  preferred: ScreenPoint,
  footprint: { width: number; height: number },
  obstacles: readonly ScreenRect[],
  gap = 8,
): ScreenPoint | undefined {
  const hx = footprint.width / 2,
    hy = footprint.height / 2;
  if (
    ![
      viewport.width,
      viewport.height,
      preferred.x,
      preferred.y,
      hx,
      hy,
      gap,
    ].every(Number.isFinite) ||
    hx < 0 ||
    hy < 0 ||
    gap < 0 ||
    viewport.width < 2 * (hx + gap) ||
    viewport.height < 2 * (hy + gap)
  )
    return;
  const limits = {
    left: hx + gap,
    right: viewport.width - hx - gap,
    top: hy + gap,
    bottom: viewport.height - hy - gap,
  };
  const rects = obstacles.filter(
    (r) =>
      [r.left, r.right, r.top, r.bottom].every(Number.isFinite) &&
      r.right > r.left &&
      r.bottom > r.top,
  );
  const clamp = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, n));
  const xs = [
    preferred.x,
    limits.left,
    limits.right,
    ...rects.flatMap((r) => [r.left - hx - gap, r.right + hx + gap]),
  ].map((x) => clamp(x, limits.left, limits.right));
  const ys = [
    preferred.y,
    limits.top,
    limits.bottom,
    ...rects.flatMap((r) => [r.top - hy - gap, r.bottom + hy + gap]),
  ].map((y) => clamp(y, limits.top, limits.bottom));
  let best: ScreenPoint | undefined,
    score = Infinity;
  for (const x of new Set(xs))
    for (const y of new Set(ys)) {
      if (
        rects.some(
          (r) =>
            x + hx + gap > r.left &&
            x - hx - gap < r.right &&
            y + hy + gap > r.top &&
            y - hy - gap < r.bottom,
        )
      )
        continue;
      const distance = (x - preferred.x) ** 2 + (y - preferred.y) ** 2;
      if (distance < score) {
        best = { x, y };
        score = distance;
      }
    }
  return best;
}
