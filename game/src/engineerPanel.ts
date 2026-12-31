import type { Battle } from "./combat";
import type { Squad } from "./units";
import {
  engineerMenu,
  toolDefinitions,
  toolGroups,
  type ToolAction,
  type ToolGroup,
} from "./engineerMenu";
export type { ToolAction } from "./engineerMenu";
let group: ToolGroup = "build",
  current: Squad | undefined,
  game: Battle | undefined;
let latest: ReturnType<typeof engineerMenu> | undefined;
const el = (id: string) => document.getElementById(id)!;
export function setupEngineerPanel(
  use: (action: ToolAction) => void,
  stop: () => void = () => {},
) {
  el("hud").insertAdjacentHTML(
    "beforeend",
    `<section id="engineerPanel" hidden aria-label="Инженерные работы"><header><b>Инженерные работы</b><button id="engineerStop" hidden>Стоп</button><button id="closeEngineer">Закрыть</button></header><div id="engineerOverview" aria-live="polite"><b id="engineerStatus"></b><span id="engineerEquipment"></span><span id="engineerBudget"></span></div><nav id="engineerTabs" role="tablist" aria-label="Виды инженерных работ"></nav><p id="engineerHelp">Выберите действие, затем цель на карте.</p><div id="engineerChoices" role="tabpanel" aria-label="Доступные команды"></div></section>`,
  );
  for (const [key, label] of toolGroups) {
    const b = document.createElement("button");
    b.id = "engineer-tab-" + key;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "engineerChoices");
    b.textContent = label;
    b.onclick = () => {
      group = key;
      if (game && current) renderEngineerPanel(game, current, false);
      el("engineerChoices").scrollTop = 0;
    };
    el("engineerTabs").append(b);
  }
  for (const d of toolDefinitions) {
    const b = document.createElement("button");
    b.id = "tool-" + d.action.replace(":", "-");
    b.dataset.tool = d.action;
    const name = document.createElement("b"),
      detail = document.createElement("small");
    b.append(name, detail);
    b.onclick = () => {
      const t = latest?.tools.find((t) => t.action === d.action);
      if (!t || !t.visible || t.reason) return;
      use(d.action);
    };
    el("engineerChoices").append(b);
  }
  el("engineerTabs").onkeydown = (e) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const index = toolGroups.findIndex(([key]) => key === group);
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? toolGroups.length - 1
          : (index + (e.key === "ArrowLeft" ? -1 : 1) + toolGroups.length) %
            toolGroups.length;
    (el("engineer-tab-" + toolGroups[next][0]) as HTMLButtonElement).click();
    el("engineer-tab-" + toolGroups[next][0]).focus();
  };
  el("engineerStop").onclick = stop;
  el("closeEngineer").onclick = () => (el("engineerPanel").hidden = true);
}
export function renderEngineerPanel(
  g: Battle,
  s: Squad | undefined,
  paused: boolean,
) {
  if (paused || !s?.engineer) {
    el("engineerPanel").hidden = true;
    current = undefined;
    latest = undefined;
    return;
  }
  if (current !== s || game !== g) {
    group = "build";
    el("engineerChoices").scrollTop = 0;
  }
  current = s;
  game = g;
  if (el("engineerPanel").hidden) {
    latest = undefined;
    return;
  }
  latest = engineerMenu(g, s);
  el("engineerStatus").textContent = latest.status;
  el("engineerEquipment").textContent = latest.equipment;
  const bank = g.supply?.teams[s.team];
  el("engineerBudget").textContent = bank
    ? `${Math.floor(bank.men)} резервов · ${Math.floor(bank.ammo)} боеприпасов`
    : "Полевой расчёт";
  el("engineerStop").hidden = !latest.busy;
  for (const [key] of toolGroups) {
    const b = el("engineer-tab-" + key);
    b.setAttribute("aria-selected", String(key === group));
    b.tabIndex = key === group ? 0 : -1;
    b.classList.toggle("active", key === group);
  }
  el("engineerChoices").setAttribute(
    "aria-labelledby",
    "engineer-tab-" + group,
  );
  for (const t of latest.tools) {
    const b = el("tool-" + t.action.replace(":", "-")) as HTMLButtonElement;
    b.hidden = !t.visible || t.group !== group;
    b.disabled = !!t.reason;
    b.setAttribute("aria-disabled", String(!!t.reason));
    b.classList.toggle("equipped", t.equipped);
    b.querySelector("b")!.textContent = t.label;
    b.querySelector("small")!.textContent = t.reason || t.cost;
    b.title = t.reason || `${t.label} · ${t.cost}`;
  }
}
