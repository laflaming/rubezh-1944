import type { Battle } from "./combat";
import type { Squad } from "./units";
import { fieldSpecs, fieldAllowed, type FieldKind } from "./fieldEngineering";
export type ToolAction =
  | FieldKind
  | "cut"
  | "disarm"
  | "repairBuilding"
  | "salvage"
  | "recrew"
  | "sweeper"
  | "flamer"
  | "detonate"
  | "smoke"
  | "volley"
  | "aid"
  | "upgrade:mg"
  | "upgrade:medical"
  | "upgrade:reinforce";
export function setupEngineerPanel(use: (action: ToolAction) => void) {
  document
    .getElementById("hud")!
    .insertAdjacentHTML(
      "beforeend",
      `<section id="engineerPanel" hidden aria-label="Инженерные работы"><header><b>Инженерные работы</b><button id="closeEngineer">Закрыть</button></header><p>Выберите действие, затем место или цель на карте. Стоп прерывает работу.</p><div id="engineerChoices"></div></section>`,
    );
  const choices: [ToolAction, string][] = [
    ...Object.entries(fieldSpecs).map(
      ([k, c]) =>
        [
          k,
          `${c.label} · ${c.men ? c.men + " Р" : c.ammo ? c.ammo + " Б" : "бесплатно"}`,
        ] as [ToolAction, string],
    ),
    ["repairBuilding", "Ремонт здания"],
    ["sweeper", "Миноискатель · 30 Б"],
    ["disarm", "Разминировать"],
    ["cut", "Кусачки"],
    ["flamer", "Огнемёт · 60 Б"],
    ["detonate", "Подорвать заряды"],
    ["smoke", "Дым · 15 Б"],
    ["volley", "Подавляющий огонь · 20 Б"],
    ["aid", "Первая помощь · 10 Б"],
    ["salvage", "Разобрать обломки"],
    ["recrew", "Занять брошенное орудие"],
    ["upgrade:mg", "Пулемёт позиции · 60 Б"],
    ["upgrade:medical", "Медпункт бункера · 60 Б"],
    ["upgrade:reinforce", "Пополнение у бункера · 60 Б"],
  ];
  const host = document.getElementById("engineerChoices")!;
  for (const [action, label] of choices) {
    const b = document.createElement("button");
    b.id = "tool-" + action.replace(":", "-");
    b.dataset.tool = action;
    b.textContent = label;
    b.onclick = () => use(action);
    host.append(b);
  }
  document.getElementById("closeEngineer")!.onclick = () =>
    (document.getElementById("engineerPanel")!.hidden = true);
}
export function renderEngineerPanel(
  g: Battle,
  s: Squad | undefined,
  paused: boolean,
) {
  const panel = document.getElementById("engineerPanel")!;
  if (paused || !s?.engineer) {
    panel.hidden = true;
    return;
  }
  for (const b of panel.querySelectorAll<HTMLButtonElement>("[data-tool]")) {
    const k = b.dataset.tool!;
    b.hidden =
      k in fieldSpecs
        ? !fieldAllowed(s, k as FieldKind)
        : k === "flamer"
          ? s.army === 0
          : ["smoke", "volley"].includes(k)
            ? s.army !== 0
            : k === "aid"
              ? s.army !== 1
              : false;
    if (k === "atMine" && s.army === 0)
      b.textContent = "Лёгкая противотанковая мина · 10 Б";
  }
}
