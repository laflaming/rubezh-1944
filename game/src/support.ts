import type { Squad, Man } from "./units";
export const supportGun = { range: 23, damage: 15, mag: 24, delay: 1.75 };
export const setupTime = 1.6,
  beltDuration = 3.7;
export function operatorOf(s: Squad) {
  const current = s.men[s.gunner];
  return current?.hp > 0 ? current : s.men.find((m) => m.hp > 0);
}
export function gunReady(s: Squad) {
  return s.setup >= setupTime && s.beltTime <= 0 && s.men[s.gunner]?.hp > 0;
}
export function pack(s: Squad) {
  if (s.retrieval) {
    const m = s.men[s.gunner];
    if (m) m.route = [];
    s.retrieval = undefined;
  }
  s.setup = 0;
  s.burst = 0;
}
export function deploy(s: Squad, dt: number): Man | undefined {
  if (!s.mg) return;
  s.beltTime = Math.max(0, s.beltTime - dt);
  if (s.retrieval && !s.retrieval.lifting) return;
  const crew = s.men.filter((m) => m.hp > 0);
  const operator = operatorOf(s);
  const first = operator ? s.men.indexOf(operator) : -1;
  if (first !== s.gunner) {
    pack(s);
    s.gunner = first;
  }
  if (
    !operator ||
    crew.length < 2 ||
    s.carrier != null ||
    s.boarding != null ||
    s.bounding ||
    crew.some((m) => m.route.length || m.walk > 0.2)
  ) {
    pack(s);
    return;
  }
  if (s.setup < setupTime) {
    const m = operator,
      delta = s.axis - m.angle;
    m.angle +=
      Math.atan2(Math.sin(delta), Math.cos(delta)) *
      Math.min(1, dt / Math.max(dt, setupTime - s.setup));
  }
  s.setup = Math.min(setupTime, s.setup + dt);
  if (s.setup >= setupTime) s.retrieval = undefined;
  return gunReady(s) ? operator : undefined;
}

import { clear, dist, pt, type Block, type Point } from "./map";
export const halfArc = Math.PI / 4;
export function withinArc(axis: number, m: Point, p: Point) {
  const length = dist(m, p);
  return (
    length > 0 &&
    (p.x - m.x) * Math.sin(axis) + (p.z - m.z) * Math.cos(axis) >=
      length * Math.cos(halfArc) - 1e-9
  );
}
export function face(s: Squad, p: Point) {
  const crew = s.men.filter((m) => m.hp > 0),
    m = operatorOf(s);
  if (
    !m ||
    !s.mg ||
    crew.length < 2 ||
    s.carrier != null ||
    s.boarding != null ||
    (!s.inside && s.house != null) ||
    dist(m, p) < 0.25
  )
    return false;
  const dx = p.x - m.x,
    dz = p.z - m.z;
  if (m.port && (dz * m.port.sign <= 0 || Math.abs(dx) >= 3 * Math.abs(dz)))
    return false;
  const axis = Math.atan2(dx, dz);
  if (s.retrieval || Math.cos(axis - s.axis) < 0.999999) pack(s);
  s.axis = axis;
  return true;
}
// Approximate the edge for display only. Combat checks every target independently.
export function sectorEdge(
  m: Man,
  axis: number,
  blocks: Block[],
  range = supportGun.range,
) {
  const edge: Point[] = [];
  for (let i = -32; i <= 32; i++) {
    const a = axis + (i * halfArc) / 32,
      x = Math.sin(a),
      z = Math.cos(a);
    const at = (d: number) => pt(m.x + d * x, m.z + d * z);
    let end = range;
    if (!clear(m, at(end), blocks)) {
      let lo = 0;
      for (let k = 0; k < 9; k++) {
        const mid = (lo + end) / 2;
        if (clear(m, at(mid), blocks)) lo = mid;
        else end = mid;
      }
      end = lo;
    }
    edge.push(at(end));
  }
  return edge;
}
