import { pt, type Point } from "./map";
type Box = Point & { w: number; h: number };
let occupied: Box[] = [];
export const badges = new Map<number, Point>();
export const warningBadges = new Map<number, Point>();
let width = 0,
  height = 0;
let warningGrid: Point[] = [];
export function beginMarkers(w: number, h: number) {
  if (width !== w || height !== h) {
    warningGrid = [];
    const dx = Math.max(70, (w - 160) / 10),
      dz = Math.max(36, (h - 158) / 8);
    for (let z = 84; z <= h - 74; z += dz)
      for (let x = 80; x <= w - 80; x += dx) warningGrid.push(pt(x, z));
  }
  width = w;
  height = h;
  occupied = [];
  badges.clear();
  warningBadges.clear();
}
export function reservePanel(anchor: Point, w: number, h: number) {
  occupied.push({ ...anchor, w, h });
}
export function reserveHull(anchor: Point, r: number) {
  occupied.push({ ...anchor, w: r * 1.35, h: r });
}
const offsets = [
  [0, 0],
  [0, -29],
  [0, 29],
  [-48, 0],
  [48, 0],
  [-48, -29],
  [48, -29],
  [0, -58],
  [-90, 0],
  [90, 0],
  [0, 58],
];
const unitOffsets = [
  ...offsets,
  [-140, 0],
  [140, 0],
  [-140, -29],
  [140, -29],
  [-140, 29],
  [140, 29],
];
const warningOffsets = [
  [0, 0],
  [-140, 0],
  [140, 0],
  [0, -36],
  [0, 36],
  [-140, -36],
  [140, -36],
  [-140, 36],
  [140, 36],
  [0, -72],
  [0, 72],
];
function place(anchor: Point, w: number, min: number, candidates = offsets) {
  if (
    anchor.x < 0 ||
    anchor.x > width ||
    anchor.z < 0 ||
    anchor.z > height - 45
  )
    return;
  for (const [dx, dz] of candidates) {
    const x = anchor.x + dx,
      z = anchor.z + dz;
    if (z < min + 54 || z > height - 74 || x < w / 2 || x > width - w / 2)
      continue;
    if (x < Math.min(153, height * 0.22 + 18) + w / 2 && z < height * 0.22 + 48)
      continue;
    if (
      occupied.some(
        (p) =>
          Math.abs(p.x - x) < (p.w + w) / 2 + 4 &&
          Math.abs(p.z - z) < (p.h + min) / 2 + 4,
      )
    )
      continue;
    occupied.push({ x, z, w, h: min });
    return pt(x, z);
  }
}
export function unitMarker(id: number, anchor: Point, tank: boolean) {
  const p = place(
    pt(anchor.x, anchor.z - 13),
    tank ? 107 : 50,
    23,
    warningBadges.size ? unitOffsets : offsets,
  );
  if (p) badges.set(id, p);
  return p;
}
export function siteMarker(anchor: Point, text: string) {
  return place(anchor, Math.max(48, text.length * 7 + 10), 14);
}

// The fixed box matches .incoming in style.css. Reserve warnings before
// unit and sector labels so imminent artillery stays legible in a crowd.
export function warningMarker(team: number, anchor: Point) {
  let p = place(anchor, 132, 30, warningOffsets);
  if (
    !p &&
    anchor.x >= 0 &&
    anchor.x <= width &&
    anchor.z >= 0 &&
    anchor.z <= height - 45
  ) {
    // Dense HUD panels can block every nearby slot. Search a small viewport
    // grid only as a fallback; the actual warning ring stays at its target.
    const candidates = warningGrid
      .map((cell) => [cell.x - anchor.x, cell.z - anchor.z])
      .sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]);
    p = place(anchor, 132, 30, candidates);
  }
  if (p) warningBadges.set(team, p);
  return p;
}
