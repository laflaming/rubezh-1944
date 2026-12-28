import { BufferGeometry, Box3, Vector3, Sphere } from "three";

// Partition the indexed grid without resampling any vertex, UV or normal.
// Neighbours share the original edge attributes, so they cannot develop seams.
export function terrainTiles(
  source: BufferGeometry,
  width: number,
  height: number,
  side = 16,
) {
  const index = source.index,
    position = source.getAttribute("position");
  if (
    ![width, height, side].every((n) => Number.isInteger(n) && n > 0) ||
    !index ||
    index.count !== width * height * 6 ||
    position.count !== (width + 1) * (height + 1)
  )
    throw new Error("Некорректная сетка земли");
  const result: BufferGeometry[] = [],
    point = new Vector3();
  for (let row = 0; row < height; row += side)
    for (let column = 0; column < width; column += side) {
      const tile = new BufferGeometry(),
        indices: number[] = [],
        bounds = new Box3();
      for (const [name, attribute] of Object.entries(source.attributes))
        tile.setAttribute(name, attribute);
      for (let y = row; y < Math.min(height, row + side); y++)
        for (let x = column; x < Math.min(width, column + side); x++)
          for (let k = 0; k < 6; k++) {
            const vertex = index.getX((y * width + x) * 6 + k);
            indices.push(vertex);
            bounds.expandByPoint(point.fromBufferAttribute(position, vertex));
          }
      tile.setIndex(indices);
      tile.boundingBox = bounds;
      tile.boundingSphere = bounds.getBoundingSphere(new Sphere());
      result.push(tile);
    }
  return result;
}
