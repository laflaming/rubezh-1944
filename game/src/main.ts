import { frameBaseSite } from "./frameBaseSite";
import { constructionPlan, type ConstructionKind } from "./constructionPlan";
import { constructionPreview } from "./constructionPreview";
import {
  setupEngineerPanel,
  renderEngineerPanel,
  type ToolAction,
} from "./engineerPanel";
import { engineeringVisual } from "./engineeringVisual";
import {
  startFieldWork,
  startFieldTarget,
  fieldSpecs,
  upgradeEngineer,
  detonate,
  engineerSpecial,
  upgradeFieldBuilding,
} from "./fieldEngineering";
import {
  startBuilding,
  findBuildingSite,
  facilityAlive,
  facilitySpecs,
  type FacilityKind,
} from "./base";
import { openFactory } from "./basePanel";
import {
  antiTankAmmo,
  antiTankRange,
  antiTankShooter,
  antiTankStatus,
  antiTankWeapons,
  canUseAntiTank,
  useAntiTank,
} from "./antiTank";
import { createMap } from "./maps";
import { worldOf, worlds, type WorldId } from "./worlds";
import { armyOf, armyNames } from "./armies";
import { recoveryPoint } from "./recoveryCourse";
import { factionAdvice } from "./factionAdvice";
import { newMatch, matchMode, matchLesson, type Lesson } from "./modes";
import { transportPoint } from "./transportCourse";
import { readPreferences, savePreferences } from "./preferences";
import { coursePoint, courseCommand } from "./armorCourse";
import { showGuide } from "./guide";
import { revealSelection } from "./cardRail";
import { setupCombatHud } from "./combatHud";
import { cancelYield } from "./traffic";
import { moveMixed } from "./mixedMove";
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
import { routeDisplay } from "./routeDisplay";
import { rank, resetBounds } from "./cohesion";
import { nearestHouse, occupy, leave } from "./garrison";
import { pickup, drop } from "./transport";
import { pixelRatio } from "./quality";
let fieldAction: { game: Battle; unit: number; action: ToolAction } | undefined;
let basePlacement:
  { kind: FacilityKind; unit: number; game: Battle } | undefined;
let turning = -1,
  antiTankUnit = -1,
  engineerUnit = -1;
let engineerAction: "sandbags" | "repair" = "sandbags";
let targeting = false;
let dirty = true,
  lost = false;
import { markup } from "./markup";

import { displaySector } from "./sector";
import { liftTime } from "./retrieve";
import { pack, operatorOf, gunReady, face, supportGun } from "./support";
import { slots, save } from "./checkpoint";
import {
  badges,
  beginMarkers,
  unitMarker,
  warningMarker,
  warningBadges,
  reserveHull,
  reservePanel,
} from "./markers";
import { setupCommand, command } from "./command";
import { request, check, costs } from "./supply";
import { bombard } from "./destruction";
import {
  engineerNames,
  engineerLabel,
  startSandbags,
  startEngineeringRepair,
  cancelEngineering,
} from "./engineer";
import { faceGun, targetGun, atGunLabel, atGunSpecs } from "./atGun";
import {
  aimMortar,
  packMortar,
  mortarRules,
  mortarNames,
  mortarLabel,
} from "./mortar";
import { spec, automaticWeapon } from "./weapons";
import { attach, mini } from "./minimap";
import "./style.css";
import "./combatHud.css";
import * as T from "three";
import { refreshFog, restoreFog, explored } from "./fog";
import {
  fogMap,
  invalidate,
  draw,
  landscapePass,
  settleCamera,
  movingCamera,
  ground,
  configureWorld,
  focus,
  camera,
  adjust,
  yaw,
  zoom,
  resize,
  renderer,
} from "./view";
import { terrain, rebuild, propsRevision } from "./terrain";
import { clear, inside, village, pt, height, dist, type Point } from "./map";
import { order, center, alive, type Squad } from "./units";
import { models } from "./models";
import { controls } from "./input";
import { Battle, visible } from "./combat";
import {
  effects,
  enable,
  prepareAudio,
  suspendAudio,
  scars,
  resetTracks,
} from "./fx";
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
  '<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions" role="group" aria-label="Приказы выбранному отряду"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button><button id="baseBuild" hidden>База</button><button id="engineerTools" hidden>Работы</button><button id="bags" hidden>Мешки · 20 Р</button><button id="fieldRepair" hidden>Помочь ремонту</button></div><button id="reverse" hidden>Назад</button><button id="repair" hidden>Ремонт</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>',
);
const el = (id: string) => document.getElementById(id)!;
const menu = el("menu");
attach();
setupCommand(targetBattery, beginBasePlacement);
setupCombatHud();
const label = (s: Squad) =>
  s.vehicle
    ? spec(armyOf(s), s.vehicle.kind).name
    : s.atGun
      ? "ПТ-пушка " + atGunSpecs[armyOf(s)].name
      : s.engineer
        ? engineerNames[armyOf(s)]
        : s.mortar
          ? "Миномёт " + mortarNames[armyOf(s)]
          : s.mg
            ? "ПЛ" + (s.id - 4)
            : s.id < 4
              ? ["А", "Б"][s.id % 2]
              : "П" + (s.id - 4);
