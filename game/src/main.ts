import { beginTransportCourse, transportPoint } from "./transportCourse";
import { readPreferences, savePreferences } from "./preferences";
import { beginSupplyCourse } from "./supplyCourse";
import { beginCourse, coursePoint, courseCommand } from "./armorCourse";
import { showGuide } from "./guide";
import { revealSelection } from "./cardRail";
import { cancelYield } from "./traffic";
import {
  placement,
  protectionAt,
  canPlace,
  moveGroup,
  reservations,
} from "./coverPlan";
import { observe, reportBook, lifetime } from "./recon";
import { sight } from "./sight";
import { faceHull } from "./armor";
import { available, controlGroups } from "./groups";
import { debrief } from "./debrief";
import { rank, resetBounds } from "./cohesion";
import { nearestHouse, occupy, leave } from "./garrison";
import { pickup, drop } from "./transport";
import { Adaptive, pixelRatio } from "./quality";
const adaptive = new Adaptive();
let turning = -1;
let targeting = false;
let dirty = true,
  lost = false;
import { markup } from "./markup";
import { L, language, english } from "./lang";
import { displaySector } from "./sector";
import { liftTime } from "./retrieve";
import { pack, operatorOf, gunReady, face, supportGun } from "./support";
import { slots, save } from "./checkpoint";
import {
  badges,
  beginMarkers,
  unitMarker,
  reserveHull,
  reservePanel,
} from "./markers";
import { setupCommand, command } from "./command";
import { request } from "./supply";
import { bombard } from "./destruction";
import { spec } from "./weapons";
import { attach, mini } from "./minimap";
import "./style.css";
import * as T from "three";
import { reveal, explored } from "./fog";
import {
  fogMap,
  invalidate,
  draw,
  ground,
  focus,
  camera,
  adjust,
  yaw,
  zoom,
  resize,
  renderer,
} from "./view";
import { terrain, rebuild } from "./terrain";
import { clear, inside, village, pt, height, dist, type Point } from "./map";
import { order, center, alive, type Squad } from "./units";
import { models } from "./models";
import { controls } from "./input";
import { Battle, visible } from "./combat";
import { effects, enable, scars, resetTracks } from "./fx";
let blocks = village(),
  mapRevision = 0;
terrain(blocks);
const preferences = readPreferences();
let g = new Battle(blocks, 0, 1, Math.random, true),
  selected = [0],
  groups = controlGroups(),
  reports = reportBook(),
  paused = true,
  group = false,
  muted = preferences.muted,
  quality = preferences.quality,
  started = false;
document.body.insertAdjacentHTML(
  "beforeend",
  '<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>',
);
const el = (id: string) => document.getElementById(id)!;
const menu = el("menu");
attach();
setupCommand(targetBattery);
const label = (s: Squad) =>
  s.vehicle
    ? spec(s.team, s.vehicle.kind).name
    : s.mg
      ? L("ПЛ", "MG") + (s.id - 4)
      : s.id < 4
        ? [L("А", "A"), L("Б", "B")][s.id % 2]
        : L("П", "R") + (s.id - 4);
