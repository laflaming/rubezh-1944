import { camera } from "./view";
import { armyOf } from "./armies";
import { atGunSpecs, atGunRules } from "./atGun";
import { Vector3 } from "three";
import { height, type Block, type Point, dist } from "./map";
import { type Squad, alive } from "./units";
import { operatorOf, sectorEdge, gunReady } from "./support";
const layer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
layer.id = "fireArc";
layer.innerHTML = '<path id="fan"/><path id="axis"/><path id="tip"/>';

let cached = "",
  edge: Point[] = [],
  map: Block[] | undefined;
export function displaySector(
  s: Squad | undefined,
  blocks: Block[],
  revision: number,
  width: number,
  h: number,
) {
  if (!layer.parentElement) document.getElementById("hud")!.prepend(layer);
  const crew = s?.mg || s?.atGun ? alive(s) : [],
    m = s && operatorOf(s);
  if (
    !s ||
    !m ||
    crew.length < 2 ||
    s.boarding != null ||
    crew.some((n) => n.route.length || n.walk > 0.2)
  ) {
    layer.style.display = "none";
    return;
  }
  layer.style.display = "block";
  layer.classList.toggle(
    "ready",
    s.atGun ? s.atGun.setup >= atGunRules.setup : gunReady(s),
  );
  const range = s.atGun ? atGunSpecs[armyOf(s)].range : undefined;
  const key = [s.id, m.x, m.z, s.axis, range, m.port?.sign, revision].join();
  if (map !== blocks || key !== cached) {
    map = blocks;
    cached = key;
    edge = sectorEdge(m, s.axis, blocks, range);
  }
  const xy = (p: Point) => p.x.toFixed(1) + " " + p.z.toFixed(1);
  // Clip the fan against the near plane before the perspective divide.
  const local = (p: Point) =>
    new Vector3(p.x, height(p.x, p.z) + 0.18, p.z).applyMatrix4(
      camera.matrixWorldInverse,
    );
  const project = (v: Vector3) => {
    const q = v.clone().applyMatrix4(camera.projectionMatrix);
    return { x: ((q.x + 1) * width) / 2, z: ((1 - q.y) * h) / 2 };
  };
  const start = local(m),
    points = edge.map(local),
    near = -camera.near;
  const cut = (a: Vector3, b: Vector3) =>
    a.clone().lerp(b, (near - a.z) / (b.z - a.z));
  const polygon = [start, ...points],
    clipped: Vector3[] = [];
  let prev = polygon[polygon.length - 1];
  for (const v of polygon) {
    if (v.z <= near !== prev.z <= near) clipped.push(cut(prev, v));
    if (v.z <= near) clipped.push(v);
    prev = v;
  }
  if (clipped.length < 3) {
    layer.style.display = "none";
    return;
  }
  const path = (i: number, value: string) => {
    const e = layer.children[i];
    if (e.getAttribute("d") !== value) e.setAttribute("d", value);
  };
  path(0, "M" + clipped.map((v) => xy(project(v))).join("L") + "Z");
  const end = points[32];
  if (start.z > near && end.z > near) {
    path(1, "");
    path(2, "");
    return;
  }
  const origin = project(start.z > near ? cut(start, end) : start),
    center = project(end.z > near ? cut(start, end) : end),
    d = dist(origin, center);
  path(1, "M" + xy(origin) + "L" + xy(center));
  const dx = (center.x - origin.x) / (d || 1),
    dz = (center.z - origin.z) / (d || 1);
  const at = (a: number, b: number) =>
    xy({ x: origin.x + dx * a - dz * b, z: origin.z + dz * a + dx * b });
  const r = Math.min(d - 3, 58);
  path(
    2,
    d < 22 ? "" : "M" + at(r - 11, 6) + "L" + at(r, 0) + "L" + at(r - 11, -6),
  );
}
