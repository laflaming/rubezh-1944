import * as T from "three";
import { scene } from "./view";
import { height, type Point } from "./map";
import type { Battle } from "./combat";
const clouds = new T.InstancedMesh(
  new T.IcosahedronGeometry(1, 1),
  new T.MeshBasicMaterial({
    color: 0xb8b8b2,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  }),
  96,
);
clouds.frustumCulled = false;
scene.add(clouds);
const o = new T.Object3D();
let layer: HTMLElement;
export function engineeringVisual(
  g: Battle,
  project: (p: Point, h?: number) => Point,
) {
  clouds.count = 0;
  for (const c of g.fieldEngineering?.smoke ?? []) {
    if (c.until <= g.time) continue;
    for (let i = 0; i < 6 && clouds.count < 96; i++) {
      o.position.set(
        c.x + Math.sin(i * 2.4) * 2,
        height(c.x, c.z) + 1.4 + (i % 2),
        c.z + Math.cos(i * 2.4) * 2,
      );
      o.scale.set(3.2, 1.8, 3.2);
      o.updateMatrix();
      clouds.setMatrixAt(clouds.count++, o.matrix);
    }
  }
  clouds.instanceMatrix.needsUpdate = true;
  layer ??= Object.assign(document.createElement("div"), {
    id: "engineeringMarkers",
  });
  if (!layer.parentElement) document.getElementById("hud")!.append(layer);
  layer.replaceChildren();
  for (const d of g.fieldEngineering?.devices ?? [])
    if (d.active && d.revealed & (1 << g.player)) {
      const p = project(d, 0.15);
      if (p.x < 0 || p.z < 0 || p.x > innerWidth || p.z > innerHeight) continue;
      const badge = document.createElement("span");
      badge.textContent =
        d.kind === "demo" ? "З" : d.kind === "atMine" ? "ТМ" : "М";
      badge.style.left = p.x + "px";
      badge.style.top = p.z + "px";
      badge.className = d.team === g.player ? "own" : "enemy";
      layer.append(badge);
    }
}
