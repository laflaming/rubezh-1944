import { Battle } from "../src/combat";
import { pt, village } from "../src/map";
import { order } from "../src/units";
for (let player of [0, 1])
  for (let lv of [0, 1, 2])
    for (let aggressive of [false, true]) {
      let wins = 0,
        stalled = 0,
        seconds = 0;
      for (let seed = 1; seed <= 10; seed++) {
        let x = seed * 3121;
        let g = new Battle(
          village(),
          player,
          lv,
          () => (x = (x * 16807) % 2147483647) / 2147483647,
          process.argv.includes("--armor"),
        );
        if (aggressive)
          g.side(player).forEach((s, i) =>
            order(
              s,
              s.vehicle
                ? pt(0, player ? -7 : 7)
                : pt((i - 0.5) * 3, player ? -1 : 1),
              g.blocks,
            ),
          );
        while (g.time < 180 && g.winner < 0) g.step();
        wins += Number(g.winner == player);
        stalled += Number(g.winner < 0);
        seconds += g.time;
      }
      console.log({
        player,
        lv,
        aggressive,
        wins,
        stalled,
        seconds: seconds / 10,
      });
    }
