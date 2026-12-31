import { terrainTiles } from "./terrainTiles";
import { geometryBounds, centeredSphere } from "./instanceBounds";
import { worldOf, type World, type WorldId } from "./worlds";
import { roadDistance, layoutKey } from "./maps";
import { sceneryCache } from "./scenery";
import { bake, silhouettes } from "./orbit";
import { foliage } from "./leaves";
import * as T from "three";
import { landscape as scene, orbit, camera, focus, zoom } from "./view";
import { floorHeight, height, type Block } from "./map";
import {
  deckWidth,
  deckY,
  plankDepth,
  plankHeight,
  plankSpacing,
  planksPerSide,
} from "./bridgeDeck";
let seed = 23;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const leaf = new T.PlaneGeometry(),
  canopy = foliage();
const cube = new T.BoxGeometry(),
  rock = new T.DodecahedronGeometry(0.55),
  pole = new T.CylinderGeometry(0.38, 0.55, 1, 7);
const material = new T.MeshStandardMaterial({
  roughness: 0.94,
  flatShading: true,
});
type Portion = { start: number; end: number; bounds: T.Box3; cut: boolean };
type Piece = { matrix: T.Matrix4; color: T.Color };
function batch() {
  return {
    parts: new Map<T.BufferGeometry, Piece[]>(),
    groups: new Map(
      [cube, pole, leaf, rock].map(
        (g) => [g as T.BufferGeometry, [] as Portion[]] as const,
      ),
    ),
  };
}
let current = batch();
const transform = new T.Object3D();
const cached = sceneryCache((b) => {
  current = batch();
  buildBlock(b);
  const byGeometry = geometryBounds(current.parts),
    bounds = new T.Box3();
  for (const box of byGeometry.values()) bounds.union(box);
  return { ...current, bounds, byGeometry };
}, 1024);
const meshes = new Map<string, T.InstancedMesh>();
const grass = new T.OctahedronGeometry(0.55);

