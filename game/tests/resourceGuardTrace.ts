import { resourceGuardScene } from "./resourceGuardScene";
import { strategy } from "../src/strategy";
import { center } from "../src/units";
for (const team of [0, 1]) {
  const { g, s, support, node } = resourceGuardScene(team);
  strategy(g, team);
  console.log(
    JSON.stringify({
      team,
      sector: node,
      infantry: center(s),
      goal: s.goal,
      task: s.fordTask ?? null,
      supportGoal: support.goal,
      supportTarget: support.target,
    }),
  );
}
