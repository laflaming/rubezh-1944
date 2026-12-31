import type { Battle } from "./combat";
import { alive, type Squad } from "./units";
import { fieldSpecs, fieldAllowed, type FieldKind } from "./fieldEngineering";
import { engineerLabel } from "./engineer";
import { rank } from "./cohesion";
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
export type ToolGroup = "build" | "mines" | "support";
export const toolGroups: [ToolGroup, string][] = [
  ["build", "Стройка"],
  ["mines", "Мины"],
  ["support", "Поддержка"],
];
export const toolDefinitions: {
  action: ToolAction;
  label: string;
  group: ToolGroup;
}[] = [
  ...Object.entries(fieldSpecs).map(([action, c]) => ({
    action: action as FieldKind,
    label: c.label,
    group: (["mine", "atMine", "demo"].includes(action)
      ? "mines"
      : "build") as ToolGroup,
  })),
  { action: "repairBuilding", label: "Ремонт здания", group: "support" },
  { action: "sweeper", label: "Миноискатель", group: "mines" },
  { action: "disarm", label: "Разминировать", group: "mines" },
  { action: "cut", label: "Кусачки", group: "mines" },
  { action: "flamer", label: "Огнемёт", group: "support" },
  { action: "detonate", label: "Подорвать заряды", group: "mines" },
  { action: "smoke", label: "Дымовая граната", group: "support" },
  { action: "volley", label: "Подавляющий огонь", group: "support" },
  { action: "aid", label: "Первая помощь", group: "support" },
  { action: "salvage", label: "Разобрать обломки", group: "support" },
  { action: "recrew", label: "Занять орудие", group: "support" },
  { action: "upgrade:mg", label: "Пулемёт позиции", group: "build" },
  { action: "upgrade:medical", label: "Медпункт бункера", group: "build" },
  {
    action: "upgrade:reinforce",
    label: "Пополнение у бункера",
    group: "build",
  },
];
function faction(s: Squad, a: ToolAction) {
  if (a in fieldSpecs) return fieldAllowed(s, a as FieldKind);
  if (a === "flamer") return s.army !== 0;
  if (a === "aid" || a === "upgrade:medical" || a === "upgrade:reinforce")
    return s.army === 1;
  if (a === "smoke" || a === "volley") return s.army === 0;
  if (a === "detonate") return s.army === 2;
  if (a === "upgrade:mg") return s.army !== 2;
  return true;
}
function price(s: Squad, a: ToolAction) {
  const c = a in fieldSpecs ? fieldSpecs[a as FieldKind] : undefined;
  return {
    men: c?.men ?? 0,
    ammo:
      a === "atMine" && s.army === 0
        ? 10
        : (c?.ammo ??
          (a === "sweeper"
            ? 30
            : a === "flamer" || a.startsWith("upgrade:")
              ? 60
              : a === "smoke"
                ? 15
                : a === "volley"
                  ? 20
                  : a === "aid"
                    ? 10
                    : 0)),
    seconds: c?.seconds ?? 0,
  };
}
function reason(
  g: Battle,
  s: Squad,
  a: ToolAction,
  p: ReturnType<typeof price>,
) {
  if (g.winner >= 0) return "Бой завершён";
  if (a === "detonate")
    return g.fieldEngineering?.devices.some(
      (d) =>
        d.team === s.team &&
        d.kind === "demo" &&
        d.active &&
        d.armedAt <= g.time,
    )
      ? ""
      : "Нет готовых зарядов";
  if (alive(s).length < 2) return "Нужны два бойца";
  if (s.carrier != null || s.boarding != null || s.house != null)
    return "Сначала выйдите из дома или БТР";
  if (s.stress >= 0.65 || alive(s).some((m) => m.hit > 0))
    return "Расчёт под огнём";
  if (s.engineer?.job || s.engineer?.work || s.engineer?.building != null)
    return "Сначала остановите работу";
  if (a === "sweeper" || a === "flamer") {
    if (s.engineer?.equipment === a) return "Установлен";
    if (s.engineer?.equipment) return "Другой комплект установлен";
  }
  if ((a === "cut" || a === "disarm") && s.engineer?.equipment !== "sweeper")
    return "Нужен миноискатель";
  if (a === "aid" && rank(s) < 1) return "Нужен первый ранг";
  if (
    ["aid", "smoke", "volley"].includes(a) &&
    (s.engineer?.nextSpecial ?? 0) > g.time
  )
    return `Восстановление ${Math.ceil(s.engineer!.nextSpecial! - g.time)} с`;
  const bank = g.supply?.teams[s.team];
  if (
    !bank &&
    (a in fieldSpecs || p.ammo || p.men || a === "sweeper" || a === "flamer")
  )
    return "Нужен режим снабжения";
  if (bank && bank.men < p.men) return "Не хватает резервов";
  if (bank && bank.ammo < p.ammo) return "Не хватает боеприпасов";
  return "";
}
export function engineerMenu(g: Battle, s: Squad) {
  const e = s.engineer!;
  let status = engineerLabel(g, s);
  if (e.job?.kind === "repair") {
    const target = g.squads[e.job.target];
    if (target) status += ` · ${Math.ceil(target.men[0].hp)}%`;
  }
  if (e.work?.kind === "repairBuilding") {
    const b = g.blocks[e.work.target!];
    if (b) status = `Ремонт здания · прочность ${Math.ceil(b.hp)}`;
  }
  const equipment =
    e.equipment === "sweeper"
      ? "Миноискатель"
      : e.equipment === "flamer"
        ? "Огнемёт"
        : "Без специального комплекта";
  return {
    status,
    equipment,
    busy: !!(e.job || e.work || e.building != null),
    tools: toolDefinitions.map((d) => {
      const p = price(s, d.action),
        blocked = reason(g, s, d.action, p);
      return {
        ...d,
        label:
          d.action === "atMine" && s.army === 0 ? "Лёгкая ПТ-мина" : d.label,
        visible: faction(s, d.action),
        reason: blocked,
        equipped: e.equipment === d.action,
        cost:
          [
            p.men ? `${p.men} рез.` : "",
            p.ammo ? `${p.ammo} боеп.` : "",
            p.seconds ? `${p.seconds} с` : "",
          ]
            .filter(Boolean)
            .join(" · ") || "Без затрат",
      };
    }),
  };
}
