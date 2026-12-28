import type { Battle } from "./combat";
import { armyNames } from "./armies";

export function debrief(g: Battle) {
  if (g.winner < 0) return "";
  const plan = g.supply?.teams[1 - g.player].opening;
  const approach =
    plan === "flank"
      ? "Обход через брод"
      : plan === "screen"
        ? "Прикрытие у стены"
        : "Бросок к мосту";
  const row = (label: string, values: number[]) =>
    "<tr><th>" +
    label +
    "</th>" +
    values.map((value) => "<td>" + value + "</td>").join("") +
    "</tr>";
  const losses = [0, 1].map(
    (t) =>
      (g.supply?.teams[t].replaced ?? 0) +
      g.squads
        .filter((s) => s.team === t && !s.vehicle)
        .reduce((n, s) => n + s.men.filter((m) => m.hp <= 0).length, 0),
  );
  const remaining = [0, 1].map((t) =>
    g.squads
      .filter((s) => s.team === t && !s.vehicle)
      .reduce((n, s) => n + s.men.filter((m) => m.hp > 0).length, 0),
  );
  return (
    '<section id="debrief"><table><thead><tr><th>' +
    "Итоги боя" +
    "</th><td>" +
    armyNames[g.armies[0]] +
    "</td><td>" +
    (g.armies[1] === 1 ? "ГЕР" : armyNames[g.armies[1]]) +
    "</td></tr></thead><tbody>" +
    (!g.annihilation ? row("Очки", g.score.map(Math.ceil)) : "") +
    (g.supply
      ? row(
          "Захваты",
          g.supply.teams.map((b) => b.captured),
        )
      : "") +
    row("Потери пехоты", losses) +
    row("Бойцов осталось", remaining) +
    (g.squads.some((s) => s.vehicle)
      ? row(
          "Потери техники",
          [0, 1].map(
            (t) =>
              g.squads.filter(
                (s) => s.team === t && s.vehicle && s.men[0].hp <= 0,
              ).length,
          ),
        )
      : "") +
    "</tbody></table>" +
    (plan ? "<small>" + "Первый приказ ИИ · " + approach + "</small>" : "") +
    "</section>"
  );
}
