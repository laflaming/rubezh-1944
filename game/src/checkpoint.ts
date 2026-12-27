import type { Report } from "./recon";
import { L } from "./lang";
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
          button.textContent = L("Сохранено", "Saved");
          slots(g, selected, groups, reports, load);
        }
      } catch {
        if (version === token)
          button.textContent = L("Ошибка записи", "Save failed");
      }
    };
  for (const slot of ["manual", "auto"]) {
    const b = el(slot);
    readMatch(slot)
      .then((data) => {
        if (!data || version !== token) return;
        b.hidden = false;
        b.textContent =
          (slot === "auto" ? L("Авто", "Auto") : L("Загрузить", "Load")) +
          " · " +
          (data.state.player ? L("ГЕР", "GER") : L("США", "USA")) +
          " " +
          Math.floor(data.state.time) +
          L(" с", " s");
        b.onclick = () => {
          try {
            load(restore(data), data.view);
          } catch {
            b.textContent = L("Ошибка чтения", "Load failed");
          }
        };
      })
      .catch(() => {
        if (button && version === token)
          button.textContent = L("Нет доступа", "Unavailable");
      });
  }
}
