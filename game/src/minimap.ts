import type { Report } from "./recon";
import type { Shell } from "./armor";
import { dangerRadius } from "./weapons";
import { basesOf, connected, supplyLinks, type Supply } from "./supply";
import { type Squad, center } from "./units";
import { type Block } from "./map";
import { adjust, focus, ground, currentWorld } from "./view";
import { explored, size } from "./fog";
import { worldOf } from "./worlds";
import { routeDisplay } from "./routeDisplay";
const map = document.createElement("canvas");
map.width = map.height = 216;
map.id = "mini";
const ctx = map.getContext("2d")!;
export function attach() {
  document.getElementById("hud")!.append(map);
  map.onpointerdown = (e) => {
    let r = map.getBoundingClientRect();
    focus.set(
      ((e.clientX - r.left) / r.width - 0.5) * currentWorld.extent * 2,
      0,
      ((e.clientY - r.top) / r.height - 0.5) * currentWorld.extent * 2,
    );
    adjust();
  };
}
// Cache the opaque map and fog together so partial alpha is composited only once.
const background = document.createElement("canvas");
background.width = background.height = map.width;
const backgroundContext = background.getContext("2d", { alpha: false })!;
let cachedBlocks: Block[] | undefined;
let cachedRevision = -1;
let cachedFog = -1;

function paintBackground(
  blocks: Block[],
  revision: number,
  fogRevision: number,
) {
  if (
    blocks === cachedBlocks &&
    revision === cachedRevision &&
    fogRevision === cachedFog
  )
    return;
  const world = worldOf(blocks),
    extent = world.extent,
    scale = 108 / extent;
  backgroundContext.setTransform(scale, 0, 0, scale, 108, 108);
  backgroundContext.fillStyle = "#4b503e";
  backgroundContext.fillRect(-extent, -extent, extent * 2, extent * 2);
  if (world.id !== "crossing") {
    backgroundContext.strokeStyle = "#938468";
    backgroundContext.lineWidth = 4;
    for (const [ax, az, bx, bz] of world.roads) {
      backgroundContext.beginPath();
      backgroundContext.moveTo(ax, az);
      backgroundContext.lineTo(bx, bz);
      backgroundContext.stroke();
    }
  }
  backgroundContext.fillStyle = "#365761";
  if (world.river) backgroundContext.fillRect(-extent, -3, extent * 2, 6);
  backgroundContext.fillStyle = "#938468";
  for (let i of world.crossings) backgroundContext.fillRect(i - 3, -3, 6, 6);
  for (let b of blocks) {
    backgroundContext.fillStyle =
      b.hp <= 0 ? "#514336" : b.kind === "tree" ? "#252d1c" : "#a49479";
    backgroundContext.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  }
  const step = extent / 18;
  for (let a = 0; a < 36; a++)
    for (let b = 0; b < 36; b++) {
      const i = -extent + a * step,
        j = -extent + b * step;
      let x =
        explored[Math.floor(i + size / 2) + Math.floor(j + size / 2) * size];
      if (x != 255) {
        backgroundContext.fillStyle = x < 60 ? "#111821bb" : "#11182170";
        backgroundContext.fillRect(i, j, step, step);
      }
    }
  cachedBlocks = blocks;
  cachedRevision = revision;
  cachedFog = fogRevision;
}

