import { markup } from "./markup";
import { L } from "./lang";
import { siteMarker } from "./markers";
import * as T from "three";
import type { Battle } from "./combat";
import { type Point, height } from "./map";
import {
  check,
  connected,
  costs,
  income,
  popCap,
  population,
  request,
  sectorNames,
  type Action,
  bases,
} from "./supply";
import { adjust, focus, scene } from "./view";
import { ring } from "./fx";
const el = (id: string) => document.getElementById(id)!;
function names(): Record<Action, string> {
  return {
    heavy: L("Тяжёлый Tiger I", "Tiger I heavy"),
    destroyer: L("ПТ-САУ M10", "M10 tank destroyer"),
    carrier: L("БТР", "Half-track"),
    scout: L("Бронеавтомобиль", "Scout car"),
    light: L("Лёгкий танк", "Light tank"),
    barrage: L("Артобстрел", "Barrage"),
    mg: L("Пулемёт · 3", "MG team · 3"),
    infantry: L("Стрелки", "Rifles"),
    armor: L("Средний танк", "Medium tank"),
    drill: L("Меткость +12%", "Accuracy +12%"),
    replace: L("Пополнение +1", "Reinforce +1"),
    repair: L("Ремонт", "Repair"),
    rally: L("Снять подавление", "Rally"),
  };
}
const actions: Action[] = [
  "infantry",
  "mg",
  "scout",
  "light",
  "carrier",
  "armor",
  "heavy",
  "destroyer",
  "barrage",
  "replace",
  "repair",
  "drill",
  "rally",
];
const colors = [0x79d2ff, 0xfb8065, 0xf7d18a, 0x999988];
const discs = Array.from({ length: 7 }, (_, i) => {
  const r = i >= 5 ? 5.95 : 4.4;
  const geo = new T.RingGeometry(r - 0.15, r, 64);
  geo.rotateX(-Math.PI / 2);
  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    }),
  );
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
});
let game: Battle,
  chosen: number[] = [],
  lastGame: Battle;