function part(
  g: T.BufferGeometry,
  c: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rx = 0,
  ry = 0,
  rz = 0,
) {
  transform.position.set(x, y, z);
  transform.rotation.set(rx, ry, rz);
  transform.scale.set(w, h, d);
  transform.updateMatrix();
  if (!current.parts.has(g)) current.parts.set(g, []);
  current.parts
    .get(g)!
    .push({ matrix: transform.matrix.clone(), color: new T.Color(c) });
}
const box = part.bind(null, cube);
const props = new T.Group();
scene.add(props);
function buildBlock({
  x,
  z,
  w,
  d,
  kind,
  hp,
  fieldwork,
  facility,
  owner,
  unfinished,
  fieldType,
  upgrade,
}: Block) {
  const batches = current.parts,
    groups = current.groups,
    houses = groups.get(cube)!;
  seed = Math.abs(17123 + (x + 60) * 541 + (z + 60) * 173) || 1;
  let y = height(x, z);
  if (hp <= 0) {
    if (kind === "tree") part(pole, 0x4a3522, x, y + 0.27, z, 0.55, 0.85, 0.54);
    if (kind === "house")
      for (let i = 0; i < 16; i++)
        box(
          0x766653,
          x + (rand() - 0.5) * w,
          y + 0.15,
          z + (rand() - 0.5) * d,
          1.4,
          0.58,
          0.42,
          rand(),
          rand() * 3,
        );
    const wood = kind === "tree" || kind === "fence";
    for (let i = 0; i < (kind === "house" ? 85 : 16); i++)
      part(
        wood ? cube : rock,
        wood ? 0x786043 : 0x726856,
        x + (rand() - 0.5) * w,
        y + 0.15,
        z + (rand() - 0.5) * d,
        wood ? 0.3 + rand() * 1.1 : 0.7,
        wood ? 0.1 : 0.65 * rand(),
        wood ? 0.14 : 0.65,
        rand(),
        rand(),
      );
    return;
  }
  if (fieldType) {
    if (hp <= 0) {
      box(0x655f50, x, y + 0.15, z, w, 0.3, d);
      return;
    }
    if (fieldType === "wire") {
      for (let j = 0; j < 4; j++)
        box(0x756953, x - w / 2 + (j * w) / 3, y + 0.55, z, 0.12, 1.1, 0.12);
      for (const h of [0.3, 0.65, 0.95])
        box(0x878777, x, y + h, z, w, 0.045, 0.045);
    } else if (fieldType === "tankTrap") {
      for (const a of [-0.8, 0.8]) {
        box(0x555952, x + a, y + 0.65, z, 0.14, 1.8, 0.14, 0, 0, 0.8);
        box(0x555952, x + a, y + 0.65, z, 0.14, 1.8, 0.14, 0, 0, -0.8);
      }
    } else if (fieldType.startsWith("cache")) {
      for (let j = 0; j < 4; j++)
        box(
          fieldType === "cacheFuel" ? 0x5c6551 : 0x967c50,
          x + ((j % 2) - 0.5) * 0.8,
          y + 0.45,
          z + (Math.floor(j / 2) - 0.5) * 0.8,
          0.7,
          0.9,
          0.7,
        );
    } else {
      box(0x77705a, x, y + 0.9, z, w, 1.8, d);
      box(0x5d6355, x, y + 1.9, z, w + 0.2, 0.35, d + 0.2);
      box(0x232b27, x, y + 1.05, z - d / 2 - 0.05, w * 0.6, 0.5, 0.1);
      if (upgrade === "mg")
        box(0x333a32, x, y + 1.05, z - d / 2 - 0.6, 0.15, 0.15, 1.2);
      if (upgrade === "medical") {
        box(0xd4cbb2, x, y + 2.2, z, 1.1, 0.1, 1.1);
        box(0xba6354, x, y + 2.26, z, 0.7, 0.1, 0.2);
        box(0xba6354, x, y + 2.27, z, 0.2, 0.1, 0.7);
      }
    }
    return;
  }
  if (kind === "factory") {
    const accent = owner === 0 ? 0x7bbbd0 : 0xbc725f;
    y = floorHeight({ x, z, w, d, kind, hp }) - 0.1;
    box(0x736c58, x, y - 0.25, z, w, 0.7, d);
    if (unfinished) {
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          box(
            0x9b8055,
            x + a * (w / 2 - 0.2),
            y + 1.25,
            z + b * (d / 2 - 0.2),
            0.2,
            2.5,
            0.2,
          );
      for (const b of [-1, 1])
        box(0xb29b6c, x, y + 2.35, z + b * (d / 2 - 0.2), w, 0.16, 0.18);
      box(accent, x, y + 0.5, z, w * 0.65, 0.16, 0.9);
      for (let j = 0; j < 4; j++)
        box(0x9c8b69, x - w / 2 + 0.5 + j * 0.7, y + 0.25, z, 0.55, 0.5, 1.2);
      return;
    }
    const h = facility === "motor" ? 3.3 : facility === "hq" ? 3 : 2.4;
    box(facility === "support" ? 0x65705b : 0xb0a38b, x, y + h / 2, z, w, h, d);
    box(0x455448, x, y + h + 0.13, z, w + 0.3, 0.3, d + 0.3);
    box(accent, x, y + h * 0.65, z - d / 2 - 0.05, w * 0.7, 0.25, 0.12);
    box(
      0x272d2b,
      x,
      y + 1,
      z - d / 2 - 0.08,
      facility === "motor" ? w * 0.65 : 1.15,
      2,
      0.15,
    );
    for (const a of [-1, 1])
      box(
        0x455e62,
        x + a * w * 0.32,
        y + 1.55,
        z + d / 2 + 0.04,
        0.95,
        0.8,
        0.12,
      );
    if (facility === "hq") {
      box(0x555246, x + w * 0.35, y + h + 1.9, z, 0.1, 3.8, 0.1);
      box(accent, x + w * 0.35 + 0.6, y + h + 2.9, z, 1.2, 0.7, 0.08);
    } else if (facility === "motor") {
      box(0x6a6255, x - w * 0.35, y + h + 1, z, 0.7, 2, 0.7);
      for (const a of [-1, 1])
        part(
          pole,
          0x383c38,
          x + a * w * 0.3,
          y + 0.45,
          z + d / 2 + 1,
          0.75,
          0.9,
          0.75,
        );
    } else if (facility === "support") {
      for (let j = 0; j < 3; j++)
        box(
          0x796342,
          x - w * 0.3 + j * 1.1,
          y + 0.35,
          z - d / 2 - 1,
          0.8,
          0.7,
          0.7,
        );
    }
    return;
  }
  if (kind === "fence") {
    const vertical = d > w,
      length = Math.max(w, d);
    for (let i = 0; i <= length; i += 1.5) {
      const px = vertical ? x : x - w / 2 + i,
        pz = vertical ? z - d / 2 + i : z;
      box(0x61503c, px, height(px, pz) + 0.58, pz, 0.13, 1.25, 0.14);
    }
    for (let h of [0.36, 0.91])
      box(
        0x886e4c,
        x,
        y + h,
        z,
        vertical ? 0.08 : w,
        0.15,
        vertical ? d : 0.08,
      );
  } else if (kind == "house") {
    y = floorHeight({ x, z, w, d, kind, hp }) - 0.115;
    box(0x5d5547, x, y - 0.49, z, w, 1.17, d);
    for (let j = 0; j < 12; j++)
      box(
        j % 3 === 0 ? 0x846d50 : 0x917959,
        x,
        y + 0.108,
        z - d / 2 + ((j + 0.5) * d) / 12,
        w,
        0.014,
        d / 12 - 0.025,
      );
    for (const k of [-1, 1]) {
      for (const offset of [-0.32, 0, 0.32])
        box(
          0xb8a789,
          x + offset * w,
          y + 0.4,
          z + (k * d) / 2,
          1.08,
          0.13,
          0.33,
        );
      box(0x554435, x + k * (w / 2 - 0.2), y + 0.135, z, 0.47, 0.04, 1.18);
    }
    for (const k of [-1, 1]) {
      box(0x948468, x + (k * w) / 2, y + 0.17, z, 0.18, 0.38, d);
      box(0x948468, x, y + 0.17, z + (k * d) / 2, w, 0.38, 0.18);
    }
    const house = {
      start: batches.get(cube)!.length,
      end: 0,
      cut: false,
      bounds: new T.Box3(
        new T.Vector3(x - w / 2 - 1.6, y - 0.5, z - d / 2 - 1.6),
        new T.Vector3(
          x + w / 2 + 1.6,
          y + (hp <= 130 ? 4.1 : 6),
          z + d / 2 + 1.6,
        ),
      ),
    };
    houses.push(house);
    const roof = rand() > 0.45 ? 0x844933 : 0x4c5050;
    box(rand() > 0.4 ? 0xc4b495 : 0x998872, x, y + 1.74, z, w, 4.6, d);
    for (let s of [-1, 1]) {
      if (hp > 130) {
        box(roof, x, y + 4.96, z + s * 1.57, w + 0.65, 0.22, 4.05, s * 0.53);
        for (let j = 0; j < 10; j++)
          box(
            0x392d29,
            x,
            y + 5.99 - j * 0.203,
            z + s * (0.07 + j * 0.345),
            w + 0.72,
            0.042,
            0.065,
          );
      }
      for (let j = -1; j <= 1; j++)
        for (let k = 0; k < 2; k++) {
          const a = x + j * w * 0.32,
            b = y + 1.03 + 1.93 * k,
            f = z + s * (d / 2 + 0.05);
          box(0x282929, a, b, f, 0.88, 1.28, 0.12);
          box(0xb2a68b, a, b - 0.67, f, 1.19, 0.11, 0.36);
          box(0x827761, a, b, f, 0.07, 1.32, 0.17);
          for (let t of [-1, 1])
            box(0x455246, a + t * 0.68, b, f, 0.35, 1.31, 0.1);
        }
      let edge = x + s * (w / 2 + 0.035);
      box(0x4d382c, edge, y + 1.01, z, 0.12, 2.19, 1.22);
      box(0x73624e, edge + s * 0.23, y + 0.04, z, 0.64, 0.3, 1.69);
      box(0x5e4536, edge + s * 0.16, y + 2.22, z, 0.49, 0.14, 1.65);
      for (let n of [-1, 1]) {
        box(0x312f27, edge, y + 2.98, z + n * 1.5, 0.11, 1.15, 0.87);
        box(0xbba68a, edge + s * 0.04, y + 2.98, z + n * 1.5, 0.13, 1.15, 0.07);
        box(0xbba68a, edge + s * 0.04, y + 2.98, z + n * 1.5, 0.13, 0.07, 0.87);
        box(0x938777, edge + s * 0.04, y + 2.37, z + n * 1.5, 0.27, 0.1, 1.1);
      }
      if (hp > 130)
        for (let j = 0; j < 7; j++)
          box(
            0xb5a384,
            x + s * (w / 2 - 0.1),
            y + 4 + j * 0.29,
            z,
            0.2,
            0.32,
            6 - j * 0.86,
          );
    }
    if (hp <= 130) {
      box(0x3f342b, x, y + 4.06, z, w, 0.1, d);
      house.end = batches.get(cube)!.length;
      return;
    }
    box(0x836652, x + 1.9, y + 5.8, z - 0.55, 0.74, 2, 0.78);
    box(0x493b31, x + 1.9, y + 6.82, z - 0.55, 0.88, 0.21, 0.88);
    house.end = batches.get(cube)!.length;
  } else if (kind == "wall") {
    if (fieldwork != null) {
      const count = Math.ceil(Math.max(w, d) / 0.67);
      for (let j = 0; j < (hp <= 60 ? 1 : 3); j++)
        for (let i = 0; i < count; i++) {
          const u = (i + 0.5 - count / 2) * 0.66 + (j % 2 ? 0.12 : 0);
          const a = x + (w > d ? u : 0),
            c = z + (d > w ? u : 0);
          box(
            [0x9a8b61, 0x897d54, 0xa0926e][(i + j) % 3],
            a,
            height(a, c) + 0.12 + j * 0.23,
            c,
            w > d ? 0.64 : 0.54,
            0.24,
            d > w ? 0.64 : 0.54,
            0,
            (rand() - 0.5) * 0.08,
          );
        }
      return;
    }
    let n = Math.ceil(Math.max(w, d));
    for (let i = 0; i < n; i++)
      for (let j = 0; j < (hp <= 60 ? 2 : 4); j++) {
        let u = i + 0.5 - n / 2 + (j % 2) * 0.18;
        let a = x + (w > d ? u : 0),
          b = z + (d > w ? u : 0);
        box(
          [0x968a73, 0x796f61, 0xa59b87][Math.floor(rand() * 3)],
          a,
          height(a, b) + j * 0.28 - 0.025,
          b,
          w > d ? 0.99 : 0.64,
          0.29,
          d > w ? 0.99 : 0.64,
          0,
          rand() * 0.08,
        );
      }
  } else {
    let h = 5 + rand() * 3;
    const crowns = [leaf, rock, pole].map((g) => {
      const item = {
        start: batches.get(g)?.length ?? 0,
        end: 0,
        cut: false,
        bounds: new T.Box3(
          new T.Vector3(x - 4.1, y + 0.4, z - 4.1),
          new T.Vector3(x + 4.1, y + h + 3.5, z + 4.1),
        ),
      };
      groups.get(g)!.push(item);
      return () => {
        item.end = batches.get(g)!.length;
      };
    });
    part(pole, 0x574330, x, y + h * 0.4, z, 0.56, h * 0.95, 0.56, 0.08);
    for (let i = 0; i < 42; i++) {
      let a = i * 2.4,
        r = Math.sqrt(rand()) * 2.35,
        k = rand() * 2.6 - r * 0.76;
      let l = x + r * Math.sin(a),
        t = z + r * Math.cos(a);
      if (i < 12) part(rock, 0x374024, l, y + h + k, t, 1.8, 1.7, 1.8, a, k);
      if (i < 8)
        part(
          pole,
          0x544432,
          x + r * 0.4 * Math.sin(a),
          y + h - 1.9,
          z + r * 0.4 * Math.cos(a),
          0.18,
          2.7,
          0.18,
          0.65,
          a,
        );
      part(
        leaf,
        [0x839341, 0x75843c, 0x949852, 0x758731, 0x859143][i % 5],
        l,
        y + h + k,
        t,
        3.2 + rand(),
        3.7 + rand(),
        1,
        -0.6 + rand() * 0.9,
        a,
      );
    }
    for (const finish of crowns) finish();
    part(pole, 0x574330, x, y + 0.2, z, 0.55, 0.6, 0.55);
  }
}
function buildScenery(world: World) {
  if (world.id === "railway")
    for (const x of [-16, -8, 8, 16]) {
      for (let z = -88; z <= 88; z += 1.6)
        box(0x514333, x, height(x, z) + 0.04, z, 3.2, 0.09, 0.3);
      for (const dx of [-0.9, 0.9])
        for (let z = -88; z < 88; z += 4)
          box(0x958975, x + dx, height(x + dx, z) + 0.12, z + 2, 0.12, 0.12, 4);
    }
  for (const cx of world.bridges) {
    for (let i = -planksPerSide; i <= planksPerSide; i++)
      box(
        0x795d44,
        cx,
        deckY,
        i * plankSpacing,
        deckWidth,
        plankHeight,
        plankDepth,
      );
    for (let s of [-1, 1]) {
      box(0x514538, cx + 3.46 * s, 0.78, 0, 0.14, 0.16, 7);
      for (let i = -3; i <= 3; i += 2)
        box(0x65513c, cx + s * 3.46, 0.1, i, 0.24, 1.85, 0.24);
    }
  }
  seed = 714;
  for (let i = 0; i < (world.id === "crossing" ? 2400 : 4500); i++) {
    let x =
        world.id === "crossing"
          ? rand() * 86 - 43
          : (rand() * 2 - 1) * (world.extent + 4),
      z =
        world.id === "crossing"
          ? rand() * 80 - 40
          : (rand() * 2 - 1) * (world.extent + 4);
    if (
      world.id === "crossing"
        ? Math.abs(x) < 3 || Math.abs(z) < 3
        : world.roads.some((r) => roadDistance(x, z, r) < 3) ||
          (world.river && Math.abs(z) < 3)
    )
      continue;
    let h = rand() * 0.32;
    part(
      grass,
      i % 2 ? 0x827c3d : 0x65672e,
      x,
      height(x, z),
      z,
      0.12 + rand() * 0.33,
      h,
      0.24,
    );
  }
}
let previous: ReturnType<typeof cached>[] = [];
export let propsRevision = 0;
export function rebuild(blocks: Block[]) {
  const next = blocks.map(cached);
  if (
    next.length === previous.length &&
    next.every((data, i) => data === previous[i])
  )
    return;
  const region = new T.Box3();
  for (let i = 0; i < Math.max(next.length, previous.length); i++) {
    if (next[i] === previous[i]) continue;
    if (previous[i]) region.union(previous[i].bounds);
    if (next[i]) region.union(next[i].bounds);
  }
  previous = next;
  bake(blocks);
  const chunks = new Map<string, ReturnType<typeof batch>>();
  const chunkBounds = new Map<string, T.Box3>();
  const chunkGeometryBounds = new Map<string, Map<T.BufferGeometry, T.Box3>>();
  for (let i = 0; i < next.length; i++) {
    const b = blocks[i],
      key = `${Math.floor(b.x / 32)}/${Math.floor(b.z / 32)}`;
    let chunk = chunks.get(key);
    if (!chunk) {
      chunk = batch();
      chunks.set(key, chunk);
      chunkBounds.set(key, new T.Box3());
      chunkGeometryBounds.set(key, new Map());
    }
    chunkBounds.get(key)!.union(next[i].bounds);
    for (const [geometry, parts] of next[i].parts) {
      const boxes = chunkGeometryBounds.get(key)!;
      if (!boxes.has(geometry)) boxes.set(geometry, new T.Box3());
      boxes.get(geometry)!.union(next[i].byGeometry.get(geometry)!);
      if (!chunk.parts.has(geometry)) chunk.parts.set(geometry, []);
      const dest = chunk.parts.get(geometry)!;
      for (const portion of next[i].groups.get(geometry)!)
        chunk.groups.get(geometry)!.push({
          ...portion,
          start: portion.start + dest.length,
          end: portion.end + dest.length,
        });
      dest.push(...parts);
    }
  }
  for (const mesh of meshes.values()) mesh.visible = false;
  const ray = new T.Ray(),
    hit = new T.Vector3(),
    hidden = new T.Matrix4().makeTranslation(0, -100, 0);
  const updates: ((close: boolean) => boolean)[] = [];
  let wasClose = false;
  scene.userData.cutaway = () => {
    const close = zoom < 26;
    if (!close && !wasClose) return false;
    wasClose = close;
    if (close) {
      ray.origin.copy(focus);
      ray.origin.y = height(focus.x, focus.z) + 0.9;
      ray.direction.subVectors(camera.position, ray.origin).normalize();
    }
    let changed = false;
    for (const update of updates) if (update(close)) changed = true;
    return changed;
  };
  for (const [cell, { parts: batches, groups }] of chunks)
    for (const [geometry, objects] of batches) {
      const key = geometry.uuid + "/" + cell;
      const old = meshes.get(key);
      const m =
        old && old.instanceMatrix.count >= objects.length
          ? old
          : new T.InstancedMesh(
              geometry,
              geometry === leaf ? canopy : material,
              Math.ceil(objects.length * 1.2),
            );
      if (m !== old) {
        if (old) {
          props.remove(old);
          old.dispose();
        }
        m.castShadow = true;
        m.receiveShadow = true;
        meshes.set(key, m);
        props.add(m);
      }
      m.visible = true;
      m.count = objects.length;
      objects.forEach((o, i) => {
        m.setMatrixAt(i, o.matrix);
        m.setColorAt(i, o.color);
      });
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
      // Keep every instance's full bounds, including the uncut roof/canopy.
      // The camera and the shadow camera cull independently at the same detail.
      m.boundingSphere = chunkBounds
        .get(cell)!
        .getBoundingSphere(new T.Sphere());
      centeredSphere(
        chunkGeometryBounds.get(cell)!.get(geometry)!,
        m.boundingSphere.center,
        m.boundingSphere,
      );
      const portions = groups.get(geometry);
      if (portions?.length) {
        const bounds = new T.Box3();
        for (const portion of portions) bounds.union(portion.bounds);
        let hasCut = false;
        updates.push((close) => {
          const mayCut =
            close &&
            (bounds.containsPoint(ray.origin) ||
              !!ray.intersectBox(bounds, hit));
          if (!mayCut && !hasCut) return false;
          hasCut = false;
          let changed = false;
          for (const house of portions) {
            const cut =
              mayCut &&
              (house.bounds.containsPoint(ray.origin) ||
                (!!ray.intersectBox(house.bounds, hit) &&
                  ray.origin.distanceTo(hit) < zoom));
            hasCut ||= cut;
            if (cut === house.cut) continue;
            house.cut = cut;
            changed = true;
            for (let i = house.start; i < house.end; i++)
              m.setMatrixAt(i, cut ? hidden : objects[i].matrix);
          }
          if (changed) m.instanceMatrix.needsUpdate = true;
          return changed;
        });
      }
    }
  propsRevision++;
  return region.isEmpty() ? undefined : region;
}
let terrainWorld: WorldId | undefined;
let terrainLayout = "";
let groundMesh: T.Mesh<T.BufferGeometry, T.MeshLambertMaterial> | undefined;
const groundLayer = new T.Group();
groundLayer.name = "terrain-ground";
scene.add(groundLayer);
let orbitGround: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial> | undefined;
const fixedMeshes: T.InstancedMesh[] = [];
export function terrain(blocks: Block[]) {
  const world = worldOf(blocks);
  const key = layoutKey(blocks);
  if (terrainWorld === world.id && terrainLayout === key)
    return rebuild(blocks);
  terrainWorld = world.id;
  terrainLayout = key;
  if (groundMesh) {
    for (const tile of groundLayer.children)
      (tile as T.Mesh).geometry.dispose();
    groundLayer.clear();
    groundMesh.material.map?.dispose();
    groundMesh.material.dispose();
  }
  if (orbitGround) {
    orbit.remove(orbitGround);
    orbitGround.geometry.dispose();
    orbitGround.material.dispose();
  }
  for (const fixed of fixedMeshes) {
    props.remove(fixed);
    fixed.dispose();
  }
  fixedMeshes.length = 0;
  previous = [];
  seed = 19440606 + Math.round(world.extent * 101);
  let c = document.createElement("canvas");
  c.width = c.height = 2048;
  let ctx = c.getContext("2d")!;
  ctx.fillStyle =
    world.id === "forest"
      ? "#69754c"
      : world.id === "railway"
        ? "#77715d"
        : world.id === "district"
          ? "#73805d"
          : "#86834b";
  ctx.fillRect(0, 0, 2048, 2048);
  ctx.translate(1024, 1024);
  const pixelScale = 2048 / world.span,
    half = world.span / 2;
  ctx.scale(pixelScale, pixelScale);
  for (let i = 0; i < 7000; i++) {
    ctx.fillStyle = i % 2 ? "#32371512" : "#c0ac6319";
    ctx.beginPath();
    ctx.arc(
      rand() * world.span - half,
      rand() * world.span - half,
      rand() * 2.3,
      0,
      7,
    );
    ctx.fill();
  }
  if (world.id === "frontier")
    for (let x = -world.extent + 32; x < world.extent - 20; x += 48)
      for (let z = -world.extent + 28; z < world.extent - 20; z += 48) {
        if (Math.abs(z) < 14) continue;
        ctx.fillStyle = Math.round(x + z) % 5 ? "#a29255" : "#657844";
        ctx.fillRect(x - 15, z - 13, 30, 26);
        ctx.fillStyle = "#534d2e40";
        for (let row = 0; row < 24; row++)
          ctx.fillRect(x - 15 + row * 1.25, z - 13, 0.2, 26);
      }
  if (world.id === "district")
    for (const [x, z] of world.villages) {
      ctx.fillStyle = "#a19a7655";
      ctx.fillRect(x - 18, z - 16, 36, 32);
      ctx.strokeStyle = "#d2c49b77";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 16, z - 14, 32, 28);
    }
  if (world.id === "farmland")
    for (let x = -100; x <= 100; x += 40)
      for (let z of [-82, -34, 22, 70]) {
        ctx.fillStyle = (x + z) % 3 ? "#a68b4c" : "#737d45";
        ctx.fillRect(x - 14, z - 10, 28, 20);
        ctx.fillStyle = "#55452c55";
        for (let row = 0; row < 32; row++)
          ctx.fillRect(x - 14 + row * 0.88, z - 10, 0.15, 20);
      }
  if (world.id === "railway") {
    ctx.fillStyle = "#77695b";
    ctx.fillRect(-24, -90, 48, 180);
    for (const x of [-16, -8, 8, 16]) {
      ctx.fillStyle = "#5c5650";
      ctx.fillRect(x - 2.3, -90, 4.6, 180);
      ctx.fillStyle = "#40332b";
      for (let z = -88; z <= 88; z += 1.6) ctx.fillRect(x - 1.6, z, 3.2, 0.3);
      ctx.fillStyle = "#c8bfaa";
      for (const dx of [-0.9, 0.9]) ctx.fillRect(x + dx, -90, 0.16, 180);
    }
  }
  if (world.id === "crossing") {
    for (let s of [-1, 1]) {
      ctx.fillStyle = "#ae884e";
      ctx.fillRect(12 * s, 20 * s, 30 * s, 19 * s);
      for (let i = 0; i < 52; i++) {
        ctx.fillStyle = "#71583066";
        ctx.fillRect(s * (12 + i * 0.57), 20 * s, 0.18, 19 * s);
      }
    }
    for (let i = -10; i <= 10; i++) {
      ctx.lineWidth = i == 0 ? 4.9 : 0.22;
      ctx.strokeStyle =
        i == 0 ? "#bc9f72" : Math.abs(i) == 5 ? "#77543799" : "#b09770aa";
      ctx.beginPath();
      for (let z = -65; z <= 65; z++)
        ctx.lineTo(i * 0.24 + 1.32 * Math.sin(z * 0.18) + rand() * 0.19, z);
      ctx.stroke();
      for (let s of [-1, 1]) {
        ctx.beginPath();
        for (let x = -50; x < 50; x++)
          ctx.lineTo(
            x,
            s * (4.6 + Math.sin(x * 0.21)) + i * 0.168 + rand() * 0.2,
          );
        ctx.stroke();
      }
    }
  } else {
    if (world.id === "valley")
      for (const [x, z] of world.villages) {
        ctx.fillStyle = "#99844f";
        ctx.fillRect(x - 11, z - 8, 22, 16);
        ctx.fillStyle = "#645a3566";
        for (let n = 0; n < 18; n++)
          ctx.fillRect(x - 11 + n * 1.25, z - 8, 0.18, 16);
      }
    for (const [ax, az, bx, bz] of world.roads) {
      for (const [width, color] of [
        [6, "#78623f"],
        [4.9, "#b7a078"],
      ] as const) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(ax, az);
        ctx.lineTo(bx, bz);
        ctx.stroke();
      }
      const len = Math.hypot(bx - ax, bz - az),
        nx = (bz - az) / len,
        nz = (ax - bx) / len;
      ctx.lineWidth = 0.16;
      ctx.strokeStyle = "#705f4366";
      for (const offset of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(ax + nx * offset, az + nz * offset);
        ctx.lineTo(bx + nx * offset, bz + nz * offset);
        ctx.stroke();
      }
    }
  }
  for (let o of blocks) {
    let g = ctx.createRadialGradient(
      o.x,
      o.z,
      0,
      o.x,
      o.z,
      Math.max(o.w, o.d) * 0.6 + 1.8,
    );
    g.addColorStop(0, "#1f2317bb");
    g.addColorStop(1, "#34362200");
    ctx.fillStyle = g;
    ctx.fillRect(o.x - 8, o.z - 8, 16, 16);
  }
  for (let i = 0; i < (world.river ? 95 : 0); i++) {
    ctx.fillStyle = i % 2 ? "#d3dec414" : "#39565e25";
    ctx.fillRect(-half, rand() * 5.7 - 2.85, world.span, 0.14);
  }
  // Terrain colour is baked once and stays stable as the camera moves.
  const soilVariation = new Float32Array(2048);
  for (let x = 0; x < soilVariation.length; x++)
    soilVariation[x] = Math.sin(x / (pixelScale * 5.7));
  let pixels = ctx.getImageData(0, 0, 2048, 2048),
    data = pixels.data;
  let mottling = 0;
  for (let i = 0; i < data.length; i += 4) {
    const row = i >>> 13;
    if ((i & 8191) === 0) mottling = Math.sin(row / (pixelScale * 6.3));
    let z = Math.abs(row / pixelScale - half),
      x = (i % 8192) / 4 / pixelScale - half,
      v = (rand() - 0.5) * 42;
    if (
      world.river &&
      z < 2.72 + rand() * 0.27 &&
      !world.crossings.some(
        (cx) => !world.bridges.includes(cx) && Math.abs(x - cx) <= 3,
      )
    ) {
      data[i] = 68 + v * 0.36;
      data[i + 1] = 97 + v * 0.36;
      data[i + 2] = 95 + v * 0.36;
    } else {
      const tint = soilVariation[(i & 8191) >>> 2] * mottling;
      data[i] += v + tint * 7;
      data[i + 1] += v + tint * 9;
      data[i + 2] += v + tint * 5;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const g = new T.PlaneGeometry(world.span, world.span, 160, 160);
  g.rotateX(-Math.PI / 2);
  let p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const surface = new T.MeshLambertMaterial({ map });
  for (const geometry of terrainTiles(g, 160, 160)) {
    const tile = new T.Mesh(geometry, surface);
    tile.name = "ground";
    tile.receiveShadow = true;
    groundLayer.add(tile);
  }
  groundMesh = groundLayer.children[0] as T.Mesh<
    T.BufferGeometry,
    T.MeshLambertMaterial
  >;
  const coarse = new T.PlaneGeometry(world.span, world.span, 48, 48);
  coarse.rotateX(-Math.PI / 2);
  const q = coarse.attributes.position;
  for (let i = 0; i < q.count; i++) q.setY(i, height(q.getX(i), q.getZ(i)));
  orbitGround = new T.Mesh(
    coarse,
    new T.MeshBasicMaterial({ map, color: 0xeadfc9 }),
  );
  orbit.add(silhouettes, orbitGround);

  // These instances never change during a battle or when loading a save.
  current = batch();
  buildScenery(world);
  for (const [geometry, parts] of current.parts) {
    const cells = new Map<string, Piece[]>();
    for (const part of parts) {
      const a = part.matrix.elements,
        key = `${Math.floor(a[12] / 32)}/${Math.floor(a[14] / 32)}`;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key)!.push(part);
    }
    for (const objects of cells.values()) {
      const fixed = new T.InstancedMesh(geometry, material, objects.length);
      fixed.name = geometry === grass ? "grass" : "bridge";
      fixed.castShadow = geometry !== grass;
      fixed.receiveShadow = true;
      objects.forEach((part, i) => {
        fixed.setMatrixAt(i, part.matrix);
        fixed.setColorAt(i, part.color);
      });
      fixed.computeBoundingSphere();
      props.add(fixed);
      fixedMeshes.push(fixed);
    }
  }
  rebuild(blocks);
}
