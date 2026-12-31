import { scoutWheelAngle } from "./scoutSteering";
import { infantryGait } from "./infantryGait";
import {
  bootDepth,
  bootForward,
  bootHeight,
  infantryFooting,
} from "./infantryFooting";
import { armyOf } from "./armies";
import { vehicleShadows } from "./contactShadow";
import { runningGear, surface } from "./suspension";
import { lightTrack, linkCount, linkPose, pitch, treadTravel } from "./treads";
import { graspTime, liftTime } from "./retrieve";
import { gunPose } from "./carry";
import { bipodFoot } from "./bipod";
import {
  sovietHullGeometry,
  t34TurretGeometry,
  is2TurretGeometry,
  ba64HullGeometry,
  ba64TurretGeometry,
  t70TurretGeometry,
} from "./sovietArmorGeometry";
import * as T from "three";
import { scene, renderer, camera, zoom, detail, currentWorld } from "./view";
import { height } from "./map";
import { alive, type Squad } from "./units";
const shadows = vehicleShadows(scene);
const geom = [
  new T.BoxGeometry(),
  new T.SphereGeometry(0.5, 9, 7),
  new T.CylinderGeometry(0.46, 0.52, 1, 9),
  new T.TorusGeometry(0.54, 0.023, 5, 26),
  sovietHullGeometry(),
  t34TurretGeometry(),
  is2TurretGeometry(),
  ba64HullGeometry(),
  ba64TurretGeometry(),
  t70TurretGeometry(),
];
const coarse = [
  geom[0],
  new T.SphereGeometry(0.5, 6, 4),
  new T.CylinderGeometry(0.46, 0.52, 1, 5),
  new T.TorusGeometry(0.54, 0.023, 3, 16),
  geom[4],
  geom[5],
  geom[6],
  geom[7],
  geom[8],
  geom[9],
];
const bounds = new T.Frustum(),
  sphere = new T.Sphere();
const matte = new T.MeshLambertMaterial(),
  lit = new T.MeshStandardMaterial();
let distant = false;
function inFrame(x: number, z: number, r: number) {
  sphere.center.set(x, height(x, z) + 1, z);
  sphere.radius = r;
  return bounds.intersectsSphere(sphere);
}
const batches = geom.map((g, i) => {
  let mesh: T.InstancedMesh = new T.InstancedMesh(
    g,
    i === 3 ? new T.MeshBasicMaterial() : lit,
    2048,
  );
  mesh.castShadow = false;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
});
const root = new T.Object3D(),
  local = new T.Object3D(),
  matrix = new T.Matrix4(),
  color = new T.Color();