function colorIndex(g: Battle, i: number) {
  const m = g.supply!,
    n = m.nodes[i];
  if (n.contested || n.owner === -1) return 2;
  if (n.owner === g.player) return connected(m, g.player, i) ? 0 : 3;
  return 1;
}
function jump(p: Point) {
  focus.set(p.x, 0, p.z);
  adjust();
  el("hq").hidden = true;
}
export function setupCommand(targetBattery: () => void) {
  el("hud").insertAdjacentHTML(
    "beforeend",
    `
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>${L("Штаб", "HQ")}</strong><b id="limit"></b><button id="closeHQ">${L("Закрыть", "Close")}</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">${L("Удерживайте склад и переправы. Серый сектор отрезан.", "Hold the depot and crossings. Gray sectors are cut off.")}</p>
<nav id="jumps"></nav>
</section>`,
  );
  el("openHQ").onclick = () => {
    el("hq").hidden = !el("hq").hidden;
  };
  el("closeHQ").onclick = () => (el("hq").hidden = true);
  for (const a of actions) {
    const b = document.createElement("button");
    const c = costs[a];
    b.id = "buy-" + a;
    markup(
      b,
      names()[a] +
        "<span>" +
        [
          c.men ? c.men + L(" рез.", " MP") : "",
          c.ammo ? c.ammo + L(" боеп.", " ammo") : "",
          c.fuel ? c.fuel + L(" топл.", " fuel") : "",
          c.time ? c.time + L(" с", " s") : "",
        ]
          .filter(Boolean)
          .join(" · ") +
        "</span>",
    );
    b.onclick = () => {
      const s = chosen.length === 1 ? game.squads[chosen[0]] : undefined;
      if (a === "barrage") {
        const reason = check(game, game.player, a);
        if (reason) {
          el("why").textContent = reason;
          return;
        }
        el("hq").hidden = true;
        targetBattery();
        return;
      }
      const err = request(game, game.player, a, s);
      el("why").textContent =
        err ||
        (a === "mg"
          ? L(
              "Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.",
              "Ordered. Stop two or three crew for 1.6 s to fire bursts.",
            )
          : names()[a] +
            (c.time
              ? L(" — заказ принят", " ordered")
              : L(" — выполнено", " complete")));
    };
    el("orders").append(b);
  }
  for (let i of [5, 0, 2, 3, 4, 1]) {
    let b = document.createElement("button");
    b.textContent =
      i === 5
        ? L("База", "Base")
        : [L("Юг", "South"), L("Сев.", "North"), "W", L("Мост", "Bridge"), "E"][
            i
          ];
    b.id = "go-" + i;
    b.onclick = () =>
      jump(i === 5 ? bases[game.player] : game.supply!.nodes[i]);
    el("jumps").append(b);
  }
}
export function command(
  g: Battle,
  selected: number[],
  project: (p: Point, h?: number) => Point,
  paused: boolean,
) {
  game = g;
  chosen = selected;
  const s = g.supply;
  ring.visible = !s && !g.annihilation;
  el("hud").classList.toggle("supply", !!s);
  el("openHQ").hidden = el("sites").hidden = !s;
  if (paused || !s || lastGame !== g) el("hq").hidden = true;
  if (lastGame !== g) {
    lastGame = g;
    el("buy-heavy").hidden = g.player !== 1;
    el("buy-destroyer").hidden = g.player !== 0;
    el("why").textContent = L(
      "Удерживайте склад и переправы. Серый сектор отрезан.",
      "Hold the depot and crossings. Gray sectors are cut off.",
    );
    discs.forEach((d, i) => {
      d.visible = !!s;
      if (!s) return;
      const p = i >= 5 ? bases[i - 5] : s.nodes[i];
      d.position.set(p.x, 0, p.z);
      const pos = d.geometry.attributes.position;
      for (let j = 0; j < pos.count; j++)
        pos.setY(
          j,
          height(p.x + pos.getX(j), p.z + pos.getZ(j)) +
            (i === 3 ? 0.21 : 0.12),
        );
      pos.needsUpdate = true;
    });
  }
  if (!s) return;
  const t = g.player,
    bank = s.teams[t],
    own = income(s, t),
    enemy = income(s, 1 - t);
  const q = bank.queue;
  markup(
    el("openHQ"),
    "<b>" +
      L("ШТАБ", "HQ") +
      (q
        ? " · " + Math.max(0, Math.ceil(q.due - g.time)) + L(" с", " s")
        : "") +
      "</b><span>" +
      Math.floor(bank.men) +
      L(" Р　", " M　") +
      Math.floor(bank.ammo) +
      L(" Б　", " A　") +
      Math.floor(bank.fuel) +
      L(" Т", " F") +
      "</span>",
  );
  markup(
    el("score"),
    "<span>" +
      Math.ceil(g.score[t]) +
      "</span><small>" +
      L("ФЛАГИ", "FLAGS") +
      "　" +
      own.flags +
      " / " +
      enemy.flags +
      "</small><span>" +
      Math.ceil(g.score[1 - t]) +
      "</span>",
  );
  let tags = "";
  for (const team of [0, 1]) {
    const f = g.shells.find(
      (shell) => shell.kind === "barrage" && shell.team === team,
    );
    if (!f) continue;
    const p = project(f.from, 0.6);
    tags +=
      '<b class="incoming" style="left:' +
      p.x +
      "px;top:" +
      p.z +
      'px">' +
      (team === t ? L("Залп", "Salvo") : L("Обстрел", "Incoming")) +
      " · " +
      Math.ceil(f.duration - f.age) +
      L(" с", " s") +
      "</b>";
  }
  discs.forEach((d, i) => {
    const p = i >= 5 ? bases[i - 5] : s.nodes[i];
    const color = i >= 5 ? (i - 5 === t ? 0 : 1) : colorIndex(g, i);
    d.material.color.setHex(colors[color]);
    const anchor = project({ x: p.x, z: p.z + (g.player ? 3.1 : -3.1) }, 0.3);

    const n = s.nodes[i],
      pct = n ? Math.floor(Math.abs(n.progress) * 100) : 0;
    let desc = i >= 5 ? L("База", "Base") : sectorNames()[i];
    if (n?.contested) desc += L(" · бой", " · contested");
    else if (pct > 0 && pct < 100) desc += " " + pct + "%";
    else if (color === 3) desc += " ×";
    const a = siteMarker(anchor, desc);
    if (!a) return;
    tags +=
      '<span style="left:' +
      a.x +
      "px;top:" +
      a.z +
      "px;color:#" +
      colors[color].toString(16) +
      '">' +
      desc +
      "</span>";
  });
  markup(el("sites"), tags);
  if (el("hq").hidden) return;
  el("limit").textContent =
    L("Армия ", "Army ") + population(g, t) + " / " + popCap;
  el("holdings").textContent =
    L("Резервы ", "Manpower ") +
    Math.floor(bank.men) +
    L("　 Боеприпасы ", "　 Ammo ") +
    Math.floor(bank.ammo) +
    L("　 Топливо ", "　 Fuel ") +
    Math.floor(bank.fuel);
  el("income").textContent =
    L("В минуту　+", "Per min　+") +
    Math.round(own.men * 60) +
    L(" резервов　+", " MP　+") +
    Math.round(own.ammo * 60) +
    L(" боепр.　+", " ammo　+") +
    Math.round(own.fuel * 60) +
    L(" топлива", " fuel");
  el("queue").textContent = q
    ? names()[q.unit] +
      " · " +
      Math.max(0, Math.ceil(q.due - g.time)) +
      L(" с", " s")
    : bank.trained
      ? L("Подготовка завершена", "Training complete")
      : L("Производство свободно", "Production available");
  for (const a of actions) {
    const err = check(
      g,
      t,
      a,
      selected.length === 1 ? g.squads[selected[0]] : undefined,
    );
    const button = el("buy-" + a);
    button.classList.toggle("unavailable", !!err);
    button.title = err || names()[a];
  }
}
