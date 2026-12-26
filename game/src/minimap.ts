import type { Report } from "./recon";
import type { Shell } from "./armor";
import { dangerRadius } from "./weapons";
import { bases, connected, type Supply } from "./supply";
import { type Squad, center } from "./units";
import { type Block } from "./map";
import { adjust, focus, ground } from "./view";
import { explored } from "./fog";
const map = document.createElement("canvas");
map.width = map.height = 216;
map.id = "mini";
const ctx = map.getContext("2d")!;
export function attach() {
  document.getElementById("hud")!.append(map);
  map.onpointerdown = (e) => {
    let r = map.getBoundingClientRect();
    focus.set(
      ((e.clientX - r.left) / r.width - 0.5) * 72,
      0,
      ((e.clientY - r.top) / r.height - 0.5) * 72,
    );
    adjust();
  };
}
export function mini(
  blocks: Block[],
  shown: Squad[],
  team: number,
  supply?: Supply,
  annihilation = false,
  shells: Shell[] = [],
  lost: Report[] = [],
) {
  ctx.setTransform(3, 0, 0, 3, 108, 108);
  ctx.fillStyle = "#4b503e";
  ctx.fillRect(-36, -36, 72, 72);
  ctx.fillStyle = "#365761";
  ctx.fillRect(-36, -3, 72, 6);
  ctx.fillStyle = "#938468";
  for (let i of [-23, 0, 23]) ctx.fillRect(i - 3, -3, 6, 6);
  for (let b of blocks) {
    ctx.fillStyle =
      b.hp <= 0 ? "#514336" : b.kind === "tree" ? "#252d1c" : "#a49479";
    ctx.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
  }
  for (let i = -36; i < 36; i += 2)
    for (let j = -36; j < 36; j += 2) {
      let x = explored[i + 48 + (j + 48) * 96];
      if (x != 255) {
        ctx.fillStyle = x < 60 ? "#111821bb" : "#11182170";
        ctx.fillRect(i, j, 2, 2);
      }
    }
  ctx.lineWidth = 0.64;
  if (supply) {
    for (let i of [0, 1]) {
      const hub = supply.nodes[i];
      ctx.strokeStyle = i === team ? "#8dbddb98" : "#e0937998";
      ctx.beginPath();
      ctx.moveTo(bases[i].x, bases[i].z);
      ctx.lineTo(hub.x, hub.z);
      for (const n of supply.nodes.slice(2)) {
        ctx.moveTo(hub.x, hub.z);
        ctx.lineTo(n.x, n.z);
      }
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
      ctx.arc(n.x, n.z, 4, 0, 7);
      ctx.stroke();
    });
  } else if (!annihilation) {
    ctx.strokeStyle = "#ffdf93";
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, 7);
    ctx.stroke();
  }
  for (const p of lost) {
    ctx.strokeStyle = "#ffd3a4";
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    if (p.vehicle) ctx.rect(p.x - 2.4, p.z - 2.4, 4.8, 4.8);
    else ctx.arc(p.x, p.z, 2.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let s of shown) {
    const p = center(s);
    ctx.fillStyle = s.team == team ? "#77dcff" : "#ff7055";
    ctx.beginPath();
    ctx.arc(p.x, p.z, 2, 0, 7);
    ctx.fill();
  }
  for (const t of [0, 1]) {
    const f = shells.find((s) => s.kind === "barrage" && s.team === t);
    if (!f) continue;
    ctx.beginPath();
    ctx.arc(f.from.x, f.from.z, dangerRadius, 0, Math.PI * 2);
    ctx.fillStyle = t === team ? "#ffbb473f" : "#ff462050";
    ctx.strokeStyle = t === team ? "#ffda82" : "#ff5636";
    ctx.lineWidth = 1.1;
    ctx.fill();
    ctx.stroke();
  }
  ctx.lineWidth = 0.64;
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