function refreshMatchMap() {
  const previous = propsRevision;
  configureWorld(worldOf(blocks));
  terrain(blocks);
  if (propsRevision !== previous) invalidate();
}
let nextSave = 15;
function auto() {
  if (started && g.winner < 0)
    save(g, selected, "auto", groups, reports).catch(() => {
      notice = "Автосохранение недоступно";
      until = g.time + 3;
    });
}
function show() {
  suspendAudio();
  placing = undefined;
  aimPoint = undefined;
  aiming = false;
  turning = -1;
  antiTankUnit = -1;
  targeting = false;
  dirty = true;
  for (const [id, r] of [
    ["bomb", "По цели"],
    ["repair", "Ремонт"],
    ["reverse", "Назад"],
    ["group", "Группа"],
    ["stop", "Стоп"],
    ["back", "Отход"],
  ])
    el(id).textContent = r;
  paused = true;
  menu.hidden = false;
  menu.setAttribute("aria-labelledby", "menuTitle");
  menu.innerHTML = `<small id="theatre">РУБЕЖ 1944 · ${g.armies[g.player] === 2 ? "ЕВРОПА" : "НОРМАНДИЯ"}</small><h1 id="menuTitle">${g.winner < 0 ? (started ? "Пауза" : "Переправа") : g.winner === 2 ? "Ничья" : g.winner == g.player ? "Победа" : "Поражение"}</h1><p id="brief">${
    g.winner < 0
      ? "Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться."
      : Math.floor(g.time) +
        " с боя · Выжило " +
        g.squads
          .filter((s) => s.team === g.player && !s.vehicle)
          .flatMap((s) => s.men)
          .filter((m) => m.hp > 0).length +
        (g.supply
          ? " бойцов · Захватов " + g.supply.teams[g.player].captured
          : " из 10")
  }</p><p id="mapBrief" hidden></p>${debrief(g)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option><option value="frontier">Широкая долина · 512 м</option><option value="district">Пограничный округ · 640 м</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${muted ? "Без звука" : "Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${started && g.winner < 0 ? '<button id="resume">' + "Продолжить" + "</button>" : ""}<button class="gold" id="new">${started ? "Новый бой" : "Начать бой"}</button></div>
<div id="saves">${started && g.winner < 0 ? '<button id="save">' + "Сохранить" + "</button>" : ""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`;
  el("help").onclick = showGuide;
  slots(g, selected, groups, reports, (game, v) => {
    g = game;
    blocks = g.blocks;
    mapRevision = g.revision;
    refreshMatchMap();
    resetTracks();
    el("cards").replaceChildren();
    mark = undefined;
    restoreFog(v.fog);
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
    settleCamera();
    nextSave = g.time + 15;
    resume();
  });
  for (let [id, i] of [
    ["side", g.armies[g.player]],
    ["mode", matchMode(g)],
    ["level", g.level],
    ["quality", quality],
  ] as const)
    (el(id) as HTMLSelectElement).selectedIndex = i;
  const mapSelect = el("mapSelect") as HTMLSelectElement;
  mapSelect.value = g.worldId;
  const mode = el("mode") as HTMLSelectElement;
  const lesson = el("lesson") as HTMLSelectElement;
  lesson.value = matchLesson(g);
  const quick = el("brief").textContent;
  function brief() {
    const training = mode.selectedIndex === 4;
    mapSelect.disabled = training;
    if (training) mapSelect.value = "crossing";
    previewMatch();
    lesson.hidden = !training;
    el("level").hidden = training;
    lesson.parentElement!.hidden = !training;
    el("level").parentElement!.hidden = training;
    if (g.winner >= 0) return;
    el("theatre").textContent = "РУБЕЖ 1944";
    if (!started)
      el("menuTitle").textContent = worlds[mapSelect.value as WorldId].name;
    const lessons = {
      recovery:
        "Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",
      infantry:
        "Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",
      armor:
        "Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",
      supply:
        "Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",
      transport:
        "Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег.",
    };
    el("brief").textContent = training
      ? lessons[lesson.value as Lesson]
      : mode.selectedIndex === 5
        ? "Удерживайте переправы и склад. В бою участвуют " +
          spec(
            (el("side") as HTMLSelectElement).selectedIndex === 2 ? 2 : 0,
            "destroyer",
          ).name +
          " и Тигр I."
        : mode.selectedIndex === 3
          ? "Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд."
          : mode.selectedIndex === 2
            ? "Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе."
            : quick;
    const advice = factionAdvice(
      (el("side") as HTMLSelectElement).selectedIndex,
      mode.selectedIndex,
      worlds[mapSelect.value as WorldId].allies,
    );
    if (advice) el("brief").textContent += " " + advice;
    const mapBrief = el("mapBrief");
    mapBrief.hidden = mapSelect.value === "crossing";
    if (mapSelect.value !== "crossing") {
      if (mapSelect.value === "valley")
        el("brief").textContent = el("brief").textContent!.replace(
          "Займите круг у моста.",
          "Займите круг у центрального брода.",
        );
      const world = worlds[mapSelect.value as WorldId];
      mapBrief.textContent =
        world.description ??
        (world.id === "valley"
          ? "144 × 144 м · Два моста, центральный брод и шесть деревень."
          : "192 × 192 м · Три направления наступления и восемь деревень.");
      if (
        worlds[mapSelect.value as WorldId].links &&
        [2, 5].includes(mode.selectedIndex)
      )
        el("brief").textContent =
          "Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника.";
      if (!worlds[mapSelect.value as WorldId].river)
        el("brief").textContent = el("brief")
          .textContent!.replaceAll("переправы", "узлы дорог")
          .replaceAll("моста", "перекрёстка")
          .replaceAll("мосту", "перекрёстку")
          .replaceAll("Мост", "Узел");
    }
    if ([2, 5].includes(mode.selectedIndex))
      el("brief").textContent +=
        " Стройте базу инженерами: казармы → поддержка → танковый парк. У зданий отдельные очереди.";
  }
  el("side").onchange = el("level").onchange = brief;
  mode.onchange = lesson.onchange = mapSelect.onchange = brief;
  brief();
  el("mute").onclick = () => {
    muted = !muted;
    if (!muted) prepareAudio();
    savePreferences({ quality, muted });
    el("mute").textContent = muted ? "Без звука" : "Звук вкл.";
  };
  el("quality").onchange = () => {
    quality = (el("quality") as HTMLSelectElement).selectedIndex;
    savePreferences({ quality, muted });
    scale();
  };
  el("new").onclick = () => {
    resetTracks();
    blocks = createMap(
      mode.selectedIndex === 4 ? "crossing" : (mapSelect.value as WorldId),
    );
    until = 0;
    // Older saves can have different wall positions even with no damage.
    refreshMatchMap();
    mapRevision = 0;
    g = newMatch(
      blocks,
      (el("side") as HTMLSelectElement).selectedIndex,
      (el("level") as HTMLSelectElement).selectedIndex,
      mode.selectedIndex,
      lesson.value as Lesson,
      { baseBuilding: true },
    );
    nextSave = 15;
    el("cards").replaceChildren();
    mark = undefined;
    restoreFog();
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
    homeView(g.player);
    resume();
  };
  if (el("resume")) el("resume").onclick = resume;
}
let viewportWidth = innerWidth,
  viewportHeight = innerHeight;
