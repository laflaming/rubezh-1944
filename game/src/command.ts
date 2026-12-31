import {
  setupBasePanel,
  renderBasePanel,
  selectedFactory,
  productionTab,
} from "./basePanel";
import { unitFacility, type FacilityKind } from "./base";
import { markup } from "./markup";
import { mortarNames, mortarRules } from "./mortar";
import { atGunSpecs, atGunRules } from "./atGun";
import { engineerNames } from "./engineer";
import { specialAllowed } from "./armies";
import { spec } from "./weapons";

import { siteMarker, warningBadges } from "./markers";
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
  basesOf,
} from "./supply";
import { adjust, focus, scene } from "./view";
import { ring } from "./fx";
const el = (id: string) => document.getElementById(id)!;
function names(): Record<Action, string> {
  const army = game?.armies[game.player] ?? 0;
  return {
    heavy: "Тяжёлый " + spec(army, "heavy").name,
    destroyer: "ПТ-САУ " + spec(army, "destroyer").name,
    carrier: "БТР",
    scout: "Бронеавтомобиль",
    light: "Лёгкий танк",
    barrage: "Артобстрел",
    mg: "Пулемёт · 3",
    mortar: "Миномёт · " + mortarNames[army],
    atGun: "ПТ-пушка · " + atGunSpecs[army].name,
    engineer: engineerNames[army] + " · 4",
    infantry: "Стрелки",
    armor: "Средний танк",
    drill: "Меткость +12%",
    replace: "Пополнение +1",
    repair: "Назначить инженеров",
    rally: "Снять подавление",
  };
}
const actions: Action[] = [
  "infantry",
  "mg",
  "mortar",
  "atGun",
  "engineer",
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
function orderLabel(a: Action) {
  const c = costs[a];
  return (
    names()[a] +
    "<span>" +
    [
      c.men ? c.men + " рез." : "",
      c.ammo ? c.ammo + " боеп." : "",
      c.fuel ? c.fuel + " топл." : "",
      c.time ? c.time + " с" : "",
    ]
      .filter(Boolean)
      .join(" · ") +
    "</span>"
  );
}
const colors = [0x79d2ff, 0xfb8065, 0xf7d18a, 0x999988];
const discs = Array.from({ length: 11 }, (_, i) => {
  const r = 4.4;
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
export function setupCommand(
  targetBattery: () => void,
  placeBuilding: (kind: FacilityKind) => void = () => {},
) {
  el("hud").insertAdjacentHTML(
    "beforeend",
    `
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<section id="basePanel" hidden><nav id="factoryTabs"></nav><p id="factoryDescription"></p><div id="factoryActions"></div></section>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps" aria-label="Переход к секторам"></nav>
</section>`,
  );
  setupBasePanel(
    () => game,
    () => chosen,
    placeBuilding,
  );
  el("openHQ").onclick = () => {
    el("hq").hidden = !el("hq").hidden;
  };
  el("closeHQ").onclick = () => (el("hq").hidden = true);
  for (const a of actions) {
    const b = document.createElement("button");
    const c = costs[a];
    b.id = "buy-" + a;
    markup(b, orderLabel(a));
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
        (a === "engineer"
          ? "Заказ принят. «Мешки» — укрепление за 20 резервов. «Ремонт техники» — к своей машине; только инженеры восстанавливают прочность. «Работы» — мины, укрепления, разминирование и оборудование."
          : a === "atGun"
            ? `Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${atGunRules.setup} с; выстрел — ${atGunRules.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`
            : a === "mortar"
              ? `Заказ принят. Три бойца, установка ${mortarRules.setup} с. «Навесной огонь» — по видимой области, ${mortarRules.ammo} боеп. за мину.`
              : a === "mg"
                ? "Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями."
                : names()[a] + (c.time ? " — заказ принят" : " — выполнено"));
    };
    el("orders").append(b);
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
    el("buy-heavy").hidden = !specialAllowed(g.armies[g.player], "heavy");
    el("buy-destroyer").hidden = !specialAllowed(
      g.armies[g.player],
      "destroyer",
    );
    for (const a of actions) markup(el("buy-" + a), orderLabel(a));
    el("why").textContent =
      "Удерживайте склад и переправы. Серый сектор отрезан.";
    el("jumps").replaceChildren();
    if (s)
      for (const i of [s.nodes.length, ...s.nodes.keys()]) {
        const button = document.createElement("button");
        button.id = "go-" + i;
        button.textContent =
          i === s.nodes.length
            ? "База"
            : s.nodes.length === 5
              ? ["Юг", "Сев.", "З", "Мост", "В"][i]
              : sectorNames(s)[i];
        button.onclick = () =>
          jump(i === s.nodes.length ? basesOf(s)[g.player] : s.nodes[i]);
        el("jumps").append(button);
      }
    while (s && discs.length < s.nodes.length + 2) {
      const d = discs[0].clone();
      d.geometry = discs[0].geometry.clone();
      d.material = discs[0].material.clone();
      d.visible = false;
      scene.add(d);
      discs.push(d);
    }
    discs.forEach((d, i) => {
      d.visible = !!s && i < s.nodes.length + 2;
      if (!s || !d.visible) return;
      d.geometry.dispose();
      const radius = i >= s.nodes.length ? 5.95 : 4.4;
      d.geometry = new T.RingGeometry(radius - 0.15, radius, 64);
      d.geometry.rotateX(-Math.PI / 2);
      const p =
        i >= s.nodes.length ? basesOf(s)[i - s.nodes.length] : s.nodes[i];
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
      "ШТАБ" +
      (q ? " · " + Math.max(0, Math.ceil(q.due - g.time)) + " с" : "") +
      "</b><span>" +
      Math.floor(bank.men) +
      " Р　" +
      Math.floor(bank.ammo) +
      " Б　" +
      Math.floor(bank.fuel) +
      " Т" +
      "</span>",
  );
  markup(
    el("score"),
    "<span>" +
      Math.ceil(g.score[t]) +
      "</span><small>" +
      "ФЛАГИ" +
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
    const p = warningBadges.get(team);
    if (!p) continue;
    tags +=
      '<b class="incoming" style="left:' +
      p.x +
      "px;top:" +
      p.z +
      'px">' +
      (team === t ? "Залп" : "Обстрел") +
      " · " +
      Math.ceil(f.duration - f.age) +
      " с" +
      "</b>";
  }
  discs.forEach((d, i) => {
    if (!d.visible) return;
    const p = i >= s.nodes.length ? basesOf(s)[i - s.nodes.length] : s.nodes[i];
    const color =
      i >= s.nodes.length
        ? i - s.nodes.length === t
          ? 0
          : 1
        : colorIndex(g, i);
    d.material.color.setHex(colors[color]);
    const anchor = project({ x: p.x, z: p.z + (g.player ? 3.1 : -3.1) }, 0.3);

    const n = s.nodes[i],
      pct = n ? Math.floor(Math.abs(n.progress) * 100) : 0;
    let desc = i >= s.nodes.length ? "База" : sectorNames(s)[i];
    if (n?.contested) desc += " · бой";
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
  renderBasePanel(g);
  el("limit").textContent = "Армия " + population(g, t) + " / " + popCap;
  el("holdings").textContent =
    "Резервы " +
    Math.floor(bank.men) +
    "　 Боеприпасы " +
    Math.floor(bank.ammo) +
    "　 Топливо " +
    Math.floor(bank.fuel);
  el("income").textContent =
    "В минуту　+" +
    Math.round(own.men * 60) +
    " резервов　+" +
    Math.round(own.ammo * 60) +
    " боепр.　+" +
    Math.round(own.fuel * 60) +
    " топлива";
  const displayedQueue = g.base ? selectedFactory(g)?.queue : q;
  el("queue").textContent = displayedQueue
    ? names()[displayedQueue.unit] +
      " · " +
      Math.max(0, Math.ceil(displayedQueue.due - g.time)) +
      " с"
    : bank.trained
      ? "Подготовка завершена"
      : "Производство свободно";
  for (const a of actions) {
    const err = check(
      g,
      t,
      a,
      selected.length === 1 ? g.squads[selected[0]] : undefined,
    );
    const button = el("buy-" + a);
    button.hidden =
      ((a === "heavy" || a === "destroyer") &&
        !specialAllowed(g.armies[g.player], a)) ||
      (!!g.base && !!unitFacility(a) && unitFacility(a) !== productionTab());
    button.classList.toggle("unavailable", !!err);
    button.title = err || names()[a];
  }
}
