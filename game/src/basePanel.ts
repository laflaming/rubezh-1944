import type { Battle } from "./combat";
import type { Squad } from "./units";
import { alive } from "./units";
import {
  facilitySpecs,
  facilityName,
  facilityAlive,
  facilityReady,
  buildingReason,
  cancelBuilding,
  cancelProduction,
  assignBuilder,
  type FacilityKind,
} from "./base";
import { markup } from "./markup";
let kind: FacilityKind = "hq",
  previous: Battle | undefined;
const el = (id: string) => document.getElementById(id)!;
export function openFactory(g: Battle, k: FacilityKind) {
  kind = k;
  previous = g;
  el("hq").hidden = false;
}
export function selectedFactory(g: Battle) {
  return g.base?.facilities.find(
    (f) => f.team === g.player && f.kind === kind && facilityAlive(g, f),
  );
}
export const productionTab = () => kind;
export function setupBasePanel(
  game: () => Battle,
  selection: () => number[],
  place: (kind: FacilityKind) => void,
) {
  markup(
    el("factoryTabs"),
    (["hq", "barracks", "support", "motor"] as const)
      .map(
        (k) =>
          `<button id="facility-${k}" data-action="tab" data-kind="${k}"><b></b><small></small></button>`,
      )
      .join(""),
  );
  el("basePanel").onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
    if (!b) return;
    const g = game(),
      action = b.dataset.action;
    if (action === "tab") {
      kind = b.dataset.kind as FacilityKind;
      return;
    }
    if (action === "build") {
      const error = buildingReason(g, g.player, kind);
      if (error) el("why").textContent = error;
      else place(kind);
      return;
    }
    const f = selectedFactory(g);
    if (!f) return;
    if (action === "cancel")
      el("why").textContent =
        cancelBuilding(g, g.player, f.id) ||
        "Площадка отменена. Неиспользованные ресурсы возвращены.";
    if (action === "queue")
      el("why").textContent =
        cancelProduction(g, g.player, f.id) ||
        "Заказ отменён. Ресурсы возвращены.";
    if (action === "resume") {
      const candidates = [
        ...selection().map((id) => g.squads[id]),
        ...g.side(g.player),
      ];
      const worker = candidates.find(
        (s) =>
          s?.team === g.player &&
          s.engineer &&
          !s.engineer.job &&
          !s.engineer.work &&
          s.engineer.building == null &&
          alive(s).length >= 2,
      );
      el("why").textContent = worker
        ? assignBuilder(g, worker, f.id) || "Инженеры идут продолжать стройку"
        : "Нужны свободные инженеры";
    }
    if (action === "pause" && f.builder != null) {
      const s = g.squads[f.builder];
      if (s.engineer) s.engineer.building = undefined;
      for (const m of alive(s)) m.route = [];
      f.builder = undefined;
      el("why").textContent =
        "Стройка приостановлена. Можно продолжить другим расчётом.";
    }
  };
}
export function renderBasePanel(g: Battle) {
  el("basePanel").hidden = !g.base;
  if (!g.base) return;
  if (previous !== g) {
    kind = "hq";
    previous = g;
  }
  for (const k of ["hq", "barracks", "support", "motor"] as const) {
    const f = g.base!.facilities.find(
      (f) => f.team === g.player && f.kind === k && facilityAlive(g, f),
    );
    const b = el("facility-" + k);
    b.classList.toggle("active", k === kind);
    b.setAttribute("aria-pressed", String(k === kind));
    b.querySelector("b")!.textContent = facilityName(g, g.player, k);
    b.querySelector("small")!.textContent = f
      ? facilityReady(g, f)
        ? f.queue
          ? "Производство"
          : "Готово"
        : `Стройка ${Math.floor((f.progress / facilitySpecs[k].time) * 100)}%`
      : "Не построено";
  }
  const f = selectedFactory(g),
    spec = facilitySpecs[kind],
    error = buildingReason(g, g.player, kind);
  let actions = "";
  if (!f)
    actions = `<button id="build-${kind}" data-action="build" class="${error ? "unavailable" : ""}" title="${error}" data-unavailable="${!!error}"${error ? ' aria-describedby="buildingReason"' : ""}>Строить · ${spec.men} Р${spec.fuel ? ` · ${spec.fuel} Т` : ""} · ${spec.time} с</button>${error ? `<span id="buildingReason">${error}</span>` : ""}`;
  else if (!facilityReady(g, f))
    actions = `<span id="constructionProgress"></span><button id="resume-building" data-action="${f.builder == null ? "resume" : "pause"}">${f.builder == null ? "Продолжить" : "Остановить"}</button><button id="cancel-building" data-action="cancel">Отменить площадку</button>`;
  else if (f.queue)
    actions =
      '<button id="cancel-production" data-action="queue">Отменить заказ · возврат</button>';
  const hp = f
    ? ` · Прочность ${Math.ceil(g.blocks[f.block].hp)} / ${spec.hp}`
    : "";
  markup(el("factoryActions"), actions);
  const progress = document.getElementById("constructionProgress");
  if (progress && f)
    progress.textContent = `${Math.floor((f.progress / spec.time) * 100)}% · ${f.builder == null ? "Нужны инженеры" : "Работы идут, под огнём пауза"}`;
  el("factoryDescription").textContent =
    {
      hq: "Инженеры и общие приказы",
      barracks: "Стрелки и пулемётные расчёты",
      support: "Миномёты и противотанковые пушки",
      motor: "Бронеавтомобили, БТР и танки",
    }[kind] + hp;
}