function scale() {
  viewportWidth = innerWidth;
  viewportHeight = innerHeight;
  const level = quality;
  resize(pixelRatio(level, innerWidth, innerHeight, devicePixelRatio), level);
  dirty = true;
}
function homeView(player: number) {
  focus.set(0, 0, (player ? -1 : 1) * (worldOf(blocks).hub - 4));
  adjust(0.27 + Math.PI * player - yaw, 46 / zoom);
  settleCamera();
}
function previewMatch() {
  if (started) return;
  blocks = createMap(
    (el("mode") as HTMLSelectElement).selectedIndex === 4
      ? "crossing"
      : ((el("mapSelect") as HTMLSelectElement).value as WorldId),
  );
  g = newMatch(
    blocks,
    (el("side") as HTMLSelectElement).selectedIndex,
    (el("level") as HTMLSelectElement).selectedIndex,
    (el("mode") as HTMLSelectElement).selectedIndex,
    (el("lesson") as HTMLSelectElement).value as Lesson,
    { baseBuilding: true },
  );
  mapRevision = g.revision;
  refreshMatchMap();
  selected = [g.player * 2];
  reports = reportBook();
  restoreFog();
  fogTime = -1;
  nextMini = 0;
  el("cards").replaceChildren();
  homeView(g.player);
  dirty = true;
}
function resume() {
  if (lost) return;
  frames = 0;
  stamp = performance.now();
  last = performance.now();
  if (!muted) enable();
  menu.hidden = true;
  paused = false;
}
function choose(s: Squad) {
  turning = -1;
  antiTankUnit = -1;
  targeting = false;
  if (g.armorCourse?.step === 0 && s.id === g.armorCourse.unit)
    g.armorCourse.step = 1;
  if (g.supplyCourse?.step === 3 && s.id === g.supplyCourse.unit)
    g.supplyCourse.step = 4;
  if (g.recoveryCourse?.step === 0 && s.id === g.recoveryCourse.infantry)
    g.recoveryCourse.step = 1;
  if (g.recoveryCourse?.step === 4 && s.id === g.recoveryCourse.armor)
    g.recoveryCourse.step = 5;
  if (g.transportCourse?.step === 0 && s.id === g.transportCourse.infantry)
    g.transportCourse.step = 1;
  if (
    g.tutorial === 0 &&
    !g.armorCourse &&
    !g.supplyCourse &&
    !g.transportCourse &&
    !g.recoveryCourse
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
let fogGeneration = 0,
  fogTime = -1,
  nextMini = 0,
  miniBlocks: typeof blocks | undefined;
function update() {
  const own = g.side(g.player);
  if (g.time >= fogTime) {
    if (refreshFog(own, blocks, g.revision)) {
      fogGeneration++;
      fogMap.needsUpdate = true;
    }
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
      (group ? "Назначить группу " : "Выбрать группу ") + (index + 1);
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
      selected,
      g.revision,
      fogGeneration,
    );
    nextMini = g.time + 0.1;
    miniBlocks = blocks;
  }
  const names = g.armies.map((a) => (a === 1 ? "ГЕР" : armyNames[a]));
  if (g.annihilation)
    markup(
      el("score"),
      "<span>" +
        names[g.player] +
        "　" +
        own.length +
        "</span><small>" +
        "ОТРЯДЫ" +
        "</small><span>" +
        names[1 - g.player] +
        "　" +
        "видно " +
        contacts.length +
        "</span>",
    );
  else if (!g.supply)
    markup(
      el("score"),
      `<span>${names[g.player]}　${Math.ceil(g.score[g.player])}</span><small>${worldOf(blocks).river ? "МОСТ" : "УЗЕЛ"}　${g.zone == 0 ? "◇" : names[g.zone > 0 ? 0 : 1] + " " + Math.round(Math.abs(g.zone) * 100) + "%"}</small><span>${Math.ceil(g.score[1 - g.player])}　${names[1 - g.player]}</span>`,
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
      const faults = [
        v.tracks ? "Ходовая" : "",
        v.engine ? "Мотор" : "",
        v.gun ? "Орудие" : "",
      ].filter(Boolean);
      b.title = faults.length
        ? "Повреждения: " + faults.join(", ") + ". Требуется ремонт."
        : "";
      markup(
        b,
        label(s) +
          (v.passenger != null ? " + " + label(g.squads[v.passenger]) : "") +
          (s.marchContact ? " · Бой" : "") +
          " · " +
          Math.ceil(s.men[0].hp) +
          "%" +
          (v.repair ? " · Ремонт" : v.traffic ? " · Уступает" : "") +
          '<i style="background:linear-gradient(90deg,#91caa2 ' +
          s.men[0].hp +
          '%,#454b47 0)"></i>' +
          (faults.length
            ? '<small class="spirit faults">' + faults.join(" · ") + "</small>"
            : ""),
      );
      continue;
    }
    markup(
      b,
      label(s) +
        (s.marchContact ? " · Бой" : "") +
        "　" +
        alive(s).length +
        "/" +
        s.men.length +
        "　" +
        (s.house != null
          ? s.inside
            ? "В доме"
            : "К дому"
          : s.boarding != null
            ? "Посадка"
            : s.atGun
              ? atGunLabel(g, s)
              : s.engineer
                ? engineerLabel(g, s)
                : s.mortar
                  ? mortarLabel(g, s)
                  : s.stress > 0.5
                    ? "Подавлен"
                    : s.mg
                      ? alive(s).length < 2
                        ? "Один"
                        : s.retrieval && s.setup < liftTime
                          ? "Подбор"
                          : s.beltTime > 0
                            ? "Лента " + Math.ceil(s.beltTime)
                            : gunReady(s)
                              ? "Готов"
                              : s.setup > 0
                                ? "Установка"
                                : "Перенос"
                      : s.bounding
                        ? "Рывок"
                        : s.morale < 0.38
                          ? "Дух низок"
                          : safe
                            ? heavy
                              ? "Тяж. " +
                                heavy +
                                (safe > heavy ? " + " + (safe - heavy) : "")
                              : "Лёгк. " + safe
                            : alive(s).some((m) => m.fatigue > 0.6)
                              ? "Усталость"
                              : "Стрелки") +
        '<i style="background:linear-gradient(90deg,#91caa2 ' +
        alive(s).reduce((a, m) => a + m.hp, 0) / s.men.length +
        '%,#454b47 0)"></i>' +
        '<small class="spirit">' +
        "Дух " +
        Math.round(s.morale * 100) +
        "%　" +
        "Опыт " +
        s.xp +
        (rank(s) ? " · " + ["", "I", "II"][rank(s)] : "") +
        "</small>",
    );
  }
  for (let b of [...el("cards").children])
    if (!own.some((s) => "s" + s.id == b.id)) b.remove();
  revealSelection(el("cards"), selected);
  const t = selected.length === 1 ? g.squads[selected[0]] : undefined;
  if (
    paused ||
    !t?.engineer ||
    t.id !== engineerUnit ||
    group ||
    aiming ||
    targeting ||
    turning >= 0 ||
    antiTankUnit >= 0
  )
    engineerUnit = -1;
  if (
    basePlacement &&
    (paused ||
      basePlacement.game !== g ||
      t?.id !== basePlacement.unit ||
      group ||
      aiming ||
      targeting ||
      turning >= 0 ||
      antiTankUnit >= 0 ||
      engineerUnit >= 0)
  )
    basePlacement = undefined;
  el("baseBuild").hidden = !g.base || !t?.engineer;
  el("engineerTools").hidden = !t?.engineer;
  renderEngineerPanel(g, t, paused);
  if (
    fieldAction &&
    (paused || fieldAction.game !== g || t?.id !== fieldAction.unit)
  )
    fieldAction = undefined;
  engineeringVisual(g, screen);
  el("maneuvers").classList.toggle("engineer", !!t?.engineer);
  el("bags").hidden =
    !t?.engineer ||
    t.boarding != null ||
    t.house != null ||
    t.engineer.job?.kind === "repair";
  el("fieldRepair").hidden =
    !t?.engineer ||
    t.boarding != null ||
    t.house != null ||
    t.engineer.job?.kind === "sandbags";
  el("bags").textContent =
    t?.engineer?.job?.kind === "sandbags"
      ? "Отменить мешки"
      : engineerUnit >= 0 && engineerAction === "sandbags"
        ? "Отмена"
        : "Мешки · 20 Р";
  el("fieldRepair").textContent =
    t?.engineer?.job?.kind === "repair"
      ? "Прервать ремонт"
      : engineerUnit >= 0 && engineerAction === "repair"
        ? "Отмена"
        : "Ремонт техники";
  el("bags").title =
    "Мешки с песком: 20 резервов, до 6 м, 6 укреплений за бой. При отмене резервы возвращаются.";
  el("fieldRepair").title =
    "Только инженеры чинят технику: два бойца до 6 м, 12 топлива за начало. Вне снабжения тоже можно; Стоп прекращает ремонт.";
  el("bags").classList.toggle(
    "active",
    t?.engineer?.job?.kind === "sandbags" ||
      (engineerUnit >= 0 && engineerAction === "sandbags"),
  );
  el("fieldRepair").classList.toggle(
    "active",
    t?.engineer?.job?.kind === "repair" ||
      (engineerUnit >= 0 && engineerAction === "repair"),
  );
  const turn = el("turn");
  turn.classList.toggle("hull", !!t?.vehicle);
  turn.hidden =
    !t?.vehicle &&
    ((!t?.mg && !t?.atGun) ||
      alive(t).length < 2 ||
      t.boarding != null ||
      (t.house != null && !t.inside));
  if (turn.hidden || t?.id !== turning) turning = -1;
  if (!turn.hidden)
    turn.textContent =
      turning >= 0 ? "Отмена" : t?.vehicle ? "Корпус" : "Сектор";
  turn.classList.toggle("active", turning >= 0 || t?.vehicle?.facing != null);
  displaySector(
    turn.hidden ? undefined : t,
    blocks,
    g.revision,
    viewportWidth,
    viewportHeight,
  );
  const antiTank = el("antiTank");
  antiTank.hidden = !t || !canUseAntiTank(g, t);
  if (antiTank.hidden || t?.id !== antiTankUnit) antiTankUnit = -1;
  if (!antiTank.hidden && t) {
    const weapon = antiTankWeapons[armyOf(t)];
    const remaining = Math.ceil((t.nextAntiTank ?? 0) - g.time);
    const label =
      antiTankUnit >= 0
        ? "Отмена"
        : remaining > 0
          ? `ПТ · ${remaining} с`
          : "ПТ";
    if (antiTank.textContent !== label) antiTank.textContent = label;
    antiTank.title = weapon + (g.supply ? ` · ${antiTankAmmo} боеп.` : "");
    antiTank.setAttribute(
      "aria-label",
      antiTankUnit >= 0 ? "Отменить противотанковый приказ" : antiTank.title,
    );
  }
  antiTank.classList.toggle("active", antiTankUnit >= 0);
  const stance = el("stance");
  const house = el("house");
  house.hidden =
    !t ||
    !!t.mortar ||
    !!t.atGun ||
    !!t.engineer?.job ||
    !!t.vehicle ||
    t.boarding != null ||
    (!t.inside && t.house == null && !nearestHouse(g, t));
  if (!house.hidden && t)
    house.textContent = t.inside
      ? "Выйти"
      : t.house != null
        ? "Отмена"
        : "Занять дом";
  stance.hidden =
    t?.house != null ||
    !t ||
    !!t.vehicle ||
    !!t.mortar ||
    !!t.atGun ||
    !!t.engineer?.job ||
    t.boarding != null;
  if (!stance.hidden && t) {
    stance.textContent = [
      "Поза · авто",
      "С колена",
      "Лёжа " +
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
      ? "Вместе"
      : t.byRush
        ? "Отменить"
        : "Перебежки";
    bound.classList.toggle("active", t.byRush || t.bounding);
  }
  const boarding =
    t?.vehicle?.kind === "carrier" ||
    (t &&
      !t.mortar &&
      !t.atGun &&
      !t.vehicle &&
      own.some(
        (u) => u.vehicle?.kind === "carrier" && u.vehicle.passenger == null,
      ));
  el("bomb").hidden =
    t?.house != null ||
    (!t?.vehicle && !t?.mortar && !boarding) ||
    (!!t?.vehicle &&
      t.vehicle.kind !== "carrier" &&
      automaticWeapon(armyOf(t), t.vehicle.kind));
  const labelAction = t?.mortar
    ? "Навесной огонь"
    : boarding
      ? t?.vehicle?.passenger != null
        ? "Высадить"
        : t?.boarding != null
          ? "Отмена"
          : "Посадка"
      : "По цели";
  if (el("bomb").textContent !== labelAction)
    el("bomb").textContent = labelAction;
  el("bomb").classList.toggle("ride", !!boarding && !t?.vehicle);
  el("bomb").classList.toggle(
    "active",
    aiming || !!t?.vehicle?.aim || !!t?.mortar?.aim,
  );
  el("bomb").title = t?.mortar
    ? `${mortarRules.minimum}–${mortarRules.range} м · ${mortarRules.ammo} боеп. за мину · только видимая область`
    : "";
  el("repair").hidden = true;
  el("reverse").hidden = !t?.vehicle;
  const repair = el("repair"),
    repairing = !!t?.vehicle?.repair;
  repair.classList.toggle("active", repairing);
  if (t?.vehicle) {
    const reason =
      g.supply && !repairing ? check(g, g.player, "repair", t) : "";
    const price = g.supply ? costs.repair.fuel + " топлива" : "Без затрат";
    const detail = repairing
      ? "ремонт"
      : reason === "Нужна база или связанный сектор"
        ? "К базе"
        : reason === "Ремонт не требуется"
          ? "Не нужен"
          : reason === "Не хватает топлива"
            ? "Нет топлива"
            : reason
              ? "Недоступен"
              : price;
    const help = repairing
      ? "Прервать ремонт" + (g.supply ? ". Топливо не возвращается" : "")
      : "Ремонт · " +
        price +
        ". " +
        (reason || "Машина остановится до завершения ремонта");
    markup(
      repair,
      (repairing ? "Прервать" : "Ремонт") + "<small>" + detail + "</small>",
    );
    repair.title = help;
    repair.setAttribute("aria-label", help);
    repair.dataset.unavailable = String(!!reason);
  }
  el("reverse").classList.toggle("active", reverse && !!t?.vehicle);
  el("hint").hidden =
    !!g.supply || paused || g.time > 5 || viewportHeight < 450 || !!t?.vehicle;
  el("hint").textContent =
    "Касание — приказ · Удерживайте для проверки укрытия";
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
  if (groupKeys.some((button) => !button.hidden)) {
    const r = el("squadsBar").getBoundingClientRect();
    reservePanel(pt(r.x + r.width / 2, r.y + r.height / 2), r.width, r.height);
  }
  if (g.shells.some((f) => f.kind === "barrage")) {
    // Controls can move when the selected unit or viewport changes. Read
    // their current boxes only while a warning needs space on screen.
    for (const id of [
      "score",
      "pause",
      "openHQ",
      "actions",
      "maneuvers",
      "cards",
      "mini",
    ]) {
      const r = el(id).getBoundingClientRect();
      if (r.width && r.height)
        reservePanel(
          pt(r.x + r.width / 2, r.y + r.height / 2),
          r.width,
          r.height,
        );
    }
  }
  for (const team of [0, 1]) {
    const f = g.shells.find(
      (shell) => shell.kind === "barrage" && shell.team === team,
    );
    if (f) {
      const p = screen(f.from, 0.6);
      warningMarker(team, pt(p.x, p.z - 32));
    }
  }
  for (const s of shown)
    if (s.vehicle) {
      const c = center(s);
      reserveHull(screen(c, 1.2), Math.min(160, (viewportHeight * 3.1) / zoom));
    }
  const selectedUnit =
    selected.length === 1 ? g.squads[selected[0]] : undefined;
  const pending =
    selectedUnit?.team === g.player
      ? routeDisplay(selectedUnit)?.pending
      : undefined;
  const destination = pending && screen(pending.goal);
  const showDestination =
    destination &&
    destination.x >= 65 &&
    destination.x <= viewportWidth - 65 &&
    destination.z >= 65 &&
    destination.z <= viewportHeight - 80;
  const antiTankSquad = antiTankUnit >= 0 ? g.squads[antiTankUnit] : undefined;
  const canAimAntiTank = antiTankSquad && !antiTankStatus(g, antiTankSquad);
  markup(
    el("tags"),
    (warningBadges.size
      ? [...shown].sort((a, b) => Number(!!b.vehicle) - Number(!!a.vehicle))
      : shown
    )
      .map((s) => {
        const p = unitMarker(
          s.id,
          screen(center(s), s.inside ? 6.5 : s.vehicle ? 3.3 : 2.25),
          !!s.vehicle,
        );
        if (!p) return "";
        const antiTankTarget =
          canAimAntiTank && s.vehicle && antiTankShooter(g, antiTankSquad, s);
        return `<div class="tag ${s.team != g.player ? "enemy" : selected.includes(s.id) ? "sel" : ""}${antiTankTarget ? " antiTankTarget" : ""}" style="left:${p.x}px;top:${p.z + 13}px">${label(s)}　${s.vehicle ? Math.ceil(s.men[0].hp) + "%" : alive(s).length}</div>`;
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
          return `<div class="memory ${r.vehicle ? "armoured" : ""}" aria-label="Последняя позиция" style="left:${Math.round(p.x)}px;top:${Math.round(p.z)}px;opacity:${fade.toFixed(1)}"><b>?</b></div>`;
        })
        .join("") +
      (pending && showDestination
        ? `<div class="tag pendingOrder" style="left:${destination.x}px;top:${destination.z}px">${pending.caption}</div>`
        : mark && !pending
          ? '<div class="tag" style="left:' +
            screen(mark).x +
            "px;top:" +
            screen(mark).z +
            'px">⌖</div>'
          : ""),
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
  if (!plan) return "Здесь нельзя построиться";
  const hard = plan.filter((p) => p.quality >= 0.5).length,
    light = plan.filter((p) => p.quality > 0 && p.quality < 0.5).length;
  return (
    (enemies.length ? "От врага" : "С фронта") +
    " · Тяж. " +
    hard +
    " · Лёгк. " +
    light +
    " · Открыто " +
    (plan.length - hard - light)
  );
}
let reverse = false,
  aiming = false,
  notice = "",
  until = 0;
function chooseEngineering(action: "sandbags" | "repair") {
  fieldAction = undefined;
  const s = g.squads[selected[0]];
  if (paused || selected.length !== 1 || !s?.engineer) return;
  if (s.engineer.job) {
    cancelEngineering(g, s);
    engineerUnit = -1;
    return;
  }
  if (engineerUnit === s.id && engineerAction === action) {
    engineerUnit = -1;
    return;
  }
  targeting = aiming = reverse = false;
  turning = antiTankUnit = -1;
  placing = undefined;
  engineeringToken = {};
  engineerAction = action;
  engineerUnit = s.id;
  until = 0;
}
el("bags").onclick = () => chooseEngineering("sandbags");
el("fieldRepair").onclick = () => chooseEngineering("repair");
el("turn").onclick = () => {
  if (paused) return;
  antiTankUnit = -1;
  targeting = aiming = reverse = false;
  turning = turning < 0 ? selected[0] : -1;
  until = 0;
};
function targetBattery() {
  turning = -1;
  antiTankUnit = -1;
  targeting = true;
  aiming = reverse = false;
}
el("antiTank").onclick = () => {
  const unit = selected.length === 1 ? g.squads[selected[0]] : undefined;
  if (paused || !unit) return;
  if (antiTankUnit === unit.id) {
    antiTankUnit = -1;
    return;
  }
  turning = -1;
  targeting = aiming = reverse = false;
  placing = undefined;
  const status = antiTankStatus(g, unit);
  if (status) {
    notice = status;
    until = g.time + 2.5;
    return;
  }
  antiTankUnit = unit.id;
  until = 0;
};
el("bomb").onclick = () => {
  turning = -1;
  antiTankUnit = -1;
  targeting = false;
  const unit = g.squads[selected[0]];
  if (!unit || paused) return;
  if (unit.mortar) {
    aiming = !aiming;
    reverse = false;
    return;
  }
  if (unit.vehicle?.kind === "scout" && automaticWeapon(armyOf(unit), "scout"))
    return;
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
      notice = "Посадка отменена";
    } else if (car.vehicle!.passenger != null) {
      const id = car.vehicle!.passenger!;
      notice = drop(g, car);
      if (!notice) {
        selected = [id];
        notice = "Отряд высажен";
      }
    } else {
      const infantry = unit.vehicle
        ? near.find(
            (u) =>
              !u.vehicle && !u.atGun && u.boarding == null && u.house == null,
          )
        : unit;
      notice = infantry
        ? pickup(g, car, infantry) || "К машине · " + label(infantry)
        : "Нет свободного отряда";
    }
    until = g.time + 2.5;
    return;
  }
  aiming = !aiming;
  reverse = false;
};
el("repair").onclick = () => {
  turning = -1;
  antiTankUnit = -1;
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
  s.marchContact = undefined;
  cancelYield(s);
  s.vehicle.facing = undefined;
  s.vehicle.coverMove = undefined;
  s.vehicle.aim = undefined;
  s.vehicle.repair = !s.vehicle.repair;
  s.men[0].route = [];
  reverse = aiming = false;
};
el("reverse").onclick = () => {
  turning = -1;
  antiTankUnit = -1;
  targeting = false;
  aiming = false;
  reverse = !reverse;
};
function unitAt(x: number, y: number, enemyVehicleOnly = false) {
  const candidates = enemyVehicleOnly
    ? shown.filter((s) => s.team !== g.player && s.vehicle)
    : shown;
  return (
    candidates.find((s) => {
      let b = badges.get(s.id);
      return (
        b && Math.abs(b.x - x) < (s.vehicle ? 43 : 25) && Math.abs(b.z - y) < 17
      );
    }) ??
    candidates.find((s) =>
      [
        screen(center(s), s.vehicle ? 3.6 : 2.6),
        ...alive(s).map((m) => screen(m, 1)),
      ].some((p) => dist(pt(x, y), p) < 22),
    )
  );
}
function beginBasePlacement(kind: FacilityKind) {
  fieldAction = undefined;
  const current = selected.length === 1 ? g.squads[selected[0]] : undefined;
  const worker =
    current?.engineer &&
    !current.engineer.job &&
    !current.engineer.work &&
    current.engineer.building == null
      ? current
      : g
          .side(g.player)
          .find(
            (s) =>
              s.engineer &&
              !s.engineer.job &&
              !s.engineer.work &&
              s.engineer.building == null,
          );
  if (!worker) {
    notice = "Нужны свободные инженеры. Их можно заказать в штабе.";
    until = g.time + 4;
    document.getElementById("why")!.textContent = notice;
    return;
  }
  selected = [worker.id];
  basePlacement = { kind, unit: worker.id, game: g };
  engineerUnit = -1;
  turning = -1;
  antiTankUnit = -1;
  targeting = aiming = reverse = group = false;
  el("hq").hidden = true;
  const c = findBuildingSite(g, g.player, kind) ?? center(worker);
  focus.set(c.x, 0, c.z);
  adjust(0, 38 / zoom);
  settleCamera();
  notice =
    "Площадка сбоку у базы · до 26 м · Удерживайте для контура · Стоп — отмена.";
  until = g.time + 3600;
  const placement = basePlacement;
  const initialView = [focus.x, focus.z, yaw, zoom].join();
  requestAnimationFrame(() => {
    if (
      paused ||
      basePlacement !== placement ||
      constructionGesture ||
      [focus.x, focus.z, yaw, zoom].join() !== initialView
    )
      return;
    update();
    el("hint").hidden = false;
    el("hint").classList.add("direction");
    el("hint").textContent = notice;
    frameBaseSite(c, facilitySpecs[kind], screen);
  });
}
el("baseBuild").onclick = () => openFactory(g, "barracks");
setupEngineerPanel(
  (action) => {
    const worker = selected.length === 1 ? g.squads[selected[0]] : undefined;
    if (paused || !worker?.engineer) return;
    let result: string | undefined;
    if (action === "sweeper" || action === "flamer")
      result = upgradeEngineer(g, worker, action);
    else if (action === "detonate") result = detonate(g, g.player);
    else {
      fieldAction = { game: g, unit: worker.id, action };
      basePlacement = undefined;
      engineerUnit = -1;
      turning = antiTankUnit = -1;
      targeting = aiming = reverse = group = false;
      notice =
        action in fieldSpecs
          ? "Удерживайте для выбора по контуру · Касание — приказ · Стоп — отмена."
          : "Укажите цель на карте. Стоп — отмена.";
      until = g.time + 3600;
    }
    if (result != null) {
      notice = result || "Выполнено";
      until = g.time + 4;
    }
    el("engineerPanel").hidden = true;
  },
  () => el("stop").click(),
);
el("engineerTools").onclick = () => {
  until = 0;
  fieldAction = undefined;
  basePlacement = undefined;
  engineerUnit = -1;
  turning = antiTankUnit = -1;
  targeting = aiming = reverse = group = false;
  el("engineerPanel").hidden = !el("engineerPanel").hidden;
  renderEngineerPanel(
    g,
    selected.length === 1 ? g.squads[selected[0]] : undefined,
    paused,
  );
};
function tapTerrain(x: number, y: number) {
  if (!paused && fieldAction) {
    const s = g.squads[fieldAction.unit],
      k = fieldAction.action,
      p = ground(x, y);
    let error = "";
    if (k in fieldSpecs)
      error = startFieldWork(
        g,
        s,
        k as import("./fieldEngineering").FieldKind,
        p,
      );
    else if (["smoke", "volley", "aid"].includes(k)) {
      const u = g.squads
        .filter((u) => alive(u).length)
        .sort((a, b) => dist(center(a), p) - dist(center(b), p))[0];
      error = engineerSpecial(
        g,
        s,
        k as "smoke" | "volley" | "aid",
        p,
        u && dist(center(u), p) < 5 ? u.id : undefined,
      );
    } else if (k === "disarm") {
      const d = g.fieldEngineering?.devices
        .filter((d) => d.active && d.revealed & (1 << g.player))
        .sort((a, b) => dist(a, p) - dist(b, p))[0];
      error =
        d && dist(d, p) < 4
          ? startFieldTarget(g, s, "disarm", d.id)
          : "Укажите обнаруженную мину";
    } else if (k === "salvage" || k === "recrew") {
      const u = g.squads
        .filter((u) => !alive(u).length)
        .sort((a, b) => dist(a.men[0], p) - dist(b.men[0], p))[0];
      error =
        u && dist(u.men[0], p) < 6
          ? startFieldTarget(g, s, k, u.id)
          : "Укажите брошенный объект";
    } else {
      const b = blocks
        .map((b, i) => ({ b, i }))
        .filter((o) => o.b.hp > 0)
        .sort((a, b) => dist(a.b, p) - dist(b.b, p))[0];
      error =
        !b || dist(b.b, p) > 6
          ? "Укажите здание или ограду"
          : k.startsWith("upgrade:")
            ? upgradeFieldBuilding(
                g,
                g.player,
                b.i,
                k.slice(8) as "mg" | "medical" | "reinforce",
              )
            : startFieldTarget(g, s, k as "cut" | "repairBuilding", b.i);
    }
    notice = error || "Инженеры выполняют приказ";
    until = g.time + 5;
    if (!error) fieldAction = undefined;
    return;
  }

  if (!paused && basePlacement) {
    const p = ground(x, y);
    const error = startBuilding(
      g,
      g.squads[basePlacement.unit],
      basePlacement.kind,
      p,
    );
    notice =
      error ||
      "Стройка началась. Стоп — приостановить; продолжение и отмена — в здании.";
    if (!error) basePlacement = undefined;
    until = g.time + (error ? 20 : 4);
    return;
  }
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
  if (engineerUnit >= 0) {
    const worker = g.squads[engineerUnit];
    engineerUnit = -1;
    if (engineerAction === "sandbags")
      notice =
        startSandbags(g, worker, ground(x, y)) || "Мешки: работа началась";
    else {
      const target = unitAt(x, y);
      notice = target
        ? startEngineeringRepair(g, worker, g.squads[target.id])
        : "Выберите свою повреждённую машину";
    }
    until = g.time + 3;
    return;
  }
  if (turning >= 0) {
    const unit = g.squads[turning];
    turning = -1;
    antiTankUnit = -1;
    if (unit.vehicle) {
      if (faceHull(unit, ground(x, y))) {
        courseCommand(g, unit.id, "hull", ground(x, y));
        mark = undefined;
        notice = "Разворот корпуса";
      } else notice = "Укажите точку дальше от машины";
      until = g.time + 1.5;
      return;
    }
    if (unit.atGun ? faceGun(unit, ground(x, y)) : face(unit, ground(x, y))) {
      unit.marchContact = undefined;
      resetBounds(unit);
      for (const m of alive(unit)) m.route = [];
      unit.goal = center(unit);
      unit.target = -1;
      mark = undefined;
    } else {
      notice = !unit.inside
        ? "Укажите точку дальше от расчёта"
        : "Выберите направление перед окном";
      until = g.time + 2;
    }
    return;
  }
  if (targeting) {
    const p = ground(x, y);
    turning = -1;
    antiTankUnit = -1;
    targeting = false;
    notice =
      request(g, g.player, "barrage", undefined, pt(p.x, p.z)) ||
      "Батарея открывает огонь";
    until = g.time + 2;
    return;
  }
  if (
    aiming &&
    selected.length === 1 &&
    (g.squads[selected[0]].vehicle || g.squads[selected[0]].mortar)
  ) {
    const tank = g.squads[selected[0]];
    aiming = false;
    if (tank.mortar) {
      notice =
        aimMortar(g, tank, ground(x, y)) ||
        "Миномёт: огонь по области · Стоп для прекращения";
      mark = tank.mortar.aim;
      until = g.time + 3;
      return;
    }
    if (bombard(tank, ground(x, y), blocks)) {
      mark = tank.vehicle!.aim;
      courseCommand(g, tank.id, "fire", ground(x, y));
    } else {
      notice = "Цель вне допустимой дальности";
      until = g.time + 2;
    }
    return;
  }
  const s = unitAt(x, y, antiTankUnit >= 0);
  if (antiTankUnit >= 0) {
    const unit = g.squads[antiTankUnit];
    const target = s && g.squads[s.id];
    const error = useAntiTank(g, unit, target);
    if (!error) antiTankUnit = -1;
    notice =
      error ||
      `${antiTankWeapons[armyOf(unit)]} · ${target?.vehicle?.engine ? "двигатель повреждён" : "машина поражена"}`;
    until = g.time + 2.5;
    return;
  }
  if (s?.team === g.player) {
    choose(s);
    return;
  }
  let p = ground(x, y);
  if (Math.max(Math.abs(p.x), Math.abs(p.z)) > worldOf(blocks).bound) return;
  if (!s && g.base && !group) {
    const f = g.base.facilities.find(
      (f) =>
        f.team === g.player &&
        facilityAlive(g, f) &&
        inside(p, blocks[f.block], 1.2),
    );
    if (f) {
      openFactory(g, f.kind);
      return;
    }
  }
  if (!s && selected.length === 1) {
    const u = g.squads[selected[0]],
      h = blocks.find((b) => b.kind === "house" && b.hp > 0 && inside(p, b));
    if (h && !u.vehicle && u.house == null) {
      notice = occupy(g, u, h) || "К боковому входу";
      mark = u.goal;
      until = g.time + 2;
      return;
    }
  }
  const squadGroup = selected.map((id) => g.squads[id]);
  if (
    !s &&
    g.tutorial < 0 &&
    squadGroup.length > 1 &&
    squadGroup.some((u) => u.vehicle)
  ) {
    mark = pt(p.x, p.z);
    const blocked = moveMixed(squadGroup, mark, blocks, g.squads);
    reverse = aiming = false;
    if (blocked) {
      notice = "Машинам тесно. Выберите другую точку";
      until = g.time + 2.5;
    } else until = 0;
    return;
  }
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
      if (squad.atGun) {
        notice =
          targetGun(g, squad, g.squads[s.id]) || "ПТ-пушка: приоритетная цель";
        until = g.time + 2;
        continue;
      }
      cancelEngineering(g, squad);
      if (squad.mortar) {
        notice = aimMortar(g, squad, center(s)) || "Миномёт: огонь по области";
        until = g.time + 2;
        continue;
      }
      squad.marchContact = undefined;
      if (squad.vehicle) {
        cancelYield(squad);
        squad.vehicle.repair = false;
        squad.vehicle.facing = undefined;
        squad.vehicle.coverMove = undefined;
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
          ? spec(armyOf(squad), squad.vehicle.kind).range - 0.5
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
        !g.transportCourse &&
        !g.recoveryCourse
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
let constructionPoint: Point | undefined,
  constructionTracking = false;
let constructionGesture: ReturnType<typeof constructionContext>;
let engineeringToken = {};
function constructionContext() {
  if (paused || selected.length !== 1) return;
  const s = g.squads[selected[0]];
  if (!s?.engineer) return;
  if (basePlacement?.game === g && basePlacement.unit === s.id)
    return {
      s,
      token: basePlacement,
      kind: { base: basePlacement.kind } as ConstructionKind,
    };
  if (
    fieldAction?.game === g &&
    fieldAction.unit === s.id &&
    fieldAction.action in fieldSpecs
  )
    return {
      s,
      token: fieldAction,
      kind: {
        field: fieldAction.action as import("./fieldEngineering").FieldKind,
      } as ConstructionKind,
    };
  if (engineerUnit === s.id && engineerAction === "sandbags")
    return {
      s,
      token: engineeringToken,
      kind: { sandbags: true } as ConstructionKind,
    };
}
let constructionCache: ReturnType<typeof constructionPlan> | undefined;
let constructionCheckedAt = -Infinity;
let constructionCheckedToken: object | undefined;
function showConstruction() {
  const context = constructionContext();
  if (!context || context.token !== constructionGesture?.token)
    constructionPoint = undefined;
  if (!constructionPoint || !context) constructionCache = undefined;
  else if (
    !constructionCache ||
    constructionCheckedToken !== context.token ||
    constructionCache.x !== constructionPoint.x ||
    constructionCache.z !== constructionPoint.z ||
    g.time - constructionCheckedAt >= 0.25 ||
    g.time < constructionCheckedAt
  ) {
    constructionCache = constructionPlan(
      g,
      context.s,
      context.kind,
      constructionPoint,
    );
    constructionCheckedAt = g.time;
    constructionCheckedToken = context.token;
  }
  return constructionPreview(constructionCache, screen);
}
controls(
  (x, y) => {
    if (
      constructionGesture &&
      constructionContext()?.token !== constructionGesture.token
    )
      return;
    tapTerrain(x, y);
  },
  (x, y) => {
    const context = constructionContext();
    if (constructionGesture && context?.token !== constructionGesture.token)
      return false;
    if (context) {
      constructionGesture = context;
      const p = ground(x, y);
      constructionPoint = pt(p.x, p.z);
      return constructionTracking;
    }

    if (placing) {
      if (
        paused ||
        !sameSelection(placing.squads) ||
        targeting ||
        engineerUnit >= 0 ||
        !!basePlacement ||
        !!fieldAction ||
        antiTankUnit >= 0 ||
        turning >= 0
      )
        return false;
      const p = ground(x, y);
      placing.p = pt(p.x, p.z);
      return true;
    }
    if (
      paused ||
      selected.length !== 1 ||
      (!g.squads[selected[0]]?.vehicle &&
        !g.squads[selected[0]]?.mortar &&
        !g.squads[selected[0]]?.atGun) ||
      (!aiming && turning !== selected[0])
    )
      return false;
    const p = ground(x, y);
    aimPoint = pt(p.x, p.z);
    return true;
  },
  () => {
    constructionPoint = undefined;
    constructionTracking = false;
    constructionGesture = undefined;
    aimPoint = undefined;
    placing = undefined;
  },
  (x, y) => {
    const context = constructionContext();
    if (constructionGesture && context?.token !== constructionGesture.token)
      return false;
    if (context) {
      constructionTracking = true;
      const p = ground(x, y);
      constructionPoint = pt(p.x, p.z);
      return true;
    }
    const squads = selected.map((id) => g.squads[id]);
    if (
      paused ||
      g.tutorial >= 0 ||
      targeting ||
      engineerUnit >= 0 ||
      !!basePlacement ||
      !!fieldAction ||
      antiTankUnit >= 0 ||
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
  engineerUnit = -1;
  turning = -1;
  antiTankUnit = -1;
  const t = g.squads[selected[0]];
  if (paused || !t || t.vehicle || selected.length !== 1) return;
  if (t.house != null) {
    leave(t, blocks);
    return;
  }
  const h = nearestHouse(g, t);
  if (!h) return;
  notice = occupy(g, t, h) || "К боковому входу";
  until = g.time + 2;
  mark = t.goal;
};
el("bounds").onclick = () => {
  const t = g.squads[selected[0]];
  if (paused || !t || t.vehicle || selected.length !== 1) return;
  turning = -1;
  antiTankUnit = -1;
  targeting = false;
  if (t.bounding) {
    resetBounds(t);
    return;
  }
  t.byRush = !t.byRush;
  if (t.marchContact) {
    t.marchContact.rush = t.byRush;
    t.marchContact.bounds = t.byRush;
  }
  if (!t.byRush) until = 0;
  if (t.byRush && g.tutorial < 0) {
    notice = "Укажите цель перебежек";
    until = g.time + 2;
  }
};
el("stance").onclick = () => {
  engineerUnit = -1;
  turning = -1;
  antiTankUnit = -1;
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
    notice = "Группа " + (i + 1) + " сохранена";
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
  antiTankUnit = -1;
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
  antiTankUnit = -1;
  targeting = false;
  if (!paused) {
    group = !group;
    reverse = aiming = false;
    notice = "Выберите отряды и номер · ↻ заменить";
    until = group ? g.time + 4 : 0;
    el("group").classList.toggle("active", group);
  }
};
el("stop").onclick = () => {
  if (fieldAction) {
    fieldAction = undefined;
    until = 0;
    return;
  }
  if (basePlacement) {
    basePlacement = undefined;
    until = 0;
    return;
  }
  if (placing) {
    placing = undefined;
    return;
  }
  if (
    targeting ||
    aiming ||
    turning >= 0 ||
    antiTankUnit >= 0 ||
    engineerUnit >= 0
  ) {
    engineerUnit = -1;
    aiming = false;
    turning = -1;
    antiTankUnit = -1;
    targeting = false;
    return;
  }
  if (!paused)
    for (let i of selected) {
      mark = undefined;
      if (!g.squads[i].inside) leave(g.squads[i], blocks);
      if (g.squads[i].retrieval) pack(g.squads[i]);
      packMortar(g.squads[i]);
      cancelEngineering(g, g.squads[i]);
      if (g.squads[i].atGun) g.squads[i].atGun!.setup = 0;
      g.squads[i].marchContact = undefined;
      resetBounds(g.squads[i]);
      g.squads[i].boarding = undefined;
      g.squads[i].target = -1;
      aiming = reverse = false;
      const v = g.squads[i].vehicle;
      if (v) {
        cancelYield(g.squads[i]);
        v.facing = undefined;
        v.coverMove = undefined;
        v.aim = undefined;
        v.repair = false;
      }
      alive(g.squads[i]).forEach((m) => (m.route = []));
    }
};
el("back").onclick = () => {
  if (paused) return;
  turning = -1;
  antiTankUnit = -1;
  targeting = aiming = reverse = false;
  placing = undefined;
  until = 0;
  const squads = selected.map((id) => g.squads[id]);
  const z = (g.player ? -1 : 1) * (worldOf(blocks).base - 5);
  if (g.tutorial < 0 && squads.length > 1 && squads.some((s) => s.vehicle)) {
    mark = pt(0, z);
    if (moveMixed(squads, mark, blocks, g.squads, true)) {
      notice = "Часть техники ждёт свободного места";
      until = g.time + 2.5;
    }
    return;
  }
  for (const squad of squads) {
    order(squad, pt((squad.id % 2) * 4, z), blocks);
    squad.forceMarch = true;
  }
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
  fogMap.needsUpdate = true;
  fogTime = -1;
  scale();
});
onresize = scale;
scale();
show();
if (!muted) prepareAudio();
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
  if (id?.startsWith("buy-")) next?.scrollIntoView({ block: "center" });
}
function practice() {
  const target = el("lessonTarget");
  target.hidden = true;
  const hint = el("hint");
  hint.classList.toggle("practice", g.tutorial >= 0);
  el("hqLesson").hidden = true;
  if (paused || (!g.supplyCourse && !g.transportCourse && !g.recoveryCourse))
    highlightLesson();
  if (paused || g.tutorial < 0) return;
  hint.hidden = false;
  const u = g.squads[selected[0]],
    sign = g.player ? -1 : 1;

  const recovery = g.recoveryCourse;
  if (recovery) {
    const c = recovery,
      inf = g.squads[c.infantry],
      car = g.squads[c.armor],
      hq = el("hq");
    if (c.step < 9 && (!inf.men.some((m) => m.hp > 0) || !alive(car).length)) {
      highlightLesson();
      hint.textContent =
        "Учебное подразделение потеряно. Начните новый урок через паузу.";
      return;
    }
    const required = c.step <= 3 ? inf : car;
    const correct = selected.length === 1 && u?.id === required.id;
    hint.textContent = [
      "1 / 6　Выберите выделенный неполный отряд",
      "2 / 6　Нажмите «К складу», чтобы подвести стрелков",
      "2 / 6　Дождитесь прибытия стрелков к складу",
      "3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.",
      "4 / 6　Выберите выделенную карточку повреждённого танка",
      "4 / 6　Нажмите «К складу», чтобы подвести танк",
      "4 / 6　Дождитесь прибытия и остановки танка",
      "5 / 6　Откройте штаб → «Назначить инженеров». Цена: 12 топлива.",
      "5 / 6　Дождитесь ремонта · " + Math.ceil(car.men[0].hp) + "%",
      "6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом.",
    ][c.step];
    if (c.step === 4) hq.hidden = true;
    if (c.step === 0 || c.step === 4 || (c.step < 9 && !correct)) {
      hq.hidden = true;
      highlightLesson("s" + required.id);
      if (c.step > 0 && c.step !== 4)
        hint.textContent =
          required === inf
            ? "Выберите выделенный неполный отряд"
            : "Выберите выделенную карточку танка";
      return;
    }
    highlightLesson(
      c.step === 3
        ? hq.hidden
          ? "openHQ"
          : "buy-replace"
        : c.step === 7
          ? "buy-repair"
          : undefined,
    );
    if (c.step === 3 && !hq.hidden) {
      el("hqLesson").hidden = false;
      el("hqLesson").textContent = hint.textContent;
      hint.hidden = true;
    }
    if ((c.step === 1 || c.step === 5) && hq.hidden) {
      const point = recoveryPoint(g, c.step === 1 ? "infantry" : "armor"),
        pos = screen(point, 0.6);
      target.hidden = false;
      target.classList.remove("wallTarget");
      target.textContent = "К складу";
      target.style.left =
        Math.max(70, Math.min(viewportWidth - 90, pos.x)) + "px";
      target.style.top =
        Math.max(119, Math.min(viewportHeight - 184, pos.z)) + "px";
      target.onclick = () => {
        if (paused || selected.length !== 1 || selected[0] !== required.id)
          return;
        order(required, point, blocks);
        mark = point;
        focus.set(point.x, 0, point.z + 4 * sign);
        adjust();
      };
    }
    return;
  }
  const ride = g.transportCourse;
  if (ride) {
    const inf = g.squads[ride.infantry],
      car = g.squads[ride.carrier];
    if (!inf.men.some((m) => m.hp > 0) || !alive(car).length) {
      highlightLesson();
      hint.textContent =
        "Учебный отряд или БТР потерян. Начните новый урок через паузу.";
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
        ? "Высадите другой отряд, чтобы освободить учебный БТР"
        : "Выберите учебный БТР. В нём другой отряд.";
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
      "1 / 5　Выберите выделенную карточку стрелков",
      "2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.",
      "2 / 5　Дождитесь посадки. «Отмена» прерывает её.",
      "3 / 5　Нажмите метку «Позиция» для перевозки",
      "3 / 5　Дождитесь прибытия и остановки БТР",
      "4 / 5　Нажмите «Высадить»",
      "5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост.",
    ][ride.step];
    if (ride.step > 0 && ride.step < 6 && !correct) {
      hint.textContent =
        required === car
          ? "Выберите выделенную карточку БТР"
          : "Выберите выделенную карточку стрелков";
      return;
    }
    if (ride.step === 3 && correct) {
      const point = transportPoint(g),
        pos = screen(point);
      target.hidden = false;
      target.classList.remove("wallTarget");
      target.textContent = "Позиция";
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
      "1 / 6　Откройте выделенный «Штаб»",
      "2 / 6　Закажите «Стрелки» за 115 резервов",
      "3 / 6　Дождитесь производства. Резервы уже списаны.",
      "4 / 6　Выберите выделенную карточку подкрепления",
      "5 / 6　Нажмите «Мост», чтобы отправить подкрепление",
      "5 / 6　Войдите в круг и дождитесь захвата моста",
      "6 / 6　Мост связан со складом. Наблюдайте за очками врага.",
      "6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад.",
    ][c.step];
    if (!hq.hidden && c.step <= 2) {
      const text = el("hqLesson");
      text.hidden = false;
      text.textContent = hint.textContent;
      hint.hidden = true;
    }
    if (c.step === 1 && hq.hidden)
      hint.textContent = "2 / 6　Откройте штаб и закажите «Стрелки»";
    if (c.step === 3) hq.hidden = true;
    if (c.step >= 3 && c.step < 7 && !alive(g.squads[c.unit]).length) {
      highlightLesson();
      hint.textContent =
        "Подкрепление потеряно. Начните новый урок через паузу.";
      return;
    }
    if (c.step >= 4 && c.step <= 5) {
      const unit = g.squads[c.unit];
      if (!unit || !alive(unit).length) {
        hint.textContent =
          "Подкрепление потеряно. Начните новый урок через паузу.";
      } else if (selected.length !== 1 || u?.id !== c.unit) {
        highlightLesson("s" + c.unit);
        hint.textContent = "Выберите карточку учебного подкрепления";
      } else if (hq.hidden) {
        const point = g.supply!.nodes[3],
          pos = screen(point, 0.6);
        target.hidden = false;
        target.classList.remove("wallTarget");
        target.textContent = "Мост";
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
      hint.textContent =
        "Учебный танк потерян. Начните новый урок через паузу.";
      return;
    }
    if (course.step === 0 || selected.length !== 1 || u?.id !== course.unit) {
      hint.textContent = "1 / 5　Выберите карточку танка";
      return;
    }
    hint.textContent = [
      "",
      "2 / 5　Нажмите «Корпус», затем метку «Направление»",
      "2 / 5　Дождитесь разворота лобовой брони",
      "3 / 5　Нажмите «Назад», затем метку «Позиция»",
      "3 / 5　Танк отходит, сохраняя лоб к угрозе",
      "4 / 5　Нажмите «По цели», затем метку «Мишень»",
      "4 / 5　Дождитесь поворота башни и выстрела",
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
          ? "Направление"
          : action === "reverse"
            ? "Позиция"
            : "Мишень";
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
    hint.textContent = "5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";
    return;
  }
  if (g.tutorial === 1 && u) {
    if (u.house != null) hint.textContent = "Выйдите из дома, чтобы продолжить";
    else if (selected.length !== 1 || alive(u).length < 2)
      hint.textContent = "Выберите один полный отряд";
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
        "2 / 6　Нажмите «Поза · авто», чтобы встать на колено",
        "3 / 6　Нажмите «Перебежки»",
        "4 / 6　Нажмите метку «Стена»",
        "4 / 6　Одна группа бежит, вторая прикрывает",
        "5 / 6　За стеной есть защита. Нажмите «Мост»",
      ][step];
      if (g.lesson === 2 && !u.bounding && dist(center(u), cover) >= 2.7)
        g.lesson = 1;
      if (step === 2 || step === 4) {
        const point = step === 2 ? cover : pt(0, 0),
          pos = screen(point, 0.6);
        target.hidden = false;
        target.classList.toggle("wallTarget", step === 2);
        target.textContent = step === 2 ? "Стена" : "Мост";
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
      ? "1 / 6　Выберите карточку стрелков"
      : g.tutorial === 2
        ? "6 / 6　Войдите в круг у моста"
        : "Удерживайте мост. Подведите второй отряд.";
}
const profiling = new URLSearchParams(location.search).has("profile");
const samples: number[][] = [];
if (profiling) Object.assign(window, { frameCosts: samples });
let firstFrame = true,
  cameraFramePending = false;
function frame(now: number) {
  if (lost || (paused && !dirty && !cameraFramePending && !movingCamera())) {
    requestAnimationFrame(frame);
    return;
  }
  const begin = profiling ? performance.now() : 0;
  dirty = false;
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
        g.squads[id].mortar?.aim ||
        g.squads[id].vehicle?.traffic ||
        g.squads[id].marchContact ||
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
    g,
  );
  const formationHint = showPlacement();
  const constructionHint = showConstruction();
  el("hint").classList.toggle(
    "direction",
    turning >= 0 ||
      antiTankUnit >= 0 ||
      engineerUnit >= 0 ||
      !!basePlacement ||
      !!fieldAction ||
      aiming ||
      !!formationHint,
  );
  if (!paused && engineerUnit >= 0) {
    el("hint").hidden = false;
    el("hint").textContent =
      engineerAction === "sandbags"
        ? "Мешки · до 6 м · 20 резервов · Удерживайте для контура · Стоп — отмена"
        : "Коснитесь своей повреждённой машины · до 6 м · 12 топлива";
  } else if (!paused && turning >= 0) {
    el("hint").hidden = false;
    el("hint").textContent = g.squads[turning].vehicle
      ? "Укажите направление лобовой брони"
      : g.squads[turning].atGun
        ? `Сектор ПТ-пушки · 90° / ${atGunSpecs[armyOf(g.squads[turning])].range} м`
        : "Коснитесь карты для поворота · 90° / 23 м";
  } else if (!paused && antiTankUnit >= 0) {
    el("hint").hidden = false;
    el("hint").textContent =
      g.time < until
        ? notice
        : `${antiTankWeapons[armyOf(g.squads[antiTankUnit])]} · выберите машину в пределах ${antiTankRange} м`;
  } else if (!paused && (targeting || aiming || g.time < until)) {
    el("hint").hidden = false;
    el("hint").textContent = targeting
      ? "Укажите видимую точку · Стоп для отмены"
      : aiming
        ? g.squads[selected[0]]?.mortar
          ? `Видимая область · ${mortarRules.minimum}–${mortarRules.range} м · ${mortarRules.ammo} боеп. за мину`
          : "Ведите прицел · 3–" +
            spec(
              g.squads[selected[0]]?.army ?? g.armies[g.player],
              g.squads[selected[0]]?.vehicle?.kind,
            ).range +
            " м"
        : notice;
  }
  if (constructionHint) {
    el("hint").hidden = false;
    el("hint").textContent = constructionHint;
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
  const reduced = draw();
  cameraFramePending = reduced;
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
      Number(reduced),
      Number(landscapePass),
    ]);
  frames++;
  if (now - stamp >= 1500) {
    el("fps").textContent =
      ((frames * 1000) / (now - stamp)).toFixed(1) + " кадр/с";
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
      .catch((e) => console.warn("Автономная загрузка", e));
}