let nextSave = 15;
function auto() {
  if (started && g.winner < 0)
    save(g, selected, "auto", groups, reports).catch(() => {
      notice = L("Автосохранение недоступно", "Autosave unavailable");
      until = g.time + 3;
    });
}
function show() {
  placing = undefined;
  aimPoint = undefined;
  aiming = false;
  turning = -1;
  targeting = false;
  dirty = true;
  for (const [id, r] of [
    ["bomb", L("По цели", "Fire here")],
    ["repair", L("Ремонт", "Repair")],
    ["reverse", L("Назад", "Reverse")],
    ["group", L("Группа", "Group")],
    ["stop", L("Стоп", "Stop")],
    ["back", L("Отход", "Retreat")],
  ])
    el(id).textContent = r;
  paused = true;
  menu.hidden = false;
  menu.innerHTML = `<small>${L("РУБЕЖ 1944 · НОРМАНДИЯ", "RUBEZH 1944 · NORMANDY")}</small><h1>${g.winner < 0 ? L("Переправа", "Crossing") : g.winner === 2 ? L("Ничья", "Draw") : g.winner == g.player ? L("Победа", "Victory") : L("Поражение", "Defeat")}</h1><p id="brief">${
    g.winner < 0
      ? L(
          "Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.",
          "Hold the bridge for 90 seconds or eliminate the enemy. Tap a wall to take cover.",
        )
      : Math.floor(g.time) +
        L(" с боя · Выжило ", " s · Survivors ") +
        g.squads
          .filter((s) => s.team === g.player && !s.vehicle)
          .flatMap((s) => s.men)
          .filter((m) => m.hp > 0).length +
        (g.supply
          ? L(" бойцов · Захватов ", " · Captures ") +
            g.supply.teams[g.player].captured
          : L(" из 10", " of 10"))
  }</p>${debrief(g)}
<div><select id="mode"><option>${L("Пехота и танки", "Combined arms")}</option><option>${L("Только пехота", "Infantry")}</option><option>${L("Снабжение", "Supply lines")}</option><option>${L("Уничтожение", "Annihilation")}</option><option>${L("Обучение", "Training")}</option><option>${L("Прорыв", "Breakthrough")}</option><option>${L("Учебный танк", "Tank training")}</option><option>${L("Учебное снабжение", "Supply training")}</option><option>${L("Учебный БТР", "Transport training")}</option></select><select id="side"><option>${L("США", "USA")}</option><option>${L("Германия", "Germany")}</option></select><select id="level"><option>${L("Новичок", "Rookie")}</option><option>${L("Тактик", "Tactician")}</option><option>${L("Ветеран", "Veteran")}</option></select></div>
<div><button id="language"></button><button id="mute">${muted ? L("Без звука", "Muted") : L("Звук вкл.", "Sound on")}</button><select id="quality"><option>${L("Низкое", "Low")}</option><option>${L("Среднее", "Medium")}</option><option>${L("Высокое", "High")}</option><option>${L("Ультра", "Ultra")}</option><option>${L("Авто", "Auto")}</option></select><button id="help" aria-label="${L("Управление", "Controls")}" title="${L("Управление", "Controls")}">?</button></div>
<div>${started && g.winner < 0 ? '<button id="resume">' + L("Продолжить", "Resume") + "</button>" : ""}<button class="gold" id="new">${started ? L("Новый бой", "New match") : L("Начать бой", "Start battle")}</button></div>
<div id="saves">${started && g.winner < 0 ? '<button id="save">' + L("Сохранить", "Save") + "</button>" : ""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`;
  el("help").onclick = showGuide;
  el("language").textContent = english ? "Русский" : "English";
  el("language").onclick = () => {
    const ids = ["mode", "side", "level"],
      old = ids.map((id) => (el(id) as HTMLSelectElement).selectedIndex);
    language(!english);
    for (const id of ["openHQ", "sites", "hq"]) el(id).remove();
    setupCommand(targetBattery);
    show();
    ids.forEach(
      (id, i) => ((el(id) as HTMLSelectElement).selectedIndex = old[i]),
    );
    el("mode").dispatchEvent(new Event("change"));
  };
  slots(g, selected, groups, reports, (game, v) => {
    g = game;
    blocks = g.blocks;
    mapRevision = g.revision;
    rebuild(blocks);
    invalidate();
    resetTracks();
    el("cards").replaceChildren();
    mark = undefined;
    explored.set(v.fog);
    fogTime = -1;
    acc = 0;
    selected = v.selected;
    groups = controlGroups(v.groups);
    reports = reportBook(v.reports);
    started = true;
    group = reverse = aiming = false;
    until = 0;
    el("group").className = "";
    focus.set(v.x, 0, v.z);
    adjust(v.yaw - yaw, v.zoom / zoom);
    nextSave = g.time + 15;
    resume();
  });
  for (let [id, i] of [
    ["side", g.player],
    [
      "mode",
      g.transportCourse
        ? 8
        : g.supplyCourse
          ? 7
          : g.armorCourse
            ? 6
            : g.breakthrough
              ? 5
              : g.tutorial >= 0
                ? 4
                : g.annihilation
                  ? 3
                  : g.supply
                    ? 2
                    : g.mechanized
                      ? 0
                      : 1,
    ],
    ["level", g.level],
    ["quality", quality],
  ] as const)
    (el(id) as HTMLSelectElement).selectedIndex = i;
  const mode = el("mode") as HTMLSelectElement;
  const quick = el("brief").textContent;
  function brief() {
    if (g.winner < 0)
      el("brief").textContent =
        mode.selectedIndex === 8
          ? L(
              "Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег.",
              "Board the prepared half-track, drive to the marker and unload after stopping. The enemy holds its bank until the lesson ends.",
            )
          : mode.selectedIndex === 7
            ? L(
                "Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",
                "Order rifles, wait for reinforcements and capture the connected bridge. The enemy holds its bank until the lesson ends.",
              )
            : mode.selectedIndex === 6
              ? L(
                  "Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",
                  "Practice facing frontal armour, reversing and aimed fire. The enemy holds its bank until the lesson ends.",
                )
              : mode.selectedIndex === 5
                ? L(
                    "Снабжение с M10 против Tiger I. США — бейте в борт с дистанции. Германия — держите лоб к противнику. Удерживайте переправы и склад.",
                    "Supply lines with M10 vs Tiger I. USA — flank at range. Germany — face the enemy. Hold crossings and your depot.",
                  )
                : mode.selectedIndex === 4
                  ? L(
                      "Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",
                      "Practice kneeling and bounding to cover. When ready, send your squad to the bridge.",
                    )
                  : mode.selectedIndex === 3
                    ? L(
                        "Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.",
                        "Eliminate every enemy unit. The enemy count shows visible units. A ? marks the last sighting for 9 seconds.",
                      )
                    : mode.selectedIndex === 2
                      ? L(
                          "Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.",
                          "Hold your depot and capture crossings. More connected flags drain enemy points. Order units at HQ.",
                        )
                      : quick;
  }
  mode.onchange = brief;
  brief();
  el("mute").onclick = () => {
    muted = !muted;
    savePreferences({ quality, muted });
    el("mute").textContent = muted
      ? L("Без звука", "Muted")
      : L("Звук вкл.", "Sound on");
  };
  el("quality").onchange = () => {
    quality = (el("quality") as HTMLSelectElement).selectedIndex;
    savePreferences({ quality, muted });
    scale();
  };
  el("new").onclick = () => {
    resetTracks();
    blocks = village();
    until = 0;
    // Older saves can have different wall positions even with no damage.
    rebuild(blocks);
    invalidate();
    mapRevision = 0;
    g = new Battle(
      blocks,
      (el("side") as HTMLSelectElement).selectedIndex,
      (el("level") as HTMLSelectElement).selectedIndex,
      Math.random,
      ![1, 4].includes(mode.selectedIndex),
      mode.selectedIndex === 2 || mode.selectedIndex === 7,
      mode.selectedIndex === 5,
    );
    g.annihilation = mode.selectedIndex === 3;
    g.tutorial = mode.selectedIndex === 4 ? 0 : -1;
    if (g.tutorial >= 0) g.level = 0;
    if (mode.selectedIndex === 6) beginCourse(g);
    if (mode.selectedIndex === 7) beginSupplyCourse(g);
    if (mode.selectedIndex === 8) beginTransportCourse(g);
    nextSave = 15;
    el("cards").replaceChildren();
    mark = undefined;
    explored.fill(0);
    fogTime = -1;
    acc = 0;
    selected = [g.player * 2];
    groups = controlGroups();
    reports = reportBook();
    started = true;
    group = false;
    until = 0;
    reverse = aiming = false;
    el("group").className = "";
    focus.set(0, 0, g.player ? -11 : 11);
    adjust(0.27 + Math.PI * g.player - yaw, 46 / zoom);
    resume();
  };
  if (el("resume")) el("resume").onclick = resume;
}
let viewportWidth = innerWidth,
  viewportHeight = innerHeight;
function scale() {
  viewportWidth = innerWidth;
  viewportHeight = innerHeight;
  const level = quality === 4 ? adaptive.level : quality;
  resize(pixelRatio(level, innerWidth, innerHeight, devicePixelRatio), level);
  dirty = true;
  adaptive.reset();
}
function resume() {
  if (lost) return;
  adaptive.reset();
  frames = 0;
  stamp = performance.now();
  last = performance.now();
  if (!muted) enable();
  menu.hidden = true;
  paused = false;
}
function choose(s: Squad) {
  turning = -1;
  targeting = false;
  if (g.armorCourse?.step === 0 && s.id === g.armorCourse.unit)
    g.armorCourse.step = 1;
  if (g.supplyCourse?.step === 3 && s.id === g.supplyCourse.unit)
    g.supplyCourse.step = 4;
  if (g.transportCourse?.step === 0 && s.id === g.transportCourse.infantry)
    g.transportCourse.step = 1;
  if (
    g.tutorial === 0 &&
    !g.armorCourse &&
    !g.supplyCourse &&
    !g.transportCourse
  ) {
    g.tutorial = 1;
    g.trainee = s.id;
  }
  reverse = aiming = false;
  if (group) {
    if (selected.includes(s.id) && selected.length > 1)
      selected = selected.filter((i) => i != s.id);
    else if (!selected.includes(s.id)) selected.push(s.id);
  } else selected = [s.id];
}
const projected = new T.Vector3();
function screen(p: Point, h = 0) {
  let v = projected.set(p.x, height(p.x, p.z) + h, p.z).project(camera);
  return pt(((v.x + 1) * viewportWidth) / 2, ((1 - v.y) * viewportHeight) / 2);
}
let shown: Squad[] = [],
  mark: Point | undefined;
let fogTime = -1,
  nextMini = 0,
  miniBlocks: typeof blocks | undefined;
