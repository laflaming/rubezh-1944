import { armyOf } from "./armies";
import { mortarRules, mortarStatus } from "./mortar";
import { atGunSpecs } from "./atGun";
import type { Battle } from "./combat";
import { worldOf } from "./worlds";
import { shotPlan } from "./destruction";

import { type Block, type Point, pt, dist } from "./map";
import { alive, type Squad } from "./units";
import { spec } from "./weapons";

const layer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
layer.id = "sight";
layer.innerHTML =
  '<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';
const polar = (m: Point, r: number, a: number) =>
  pt(m.x + r * Math.sin(a), m.z + r * Math.cos(a));
const xy = (p: Point) => p.x.toFixed(1) + " " + p.z.toFixed(1);
function path(i: number, d: string) {
  const el = layer.children[i];
  if (el.getAttribute("d") !== d) el.setAttribute("d", d);
}
export function sight(
  s: Squad | undefined,
  gun: boolean,
  target: Point | undefined,
  blocks: Block[],
  project: (p: Point, h?: number) => Point,
  game?: Battle,
) {
  if ((!s?.vehicle && !s?.mortar && !s?.atGun) || !alive(s).length) {
    layer.style.display = "none";
    return;
  }
  if (!layer.parentNode) document.getElementById("hud")!.prepend(layer);
  layer.style.display = "block";
  const m = s.mortar || s.atGun ? alive(s)[0] : s.men[0],
    v = s.vehicle,
    range = s.atGun
      ? atGunSpecs[armyOf(s)].range
      : s.mortar
        ? mortarRules.range
        : spec(armyOf(s), v?.kind).range;
  const screen = (p: Point) => project(p, 0.22);
  const from = screen(m);
  const arc = (radius: number, angle = 0, half = Math.PI, n = 96) => {
    let result = "",
      connected = false;
    for (let i = 0; i <= n; i++) {
      const p = polar(m, radius, angle + half * ((2 * i) / n - 1));
      const q = screen(p);
      if (
        !Number.isFinite(q.x + q.z) ||
        Math.abs(q.z) > innerHeight * 4 ||
        Math.abs(q.x) > innerWidth * 4 ||
        Math.max(Math.abs(p.x), Math.abs(p.z)) > worldOf(blocks).bound
      ) {
        connected = false;
        continue;
      }
      result += (connected ? "L" : "M") + xy(q);
      connected = true;
    }
    return result;
  };
  path(0, gun ? arc(range) : "");
  path(1, gun ? arc(s.mortar ? mortarRules.minimum : 3, 0, Math.PI, 36) : "");
  const front = polar(m, 4, m.angle);
  path(
    2,
    s.mortar
      ? ""
      : arc(3.35, m.angle, Math.acos(0.64), 24) +
          "M" +
          xy(screen(polar(m, 3.35, m.angle - 0.18))) +
          "L" +
          xy(screen(front)) +
          "L" +
          xy(screen(polar(m, 3.35, m.angle + 0.18))),
  );
  path(
    3,
    gun && v ? "M" + xy(from) + "L" + xy(screen(polar(m, 6, v.turret))) : "",
  );
  const plan =
    target && gun && !s.mortar ? shotPlan(s, target, blocks) : undefined;
  const mortarError =
    target && s.mortar && game ? mortarStatus(game, s, target) : "";
  const invalid =
    !!target &&
    (s.mortar ? !!mortarError : gun ? !plan?.valid : dist(m, target) < 0.75);
  layer.dataset.state = invalid
    ? "invalid"
    : plan?.blocked
      ? "blocked"
      : "clear";
  const end = target && screen(plan?.hit ?? target);
  path(4, end ? "M" + xy(from) + "L" + xy(end) : "");
  path(
    5,
    plan?.blocked && end && target
      ? "M" + xy(end) + "L" + xy(screen(target))
      : "",
  );
  path(
    6,
    end
      ? "M" +
          xy(end) +
          "m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10"
      : "",
  );
  if (!target) return;
  if (s.mortar)
    return (
      mortarError ||
      `Навесной огонь · ${dist(m, target).toFixed(1)} м · ${mortarRules.ammo} боеп.`
    );
  if (!gun) return invalid ? "Слишком близко" : "Отпустите для разворота";
  if (!plan) return "За границей карты";
  const label = invalid
    ? plan.distance < 3
      ? "Слишком близко"
      : "Вне дальности"
    : plan.blocked
      ? "Преграда"
      : "До цели";
  return label + " · " + plan.distance.toFixed(1) + " м";
}
