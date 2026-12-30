import { trailSampler, dry, type Mark } from "./trails";
import { impactBudget } from "./particles";
import * as T from "three";
import { scene, camera } from "./view";
import { height } from "./map";
import { dangerRadius } from "./weapons";
import type { Shell } from "./armor";
import type { Squad } from "./units";
import type { Shot } from "./combat";
const beam = new T.InstancedMesh(
  new T.BoxGeometry(),
  new T.MeshBasicMaterial({ color: 0xffdf92 }),
  64,
);
beam.frustumCulled = false;
export const ring = new T.Mesh(
  new T.RingGeometry(4.27, 4.36, 72),
  new T.MeshBasicMaterial({
    color: 0xffd788,
    transparent: true,
    opacity: 0.76,
  }),
);
ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.21;
scene.add(beam, ring);
import { sound } from "./audio";
export { enable, prepareAudio, suspendAudio } from "./audio";
export function feather() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  let g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.48, "rgba(255,255,255,.62)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}
const soft = feather();
const puff = new T.InstancedMesh(
  new T.PlaneGeometry(2.4, 2.4),
  new T.MeshBasicMaterial({
    transparent: true,
    map: soft,
    opacity: 0.87,
    depthWrite: false,
  }),
  100,
);
puff.frustumCulled = false;
scene.add(puff);
const shade = new T.Color();
let cloudLimit = 100;
function cloud(x: number, y: number, z: number, r: number, color: number) {
  if (puff.count >= cloudLimit) return;
  o.quaternion.copy(camera.quaternion);
  o.position.set(x, y, z);
  o.scale.setScalar(r);
  o.updateMatrix();
  puff.setMatrixAt(puff.count, o.matrix);
  puff.setColorAt(puff.count++, shade.setHex(color));
}

