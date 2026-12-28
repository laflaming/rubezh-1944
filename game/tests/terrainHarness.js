// Use the same Vite module graph for the renderer and terrain, including HMR timestamps.
export { terrain, rebuild } from "../src/terrain";
export { village } from "../src/map";
export {
  resize,
  invalidate,
  draw,
  renderer,
  fogMap,
  focus,
  landscape,
} from "../src/view";
export { pixelRatio } from "../src/quality";
export { explored } from "../src/fog";

export { Mesh, PlaneGeometry, MeshBasicMaterial, Box3 } from "three";
