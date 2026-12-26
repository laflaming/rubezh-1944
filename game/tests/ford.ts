import { Battle } from "../src/combat";
import { village, pt } from "../src/map";
import { strategy } from "../src/strategy";
import { order, alive } from "../src/units";
for (const z of [-2, -6, -12]) {
  for (const t of [0, 1]) {
    let survivors = 0,
      hp = 0,
      captures = 0,
      shots = 0,
      loss = 0;
    for (let seed = 1; seed <= 12; seed++) {
      const sign = t ? -1 : 1,
        g = new Battle(village(), t, 1, Math.random, true, true, true),
        s = g.squads[t * 2],
        car = g.squads[5 - t];
      g.seed = seed * 104729;
      g.next = Infinity;
      g.time = 10;
      g.supply!.teams[t].opening = "flank";
      s.men.forEach((m, i) =>
        Object.assign(m, pt((22 + i * 0.5) * sign, 6 * sign)),
      );
      Object.assign(car.men[0], pt(23 * sign, z * sign));
      const start = car.men[0].hp;
      order(s, pt(23 * sign, 0), g.blocks, true);
      for (let i = 0; i < 240; i++) {
        if (i % 50 === 0) strategy(g, t);
        g.step();
        shots += g.shots.filter(
          (f) => f.age === 0 && f.kind === "rocket",
        ).length;
      }
      survivors += alive(s).length;
      hp += alive(s).reduce((a, m) => a + m.hp, 0);
      captures += Number(g.supply!.nodes[t ? 2 : 4].owner === t);
      loss += start - Math.max(car.men[0].hp, 0);
    }
    console.log({
      z,
      t,
      survivors,
      hp: Math.round(hp),
      captures,
      shots,
      loss: Math.round(loss),
    });
  }
}