function part(
  i: number,
  c: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rx = 0,
  rz = 0,
  ry = 0,
) {
  local.position.set(x, y, z);
  local.scale.set(w, h, d);
  local.rotation.set(rx, ry, rz, "YXZ");
  local.updateMatrix();
  let mesh = batches[i];
  // Long battles can leave many wrecks on screen alongside fresh armour.
  if (mesh.count === mesh.instanceMatrix.count) {
    const grown = new T.InstancedMesh(
      mesh.geometry,
      mesh.material,
      mesh.count * 2,
    );
    grown.frustumCulled = false;
    grown.instanceMatrix.array.set(mesh.instanceMatrix.array);
    grown.setColorAt(0, color);
    grown.instanceColor!.array.set(mesh.instanceColor!.array);
    grown.count = mesh.count;
    scene.remove(mesh);
    mesh.dispose();
    scene.add(grown);
    mesh = batches[i] = grown;
  }
  mesh.setMatrixAt(
    mesh.count,
    matrix.multiplyMatrices(root.matrix, local.matrix),
  );
  mesh.setColorAt(mesh.count++, color.setHex(c));
}
function limb(
  c: number,
  w: number,
  x: number,
  y: number,
  z: number,
  X: number,
  Y: number,
  Z: number,
) {
  const dx = X - x,
    dy = Y - y,
    dz = Z - z;
  part(
    2,
    c,
    (x + X) / 2,
    (y + Y) / 2,
    (z + Z) / 2,
    w,
    Math.hypot(dx, dy, dz) + 0.05,
    w,
    Math.atan2(dz, dy),
    -Math.atan2(dx, Math.hypot(dy, dz)),
  );
}
export function models(squads: Squad[], selected: number[]) {
  bounds.setFromProjectionMatrix(
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
  );
  distant = zoom > 54 || (zoom > 30 && detail <= 1);
  // At less than 16 projected pixels per metre small accessories are subpixel.
  const compact = distant && renderer.domElement.height / (zoom * 0.748) < 16;
  batches.forEach((b, i) => {
    b.count = 0;
    b.geometry = (distant ? coarse : geom)[i];
    if (i !== 3) b.material = distant ? matte : lit;
  });
  shadows.begin();
  for (const s of squads)
    if (s.vehicle && inFrame(s.men[0].x, s.men[0].z, 5)) {
      shadows.add(s, groundSurface);
      drawTank(s, selected.includes(s.id));
    }
  shadows.finish();
  for (const s of squads) {
    const job = s.engineer?.job;
    if (
      job?.kind !== "sandbags" ||
      !selected.includes(s.id) ||
      !inFrame(job.point.x, job.point.z, 4)
    )
      continue;
    const p = job.point;
    root.position.set(p.x, height(p.x, p.z) + 0.04, p.z);
    root.rotation.set(0, job.vertical ? Math.PI / 2 : 0, 0);
    root.updateMatrix();
    for (const k of [-1, 1]) part(0, 0xd1ae62, k * 2, 0.2, 0, 0.07, 0.4, 0.07);
    for (let j = 0; j < Math.ceil(Math.min(1, job.progress / 8) * 3); j++)
      for (let i = 0; i < 6; i++)
        part(
          0,
          0x94835a,
          (i - 2.5) * 0.66 + (j % 2 ? 0.12 : 0),
          0.12 + j * 0.23,
          0,
          0.64,
          0.24,
          0.54,
        );
  }
  for (const s of squads) {
    if (!s.atGun) continue;
    const m = alive(s)[0];
    if (!m || !inFrame(m.x, m.z, 4)) continue;
    root.position.set(m.x, height(m.x, m.z) + 0.06, m.z);
    root.rotation.set(0, m.angle, 0);
    root.updateMatrix();
    const army = armyOf(s),
      paint = army === 1 ? 0x5c6356 : army === 2 ? 0x56633c : 0x666344;
    const length = army === 1 ? 2.45 : army === 2 ? 2.1 : 1.8;
    if (selected.includes(s.id))
      part(3, 0x79e4f6, 0, 0.03, 0, 2.2, 2.2, 2.2, Math.PI / 2);
    part(0, paint, 0, 0.4, 0.1, 1.5, 0.16, 0.38);
    part(0, paint, 0, 0.9, 0.35, 1.45, 0.78, 0.1, -0.12);
    part(0, paint, 0, 0.88, 0.2 - m.kick * 0.13, 0.28, 0.25, 0.6);
    part(
      2,
      0x32392e,
      0,
      0.94,
      0.35 + length / 2 - m.kick * 0.13,
      0.13,
      length,
      0.13,
      Math.PI / 2,
    );
    if (army === 1)
      part(
        0,
        0x343b31,
        0,
        0.94,
        0.38 + length - m.kick * 0.13,
        0.24,
        0.19,
        0.27,
      );
    for (const k of [-1, 1]) {
      part(2, 0x252b27, k * 0.82, 0.43, 0.24, 0.76, 0.2, 0.76, 0, Math.PI / 2);
      part(2, paint, k * 0.94, 0.43, 0.24, 0.5, 0.035, 0.5, 0, Math.PI / 2);
      part(0, 0x353c30, k * 0.97, 0.43, 0.24, 0.04, 0.52, 0.06, m.phase * 0.4);
      limb(paint, 0.075, k * 0.24, 0.32, 0, k * 0.58, 0.11, -1.2);
      part(0, paint, k * 0.58, 0.08, -1.2, 0.3, 0.12, 0.24);
    }
  }
  for (const s of squads) {
    if (!s.mortar || s.carrier != null) continue;
    const m = alive(s)[0];
    if (!m || !inFrame(m.x, m.z, 3)) continue;
    const deployed = s.mortar.setup > 0;
    const angle = s.mortar.aim
      ? Math.atan2(s.mortar.aim.x - m.x, s.mortar.aim.z - m.z)
      : m.angle;
    root.position.set(m.x, height(m.x, m.z) + 0.06, m.z);
    root.rotation.set(0, angle, 0);
    root.updateMatrix();
    const paint =
      armyOf(s) === 1 ? 0x4a514b : armyOf(s) === 2 ? 0x56613b : 0x626046;
    if (deployed) {
      part(2, paint, 0, 0.04, 0.65, 0.7, 0.09, 0.7);
      part(
        2,
        0x2d3431,
        0,
        0.56 - m.kick * 0.05,
        0.85,
        0.15,
        1.15,
        0.15,
        Math.PI / 5,
      );
      for (const k of [-1, 1])
        limb(paint, 0.035, k * 0.42, 0.02, 1.04, 0, 0.65, 0.92);
      part(0, paint, 0.64, 0.14, 0.5, 0.37, 0.28, 0.58);
    } else {
      part(2, paint, 0, 1.15, -0.3, 0.16, 1.12, 0.16, -0.2);
      part(0, paint, 0, 0.95, -0.44, 0.62, 0.09, 0.62, Math.PI / 2);
    }
  }
  for (const s of squads) {
    const r = s.retrieval;
    if (!r || s.gunner < 0 || s.setup >= graspTime || !inFrame(r.x, r.z, 1.65))
      continue;
    root.position.set(r.x, height(r.x, r.z) + 0.25, r.z);
    root.rotation.set(0, r.angle, 0);
    root.updateMatrix();
    part(0, 0x383932, 0.083, 0, 0.43, 0.081, 0.104, 0.87);
    part(0, 0x292e2d, 0.083, 0, 0.45, 0.15, 0.17, 0.48);
    part(0, 0x64633f, -0.05, -0.09, 0.54, 0.18, 0.21, 0.26);
    part(2, 0x282622, 0.083, 0.022, 0.94, 0.055, 0.48, 0.055, Math.PI / 2);
    for (const k of [-1, 1])
      limb(
        0x262b26,
        0.035,
        0.083 + k * 0.032,
        0,
        0.8,
        0.083 + k * 0.2,
        -0.22,
        0.855,
      );
  }
  for (let s of squads)
    for (let m of alive(s)) {
      if (s.vehicle || !inFrame(m.x, m.z, 1.65)) continue;
      root.rotation.set(0, 0, 0, "XYZ");
      const ground = m.port?.floor ?? height(m.x, m.z);
      root.position.set(m.x, ground + 0.05, m.z);
      root.rotation.x = m.hit > 0 ? -0.13 : 0;
      root.rotation.y = m.angle;
      root.updateMatrix();
      const german = armyOf(s) === 1,
        soviet = armyOf(s) === 2;
      let coat = soviet ? 0x73764a : german ? 0x545956 : 0x807447,
        pants = soviet ? 0x474f32 : german ? 0x3c4344 : 0x4a4a31,
        boot = 0x2e251f;
      const { kneel, prone, hip, back, lean, leg } = infantryGait(
        m.phase,
        m.walk,
        m.pose,
      );
      const footing =
        !distant && !m.port && m.hit <= 0
          ? infantryFooting(currentWorld, m.x, m.z, m.angle, ground)
          : undefined;
      const collecting =
        s.retrieval && m === s.men[s.gunner] && s.setup < graspTime;
      const operator =
        !collecting && s.mg && s.strength >= 2 && m === s.men[s.gunner];
      const braced = operator && !m.port && prone > 0.85 && s.setup > 0;
      const loading = Math.sin((Math.PI * m.reload) / 2.6);
      const reach =
        s.retrieval?.lifting && m === s.men[s.gunner]
          ? Math.max(0, 1 - Math.abs(s.setup - graspTime) / 0.4)
          : 0;
      const pitch = 0.14 + prone * 1.14 + lean + reach * (1 - prone) * 1.14;
      const sy = hip + 0.5 * Math.cos(pitch),
        sz = back + 0.5 * Math.sin(pitch);
      const gun =
        operator || (collecting && s.retrieval?.lifting && s.setup > 0.4)
          ? gunPose(
              m,
              s.setup,
              sy,
              sz,
              s.beltTime,
              !!s.retrieval && s.setup < liftTime,
            )
          : undefined;
      const lower = gun?.lower ?? (0.5 - 0.29 * prone) * loading,
        pull = gun ? 0 : 0.092 * m.kick;
      const weaponY = gun?.y ?? sy,
        weaponZ = gun?.z ?? sz - pull;
      if (selected.includes(s.id))
        part(3, 0x79e4f6, 0, 0.035, 0, 1, 1, 1, Math.PI / 2);
      for (const k of [-1, 1]) {
        const front = k === 1;
        const { kneeY, kneeZ, footY, footZ, toe } = leg(k);
        const side = k * (0.115 + 0.09 * prone);
        const contact = footing?.(side, footZ, toe);
        const lift = contact?.lift ?? 0;
        const knee = kneeY + lift * 0.38;
        limb(pants, 0.2, k * 0.1, hip, back, side, knee, kneeZ);
        limb(pants, 0.166, side, knee, kneeZ, side, footY + lift, footZ);
        part(
          0,
          boot,
          side,
          footY + lift,
          footZ + bootForward,
          0.17,
          bootHeight,
          bootDepth,
          contact?.pitch ?? toe,
        );
        const arm = gun?.arm(k);
        const grip = front ? 0.28 : 0.61;
        const handX = arm?.hand.x ?? 0.077,
          handZ = arm?.hand.z ?? sz + grip * Math.cos(lower) - pull,
          handY = arm?.hand.y ?? sy - grip * Math.sin(lower) - 0.055;
        const elbowX = arm?.elbow.x ?? k * 0.3,
          elbowY = arm?.elbow.y ?? sy - 0.245 - lower * 0.16 + 0.065 * prone,
          elbowZ = arm?.elbow.z ?? sz + (front ? 0.04 : 0.31);
        limb(coat, 0.174, k * 0.2, sy, sz, elbowX, elbowY, elbowZ);
        limb(coat, 0.142, elbowX, elbowY, elbowZ, handX, handY, handZ);
        if (compact) continue;
        part(1, 0xb38663, handX, handY, handZ, 0.13, 0.14, 0.15);
        part(
          0,
          0x5a5135,
          0.17 * k,
          hip + 0.105,
          back + 0.165,
          0.146,
          0.18,
          0.09,
          pitch,
        );
      }
      part(
        2,
        coat,
        0,
        (hip + sy) / 2,
        (back + sz) / 2,
        0.505,
        0.62,
        0.37,
        pitch,
      );
      if (!compact)
        part(2, boot, 0, hip + 0.058, back, 0.51, 0.09, 0.39, pitch);
      part(
        0,
        pants,
        0,
        sy - 0.15 * Math.cos(pitch) + 0.214 * Math.sin(pitch),
        sz - 0.15 * Math.sin(pitch) - 0.214 * Math.cos(pitch),
        0.385,
        0.41,
        0.225,
        pitch,
      );
      const headY = sy + 0.197 - 0.068 * prone,
        headZ = sz + 0.062 + 0.139 * prone;
      part(1, 0xb58c68, -0.025, headY, headZ, 0.275, 0.37, 0.29);
      part(1, pants, -0.025, headY + 0.13, headZ - 0.025, 0.406, 0.279, 0.413);
      if (!compact)
        part(2, pants, -0.025, headY + 0.083, headZ, 0.42, 0.05, 0.445);
      if (collecting && s.retrieval?.lifting) continue;
      if (s.engineer) {
        part(0, 0x4e533b, 0, sy - 0.1, sz - 0.23, 0.34, 0.4, 0.16);
        const working =
          !!s.engineer.job || !!s.engineer.work || s.engineer.building != null;
        part(
          2,
          0x775d39,
          working ? 0.3 : -0.22,
          working ? sy - 0.14 : sy,
          working ? sz + 0.38 : sz - 0.33,
          0.04,
          0.65,
          0.04,
          working ? -0.6 : 0.2,
        );
        part(
          0,
          0x3e4440,
          working ? 0.3 : -0.22,
          working ? sy - 0.4 : sy - 0.3,
          working ? sz + 0.55 : sz - 0.38,
          0.18,
          0.24,
          0.045,
          working ? -0.6 : 0.2,
        );
        if (s.engineer.equipment === "flamer")
          part(2, 0x64714b, 0.15, sy - 0.15, sz - 0.35, 0.15, 0.45, 0.15);
        if (s.engineer.equipment === "sweeper" && s.men.indexOf(m) === 0) {
          part(2, 0x616d60, 0.4, sy - 0.55, sz + 0.4, 0.04, 0.8, 0.04);
          part(0, 0x606a5b, 0.4, sy - 0.95, sz + 0.4, 0.45, 0.07, 0.35);
          continue;
        }
        if (working) continue;
      }
      if ((s.mortar || s.atGun) && m === alive(s)[0]) continue;
      part(
        0,
        operator ? 0x383932 : 0x50351f,
        0.083,
        weaponY - 0.43 * Math.sin(lower),
        weaponZ + 0.43 * Math.cos(lower),
        0.081,
        0.104,
        0.87,
        lower,
      );
      if (gun) {
        if (!compact) {
          const grip = gun.point(0.26, -0.09);
          part(
            0,
            0x302820,
            0.083,
            grip.y,
            grip.z,
            0.072,
            0.16,
            0.065,
            lower - 0.16,
          );
          const { y: hy, z: hz } = gun.point(0.8, -0.025);
          part(0, 0x252922, 0.083, hy, hz, 0.128, 0.095, 0.087, lower);
          for (const side of [-1, 1]) {
            const foot = bipodFoot(
              m,
              side,
              braced ? s.setup : 0,
              hy,
              hz,
              lower,
            );
            limb(
              0x262b26,
              0.035,
              0.083 + side * 0.032,
              hy,
              hz,
              foot.x,
              foot.y,
              foot.z,
            );
            if (foot.opened > 0.5)
              part(0, 0x171d19, foot.x, foot.y, foot.z, 0.076, 0.034, 0.1);
          }
          part(
            0,
            0x1b1e1c,
            0.083,
            gun.point(0.99, 0.09).y,
            gun.point(0.99, 0.09).z,
            0.034,
            0.097,
            0.041,
            lower,
          );
        }
        part(
          0,
          0x292e2d,
          0.083,
          gun.point(0.45).y,
          gun.point(0.45).z,
          0.15,
          0.17,
          0.48,
          lower,
        );
        const box = gun.box,
          mount = gun.point(box.distance, box.up);
        part(
          0,
          box.fresh ? 0x64633f : 0x484731,
          box.x,
          mount.y,
          mount.z,
          0.18,
          0.21,
          0.26,
          lower,
        );
        if (!compact) {
          const hinge = gun.point(0.66, 0.09),
            angle = lower + box.lid * 1.12;
          part(
            0,
            0x444942,
            0.083,
            hinge.y + 0.135 * Math.sin(angle),
            hinge.z - 0.135 * Math.cos(angle),
            0.155,
            0.034,
            0.27,
            angle,
          );
          const rim = gun.point(box.distance, box.up + 0.103);
          part(0, 0x383c28, box.x, rim.y, rim.z, 0.19, 0.026, 0.27, lower);
          if (box.fresh) {
            for (let i = 0; i < Math.min(4, s.belt); i++) {
              const round = gun.point(box.distance, box.up + 0.13 + 0.013 * i);
              part(
                0,
                0xb38b43,
                box.x - 0.055 + 0.038 * i,
                round.y,
                round.z,
                0.029,
                0.03,
                0.13,
                lower,
              );
            }
          }
        }
        part(
          2,
          0x383a36,
          0.083,
          gun.point(0.87, 0.022).y,
          gun.point(0.87, 0.022).z,
          0.09,
          0.54,
          0.09,
          Math.PI / 2 + lower,
        );
      }
      part(
        2,
        0x282622,
        0.083,
        weaponY + 0.022 - 0.94 * Math.sin(lower),
        weaponZ + 0.94 * Math.cos(lower),
        0.047,
        0.48,
        0.047,
        Math.PI / 2 + lower,
      );
    }
  for (let b of batches) {
    if (!b.count) continue;
    for (const attribute of [b.instanceMatrix, b.instanceColor]) {
      if (!attribute) continue;
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(0, b.count * attribute.itemSize);
      attribute.needsUpdate = true;
    }
  }
}
const groundSurface = (x: number, z: number) => surface(x, z, currentWorld);

