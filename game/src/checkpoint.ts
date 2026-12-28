import { armyNames } from "./armies";
import { worlds } from "./worlds";
import type { Report } from "./recon";

import { readMatch, storeMatch, snapshot, restore, type Save } from "./save";
import { explored } from "./fog";
import { focus, zoom, yaw } from "./view";
import type { Battle } from "./combat";
const el = (id: string) => document.getElementById(id)!;
let version = 0;
export function save(
  g: Battle,
  selected: number[],
  slot: string,
  groups: number[][],
  reports: Map<number, Report>,
) {
  return storeMatch(
    slot,
    snapshot(g, {
      x: focus.x,
      z: focus.z,
      yaw,
      zoom,
      selected: [...selected],
      groups: groups.map((ids) => [...ids]),
      reports: [...reports.values()],
      fog: explored.slice(),
    }),
  );
}
export function slots(
  g: Battle,
  selected: number[],
  groups: number[][],
  reports: Map<number, Report>,
  load: (b: Battle, v: Save["view"]) => void,
) {
  const token = ++version;
  const button = el("save");
  if (button)
    button.onclick = async () => {
      try {
        await save(g, selected, "manual", groups, reports);
        if (version === token) {
          button.textContent = "Сохранено";
          slots(g, selected, groups, reports, load);
        }
      } catch {
        if (version === token) button.textContent = "Ошибка записи";
      }
    };
  for (const slot of ["manual", "auto"]) {
    const b = el(slot);
    readMatch(slot)
      .then((data) => {
        if (!data || version !== token) return;
        b.hidden = false;
        const label =
          (slot === "auto" ? "Авто" : "Загрузить") +
          " · " +
          (data.state.player === 1
            ? "ГЕР"
            : armyNames[
                data.state.armies?.[data.state.player] ?? data.state.player
              ]) +
          " " +
          Math.floor(data.state.time) +
          " с";
        const mapName =
          worlds[data.state.worldId ?? "crossing"]?.name ?? "Неизвестная карта";
        const summary = document.createElement("span"),
          map = document.createElement("span");
        summary.className = "saveSummary";
        summary.textContent = label;
        map.className = "saveWorld";
        map.textContent = mapName;
        b.replaceChildren(summary, map);
        b.title = b.ariaLabel = label + " · " + mapName;
        b.onclick = () => {
          try {
            load(restore(data), data.view);
          } catch {
            b.textContent = "Ошибка чтения";
            b.title = b.ariaLabel = "Ошибка чтения сохранения";
          }
        };
      })
      .catch(() => {
        if (button && version === token) button.textContent = "Нет доступа";
      });
  }
}