const bits = new T.InstancedMesh(
  new T.BoxGeometry(),
  new T.MeshBasicMaterial({ color: 0x5b4935 }),
  96,
);
bits.frustumCulled = false;
scene.add(bits);
const warnings = [0, 1].map(() => {
  const r = new T.Mesh(
    new T.RingGeometry(dangerRadius - 0.17, dangerRadius, 48),
    new T.MeshBasicMaterial({
      color: 0xff5836,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  r.rotation.x = -Math.PI / 2;
  r.renderOrder = 8;
  scene.add(r);
  return r;
});
const o = new T.Object3D();
export function effects(
  shots: Shot[],
  mute: boolean,
  shells: Shell[],
  squads: Squad[],
  time: number,
) {
  sound(shots, squads, time, mute);
  bits.count = 0;
  puff.count = 0;
  const first = Math.max(0, shots.length - 32);
  let hits = 0;
  for (let i = first; i < shots.length; i++) {
    const kind = shots[i].kind;
    if (kind === "impact" || kind === "bounce") hits++;
  }
  const { clouds, fragments } = impactBudget(hits);
  cloudLimit = 100 - hits * clouds;
  details(squads, time);
  warnings.forEach((r, t) => {
    const f = shells.find((s) => s.team === t && s.kind === "barrage");
    r.visible = !!f;
    if (f) {
      r.material.opacity = 0.6 + 0.3 * Math.sin(time * 8);
      r.position.set(f.from.x, height(f.from.x, f.from.z) + 0.1, f.from.z);
    }
  });
  for (const f of shells) {
    if (f.kind === "barrage") {
      const left = f.duration - f.age;
      if (left < 0.55)
        cloud(
          f.to.x,
          height(f.to.x, f.to.z) + left * 30,
          f.to.z,
          0.24,
          0xffd69a,
        );
      continue;
    }
    const t = f.age / f.duration,
      x = f.from.x + (f.to.x - f.from.x) * t,
      z = f.from.z + (f.to.z - f.from.z) * t;
    cloud(
      x,
      height(x, z) +
        2 -
        t +
        (f.kind === "mortar" ? 9 : 0.7) * Math.sin(Math.PI * t),
      z,
      0.165,
      0xffdc84,
    );
  }
  for (const s of squads)
    if (s.vehicle && s.men[0].hp < 60) {
      const m = s.men[0];
      for (let i = 0; i < 9; i++) {
        const t = (time * 0.45 + i / 9) % 1;
        cloud(
          m.x + 1.6 * t,
          height(m.x, m.z) + 1.6 + t * 4,
          m.z + 0.28 * Math.sin(i),
          0.25 + t * 0.55,
          m.hp <= 0 && t < 0.18 ? 0xff8f27 : 0x363431,
        );
      }
    }
  beam.count = 0;
  for (let k = first; k < shots.length; k++) {
    const f = shots[k];
    let a = f.from,
      b = f.to;
    if (f.kind === "impact" || f.kind === "bounce") {
      cloudLimit += clouds;
      const t = f.age;
      for (let n = 0; n < fragments; n++) {
        const j = Math.floor((n * 9) / fragments);
        const h = 0.18 + (2 + j * 0.47) * t - 6 * t * t;
        if (h <= 0) continue;
        o.position.set(
          a.x + Math.cos(j * 2.4) * t * 3,
          height(a.x, a.z) + h,
          a.z + Math.sin(j * 2.4) * t * 3,
        );
        o.rotation.set(j + t * 8, j - t * 4, t * 9);
        o.scale.set(0.12, 0.1, 0.27);
        o.updateMatrix();
        if (bits.count < 96) bits.setMatrixAt(bits.count++, o.matrix);
      }

      for (let n = 0; n < clouds; n++) {
        const i = clouds === 10 ? n : (n * 2 * Math.PI) / clouds;
        cloud(
          a.x + Math.cos(i) * Math.min(0.25, t) * 7 + t,
          height(a.x, a.z) + 0.3 + t * (i + 2) * 0.28,
          a.z + Math.sin(i) * Math.min(0.25, t) * 7,
          (0.55 + Math.sqrt(t) * 1.7) * (1 - t / 1.2),
          f.age < 0.1 ? 0xffb841 : 0x84735c,
        );
      }
      continue;
    }
    if (f.kind === "cannon") {
      const t = 4 / Math.max(1, Math.hypot(a.x - b.x, a.z - b.z));
      cloud(
        a.x + (b.x - a.x) * t,
        height(a.x, a.z) + 2,
        a.z + (b.z - a.z) * t,
        0.6 - f.age * 2,
        0xffbf49,
      );
      continue;
    }
    let start = new T.Vector3(a.x, height(a.x, a.z) + (f.muzzle ?? 1.4), a.z),
      end = new T.Vector3(b.x, height(b.x, b.z) + (f.chest ?? 1), b.z);
    o.position.copy(start).lerp(end, 0.17 + f.age * 4);
    o.lookAt(end);
    o.scale.set(0.042, 0.042, start.distanceTo(end) * 0.23);
    o.updateMatrix();
    beam.setMatrixAt(beam.count++, o.matrix);
    o.position
      .copy(start)
      .lerp(end, Math.min(1, 1.3 / Math.max(0.01, start.distanceTo(end))));
    o.scale.setScalar(0.17);
    o.updateMatrix();
    beam.setMatrixAt(beam.count++, o.matrix);
  }
  bits.instanceMatrix.needsUpdate = true;
  puff.instanceMatrix.needsUpdate = true;
  if (puff.instanceColor) puff.instanceColor.needsUpdate = true;
  beam.instanceMatrix.needsUpdate = true;
}
const crater = new T.InstancedMesh(
  new T.PlaneGeometry(2.9, 2.9),
  new T.MeshBasicMaterial({
    map: soft,
    color: 0x1d1108,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  }),
  96,
);
crater.frustumCulled = false;
scene.add(crater);
let lastCrater: { x: number; z: number } | undefined;
export function scars(points: { x: number; z: number }[]) {
  if (crater.count === points.length && lastCrater === points.at(-1)) return;
  lastCrater = points.at(-1);
  crater.count = 0;
  for (const { x, z } of points) {
    o.rotation.set(
      -Math.PI / 2 + Math.atan((height(x, z - 1) - height(x, z + 1)) * 0.5),
      Math.atan((height(x - 1, z) - height(x + 1, z)) * 0.5),
      0,
    );
    o.position.set(x, height(x, z) + 0.055, z);
    o.scale.set(1.15, 0.92, 1);
    o.updateMatrix();
    crater.setMatrixAt(crater.count++, o.matrix);
  }
  crater.instanceMatrix.needsUpdate = true;
}

const shades = new T.InstancedMesh(
  new T.PlaneGeometry(1, 1),
  new T.MeshBasicMaterial({
    map: soft,
    transparent: true,
    color: 0x171109,
    opacity: 0.66,
    depthWrite: false,
  }),
  160,
);
function trackBatch(tire: boolean, capacity: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 48;
  const ctx = canvas.getContext("2d")!;
  const bar = (x: number, y: number, w: number, h: number, alpha: number) => {
    ctx.fillStyle = "rgba(255,255,255," + alpha + ")";
    ctx.fillRect(x, y, w, h);
  };
  const wash = ctx.createLinearGradient(0, 0, 64, 0);
  for (const [at, a] of [
    [0, 0],
    [0.15, 0.42],
    [0.85, 0.42],
    [1, 0],
  ])
    wash.addColorStop(at, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 64, 48);
  if (tire) {
    for (const x of [7, 21, 35, 49]) bar(x, 0, 7, 48, 0.58);
    for (let i = 0; i < 4; i++) bar(4, 12 * i, 56, 4, 0.45);
  } else {
    for (const y of [2, 24]) {
      bar(5, y, 54, 14, 0.62);
      bar(12, y + 4, 40, 5, 0.88);
      for (const x of [0, 56]) bar(x, y + 5, 8, 13, 0.68);
    }
  }
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 0.34),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      color: 0x362719,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    }),
    capacity,
  );
  mesh.count = 0;
  mesh.name = tire ? "tire-marks" : "tread-marks";
  mesh.frustumCulled = false;
  mesh.renderOrder = -12;
  scene.add(mesh);
  let cursor = 0;
  return {
    clear() {
      cursor = mesh.count = 0;
    },
    stamp(m: Mark) {
      mesh.setMatrixAt(cursor, groundMatrix(m.x, m.z, m.angle, m.width, 1));
      cursor = (cursor + 1) % capacity;
      mesh.count = Math.min(mesh.count + 1, capacity);
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
const tread = trackBatch(false, 640),
  tire = trackBatch(true, 240),
  trails = trailSampler();
shades.frustumCulled = false;
scene.add(shades);
let lastTime = -1;
function stampHeight(x: number, z: number) {
  return Math.abs(x) < 3.5 && Math.abs(z) < 3.54 ? 0.17 : height(x, z) + 0.055;
}
function groundMatrix(
  x: number,
  z: number,
  angle: number,
  w: number,
  d: number,
) {
  const ax = Math.atan((height(x, z - 1) - height(x, z + 1)) * 0.5),
    az = Math.atan((height(x + 1, z) - height(x - 1, z)) * 0.5);
  o.position.set(x, stampHeight(x, z), z);
  o.rotation.set(ax, 0, az);
  o.rotateY(angle);
  o.rotateX(-Math.PI / 2);
  o.scale.set(w, d, 1);
  o.updateMatrix();
  return o.matrix;
}
export function resetTracks() {
  trails.reset();
  tread.clear();
  tire.clear();
  lastTime = -1;
}
function details(squads: Squad[], time: number) {
  if (time < lastTime || lastTime < 0) resetTracks();
  lastTime = time;
  trails.update(squads, time, (m) => (m.tire ? tire : tread).stamp(m));
  shades.count = 0;
  for (const s of squads)
    for (const m of s.men) {
      if (m.hp <= 0) continue;
      if (!s.vehicle) {
        if (shades.count < 160)
          shades.setMatrixAt(
            shades.count++,
            groundMatrix(m.x + 0.2, m.z + 0.11, m.angle, 1.08, 1.35),
          );
        continue;
      }
      if (m.walk < 0.08) continue;
      for (let i = 0; i < 3; i++) {
        const a = (time * 1.4 + i / 3) % 1;
        const x =
          m.x - 1.9 * Math.sin(m.angle) * Math.sign(s.vehicle.speed) + 0.35 * i;
        const z = m.z - 1.9 * Math.cos(m.angle) * Math.sign(s.vehicle.speed);
        if (dry(x, z))
          cloud(
            x,
            height(x, z) + a * 0.8,
            z,
            0.16 * m.walk * (1 - a),
            0xb19b78,
          );
      }
    }
  shades.instanceMatrix.needsUpdate = true;
}