function update() {
  const own = g.side(g.player);
  if (g.time >= fogTime) {
    reveal(own, blocks);
    fogMap.needsUpdate = true;
    fogTime = g.time + 0.3;
  }
  const contacts = g.contacts(g.player);
  const lostContacts = observe(reports, contacts, own, blocks, g.time);
  shown = [...own, ...contacts];
  selected = [...new Set(selected.map((i) => g.squads[i].carrier ?? i))].filter(
    (i) => alive(g.squads[i]).length,
  );
  if (!selected.length && own.length) {
    selected = [own[0].id];
    reverse = aiming = false;
  }
  for (const [index, button] of groupKeys.entries()) {
    const ids = available(g, groups[index]);
    button.hidden = !group && !ids.length;
    if (button.hidden) continue;
    const caption = (group ? (ids.length ? "↻ " : "+ ") : "") + (index + 1);
    if (button.textContent !== caption) button.textContent = caption;
    button.title =
      (group
        ? L("Назначить группу ", "Assign group ")
        : L("Выбрать группу ", "Recall group ")) +
      (index + 1);
    button.classList.toggle(
      "active",
      ids.length === selected.length &&
        ids.every((id) => selected.includes(id)),
    );
  }
  if (g.time >= nextMini || miniBlocks !== blocks || g.time < nextMini - 0.1) {
    mini(
      blocks,
      shown,
      g.player,
      g.supply,
      g.annihilation,
      g.shells,
      lostContacts,
    );
    nextMini = g.time + 0.1;
    miniBlocks = blocks;
  }
  beginMarkers(viewportWidth, viewportHeight);
  if (g.tutorial >= 0 && !paused) {
    reservePanel(pt(viewportWidth / 2, 80), viewportWidth * 0.8, 64);
    const target = el("lessonTarget");
    if (!target.hidden)
      reservePanel(
        pt(parseFloat(target.style.left), parseFloat(target.style.top)),
        155,
        60,
      );
  }
  for (const s of shown)
    if (s.vehicle) {
      const c = center(s);
      reserveHull(screen(c, 1.2), Math.min(160, (viewportHeight * 3.1) / zoom));
    }
  markup(
    el("tags"),
    shown
      .map((s) => {
        const p = unitMarker(
          s.id,
          screen(center(s), s.inside ? 6.5 : s.vehicle ? 3.3 : 2.25),
          !!s.vehicle,
        );
        if (!p) return "";
        return `<div class="tag ${s.team != g.player ? "enemy" : selected.includes(s.id) ? "sel" : ""}" style="left:${p.x}px;top:${p.z + 13}px">${label(s)}　${s.vehicle ? Math.ceil(s.men[0].hp) + "%" : alive(s).length}</div>`;
      })
      .join("") +
      lostContacts
        .map((r) => {
          const p = screen(r, 1.5);
          if (
            p.x < 16 ||
            p.x > viewportWidth - 16 ||
            p.z < 64 ||
            p.z > viewportHeight - 58
          )
            return "";
          const fade = Math.min(1, (lifetime - g.time + r.time) / 3);
          return `<div class="memory ${r.vehicle ? "armoured" : ""}" aria-label="${L("Последняя позиция", "Last sighting")}" style="left:${Math.round(p.x)}px;top:${Math.round(p.z)}px;opacity:${fade.toFixed(1)}"><b>?</b></div>`;
        })
        .join("") +
      (mark
        ? '<div class="tag" style="left:' +
          screen(mark).x +
          "px;top:" +
          screen(mark).z +
          'px">⌖</div>'
        : ""),
  );
  let names = [L("США", "USA"), L("ГЕР", "GER")];
  if (g.annihilation)
    markup(
      el("score"),
      "<span>" +
        names[g.player] +
        "　" +
        own.length +
        "</span><small>" +
        L("ОТРЯДЫ", "UNITS") +
        "</small><span>" +
        names[1 - g.player] +
        "　" +
        L("видно ", "seen ") +
        contacts.length +
        "</span>",
    );
  else if (!g.supply)
    markup(
      el("score"),
      `<span>${names[g.player]}　${Math.ceil(g.score[g.player])}</span><small>${L("МОСТ", "BRIDGE")}　${g.zone == 0 ? "◇" : names[g.zone > 0 ? 0 : 1] + " " + Math.round(Math.abs(g.zone) * 100) + "%"}</small><span>${Math.ceil(g.score[1 - g.player])}　${names[1 - g.player]}</span>`,
    );
  const enemies = shown.filter((a) => a.team !== g.player).flatMap(alive);
  for (let s of own) {
    let id = "s" + s.id;
    if (!el(id)) {
      let b = document.createElement("button");
      b.id = id;
      el("cards").append(b);
      b.onclick = () => {
        if (paused) return;
        if (selected.includes(s.id) && !group) {
          let c = center(s);
          focus.set(c.x, 0, c.z);
          adjust();
        }
        choose(s);
      };
    }

    let b = el(id),
      protection = s.vehicle
        ? []
        : alive(s).map((m) => protectionAt(m, s.team, enemies, blocks)),
      safe = protection.filter(Boolean).length,
      heavy = protection.filter((v) => v >= 0.5).length;
    b.classList.toggle("active", selected.includes(s.id));
    const pressed = String(selected.includes(s.id));
    if (b.getAttribute("aria-pressed") !== pressed)
      b.setAttribute("aria-pressed", pressed);
    if (s.vehicle) {
      const v = s.vehicle;
      markup(
        b,
        label(s) +
          (v.passenger != null ? " + " + label(g.squads[v.passenger]) : "") +
          " · " +
          (v.repair
            ? L("Ремонт", "Repair")
            : v.traffic
              ? L("Уступает", "Yielding")
              : v.tracks
                ? L("Ходовая", "Tracks")
                : v.engine
                  ? L("Мотор", "Engine")
                  : v.gun
                    ? L("Башня", "Turret")
                    : Math.ceil(s.men[0].hp) + "%") +
          '<i style="background:linear-gradient(90deg,#91caa2 ' +
          s.men[0].hp +
          '%,#454b47 0)"></i>',
      );
      continue;
    }
    markup(
      b,
      label(s) +
        "　" +
        alive(s).length +
        "/" +
        s.men.length +
        "　" +
        (s.house != null
          ? s.inside
            ? L("В доме", "Inside")
            : L("К дому", "Entering")
          : s.boarding != null
            ? L("Посадка", "Boarding")
            : s.stress > 0.5
              ? L("Подавлен", "Pinned")
              : s.mg
                ? alive(s).length < 2
                  ? L("Один", "Solo")
                  : s.retrieval && s.setup < liftTime
                    ? L("Подбор", "Pickup")
                    : s.beltTime > 0
                      ? L("Лента ", "Belt ") + Math.ceil(s.beltTime)
                      : gunReady(s)
                        ? L("Готов", "Ready")
                        : s.setup > 0
                          ? L("Установка", "Setup")
                          : L("Перенос", "Packed")
                : s.bounding
                  ? L("Рывок", "Bound")
                  : s.morale < 0.38
                    ? L("Дух низок", "Shaken")
                    : safe
                      ? heavy
                        ? L("Тяж. ", "Hard ") +
                          heavy +
                          (safe > heavy ? " + " + (safe - heavy) : "")
                        : L("Лёгк. ", "Light ") + safe
                      : alive(s).some((m) => m.fatigue > 0.6)
                        ? L("Усталость", "Tired")
                        : L("Стрелки", "Rifles")) +
        '<i style="background:linear-gradient(90deg,#91caa2 ' +
        alive(s).reduce((a, m) => a + m.hp, 0) / s.men.length +
        '%,#454b47 0)"></i>' +
        '<small class="spirit">' +
        L("Дух ", "Morale ") +
        Math.round(s.morale * 100) +
        "%　" +
        L("Опыт ", "XP ") +
        s.xp +
        (rank(s) ? " · " + ["", "I", "II"][rank(s)] : "") +
        "</small>",
    );
  }
  for (let b of [...el("cards").children])
    if (!own.some((s) => "s" + s.id == b.id)) b.remove();
  revealSelection(el("cards"), selected);
  const t = selected.length === 1 ? g.squads[selected[0]] : undefined;
  const turn = el("turn");
  turn.classList.toggle("hull", !!t?.vehicle);
  turn.hidden =
    !t?.vehicle &&
    (!t?.mg ||
      alive(t).length < 2 ||
      t.boarding != null ||
      (t.house != null && !t.inside));
  if (turn.hidden || t?.id !== turning) turning = -1;
  if (!turn.hidden)
    turn.textContent =
      turning >= 0
        ? L("Отмена", "Cancel")
        : t?.vehicle
          ? L("Корпус", "Hull")
          : L("Сектор", "Arc");
  turn.classList.toggle("active", turning >= 0 || t?.vehicle?.facing != null);
  displaySector(
    turn.hidden ? undefined : t,
    blocks,
    g.revision,
    viewportWidth,
    viewportHeight,
  );
  const stance = el("stance");
  const house = el("house");
  house.hidden =
    !t ||
    !!t.vehicle ||
    t.boarding != null ||
    (!t.inside && t.house == null && !nearestHouse(g, t));
  if (!house.hidden && t)
    house.textContent = t.inside
      ? L("Выйти", "Leave")
      : t.house != null
        ? L("Отмена", "Cancel")
        : L("Занять дом", "Garrison");
  stance.hidden = t?.house != null || !t || !!t.vehicle || t.boarding != null;
  if (!stance.hidden && t) {
    stance.textContent = [
      L("Поза · авто", "Pose · auto"),
      L("С колена", "Kneel"),
      L("Лёжа ", "Prone ") +
        alive(t).filter((m) => m.pose > 1.8).length +
        "/" +
        alive(t).length,
    ][t.stance];
    stance.classList.toggle("active", t.stance > 0);
  }
  const bound = el("bounds");
  bound.hidden = stance.hidden || !t || alive(t).length < 2;
  if (!bound.hidden && t) {
    bound.textContent = t.bounding
      ? L("Вместе", "Together")
      : t.byRush
        ? L("Отменить", "Cancel")
        : L("Перебежки", "Bound");
    bound.classList.toggle("active", t.byRush || t.bounding);
  }
  const boarding =
    t?.vehicle?.kind === "carrier" ||
    (t &&
      !t.vehicle &&
      own.some(
        (u) => u.vehicle?.kind === "carrier" && u.vehicle.passenger == null,
      ));
  el("bomb").hidden = t?.house != null || (!t?.vehicle && !boarding);
  const labelAction = boarding
    ? t?.vehicle?.passenger != null
      ? L("Высадить", "Unload")
      : t?.boarding != null
        ? L("Отмена", "Cancel")
        : L("Посадка", "Board")
    : L("По цели", "Fire here");
  if (el("bomb").textContent !== labelAction)
    el("bomb").textContent = labelAction;
  el("bomb").classList.toggle("ride", !!boarding && !t?.vehicle);
  el("bomb").classList.toggle("active", aiming || !!t?.vehicle?.aim);
  el("repair").hidden = el("reverse").hidden = !t?.vehicle;
  el("repair").classList.toggle("active", !!t?.vehicle?.repair);
  el("reverse").classList.toggle("active", reverse && !!t?.vehicle);
  el("hint").hidden =
    !!g.supply || paused || g.time > 5 || viewportHeight < 450 || !!t?.vehicle;
  el("hint").textContent = L(
    "Касание — приказ · Удерживайте для проверки укрытия",
    "Tap to order · Hold to preview infantry cover",
  );
}
let aimPoint: Point | undefined;
let placing: { squads: Squad[]; p: Point } | undefined;
function sameSelection(squads: Squad[]) {
  return (
    selected.length === squads.length &&
    squads.every((s, i) => g.squads[selected[i]] === s)
  );
}
function showPlacement() {
  const layer = el("slotsPreview");
  if (
    !placing ||
    paused ||
    !sameSelection(placing.squads) ||
    targeting ||
    turning >= 0
  ) {
    placing = undefined;
    markup(layer, "");
    return;
  }
  const enemies = shown.filter((s) => s.team !== g.player).flatMap(alive);
  layer.classList.toggle("multiple", placing.squads.length > 1);
  const plan = placement(placing.squads, placing.p, blocks, enemies, g.squads);
  markup(
    layer,
    plan
      ?.map(({ dest, quality, squad }) => {
        const p = screen(dest, 0.15);
        return `<i data-unit="${squad}" class="${quality >= 0.5 ? "hard" : quality ? "light" : "open"}" style="left:${Math.round(p.x)}px;top:${Math.round(p.z)}px"></i>`;
      })
      .join("") ?? "",
  );
  if (!plan) return L("Здесь нельзя построиться", "Cannot form up here");
  const hard = plan.filter((p) => p.quality >= 0.5).length,
    light = plan.filter((p) => p.quality > 0 && p.quality < 0.5).length;
  return (
    (enemies.length ? L("От врага", "Vs enemy") : L("С фронта", "From front")) +
    L(" · Тяж. ", " · Hard ") +
    hard +
    L(" · Лёгк. ", " · Light ") +
    light +
    L(" · Открыто ", " · Open ") +
    (plan.length - hard - light)
  );
}
let reverse = false,
  aiming = false,
  notice = "",
  until = 0;
