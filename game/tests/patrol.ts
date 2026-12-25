import { Battle } from "../src/combat";
import { village } from "../src/map";
for (let t = 0; t <= 1; t++) {
  let outcome = [0, 0, 0, 0];
  for (let i = 1; i <= 20; i++) {
    const g = new Battle(village(), t, i % 3, Math.random, true);
    g.annihilation = true;
    g.seed = 1721 * i;
    while (g.time < 200 && g.winner < 0) g.step();
    outcome[g.winner + 1]++;
    if (g.winner < 0)
      console.log(
        t,
        i,
        g.squads.map((s) => [s.id, s.men[0].x, s.men[0].z, s.men[0].hp]),
      );
  }
  console.log(t, outcome);
}
