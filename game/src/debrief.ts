import type { Battle } from "./combat";
import { L } from "./lang";
export function debrief(g: Battle) {
  if (g.winner < 0 || !g.supply) return "";
  const plan = g.supply.teams[1 - g.player].opening;
  const approach =
    plan === "flank"
      ? L("Обход через брод", "Ford flank")
      : plan === "screen"
        ? L("Прикрытие у стены", "Wall cover")
        : L("Бросок к мосту", "Bridge push");
  const row = (label: string, values: number[]) =>
    "<tr><th>" +
    label +
    "</th>" +
    values.map((value) => "<td>" + value + "</td>").join("") +
    "</tr>";
  const losses = g.supply.teams.map(
    (bank, t) =>
      bank.replaced +
      g.squads
        .filter((s) => s.team === t && !s.vehicle)
        .reduce((n, s) => n + s.men.filter((m) => m.hp <= 0).length, 0),
  );
  return (
    '<section id="debrief"><table><thead><tr><th>' +
    L("Итоги боя", "Battle report") +
    "</th><td>" +
    L("США", "USA") +
    "</td><td>" +
    L("ГЕР", "GER") +
    "</td></tr></thead><tbody>" +
    row(L("Очки", "Points"), g.score.map(Math.ceil)) +
    row(
      L("Захваты", "Captures"),
      g.supply.teams.map((b) => b.captured),
    ) +
    row(L("Потери пехоты", "Infantry lost"), losses) +
    row(
      L("Потери техники", "Vehicles lost"),
      [0, 1].map(
        (t) =>
          g.squads.filter((s) => s.team === t && s.vehicle && s.men[0].hp <= 0)
            .length,
      ),
    ) +
    "</tbody></table>" +
    (plan
      ? "<small>" +
        L("Первый приказ ИИ · ", "AI opening · ") +
        approach +
        "</small>"
      : "") +
    "</section>"
  );
}
