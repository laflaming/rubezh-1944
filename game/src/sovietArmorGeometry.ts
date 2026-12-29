import { BufferGeometry, Float32BufferAttribute } from "three";

type Point = readonly [number, number];
type Ring = { y: number; points: readonly Point[] };

// Original closed meshes. Local +Z is the gun/front direction, +Y is up.
// Ring points wind counter-clockwise in the XZ plane, viewed in map coordinates.
function loft(rings: Ring[], smooth = false) {
  const positions: number[] = [],
    indices: number[] = [];
  const count = rings[0].points.length;
  for (const ring of rings)
    for (const [x, z] of ring.points) positions.push(x, ring.y, z);
  for (let j = 0; j < rings.length - 1; j++)
    for (let i = 0; i < count; i++) {
      const a = j * count + i,
        next = j * count + ((i + 1) % count);
      indices.push(a, a + count, next, next, a + count, next + count);
    }
  for (const top of [false, true]) {
    const ring = rings[top ? rings.length - 1 : 0],
      base = top ? (rings.length - 1) * count : 0;
    const center = positions.length / 3;
    positions.push(
      ring.points.reduce((n, p) => n + p[0], 0) / count,
      ring.y,
      ring.points.reduce((n, p) => n + p[1], 0) / count,
    );
    for (let i = 0; i < count; i++) {
      const a = base + i,
        b = base + ((i + 1) % count);
      indices.push(...(top ? [center, b, a] : [center, a, b]));
    }
  }
  const indexed = new BufferGeometry();
  indexed.setAttribute("position", new Float32BufferAttribute(positions, 3));
  indexed.setIndex(indices);
  const mesh = smooth ? indexed : indexed.toNonIndexed();
  if (!smooth) indexed.dispose();
  mesh.computeVertexNormals();
  mesh.computeBoundingBox();
  mesh.computeBoundingSphere();
  return mesh;
}

export function sovietHullGeometry() {
  return loft([
    {
      y: 0.87,
      points: [
        [-1.11, -2.36],
        [1.11, -2.36],
        [1.26, -2.08],
        [1.26, 2.1],
        [1.02, 2.48],
        [-1.02, 2.48],
        [-1.26, 2.1],
        [-1.26, -2.08],
      ],
    },
    {
      y: 1.59,
      points: [
        [-0.91, -2.09],
        [0.91, -2.09],
        [1.04, -1.89],
        [1.04, 1.12],
        [0.87, 1.39],
        [-0.87, 1.39],
        [-1.04, 1.12],
        [-1.04, -1.89],
      ],
    },
  ]);
}

export function t34TurretGeometry() {
  // Low hexagonal T-34-76 turret with a narrower roof and two roof hatches.
  return loft([
    {
      y: 1.65,
      points: [
        [-0.72, -0.91],
        [0.72, -0.91],
        [0.98, 0.28],
        [0.58, 1.01],
        [-0.58, 1.01],
        [-0.98, 0.28],
      ],
    },
    {
      y: 2.21,
      points: [
        [-0.59, -0.74],
        [0.59, -0.74],
        [0.81, 0.23],
        [0.49, 0.85],
        [-0.49, 0.85],
        [-0.81, 0.23],
      ],
    },
    {
      y: 2.29,
      points: [
        [-0.54, -0.69],
        [0.54, -0.69],
        [0.75, 0.22],
        [0.45, 0.78],
        [-0.45, 0.78],
        [-0.75, 0.22],
      ],
    },
  ]);
}

export function is2TurretGeometry() {
  const ring = (y: number, x: number, front: number, rear: number): Ring => ({
    y,
    points: Array.from({ length: 16 }, (_, i): Point => {
      const angle = -Math.PI / 2 + (i * Math.PI) / 8,
        sin = Math.sin(angle),
        cos = Math.cos(angle);
      return [x * cos, sin * (sin > 0 ? front : rear) - 0.08];
    }),
  });
  // The cast shoulder and extended rear are part of the silhouette, not boxes.
  return loft(
    [
      ring(1.63, 0.87, 0.86, 0.95),
      ring(1.89, 1.12, 1.09, 1.19),
      ring(2.28, 1.01, 0.96, 1.14),
      ring(2.47, 0.77, 0.64, 0.94),
    ],
    true,
  );
}

export function ba64HullGeometry() {
  return loft([
    {
      y: 0.61,
      points: [
        [-0.64, -1.78],
        [0.64, -1.78],
        [0.82, -1.33],
        [0.83, 1.43],
        [0.5, 1.99],
        [-0.5, 1.99],
        [-0.83, 1.43],
        [-0.82, -1.33],
      ],
    },
    {
      y: 1.03,
      points: [
        [-0.71, -1.62],
        [0.71, -1.62],
        [0.92, -1.18],
        [0.91, 1.37],
        [0.49, 1.88],
        [-0.49, 1.88],
        [-0.91, 1.37],
        [-0.92, -1.18],
      ],
    },
    {
      y: 1.46,
      points: [
        [-0.48, -1.22],
        [0.48, -1.22],
        [0.65, -0.92],
        [0.64, 0.85],
        [0.4, 1.06],
        [-0.4, 1.06],
        [-0.64, 0.85],
        [-0.65, -0.92],
      ],
    },
  ]);
}

export function ba64TurretGeometry() {
  return loft([
    {
      y: 1.47,
      points: [
        [-0.34, -0.52],
        [0.34, -0.52],
        [0.54, -0.16],
        [0.5, 0.36],
        [0.28, 0.55],
        [-0.28, 0.55],
        [-0.5, 0.36],
        [-0.54, -0.16],
      ],
    },
    {
      y: 2.06,
      points: [
        [-0.28, -0.48],
        [0.28, -0.48],
        [0.45, -0.15],
        [0.42, 0.33],
        [0.24, 0.49],
        [-0.24, 0.49],
        [-0.42, 0.33],
        [-0.45, -0.15],
      ],
    },
  ]);
}

export function t70TurretGeometry() {
  return loft([
    {
      y: 1.58,
      points: [
        [-0.65, -0.68],
        [0.56, -0.68],
        [0.72, 0.13],
        [0.43, 0.78],
        [-0.43, 0.78],
        [-0.69, 0.19],
      ],
    },
    {
      y: 2.18,
      points: [
        [-0.47, -0.55],
        [0.43, -0.55],
        [0.56, 0.12],
        [0.32, 0.61],
        [-0.33, 0.61],
        [-0.51, 0.15],
      ],
    },
  ]);
}
