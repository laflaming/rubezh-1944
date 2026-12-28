import { projectRegion, receivers } from "./damageRegion";
import { height } from "./map";
import { size, explored, configureFog } from "./fog";
import { worlds, type World } from "./worlds";
export let currentWorld: World = worlds.crossing;
import * as T from "three";
export const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(41, 1, 0.3, 230),
  renderer = new T.WebGLRenderer({ antialias: false });
document.body.append(renderer.domElement);
scene.background = new T.Color(0xd7d6c0);
scene.fog = new T.FogExp2(0xe4dac4, 0.006);
const sun = new T.DirectionalLight(0xffe3b6, 2.55);
sun.position.set(-32, 47, -18);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -48,
  right: 48,
  top: 48,
  bottom: -48,
  far: 140,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.045;
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.shadowMap.type = T.PCFShadowMap;
const sky = new T.HemisphereLight(0xe6eeff, 0xa49071, 1.66);
export const landscape = new T.Scene();
landscape.background = scene.background;
landscape.fog = scene.fog;
scene.background = null;
const fill = sun.clone();
fill.castShadow = false;
scene.add(fill, sky);
landscape.add(sun, new T.HemisphereLight(0xe6eeff, 0xa49071, 1.66));
export const focus = new T.Vector3(0, 0, 5);
export let yaw = 0.27,
  zoom = 46;
export function adjust(angle = 0, factor = 1) {
  yaw += angle;
  zoom = T.MathUtils.clamp(
    zoom * factor,
    10,
    currentWorld.id === "crossing" ? 80 : 120,
  );
  focus.clampScalar(-currentWorld.bound, currentWorld.bound);
  camera.position
    .set(Math.sin(yaw) * 0.73, 0.69, Math.cos(yaw) * 0.73)
    .multiplyScalar(zoom)
    .add(focus);
  camera.lookAt(focus);
  camera.updateMatrixWorld();
}
export let detail = 1;
export function resize(scale = 1, level = 1) {
  detail = level;
  const filter = level <= 1 ? T.BasicShadowMap : T.PCFShadowMap;
  if (renderer.shadowMap.type !== filter) {
    renderer.shadowMap.type = filter;
    // Three caches the shadow sampling code in each material's program.
    const materials = new Set<T.Material>();
    landscape.traverse((object) => {
      if (object instanceof T.Mesh && object.receiveShadow)
        for (const m of Array.isArray(object.material)
          ? object.material
          : [object.material])
          materials.add(m);
    });
    for (const material of materials) material.needsUpdate = true;
    invalidate();
  }
  const side = [512, 1024, 1536, 2048][level];
  if (sun.shadow.mapSize.x !== side) {
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
    sun.shadow.mapSize.set(side, side);
    renderer.shadowMap.needsUpdate = true;
    last = "";
  }
  renderer.setPixelRatio(scale);
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  adjust();
}
const ray = new T.Raycaster(),
  plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
export function ground(x: number, y: number) {
  ray.setFromCamera(
    new T.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2),
    camera,
  );
  const hit = ray.ray.intersectPlane(plane, new T.Vector3())!;
  for (let i = 0; i < 5; i++)
    ray.ray.at(
      (height(hit.x, hit.z) - ray.ray.origin.y) / ray.ray.direction.y,
      hit,
    );
  return hit;
}

const cache = new T.WebGLRenderTarget(1, 1);
cache.depthTexture = new T.DepthTexture(1, 1);
let last = "",
  motionUntil = 0,
  previous = "";