el("turn").onclick = () => {
  if (paused) return;
  targeting = aiming = reverse = false;
  turning = turning < 0 ? selected[0] : -1;
  until = 0;
};
function targetBattery() {
  turning = -1;
  targeting = true;
  aiming = reverse = false;
}
el("bomb").onclick = () => {
  turning = -1;
  targeting = false;
  const unit = g.squads[selected[0]];
  if (!unit || paused) return;
  if (!unit.vehicle || unit.vehicle.kind === "carrier") {
    aiming = reverse = false;
    const near = g
      .side(g.player)
      .sort(
        (a, b) => dist(center(a), center(unit)) - dist(center(b), center(unit)),
      );
    const car = unit.vehicle
      ? unit
      : near.find(
          (u) => u.vehicle?.kind === "carrier" && u.vehicle.passenger == null,
        );
    if (!car) return;
    if (unit.boarding != null) {
      unit.boarding = undefined;
      for (const m of alive(unit)) m.route = [];
      notice = L("Посадка отменена", "Boarding cancelled");
    } else if (car.vehicle!.passenger != null) {
      const id = car.vehicle!.passenger!;
      notice = drop(g, car);
      if (!notice) {
        selected = [id];
        notice = L("Отряд высажен", "Squad deployed");
      }
    } else {
      const infantry = unit.vehicle
        ? near.find((u) => !u.vehicle && u.boarding == null && u.house == null)
        : unit;
      notice = infantry
        ? pickup(g, car, infantry) ||
          L("К машине · ", "Boarding · ") + label(infantry)
        : L("Нет свободного отряда", "No available squad");
    }
    until = g.time + 2.5;
    return;
  }
  aiming = !aiming;
  reverse = false;
};
el("repair").onclick = () => {
  turning = -1;
  targeting = false;
  const s = g.squads[selected[0]];
  if (paused || !s?.vehicle) return;
  aiming = false;
  if (g.supply && !s.vehicle.repair) {
    const err = request(g, g.player, "repair", s);
    if (err) {
      notice = err;
      until = g.time + 2;
    }
    return;
  }
  cancelYield(s);
  s.vehicle.facing = undefined;
  s.vehicle.aim = undefined;
  s.vehicle.repair = !s.vehicle.repair;
  s.men[0].route = [];
  reverse = aiming = false;
};
el("reverse").onclick = () => {
  turning = -1;
  targeting = false;
  aiming = false;
  reverse = !reverse;
};
function unitAt(x: number, y: number) {
  return (
    shown.find((s) => {
      let b = badges.get(s.id);
      return (
        b && Math.abs(b.x - x) < (s.vehicle ? 43 : 25) && Math.abs(b.z - y) < 17
      );
    }) ??
    shown.find((s) =>
      [
        screen(center(s), s.vehicle ? 3.6 : 2.6),
        ...alive(s).map((m) => screen(m, 1)),
      ].some((p) => dist(pt(x, y), p) < 22),
    )
  );
}
function tapTerrain(x: number, y: number) {
  if (placing) {
    const { squads, p } = placing;
    if (
      !paused &&
      sameSelection(squads) &&
      placement(squads, p, blocks, [], g.squads)
    ) {
      moveGroup(squads, p, blocks, g.squads);
      mark = p;
      until = 0;
    }
    return;
  }
  if (paused) return;
  if (turning >= 0) {
    const unit = g.squads[turning];
    turning = -1;
    if (unit.vehicle) {
      if (faceHull(unit, ground(x, y))) {
        courseCommand(g, unit.id, "hull", ground(x, y));
        mark = undefined;
        notice = L("Разворот корпуса", "Turning hull");
      } else
        notice = L(
          "Укажите точку дальше от машины",
          "Tap farther from the vehicle",
        );
      until = g.time + 1.5;
      return;
    }
    if (face(unit, ground(x, y))) {
      resetBounds(unit);
      for (const m of alive(unit)) m.route = [];
      unit.goal = center(unit);
      unit.target = -1;
      mark = undefined;
    } else {
      notice = !unit.inside
        ? L("Укажите точку дальше от расчёта", "Tap farther from the crew")
        : L(
            "Выберите направление перед окном",
            "Choose a direction in front of the window",
          );
      until = g.time + 2;
    }
    return;
  }
  if (targeting) {
    const p = ground(x, y);
    turning = -1;
    targeting = false;
    notice =
      request(g, g.player, "barrage", undefined, pt(p.x, p.z)) ||
      L("Батарея открывает огонь", "Battery firing");
    until = g.time + 2;
    return;
  }
  if (aiming && selected.length === 1 && g.squads[selected[0]].vehicle) {
    const tank = g.squads[selected[0]];
    aiming = false;
    if (bombard(tank, ground(x, y), blocks)) {
      mark = tank.vehicle!.aim;
      courseCommand(g, tank.id, "fire", ground(x, y));
    } else {
      notice = L(
        "Цель вне допустимой дальности",
        "Target outside firing range",
      );
      until = g.time + 2;
    }
    return;
  }
  const s = unitAt(x, y);
  if (s?.team === g.player) {
    choose(s);
    return;
  }
  let p = ground(x, y);
  if (Math.max(Math.abs(p.x), Math.abs(p.z)) > 35) return;
  if (!s && selected.length === 1) {
    const u = g.squads[selected[0]],
      h = blocks.find((b) => b.kind === "house" && b.hp > 0 && inside(p, b));
    if (h && !u.vehicle && u.house == null) {
      notice = occupy(g, u, h) || L("К боковому входу", "Moving to doorway");
      mark = u.goal;
      until = g.time + 2;
      return;
    }
  }
  const squadGroup = selected.map((id) => g.squads[id]);
  if (!s && g.tutorial < 0 && canPlace(squadGroup)) {
    mark = pt(p.x, p.z);
    moveGroup(squadGroup, mark, blocks, g.squads);
    reverse = aiming = false;
    until = 0;
    return;
  }
  const reserved = g.tutorial < 0 ? reservations(squadGroup, g.squads) : [];
  for (let [i, id] of selected.entries()) {
    let squad = g.squads[id];
    if (s) {
      if (squad.vehicle) {
        cancelYield(squad);
        squad.vehicle.repair = false;
        squad.vehicle.facing = undefined;
        squad.vehicle.aim = undefined;
      }
      resetBounds(squad);
      squad.target = s.id;
      if (squad.mg && !s.vehicle && alive(squad).length >= 2) {
        const gunner = operatorOf(squad)!;
        const victim = alive(s).find(
          (m) => dist(gunner, m) < supportGun.range && clear(gunner, m, blocks),
        );
        if (victim && face(squad, victim)) {
          alive(squad).forEach((m) => (m.route = []));
          squad.goal = center(squad);
          continue;
        }
      }
      if (
        dist(center(squad), center(s)) <
        (squad.vehicle
          ? spec(squad.team, squad.vehicle.kind).range - 0.5
          : s.vehicle
            ? 8
            : 16)
      )
        alive(squad).forEach((m) => (m.route = []));
      else {
        order(squad, center(s), blocks, false, reserved);
        squad.target = s.id;
      }
    } else {
      if (
        g.tutorial <= 1 &&
        g.tutorial >= 0 &&
        !g.armorCourse &&
        !g.supplyCourse &&
        !g.transportCourse
      ) {
        const sign = g.player ? -1 : 1;
        if (squad.byRush && dist(p, pt(-6 * sign, 6 * sign)) < 3.8) {
          g.tutorial = 1;
          g.lesson = 2;
          g.trainee = squad.id;
        } else g.tutorial = 2;
      }
      until = 0;
      mark = pt(p.x, p.z);
      order(squad, pt(p.x + 3 * i, p.z), blocks, squad.byRush, reserved);
      if (squad.vehicle) {
        squad.vehicle.reverse = reverse;
        if (reverse) courseCommand(g, squad.id, "reverse", p);
      }
    }
  }
  reverse = aiming = false;
}
controls(
  tapTerrain,
  (x, y) => {
    if (placing) {
      if (paused || !sameSelection(placing.squads) || targeting || turning >= 0)
        return false;
      const p = ground(x, y);
      placing.p = pt(p.x, p.z);
      return true;
    }
    if (
      paused ||
      selected.length !== 1 ||
      !g.squads[selected[0]]?.vehicle ||
      (!aiming && turning !== selected[0])
    )
      return false;
    const p = ground(x, y);
    aimPoint = pt(p.x, p.z);
    return true;
  },
  () => {
    aimPoint = undefined;
    placing = undefined;
  },
  (x, y) => {
    const squads = selected.map((id) => g.squads[id]);
    if (
      paused ||
      g.tutorial >= 0 ||
      targeting ||
      turning >= 0 ||
      !canPlace(squads) ||
      unitAt(x, y)
    )
      return false;
    const p = ground(x, y);
    if (blocks.some((b) => b.hp > 0 && b.kind === "house" && inside(p, b)))
      return false;
    placing = { squads, p: pt(p.x, p.z) };
    return true;
  },
);
el("house").onclick = () => {
  turning = -1;
  const t = g.squads[selected[0]];
  if (paused || !t || t.vehicle || selected.length !== 1) return;
  if (t.house != null) {
    leave(t, blocks);
    return;
  }
  const h = nearestHouse(g, t);
  if (!h) return;
  notice = occupy(g, t, h) || L("К боковому входу", "Moving to doorway");
  until = g.time + 2;
  mark = t.goal;
};
el("bounds").onclick = () => {
  const t = g.squads[selected[0]];
  if (paused || !t || t.vehicle || selected.length !== 1) return;
  turning = -1;
  targeting = false;
  if (t.bounding) {
    resetBounds(t);
    return;
  }
  t.byRush = !t.byRush;
  if (!t.byRush) until = 0;
  if (t.byRush && g.tutorial < 0) {
    notice = L("Укажите цель перебежек", "Tap a destination");
    until = g.time + 2;
  }
};
el("stance").onclick = () => {
  turning = -1;
  const t = g.squads[selected[0]];
  if (paused || !t || t.vehicle || selected.length !== 1) return;
  t.stance = (t.stance + 1) % 3;
};
function useGroup(i: number, assign: boolean) {
  if (paused || g.winner >= 0) return;
  const ids = available(g, assign ? selected : groups[i]);
  if (!ids.length) return;
  if (assign) {
    groups[i] = ids;
    notice = L("Группа ", "Group ") + (i + 1) + L(" сохранена", " saved");
    until = g.time + 2;
  } else {
    if (
      ids.length === selected.length &&
      ids.every((id) => selected.includes(id))
    ) {
      const members = ids.map((id) => center(g.squads[id]));
      focus.set(
        members.reduce((a, c) => a + c.x, 0) / ids.length,
        0,
        members.reduce((a, c) => a + c.z, 0) / ids.length,
      );
      adjust();
    }
    selected = ids;
    until = 0;
  }
  turning = -1;
  targeting = reverse = aiming = group = false;
  el("group").classList.remove("active");
}
const groupKeys = groups.map((_, i) => {
  const b = document.createElement("button");
  b.id = "squadKey" + (i + 1);
  b.hidden = true;
  b.onclick = () => useGroup(i, group);
  el("squadsBar").append(b);
  return b;
});
addEventListener("keydown", (e) => {
  if (
    paused ||
    e.repeat ||
    e.altKey ||
    e.metaKey ||
    e.shiftKey ||
    !/^[123]$/.test(e.key)
  )
    return;
  e.preventDefault();
  useGroup(Number(e.key) - 1, e.ctrlKey);
});
el("group").onclick = () => {
  turning = -1;
  targeting = false;
  if (!paused) {
    group = !group;
    reverse = aiming = false;
    notice = L(
      "Выберите отряды и номер · ↻ заменить",
      "Pick units and a number · ↻ replace",
    );
    until = group ? g.time + 4 : 0;
    el("group").classList.toggle("active", group);
  }
};
el("stop").onclick = () => {
  if (placing) {
    placing = undefined;
    return;
  }
  if (targeting || aiming || turning >= 0) {
    aiming = false;
    turning = -1;
    targeting = false;
    return;
  }
  if (!paused)
    for (let i of selected) {
      mark = undefined;
      if (!g.squads[i].inside) leave(g.squads[i], blocks);
      if (g.squads[i].retrieval) pack(g.squads[i]);
      resetBounds(g.squads[i]);
      g.squads[i].boarding = undefined;
      g.squads[i].target = -1;
      aiming = reverse = false;
      const v = g.squads[i].vehicle;
      if (v) {
        cancelYield(g.squads[i]);
        v.facing = undefined;
        v.aim = undefined;
        v.repair = false;
      }
      alive(g.squads[i]).forEach((m) => (m.route = []));
    }
};
el("back").onclick = () => {
  turning = -1;
  targeting = false;
  if (!paused)
    for (let i of selected)
      order(g.squads[i], pt((i % 2) * 4, g.player ? -25 : 25), blocks);
};
el("pause").onclick = () => {
  if (!paused) show();
};
function suspendBattle() {
  if (!paused) {
    effects([], true, [], [], g.time);
    auto();
    show();
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspendBattle();
});
document.addEventListener("freeze", suspendBattle);
window.addEventListener("pagehide", suspendBattle);
renderer.domElement.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  lost = true;
  if (!paused) {
    auto();
    show();
  }
  effects([], true, [], [], g.time);
});
renderer.domElement.addEventListener("webglcontextrestored", () => {
  lost = false;
  invalidate();
  fogTime = -1;
  scale();
});
onresize = scale;
scale();
show();
let last = performance.now(),
  acc = 0,
  frames = 0,
  stamp = last;