export function mini(
  blocks: Block[],
  shown: Squad[],
  team: number,
  supply: Supply | undefined,
  annihilation: boolean,
  shells: Shell[],
  lost: Report[],
  selected: number[],
  revision: number,
  fogRevision: number,
) {
  const world = worldOf(blocks),
    extent = world.extent,
    scale = 108 / extent,
    marker = extent / 36;
  paintBackground(blocks, revision, fogRevision);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(background, 0, 0);
  ctx.setTransform(scale, 0, 0, scale, 108, 108);
  ctx.lineWidth = 0.64 * marker;
  if (supply) {
    for (let i of [0, 1]) {
      const hub = supply.nodes[i];
      ctx.strokeStyle = i === team ? "#8dbddb98" : "#e0937998";
      ctx.beginPath();
      ctx.moveTo(basesOf(supply)[i].x, basesOf(supply)[i].z);
      ctx.lineTo(hub.x, hub.z);
      for (const n of supplyLinks(supply) ? [] : supply.nodes.slice(2)) {
        ctx.moveTo(hub.x, hub.z);
        ctx.lineTo(n.x, n.z);
      }
      ctx.stroke();
    }
    for (const [a, b] of supplyLinks(supply) ?? []) {
      const p = supply.nodes[a],
        q = supply.nodes[b];
      ctx.strokeStyle =
        connected(supply, team, a) && connected(supply, team, b)
          ? "#77dcff"
          : "#a79c7877";
      ctx.beginPath();
      ctx.moveTo(p.x, p.z);
      ctx.lineTo(q.x, q.z);
      ctx.stroke();
    }
    supply.nodes.forEach((n, i) => {
      ctx.strokeStyle =
        n.owner === -1 || n.contested
          ? "#ffdf93"
          : n.owner === team
            ? connected(supply, team, i)
              ? "#77dcff"
              : "#888"
            : "#ff7055";
      ctx.beginPath();
      ctx.arc(n.x, n.z, 4 * marker, 0, 7);
      ctx.stroke();
    });
  } else if (!annihilation) {
    ctx.strokeStyle = "#ffdf93";
    ctx.beginPath();
    ctx.arc(0, 0, 4 * marker, 0, 7);
    ctx.stroke();
  }
  for (const p of lost) {
    ctx.strokeStyle = "#ffd3a4";
    ctx.lineWidth = 0.85 * marker;
    ctx.beginPath();
    if (p.vehicle)
      ctx.rect(
        p.x - 2.4 * marker,
        p.z - 2.4 * marker,
        4.8 * marker,
        4.8 * marker,
      );
    else ctx.arc(p.x, p.z, 2.5 * marker, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const s of shown) {
    if (s.team !== team || !selected.includes(s.id)) continue;
    const route = routeDisplay(s);
    if (!route) continue;
    if (route.mover) {
      ctx.beginPath();
      ctx.moveTo(route.mover.x, route.mover.z);
      for (const p of route.path) ctx.lineTo(p.x, p.z);
      ctx.lineWidth = marker;
      ctx.strokeStyle = "#b7ebff";
      ctx.stroke();
    }
    const { x, z } = route.goal;
    const r = 2.8 * marker;
    ctx.beginPath();
    ctx.moveTo(x, z - r);
    ctx.lineTo(x + r, z);
    ctx.lineTo(x, z + r);
    ctx.lineTo(x - r, z);
    ctx.closePath();
    ctx.fillStyle = route.pending ? "#ffd68a" : "#b7ebff";
    ctx.fill();
    ctx.lineWidth = 0.6 * marker;
    ctx.strokeStyle = "#142326";
    ctx.stroke();
  }
  for (let s of shown) {
    const p = center(s);
    ctx.fillStyle = s.team == team ? "#77dcff" : "#ff7055";
    ctx.beginPath();
    ctx.arc(p.x, p.z, 2 * marker, 0, 7);
    ctx.fill();
  }
  for (const t of [0, 1]) {
    const f = shells.find((s) => s.kind === "barrage" && s.team === t);
    if (!f) continue;
    ctx.beginPath();
    ctx.arc(f.from.x, f.from.z, dangerRadius, 0, Math.PI * 2);
    ctx.fillStyle = t === team ? "#ffbb473f" : "#ff462050";
    ctx.strokeStyle = t === team ? "#ffda82" : "#ff5636";
    ctx.lineWidth = 1.1 * marker;
    ctx.fill();
    ctx.stroke();
  }
  ctx.lineWidth = 0.64 * marker;
  ctx.strokeStyle = "#ffffffa6";
  ctx.beginPath();
  for (let [x, y] of [
    [0, 0],
    [innerWidth, 0],
    [innerWidth, innerHeight],
    [0, innerHeight],
  ]) {
    let p = ground(x, y);
    ctx.lineTo(p.x, p.z);
  }
  ctx.closePath();
  ctx.stroke();
}