function drawTank(s: Squad, selected: boolean) {
  const m = s.men[0],
    v = s.vehicle!,
    dead = m.hp <= 0,
    german = armyOf(s) === 1,
    soviet = armyOf(s) === 2;
  const paint = dead
      ? 0x302922
      : soviet
        ? 0x4c603b
        : german
          ? 0x998765
          : 0x555d38,
    steel = dead ? 0x221e1b : 0x343731,
    rubber = 0x201f1d;
  const gear = runningGear(m.x, m.z, m.angle, v.kind, groundSurface);
  root.scale.setScalar(1);
  root.position.set(m.x, gear.y + (v.kind === "light" ? 0.03 : 0.008), m.z);
  root.rotation.set(gear.pitch, m.angle, gear.roll, "YXZ");
  root.updateMatrix();
  function turnTurret() {
    root.rotateY(v.turret - m.angle);
    if (dead) {
      root.rotateX(0.18);
      root.rotateZ(0.16);
    }
    root.updateMatrix();
  }
  function lowerRun(axle: number, start: number, count: number) {
    const travel = m.phase - axle * m.angle;
    for (let i = 0; i < count; i++) {
      const z = start + i * 0.22 + (((-travel % 0.22) + 0.22) % 0.22);
      part(0, steel, axle, 0.1 + gear.offset(axle, z), z, 0.48, 0.15, 0.13);
    }
  }
  if (selected && !dead)
    part(3, 0x8adcf6, 0, 0.09, 0, 5.7, 5.7, 1, Math.PI / 2);
  if (v.kind === "carrier") {
    const tilt = german ? 0.33 : 0;
    part(0, steel, 0, 0.62, 0, 1.73, 0.54, 4.76);
    part(0, paint, 0, 0.92, -0.6, 2.1, 0.38, 3.8);
    part(0, paint, 0, 1.03, 1.78, 1.73, 0.64, 1.48, -0.1);
    part(0, steel, 0, 1.02, 2.53, 1.55, 0.61, 0.09);
    for (let i = -4; i <= 4; i++)
      part(0, paint, i * 0.16, 1.04, 2.59, 0.07, 0.53, 0.06);
    part(0, paint, 0, 1.51, 0.94, 2, 0.75, 0.19, -0.36);
    part(0, paint, 0, 1.39, -2.46, 2.02, 0.92, 0.16, 0.12);
    part(0, steel, 0, 1.13, -0.98, 1.89, 0.1, 2.75);
    for (const k of [-1, 1]) {
      const axle = k * 1.04;
      part(0, paint, axle, 1.42, -0.75, 0.14, 0.95, 3.55, 0, k * tilt);
      part(0, steel, k * 0.47, 1.65, 0.99, 0.59, 0.13, 0.09, -0.36);
      part(0, paint, axle, 1.04, 1.68, 0.56, 0.11, 1.32);
      part(1, 0xceb885, k * 0.79, 1.31, 2.31, 0.24, 0.21, 0.23);
      part(0, 0x564738, k * 0.68, 1.24, -1.07, 0.42, 0.18, 2.48);
      part(0, paint, axle * 1.08, 0.96, -0.84, 0.5, 0.1, 3.07);
      for (const h of [0.075, 0.78])
        part(0, rubber, axle, h, -0.85, 0.44, 0.14, 2.78);
      if (!distant) lowerRun(axle, -2.18, 13);
      for (const a of [-2, -1.41, -0.82, -0.23, 0.36, 1.76]) {
        const w = a > 1 ? 0.97 : 0.66,
          y = (a > 1 ? 0.48 : 0.42) + gear.offset(k, a);
        part(2, rubber, axle, y, a, w, 0.41, w, 0, Math.PI / 2);
        part(
          2,
          paint,
          axle + k * 0.22,
          y,
          a,
          w * 0.71,
          0.05,
          w * 0.71,
          0,
          Math.PI / 2,
        );
        part(2, steel, axle + k * 0.26, y, a, 0.19, 0.07, 0.19, 0, Math.PI / 2);
        if (!distant)
          part(
            0,
            steel,
            axle + k * 0.25,
            y + 0.16 * Math.cos(((m.phase - axle * m.angle) * 2) / w),
            a + 0.16 * Math.sin(((m.phase - axle * m.angle) * 2) / w),
            0.04,
            0.07,
            0.07,
          );
      }
    }
    if (!distant) {
      for (const k of [-1, 1]) {
        part(0, steel, 1.14 * k, 1.55, 0.65, 0.045, 0.36, 0.15);
        part(0, paint, 1.06 * k, 1.89, -0.75, 0.11, 0.08, 3.55);
        part(0, steel, k * 0.93, 0.93, -2.47, 0.15, 0.22, 0.12);
        part(0, 0x823c2d, k * 0.93, 0.99, -2.54, 0.12, 0.08, 0.05);
        for (let i = 0; i < 3; i++) {
          const a = -1.98 + i * 0.47;
          part(0, 0x666249, k * 1.14, 1.34, a, 0.21, 0.53, 0.42);
          part(0, steel, k * 1.26, 1.33, a, 0.025, 0.54, 0.055);
          part(0, steel, k * 1.26, 1.33, a, 0.025, 0.048, 0.42);
        }
        for (let i = 0; i < 8; i++)
          part(
            1,
            0x978d71,
            1.14 * k,
            1.73,
            0.79 - i * 0.42,
            0.044,
            0.044,
            0.044,
          );
        part(0, steel, k * 0.86, 1.04, 2.52, 0.11, 0.07, 0.29);
        part(2, steel, k * 0.55, 1.43, 1.81, 0.06, 1.31, 0.06, Math.PI / 2);
      }
      part(2, steel, -0.94, 2.69, -2.01, 0.028, 1.93, 0.028);
      part(0, 0x5b4c37, 0, 1.44, -2.61, 1.55, 0.37, 0.31);
      for (const k of [-1, 1])
        part(0, steel, k * 0.51, 1.44, -2.62, 0.08, 0.4, 0.34);
    }
    if (v.passenger != null && !dead)
      for (let i = 0; i < (v.riders ?? 0); i++) {
        const side = i % 2 ? 0.63 : -0.63,
          seat = -0.31 - 0.7 * Math.floor(i / 2);
        part(
          0,
          german ? 0x545956 : 0x807447,
          side,
          1.59,
          seat,
          0.43,
          0.57,
          0.45,
        );
        part(1, 0xb38a69, side, 1.9, seat, 0.28, 0.31, 0.28);
        if (!distant) {
          const dir = Math.sign(side),
            coat = german ? 0x545956 : 0x807447;
          for (const k of [-1, 1]) {
            part(
              2,
              coat,
              side - dir * 0.14,
              1.61,
              seat + k * 0.22,
              0.15,
              0.43,
              0.15,
              0,
              -dir * 0.49,
            );
            part(
              2,
              0x453e30,
              side - dir * 0.28,
              1.46,
              seat + k * 0.11,
              0.17,
              0.42,
              0.17,
              0,
              Math.PI / 2,
            );
          }
          part(
            0,
            0x59432e,
            side - dir * 0.22,
            1.82,
            seat + 0.16,
            0.065,
            0.83,
            0.09,
            -0.22,
          );
          part(
            2,
            steel,
            side - dir * 0.22,
            2.31,
            seat + 0.05,
            0.041,
            0.32,
            0.041,
            -0.22,
          );
          part(
            2,
            german ? 0x3d423e : 0x535637,
            side,
            1.96,
            seat,
            0.43,
            0.04,
            0.43,
          );
        }
        part(
          1,
          german ? 0x3d423e : 0x535637,
          side,
          2.01,
          seat,
          0.42,
          0.27,
          0.42,
        );
      }
    part(0, steel, 0, 1.92, 0, 0.09, 0.83, 0.09);
    turnTurret();
    part(0, steel, 0, 2.28, 0.08, 0.21, 0.19, 0.68);
    part(2, steel, 0, 2.28, 0.93, 0.075, 1.06, 0.075, Math.PI / 2);
    if (german) part(0, paint, 0, 2.18, 0.35, 0.87, 0.49, 0.08, -0.24);
    return;
  }
  if (v.kind === "scout" || v.kind === "light") {
    const car = v.kind === "scout",
      base = car ? 1.39 : 1.55;

    part(0, steel, 0, 0.68, 0, 1.52, 0.62, 3.8);
    if (soviet && car) {
      part(7, paint, 0, 0, 0, 1, 1, 1);
      part(0, steel, 0, 1.37, 0.97, 0.58, 0.11, 0.06, -0.48);
      if (!distant) part(0, paint, 0, 1.46, 0.93, 0.71, 0.045, 0.17);
    } else if (soviet) {
      part(4, paint, 0, 0.17, 0, 0.84, 0.88, 0.84);
      part(0, paint, -0.37, 1.46, 0.93, 0.55, 0.1, 0.48, -0.16);
      part(0, steel, -0.37, 1.52, 1.11, 0.24, 0.055, 0.08);
    } else {
      part(0, paint, 0, base - 0.34, -0.16, car ? 1.88 : 2.08, 0.67, 3.58);
      part(0, paint, 0, base - 0.5, 1.78, car ? 1.88 : 2.08, 0.86, 0.27, -0.7);
      part(0, paint, 0, base - 0.37, -1.92, 1.77, 0.62, 0.22, 0.38);
    }
    for (const k of [-1, 1]) {
      const axle = k * (car ? 1 : 1.06);
      if (soviet && car) {
        for (const z of [-1.28, 1.28])
          part(0, paint, axle, 0.96, z, 0.48, 0.095, 1.25);
      } else part(0, paint, axle, 1.01, 0, 0.49, 0.11, 4.14);
      if (!car) {
        if (soviet && !distant && zoom < 31) {
          const run = m.phase - axle * m.angle;
          for (let i = 0; i < lightTrack.count; i++) {
            const link = lightTrack.pose(i * lightTrack.pitch + run);
            gear.flex(k, link);
            part(
              0,
              v.tracks && k === 1 && i % 10 === 0 ? 0x673f27 : steel,
              axle,
              link.y,
              link.z,
              0.46,
              0.1,
              lightTrack.pitch * 0.88,
              link.angle,
            );
          }
        } else {
          for (const y of [0.04, 0.87])
            part(0, rubber, axle, y, 0, 0.46, 0.14, 3.73);
          if (!soviet && !distant) lowerRun(axle, -1.85, 17);
        }
      }
      const axles = car
        ? german || soviet
          ? [-1.28, 1.28]
          : [-1.51, -0.47, 1.38]
        : german || soviet
          ? [-1.59, -0.76, 0, 0.76, 1.59]
          : [-1.6, -0.94, -0.32, 0.32, 0.94, 1.6];
      for (const z of axles) {
        const size = car ? 0.94 : german || soviet ? 0.82 : 0.68,
          y = (car ? 0.47 : size * 0.5 + 0.075) + gear.offset(k, z);
        const steering =
          soviet && car && z > 0 && !distant && !dead
            ? scoutWheelAngle(v, axle)
            : 0;
        const cos = Math.cos(steering),
          sin = Math.sin(steering);
        const wheelPart = (
          color: number,
          side: number,
          width: number,
          depth: number,
        ) =>
          part(
            2,
            color,
            axle + side * cos,
            y,
            z - side * sin,
            width,
            depth,
            width,
            0,
            Math.PI / 2,
            steering,
          );
        wheelPart(rubber, 0, size, 0.41);
        wheelPart(paint, k * 0.217, size * 0.68, 0.055);
        wheelPart(steel, k * 0.257, 0.22, 0.08);
        if (!distant)
          for (let j = 0; j < 4; j++) {
            const a =
              (2 * (m.phase - axle * m.angle)) / size + (j * Math.PI) / 2;
            const face = k * 0.25,
              along = 0.21 * Math.sin(a);
            part(
              0,
              steel,
              axle + face * cos + along * sin,
              y + 0.21 * Math.cos(a),
              z - face * sin + along * cos,
              0.04,
              0.054,
              0.054,
              0,
              0,
              steering,
            );
          }
      }
      part(1, 0xe2cc95, k * 0.74, base - 0.14, 1.64, 0.18, 0.18, 0.15);
      part(0, steel, k * 0.47, base + 0.02, 1.11, 0.44, 0.07, 0.29);
      part(0, paint, k * 0.93, base - 0.16, -0.74, 0.23, 0.47, 0.86);
    }
    for (let i = 0; i < 6; i++)
      part(0, steel, 0, base + 0.015, -1.05 - i * 0.13, 1.15, 0.048, 0.077);
    turnTurret();
    const gunX = soviet && !car ? 0.16 : 0;
    if (soviet && car) {
      part(8, paint, 0, 0, 0, 1, 1, 1);
      part(0, steel, 0, 2.065, -0.035, 0.54, 0.025, 0.64);
      part(0, steel, 0, base + 0.43, 0.49, 0.2, 0.18, 0.37);
    } else if (soviet) {
      part(9, paint, gunX, 0, 0, 1, 1, 1);
      part(0, paint, gunX, 2.2, -0.18, 0.72, 0.065, 0.68);
      part(0, steel, gunX, base + 0.43, 0.69, 0.45, 0.32, 0.26);
      if (!distant) part(2, steel, gunX - 0.42, 2.43, -0.4, 0.027, 0.58, 0.027);
    } else {
      part(2, steel, 0, base + 0.06, 0, 1.58, 0.14, 1.58);
      part(car || !german ? 2 : 0, paint, 0, base + 0.43, 0, 1.47, 0.66, 1.53);
      if (car) {
        part(2, rubber, 0, base + 0.77, 0, 1.15, 0.045, 1.18);
        part(1, paint, 0.29, base + 0.84, -0.15, 0.38, 0.32, 0.38);
        part(0, steel, 0, base + 0.94, 0.37, 0.11, 0.14, 0.95);
      } else {
        part(2, steel, 0.26, base + 0.79, -0.26, 0.62, 0.11, 0.62);
        part(2, paint, 0.26, base + 0.89, -0.26, 0.58, 0.11, 0.58);
        part(0, paint, 0, base + 0.43, -0.69, 1.18, 0.54, 0.42);
      }
      part(2, steel, -0.56, base + 1.24, -0.39, 0.027, 1.65, 0.027);
      part(0, steel, 0, base + 0.43, 0.75, 0.66, 0.42, 0.26);
    }
    const length = soviet ? (car ? 0.65 : 1.7) : german ? 1.29 : 1.67;
    part(
      2,
      paint,
      gunX,
      base + 0.43,
      0.78 + length / 2 - v.recoil,
      0.13,
      length,
      0.13,
      Math.PI / 2,
    );
    part(
      2,
      steel,
      gunX,
      base + 0.43,
      0.78 + length - v.recoil,
      0.15,
      0.22,
      0.15,
      Math.PI / 2,
    );
    return;
  }
  const heavy = v.kind === "heavy",
    tiger = heavy && !soviet,
    m10 = v.kind === "destroyer";
  if (heavy) {
    root.scale.set(1.16, 1.08, 1.14);
    root.updateMatrix();
  }
  part(0, steel, 0, 0.78, 0, 2, 0.85, 4.8);
  if (soviet) part(4, paint, 0, 0, 0, 1, 1, 1);
  else {
    part(0, paint, 0, 1.23, -0.12, 2.56, 0.68, 4.47);
    part(0, paint, 0, 1.13, 2.14, 2.48, 0.94, 0.35, -0.62);
  }
  for (let k of [-1, 1]) {
    let side = k * 1.19;
    const run = treadTravel(m.phase, m.angle, k, root.scale.x, root.scale.z);
    const close = !distant && zoom < 31;
    part(0, rubber, side, 0.94, 0, 0.54, 0.15, 4.5);
    if (!close) part(0, rubber, side, 0.08, 0, 0.54, 0.15, 4.5);
    else
      for (let j = 0; j < 6; j++) {
        const a = -2.16 + 0.72 * j,
          lo = gear.offset(k, a),
          hi = gear.offset(k, a + 0.72);
        part(
          0,
          rubber,
          side,
          0.08 + (lo + hi) / 2,
          a + 0.36,
          0.54,
          0.12,
          Math.hypot(0.72, hi - lo) + 0.008,
          -Math.atan2(hi - lo, 0.72),
        );
      }
    let count = soviet ? (heavy ? 6 : 5) : german ? 8 : 6;
    for (let i = 0; i < count; i++) {
      const a = -1.69 + (3.38 * i) / (count - 1);
      const w = soviet ? 0.79 : tiger ? 0.79 : german ? 0.48 : 0.64;
      if (tiger) side = k * (i % 2 ? 1.25 : 1.13);
      const spin = (run * 2) / w;
      const hubY = w * 0.5 + 0.112 + gear.offset(k, a);
      part(2, rubber, side, hubY, a, w, 0.5, w, 0, Math.PI / 2);
      if (close) {
        for (const sign of [-1, 1]) {
          part(
            0,
            steel,
            side + k * 0.292,
            hubY + sign * w * 0.26 * Math.cos(spin),
            a + sign * w * 0.26 * Math.sin(spin),
            0.04,
            0.066,
            0.066,
            spin,
          );
        }
      }
      part(
        2,
        paint,
        side + k * 0.26,
        hubY,
        a,
        w * 0.76,
        0.05,
        w * 0.76,
        0,
        Math.PI / 2,
      );
      part(
        2,
        steel,
        side + k * 0.29,
        hubY,
        a,
        0.19,
        0.06,
        0.19,
        0,
        Math.PI / 2,
      );
    }
    side = k * 1.19;
    for (let j of [-1, 1]) {
      const endY = 0.54 + 0.5 * gear.offset(k, j * 2.16);
      part(2, rubber, side, endY, 2.16 * j, 0.97, 0.53, 0.97, 0, Math.PI / 2);
      part(
        2,
        paint,
        side + 0.26 * k,
        endY,
        2.16 * j,
        0.74,
        0.07,
        0.74,
        0,
        Math.PI / 2,
      );
    }
    side = k * 1.19;
    if (close) {
      for (let i = 0; i < linkCount; i++) {
        const link = linkPose(i * pitch + run);
        gear.flex(k, link);
        const damaged = v.tracks && k === 1 && i % 10 === 0;
        part(
          0,
          damaged ? 0x673f27 : i % 3 === 0 ? 0x4b4940 : steel,
          side,
          link.y,
          link.z,
          0.606,
          0.108,
          pitch * 0.86,
          link.angle,
        );
      }
    }
    part(0, paint, side, 1.08, 0, 0.66, 0.12, 5.04);
    part(1, 0xd4c099, k * 0.93, 1.43, 2.18, 0.21, 0.21, 0.16);
    part(0, steel, k * 0.97, 1.64, -1.85, 0.42, 0.3, 0.59);
    if (tiger) {
      part(2, steel, 0.64 * k, 1.26, -2.46, 0.36, 0.95, 0.36);
      part(2, paint, 0.64 * k, 1.76, -2.46, 0.41, 0.07, 0.41);
      part(0, paint, k * 1.49, 1.06, 0, 0.18, 0.32, 4.52);
      for (let j = 0; j < 6; j++)
        part(0, steel, k * 1.59, 1.06, -1.86 + 0.74 * j, 0.04, 0.25, 0.042);
    } else if (german)
      for (let i = 0; i < 4; i++)
        part(0, paint, k * 1.54, 1, -1.58 + i * 1.03, 0.08, 0.95, 1);
  }
  for (let i = 0; i < 8; i++)
    part(0, steel, 0, 1.58, -1.19 - i * 0.14, 1.44, 0.045, 0.076);
  if (!distant && zoom < 31) {
    const edge = dead ? steel : german ? 0xb5a076 : 0x727952;
    for (const k of [-1, 1]) {
      // Driver hatches, vision blocks and armoured lamp guards.
      if (!soviet) {
        part(2, steel, k * 0.59, 1.58, 1.54, 0.64, 0.06, 0.65);
        part(2, paint, k * 0.59, 1.64, 1.54, 0.59, 0.08, 0.61);
        part(0, edge, k * 0.59, 1.72, 1.66, 0.25, 0.12, 0.15);
        part(0, rubber, k * 0.59, 1.73, 1.742, 0.18, 0.052, 0.025);
      }
      part(0, steel, k * 0.93, 1.55, 2.18, 0.34, 0.043, 0.24);
      part(0, steel, k * 1.36, 1.16, -0.54, 0.25, 0.08, 1.5);
      for (const z of [-1.12, -0.07])
        part(0, edge, k * 1.36, 1.23, z, 0.29, 0.066, 0.087);
      if (tiger) {
        part(2, steel, k * 0.45, 1.63, -1.7, 0.78, 0.1, 0.78);
        part(2, paint, k * 0.45, 1.69, -1.7, 0.32, 0.08, 0.32);
        for (let i = 0; i < 5; i++)
          part(0, edge, k * 0.45, 1.69, -1.94 + i * 0.12, 0.58, 0.04, 0.039);
      }
    }
    if (!german) {
      part(2, 0x676044, 0.03, 1.76, -2.09, 0.39, 1.51, 0.39, 0, Math.PI / 2);
      for (const k of [-1, 1])
        part(
          2,
          0x403a2e,
          0.45 * k,
          1.76,
          -2.09,
          0.43,
          0.075,
          0.43,
          0,
          Math.PI / 2,
        );
    }
  }
  if (v.engine || m.hp < 70)
    part(1, 0x19191a, -0.62, 1.63, -1.52, 0.84, 0.15, 0.8);
  if (soviet) {
    // Glacis fittings remain on the hull when the turret turns.
    if (!m10) {
      part(0, steel, -0.48, 1.37, 1.84, 0.68, 0.065, 0.61, 0.59);
      part(0, paint, -0.48, 1.41, 1.81, 0.59, 0.055, 0.53, 0.59);
      part(0, steel, -0.48, 1.6, 1.61, 0.32, 0.1, 0.07, 0.59);
      part(1, steel, 0.68, 1.36, 1.84, 0.23, 0.22, 0.24);
    }
    // External fuel tanks, end caps and retaining bands.
    for (const k of [-1, 1]) {
      part(2, paint, k * 1.23, 1.51, -1.32, 0.43, 1.24, 0.43, Math.PI / 2);
      for (const z of [-1.97, -0.67])
        part(2, steel, k * 1.23, 1.51, z, 0.43, 0.055, 0.43, Math.PI / 2);
      if (!distant)
        for (const z of [-1.73, -0.91])
          part(2, steel, k * 1.23, 1.51, z, 0.45, 0.045, 0.45, Math.PI / 2);
    }
    if (m10) {
      // SU-85 casemate remains fixed to the hull; only the gun has small traverse.
      part(0, paint, 0, 1.93, 0.22, 2.08, 0.82, 2.7);
      part(0, paint, 0, 2.01, 1.52, 2.02, 0.77, 0.22, -0.34);
      part(0, steel, -0.55, 2.37, -0.32, 0.62, 0.08, 0.6);
      part(2, paint, 0.53, 2.4, -0.3, 0.52, 0.08, 0.52);
      turnTurret();
      part(1, steel, 0, 2.03, 1.45, 0.86, 0.76, 0.43);
    } else {
      turnTurret();
      part(heavy ? 6 : 5, paint, 0, 0, 0, 1, 1, 1);
      if (heavy) {
        part(2, steel, -0.43, 2.48, -0.45, 0.58, 0.19, 0.58);
        part(2, paint, -0.43, 2.61, -0.45, 0.62, 0.075, 0.62);
        part(2, paint, 0.43, 2.47, -0.12, 0.54, 0.06, 0.54);
        part(1, paint, 0, 2.03, 0.98, 1.05, 0.7, 0.69);
      } else {
        for (const k of [-1, 1]) {
          part(2, steel, k * 0.36, 2.305, -0.16, 0.51, 0.04, 0.55);
          part(2, paint, k * 0.36, 2.34, -0.16, 0.46, 0.04, 0.49);
        }
        part(0, paint, 0, 2.02, 0.91, 0.88, 0.48, 0.33);
      }
      if (!distant) {
        part(0, steel, -0.37, heavy ? 2.67 : 2.39, 0.17, 0.2, 0.12, 0.11);
        part(2, steel, 0.47, heavy ? 2.48 : 2.3, -0.56, 0.035, 0.47, 0.035);
        for (const k of [-1, 1]) {
          part(
            0,
            steel,
            k * (heavy ? 1.01 : 0.85),
            2.02,
            -0.19,
            0.04,
            0.055,
            0.63,
          );
          for (const z of [-0.46, 0.08])
            part(
              0,
              paint,
              k * (heavy ? 1.01 : 0.85),
              1.96,
              z,
              0.06,
              0.15,
              0.055,
            );
        }
      }
    }
    const len = heavy ? 3.8 : m10 ? 3.55 : 2.85;
    part(
      2,
      paint,
      0,
      2.03,
      1.14 + len / 2 - v.recoil,
      heavy ? 0.24 : 0.18,
      len,
      heavy ? 0.24 : 0.18,
      Math.PI / 2,
    );
    if (heavy) {
      // Two visible side chambers distinguish the IS-2 muzzle brake.
      const end = 1.14 + len - v.recoil;
      part(0, steel, 0, 2.03, end + 0.1, 0.39, 0.31, 0.5);
      for (const k of [-1, 1])
        for (const z of [-0.04, 0.2])
          part(0, 0x141612, k * 0.198, 2.03, end + z, 0.012, 0.17, 0.13);
    } else
      part(
        2,
        steel,
        0,
        2.03,
        1.14 + len - v.recoil,
        0.23,
        0.2,
        0.23,
        Math.PI / 2,
      );
    part(
      2,
      0x151713,
      0,
      2.03,
      1.14 + len + (heavy ? 0.355 : 0.106) - v.recoil,
      0.13,
      0.025,
      0.13,
      Math.PI / 2,
    );
    root.scale.setScalar(1);
    return;
  }
  turnTurret();
  part(2, steel, 0, 1.66, 0, 1.92, 0.23, 1.92);
  if (m10) {
    part(2, rubber, 0, 1.79, 0, 1.84, 0.08, 1.88);
    part(0, paint, 0, 2.1, 0.88, 1.9, 0.84, 0.22, -0.26);
    part(0, steel, 0, 2, 1.08, 0.88, 0.71, 0.45, -0.14);
    for (const k of [-1, 1]) {
      part(0, paint, k * 0.94, 2.08, -0.07, 0.16, 0.83, 1.93, 0, k * 0.27);
      part(0, paint, k * 0.54, 2.15, -1.08, 0.92, 0.69, 0.48);
      part(0, steel, k * 0.55, 2.5, -1.09, 0.8, 0.05, 0.39);
      if (!dead) {
        part(1, 0x444832, k * 0.48, 2.11, -0.18, 0.53, 0.6, 0.45);
        part(1, 0xac835f, k * 0.48, 2.43, -0.15, 0.29, 0.33, 0.3);
        part(1, 0x424831, k * 0.48, 2.57, -0.15, 0.41, 0.28, 0.43);
      }
    }
    part(0, steel, 0, 2.16, 0.35 - v.recoil, 0.38, 0.41, 1.26);
    part(2, steel, -0.65, 2.77, -1, 0.06, 0.61, 0.06);
    part(0, steel, -0.65, 3.05, -0.7, 0.12, 0.14, 1.28);
    part(0, paint, -0.78, 3.04, -0.99, 0.24, 0.23, 0.32);
  } else if (tiger) {
    part(2, paint, 0, 2.07, 0, 2.12, 0.95, 2.19);
    part(0, paint, 0, 2.05, -1.1, 1.88, 0.72, 0.57);
    part(0, steel, 0, 2.44, -1.1, 1.9, 0.045, 0.55);
    part(2, steel, 0.48, 2.6, -0.42, 0.77, 0.24, 0.77);
    part(2, paint, 0.48, 2.76, -0.42, 0.81, 0.11, 0.81);
    part(2, paint, -0.42, 2.58, 0.04, 0.59, 0.08, 0.59);
    part(0, paint, 0, 2.04, 0.93, 1.66, 0.81, 0.45);
    for (let k of [-1, 1])
      for (let i = -1; i <= 1; i++)
        part(0, steel, k * 1.04, 2.13, i * 0.24, 0.14, 0.55, 0.18);
    part(2, steel, 0, 2, 1.21, 0.49, 0.45, 0.49, Math.PI / 2);
    part(2, steel, 0, 2, 4.5 - v.recoil, 0.31, 0.43, 0.31, Math.PI / 2);
  } else {
    part(german ? 0 : 2, paint, 0, 2, -0.02, 1.92, 0.85, 2.19);
    part(0, paint, 0, 2.02, -1.04, 1.5, 0.69, 0.55);
    part(2, steel, 0.48, 2.44, -0.31, 0.76, 0.2, 0.76);
    part(2, paint, 0.48, 2.58, -0.31, 0.8, 0.12, 0.8);
    part(2, steel, -0.45, 2.44, -0.15, 0.57, 0.08, 0.57);
    part(2, steel, -0.79, 3.01, -0.73, 0.026, 1.8, 0.026);
    part(0, steel, 0, 2.01, 1.02, 0.97, 0.6, 0.32);
  }
  if (!distant && zoom < 31) {
    if (!m10) {
      const top = tiger ? 2.82 : 2.64,
        z = tiger ? -0.42 : -0.31;
      part(0, steel, 0.48, top, z, 0.24, 0.078, 0.073);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        part(
          2,
          paint,
          0.48 + 0.338 * Math.cos(a),
          top - 0.146,
          z + 0.338 * Math.sin(a),
          0.092,
          0.147,
          0.092,
        );
      }
    } else {
      for (const k of [-1, 1]) {
        part(0, steel, k * 0.79, 2.29, -0.47, 0.15, 0.19, 0.66);
        for (let i = 0; i < 4; i++)
          part(
            2,
            0xb09255,
            k * 0.79,
            2.4,
            -0.68 + i * 0.137,
            0.085,
            0.12,
            0.085,
          );
      }
    }
    part(
      2,
      v.gun ? rubber : steel,
      0,
      2,
      1.39 - v.recoil,
      0.29,
      0.55,
      0.29,
      Math.PI / 2,
    );
  }
  let len = tiger ? 3.72 : m10 ? 3.68 : german ? 3.24 : 2.76;
  part(2, paint, 0, 2, 1 + len / 2 - v.recoil, 0.18, len, 0.18, Math.PI / 2);
  part(2, steel, 0, 2, 1 + len - v.recoil, 0.23, 0.24, 0.23, Math.PI / 2);
  part(2, 0x161616, 0, 2, 1.13 + len - v.recoil, 0.14, 0.03, 0.14, Math.PI / 2);
  root.scale.setScalar(1);
}