let lessonFocus: HTMLElement | undefined;
function highlightLesson(id?: string) {
  const next = id ? el(id) : undefined;
  if (next === lessonFocus) return;
  lessonFocus?.classList.remove("lessonFocus");
  next?.classList.add("lessonFocus");
  lessonFocus = next;
}
function practice() {
  const target = el("lessonTarget");
  target.hidden = true;
  const hint = el("hint");
  hint.classList.toggle("practice", g.tutorial >= 0);
  el("hqLesson").hidden = true;
  if (paused || (!g.supplyCourse && !g.transportCourse)) highlightLesson();
  if (paused || g.tutorial < 0) return;
  hint.hidden = false;
  const u = g.squads[selected[0]],
    sign = g.player ? -1 : 1;

  const ride = g.transportCourse;
  if (ride) {
    const inf = g.squads[ride.infantry],
      car = g.squads[ride.carrier];
    if (!inf.men.some((m) => m.hp > 0) || !alive(car).length) {
      highlightLesson();
      hint.textContent = L(
        "Учебный отряд или БТР потерян. Начните новый урок через паузу.",
        "Training squad or half-track lost. Start a new lesson from pause.",
      );
      return;
    }
    if (
      ride.step < 6 &&
      car.vehicle!.passenger != null &&
      car.vehicle!.passenger !== inf.id
    ) {
      const selectedCar = selected.length === 1 && u?.id === car.id;
      highlightLesson(selectedCar ? "bomb" : "s" + car.id);
      hint.textContent = selectedCar
        ? L(
            "Высадите другой отряд, чтобы освободить учебный БТР",
            "Unload the other squad to free the training half-track",
          )
        : L(
            "Выберите учебный БТР. В нём другой отряд.",
            "Select the training half-track. Another squad is aboard.",
          );
      return;
    }
    const required = ride.step <= 2 ? inf : car;
    const correct = selected.length === 1 && u?.id === required.id;
    highlightLesson(
      ride.step === 0 || (!correct && ride.step < 6)
        ? "s" + required.id
        : ride.step === 1 || ride.step === 5
          ? "bomb"
          : undefined,
    );
    hint.textContent = [
      L(
        "1 / 5　Выберите выделенную карточку стрелков",
        "1 / 5　Select the highlighted rifle squad",
      ),
      L(
        "2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.",
        "2 / 5　Tap Board. The squad will approach the half-track.",
      ),
      L(
        "2 / 5　Дождитесь посадки. «Отмена» прерывает её.",
        "2 / 5　Wait for boarding. Cancel interrupts it.",
      ),
      L(
        "3 / 5　Нажмите метку «Позиция» для перевозки",
        "3 / 5　Tap Position to transport the squad",
      ),
      L(
        "3 / 5　Дождитесь прибытия и остановки БТР",
        "3 / 5　Wait for arrival and a full stop",
      ),
      L("4 / 5　Нажмите «Высадить»", "4 / 5　Tap Unload"),
      L(
        "5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост.",
        "5 / 5　Lesson complete. Infantry unloaded. Continue the bridge battle.",
      ),
    ][ride.step];
    if (ride.step > 0 && ride.step < 6 && !correct) {
      hint.textContent =
        required === car
          ? L(
              "Выберите выделенную карточку БТР",
              "Select the highlighted half-track",
            )
          : L(
              "Выберите выделенную карточку стрелков",
              "Select the highlighted rifle squad",
            );
      return;
    }
    if (ride.step === 3 && correct) {
      const point = transportPoint(g),
        pos = screen(point);
      target.hidden = false;
      target.classList.remove("wallTarget");
      target.textContent = L("Позиция", "Position");
      target.style.left =
        Math.max(70, Math.min(viewportWidth - 90, pos.x)) + "px";
      target.style.top =
        Math.max(119, Math.min(viewportHeight - 184, pos.z)) + "px";
      target.onclick = () => {
        if (paused || selected.length !== 1 || selected[0] !== car.id) return;
        order(car, point, blocks);
        mark = point;
        focus.set(point.x, 0, point.z + 4 * sign);
        adjust();
      };
    }
    return;
  }
  const supplyLesson = g.supplyCourse;
  if (supplyLesson) {
    const c = supplyLesson,
      hq = el("hq");
    if (c.step === 0 && !hq.hidden) c.step = 1;
    highlightLesson(
      c.step === 0 || (c.step === 1 && hq.hidden)
        ? "openHQ"
        : c.step === 1
          ? "buy-infantry"
          : c.step === 3
            ? "s" + c.unit
            : undefined,
    );
    hint.textContent = [
      L("1 / 6　Откройте выделенный «Штаб»", "1 / 6　Open the highlighted HQ"),
      L(
        "2 / 6　Закажите «Стрелки» за 115 резервов",
        "2 / 6　Order Rifles for 115 manpower",
      ),
      L(
        "3 / 6　Дождитесь производства. Резервы уже списаны.",
        "3 / 6　Wait for production. Manpower has been spent.",
      ),
      L(
        "4 / 6　Выберите выделенную карточку подкрепления",
        "4 / 6　Select the highlighted reinforcement card",
      ),
      L(
        "5 / 6　Нажмите «Мост», чтобы отправить подкрепление",
        "5 / 6　Tap Bridge to send your reinforcements",
      ),
      L(
        "5 / 6　Войдите в круг и дождитесь захвата моста",
        "5 / 6　Enter the circle and wait for bridge capture",
      ),
      L(
        "6 / 6　Мост связан со складом. Наблюдайте за очками врага.",
        "6 / 6　The bridge is linked to your depot. Watch enemy points.",
      ),
      L(
        "6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад.",
        "6 / 6　Lesson complete. Linked flags provide income and drain points. Hold your depot.",
      ),
    ][c.step];
    if (!hq.hidden && c.step <= 2) {
      const text = el("hqLesson");
      text.hidden = false;
      text.textContent = hint.textContent;
      hint.hidden = true;
    }
    if (c.step === 1 && hq.hidden)
      hint.textContent = L(
        "2 / 6　Откройте штаб и закажите «Стрелки»",
        "2 / 6　Open HQ and order Rifles",
      );
    if (c.step === 3) hq.hidden = true;
    if (c.step >= 3 && c.step < 7 && !alive(g.squads[c.unit]).length) {
      highlightLesson();
      hint.textContent = L(
        "Подкрепление потеряно. Начните новый урок через паузу.",
        "Reinforcements lost. Start a new lesson from pause.",
      );
      return;
    }
    if (c.step >= 4 && c.step <= 5) {
      const unit = g.squads[c.unit];
      if (!unit || !alive(unit).length) {
        hint.textContent = L(
          "Подкрепление потеряно. Начните новый урок через паузу.",
          "Reinforcements lost. Start a new lesson from pause.",
        );
      } else if (selected.length !== 1 || u?.id !== c.unit) {
        highlightLesson("s" + c.unit);
        hint.textContent = L(
          "Выберите карточку учебного подкрепления",
          "Select the training reinforcement card",
        );
      } else if (hq.hidden) {
        const point = g.supply!.nodes[3],
          pos = screen(point, 0.6);
        target.hidden = false;
        target.classList.remove("wallTarget");
        target.textContent = L("Мост", "Bridge");
        target.style.left =
          Math.max(70, Math.min(viewportWidth - 90, pos.x)) + "px";
        target.style.top =
          Math.max(119, Math.min(viewportHeight - 184, pos.z)) + "px";
        target.onclick = () => {
          if (paused || selected.length !== 1 || selected[0] !== c.unit) return;
          order(unit, point, blocks);
          mark = point;
          focus.set(point.x, 0, point.z + 4 * sign);
          adjust();
        };
      }
    }
    return;
  }
  const course = g.armorCourse;
  if (course && course.step < 7) {
    const tank = g.squads[course.unit];
    if (tank.men[0].hp <= 0) {
      hint.textContent = L(
        "Учебный танк потерян. Начните новый урок через паузу.",
        "Training tank lost. Start a new lesson from pause.",
      );
      return;
    }
    if (course.step === 0 || selected.length !== 1 || u?.id !== course.unit) {
      hint.textContent = L(
        "1 / 5　Выберите карточку танка",
        "1 / 5　Tap the tank card",
      );
      return;
    }
    hint.textContent = [
      "",
      L(
        "2 / 5　Нажмите «Корпус», затем метку «Направление»",
        "2 / 5　Tap Hull, then Face here",
      ),
      L(
        "2 / 5　Дождитесь разворота лобовой брони",
        "2 / 5　Wait for the hull to turn",
      ),
      L(
        "3 / 5　Нажмите «Назад», затем метку «Позиция»",
        "3 / 5　Tap Reverse, then Position",
      ),
      L(
        "3 / 5　Танк отходит, сохраняя лоб к угрозе",
        "3 / 5　The tank reverses with its front towards the threat",
      ),
      L(
        "4 / 5　Нажмите «По цели», затем метку «Мишень»",
        "4 / 5　Tap Fire here, then Target",
      ),
      L(
        "4 / 5　Дождитесь поворота башни и выстрела",
        "4 / 5　Wait for the turret and the shot",
      ),
    ][course.step];
    const action =
      course.step === 1 && turning === course.unit
        ? "hull"
        : course.step === 3 && reverse
          ? "reverse"
          : course.step === 5 && aiming
            ? "fire"
            : undefined;
    if (action) {
      const point = coursePoint(g, action),
        pos = screen(point);
      target.hidden = false;
      target.classList.remove("wallTarget");
      target.textContent =
        action === "hull"
          ? L("Направление", "Face here")
          : action === "reverse"
            ? L("Позиция", "Position")
            : L("Мишень", "Target");
      target.style.left =
        Math.max(70, Math.min(viewportWidth - 90, pos.x)) + "px";
      target.style.top =
        Math.max(119, Math.min(viewportHeight - 184, pos.z)) + "px";
      target.onclick = () => {
        if (paused || selected.length !== 1 || selected[0] !== course.unit)
          return;
        const p = screen(point);
        tapTerrain(p.x, p.z);
      };
    }
    return;
  }
  if (course?.step === 7) {
    hint.textContent = L(
      "5 / 5　Урок пройден. Подведите пехоту и танк к мосту.",
      "5 / 5　Lesson complete. Bring infantry and your tank to the bridge.",
    );
    return;
  }
  if (g.tutorial === 1 && u) {
    if (u.house != null)
      hint.textContent = L(
        "Выйдите из дома, чтобы продолжить",
        "Leave the house to continue",
      );
    else if (selected.length !== 1 || alive(u).length < 2)
      hint.textContent = L(
        "Выберите один полный отряд",
        "Select one full squad",
      );
    else {
      const cover = pt(-6 * sign, 6 * sign);
      if (u.id !== g.trainee) {
        g.trainee = u.id;
        g.lesson = 0;
      }
      if (g.lesson === 0 && u.stance === 1) g.lesson = 1;
      if (g.lesson === 2 && dist(center(u), cover) < 2.7 && !u.bounding)
        g.lesson = 3;
      const step =
        g.lesson === 3
          ? 4
          : g.lesson === 2
            ? 3
            : u.byRush
              ? 2
              : g.lesson
                ? 1
                : 0;
      hint.textContent = [
        L(
          "2 / 6　Нажмите «Поза · авто», чтобы встать на колено",
          "2 / 6　Tap Pose · auto to kneel",
        ),
        L("3 / 6　Нажмите «Перебежки»", "3 / 6　Tap Bound"),
        L("4 / 6　Нажмите метку «Стена»", "4 / 6　Tap Wall"),
        L(
          "4 / 6　Одна группа бежит, вторая прикрывает",
          "4 / 6　One team moves, the other covers",
        ),
        L(
          "5 / 6　За стеной есть защита. Нажмите «Мост»",
          "5 / 6　The wall protects you. Tap Bridge",
        ),
      ][step];
      if (g.lesson === 2 && !u.bounding && dist(center(u), cover) >= 2.7)
        g.lesson = 1;
      if (step === 2 || step === 4) {
        const point = step === 2 ? cover : pt(0, 0),
          pos = screen(point, 0.6);
        target.hidden = false;
        target.classList.toggle("wallTarget", step === 2);
        target.textContent =
          step === 2 ? L("Стена", "Wall") : L("Мост", "Bridge");
        target.style.left =
          Math.max(
            50,
            Math.min(viewportWidth - 76, pos.x + (step === 2 ? 84 : 0)),
          ) + "px";
        target.style.top =
          Math.max(119, Math.min(viewportHeight - 184, pos.z)) + "px";
        target.onclick = () => {
          if (paused) return;
          order(u, point, blocks, step === 2);
          mark = point;
          if (step === 2) g.lesson = 2;
          else g.tutorial = 2;
          focus.set(point.x, 0, point.z + 4 * sign);
          adjust();
        };
      }
    }
    return;
  }
  hint.textContent =
    g.tutorial === 0
      ? L("1 / 6　Выберите карточку стрелков", "1 / 6　Tap a rifle squad card")
      : g.tutorial === 2
        ? L("6 / 6　Войдите в круг у моста", "6 / 6　Enter the bridge circle")
        : L(
            "Удерживайте мост. Подведите второй отряд.",
            "Hold the bridge. Bring up your second squad.",
          );
}
const profiling = new URLSearchParams(location.search).has("profile");
const samples: number[][] = [];
if (profiling) Object.assign(window, { frameCosts: samples });
let firstFrame = true;
function frame(now: number) {
  if (lost || (paused && !dirty)) {
    requestAnimationFrame(frame);
    return;
  }
  const begin = profiling ? performance.now() : 0;
  dirty = false;
  if (!paused && quality === 4 && adaptive.sample(now - last)) scale();
  if (!paused) acc += Math.max(0, Math.min(0.5, (now - last) / 1000));
  last = now;
  while (acc >= 0.05) {
    g.step();
    acc -= 0.05;
  }
  if (!paused && g.time >= nextSave) {
    nextSave = g.time + 15;
    auto();
  }
  if (g.winner >= 0 && !paused) show();
  if (
    mark &&
    !selected.some(
      (id) =>
        g.squads[id].vehicle?.aim ||
        g.squads[id].vehicle?.traffic ||
        alive(g.squads[id]).some((m) => m.route.length),
    )
  )
    mark = undefined;
  const simulated = profiling ? performance.now() : 0;
  let rebuildMs = -1;
  if (g.revision !== mapRevision) {
    invalidate(rebuild(blocks));
    mapRevision = g.revision;
    if (profiling) rebuildMs = performance.now() - simulated;
    fogTime = -1;
  }
  scars(g.craters);
  update();
  command(g, selected, screen, paused);
  practice();
  const guide = sight(
    !paused && selected.length === 1 && (aiming || turning === selected[0])
      ? g.squads[selected[0]]
      : undefined,
    aiming,
    aimPoint,
    blocks,
    screen,
  );
  const formationHint = showPlacement();
  el("hint").classList.toggle(
    "direction",
    turning >= 0 || aiming || !!formationHint,
  );
  if (!paused && turning >= 0) {
    el("hint").hidden = false;
    el("hint").textContent = g.squads[turning].vehicle
      ? L("Укажите направление лобовой брони", "Tap to face frontal armour")
      : L(
          "Коснитесь карты для поворота · 90° / 23 м",
          "Tap terrain to face · 90° / 23 m",
        );
  } else if (!paused && (targeting || aiming || g.time < until)) {
    el("hint").hidden = false;
    el("hint").textContent = targeting
      ? L(
          "Укажите видимую точку · Стоп для отмены",
          "Tap visible ground · Stop to cancel",
        )
      : aiming
        ? L("Ведите прицел · 3–", "Drag to aim · 3–") +
          spec(g.player, g.squads[selected[0]]?.vehicle?.kind).range +
          L(" м", " m")
        : notice;
  }
  if (guide) el("hint").textContent = guide;
  if (formationHint) {
    el("hint").hidden = false;
    el("hint").textContent = formationHint;
  }
  const updated = profiling ? performance.now() : 0;
  const observers = g.side(g.player);
  const wrecks = g.squads.filter(
    (s) =>
      s.vehicle &&
      !alive(s).length &&
      (s.team === g.player || visible(s.men[0], observers, blocks)),
  );
  const rendered = wrecks.length ? [...shown, ...wrecks] : shown;
  models(rendered, selected);
  effects(
    g.shots.filter((f) => visible(f.from, observers, blocks)),
    muted || paused,
    g.shells.filter(
      (f) => f.kind === "barrage" || visible(f.from, observers, blocks),
    ),
    rendered,
    g.time,
  );
  const prepared = profiling ? performance.now() : 0;
  draw();
  if (firstFrame) {
    firstFrame = false;
    window.dispatchEvent(new Event("game-ready"));
  }
  if (profiling && !paused && samples.length < 1000)
    samples.push([
      simulated - begin,
      updated - simulated,
      prepared - updated,
      performance.now() - prepared,
      rebuildMs,
      g.time,
      now,
    ]);
  frames++;
  if (now - stamp >= 1500) {
    el("fps").textContent =
      ((frames * 1000) / (now - stamp)).toFixed(1) +
      " FPS" +
      (quality === 4 ? " · A" + (adaptive.level + 1) : "");
    frames = 0;
    stamp = now;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
if (location.protocol === "https:" || location.hostname === "localhost") {
  if (
    "serviceWorker" in navigator &&
    !document.querySelector('script[src*="@vite/client"]')
  )
    navigator.serviceWorker
      .register("./sw.js")
      .catch((e) => console.warn("Offline", e));
}