const preview = new T.WebGLRenderTarget(1, 1);
preview.depthTexture = new T.DepthTexture(1, 1);
export const orbit = new T.Scene();
orbit.background = landscape.background;
orbit.fog = landscape.fog;
export const fogMap = new T.DataTexture(explored, size, size, T.RedFormat);
fogMap.magFilter = fogMap.minFilter = T.LinearFilter;
const inverse = new T.Matrix4();
const backdrop = new T.Mesh(
  new T.PlaneGeometry(2, 2),
  new T.ShaderMaterial({
    uniforms: {
      vision: { value: fogMap },
      fogSpan: { value: size },
      playableBound: { value: 35.5 },
      inverseVP: { value: inverse },
      img: { value: cache.texture },
      depth: { value: cache.depthTexture },
    },
    vertexShader:
      "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`,
  }),
);
backdrop.frustumCulled = false;
backdrop.renderOrder = -100;
scene.add(backdrop);
let damage: T.Box3 | undefined;
let shadowSpan = 96;
export function configureWorld(world: World) {
  if (currentWorld.id === world.id && fogMap.image.width === world.fog) return;
  currentWorld = world;
  configureFog(world);
  fogMap.dispose();
  fogMap.image = { data: explored, width: size, height: size };
  fogMap.needsUpdate = true;
  backdrop.material.uniforms.fogSpan.value = size;
  backdrop.material.uniforms.playableBound.value = world.bound + 0.5;
  const half = world.id === "crossing" ? 48 : (world.extent * 4) / 3;
  shadowSpan = half * 2;
  Object.assign(sun.shadow.camera, {
    left: -half,
    right: half,
    top: half,
    bottom: -half,
    far: world.id === "crossing" ? 140 : world.extent * 5,
  });
  sun.position.set(-32, 47, -18).multiplyScalar(half / 48);
  sun.shadow.camera.updateProjectionMatrix();
  camera.far = Math.max(230, world.extent * 4);
  camera.updateProjectionMatrix();
  adjust();
  invalidate();
}
export function invalidate(region?: T.Box3) {
  if (region && last && !renderer.shadowMap.needsUpdate) {
    damage = region;
    renderer.shadowMap.needsUpdate = true;
    return;
  }
  damage = undefined;
  last = "";
  renderer.shadowMap.needsUpdate = true;
}
const cameraPose = () => [focus.x, focus.z, yaw, zoom].join();
// A new match or restored view is a teleport, not an orbit gesture.
export function settleCamera() {
  previous = cameraPose();
  motionUntil = 0;
}
export function movingCamera() {
  return performance.now() < motionUntil || previous !== cameraPose();
}
export let landscapePass = false;
export function draw() {
  landscapePass = false;
  let { width, height } = renderer.domElement;
  const pose = cameraPose();
  const now = performance.now();
  if (previous && pose !== previous) motionUntil = now + 220;
  previous = pose;
  const moving = now < motionUntil;
  let key = [width, height, pose, moving].join();
  if (last != key || damage) {
    landscapePass = true;
    const target = moving ? preview : cache;
    const ratio = moving
      ? Math.min(1, [360, 440, 580, 720][detail] / width)
      : 1;
    target.setSize(Math.round(width * ratio), Math.round(height * ratio));
    const cut = !moving && landscape.userData.cutaway?.();
    if (cut) renderer.shadowMap.needsUpdate = true;
    const shadow = sun.shadow.map;
    if (damage && !moving && !cut && last === key && shadow) {
      const margin = (4 * shadowSpan) / shadow.width;
      const patch = projectRegion(
        damage,
        sun.shadow.camera,
        shadow.width,
        shadow.height,
      );
      if (patch) {
        shadow.scissor.set(patch.x, patch.y, patch.w, patch.h);
        shadow.scissorTest = true;
      }
      const rect = projectRegion(
        receivers(damage, sun.position, margin),
        camera,
        target.width,
        target.height,
      );
      if (rect) {
        target.scissor.set(rect.x, rect.y, rect.w, rect.h);
        target.scissorTest = true;
      }
    }
    damage = undefined;
    const pending = renderer.shadowMap.needsUpdate;
    if (moving) renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(target);
    renderer.render(moving ? orbit : landscape, camera);
    target.scissorTest = false;
    if (shadow) shadow.scissorTest = false;
    renderer.setRenderTarget(null);
    if (moving) renderer.shadowMap.needsUpdate = pending;
    backdrop.material.uniforms.img.value = target.texture;
    backdrop.material.uniforms.depth.value = target.depthTexture;
    inverse.multiplyMatrices(
      camera.matrixWorld,
      camera.projectionMatrixInverse,
    );
    last = key;
  }
  const refresh = renderer.shadowMap.needsUpdate;
  renderer.shadowMap.needsUpdate = false;
  renderer.render(scene, camera);
  renderer.shadowMap.needsUpdate = refresh;
  return moving;
}
