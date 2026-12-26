import { Battle } from "../src/combat";
import { village, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { connected } from "../src/supply";
import { center, alive } from "../src/units";
const n = Number(process.argv[2] ?? 12);
const compareScreen = process.argv.includes("--screen");
const pairs = compareScreen
  ? ([
      ["screen", "bridge"],
      ["screen", "screen"],
      ["flank", "bridge"],
    ] as const)
  : ([
      ["flank", "screen"],
      ["bridge", "bridge"],
    ] as const);
for (const [us, de] of pairs) {
  for (const base of [740011, 1839041]) {
    for (let i = 0; i < n; i++) {
      const first = i % 2,
        g = new Battle(village(), first, 1, Math.random, true, true, true);
      g.next = Infinity;
      g.seed = ((base + i * 104729) % 2147483646) + 1;
      const map = g.supply!,
        m = g.squads[4],
        t = g.squads[5];
      map.teams[0].opening = us;
      map.teams[1].opening = de;
      let next = 0,
        lead = -1,
        lost = -1,
        death = -1,
        tiger = -1,
        screen = -1,
        isolated = 0,
        early = 0;
      while (g.winner < 0 && g.time < 300) {
        if (g.time >= next) {
          for (const side of [first, 1 - first]) strategy(g, side);
          next = g.time + 2.5;
          const near = g
            .side(0)
            .some((u) => !u.vehicle && dist(center(u), m.men[0]) < 10);
          if (g.time < 30 && alive(m).length) {
            early++;
            if (!near) isolated++;
          }
          if (process.argv.includes("--trace") && !i && base === 740011)
            console.error(
              us,
              de,
              Math.round(g.time),
              map.nodes
                .slice(2)
                .map((o) => (o.contested ? "*" : o.owner < 0 ? "-" : o.owner))
                .join(""),
              ...g.squads
                .slice(0, 6)
                .map((s) =>
                  !alive(s).length
                    ? "X"
                    : [
                        center(s).x,
                        center(s).z,
                        s.goal.x,
                        s.goal.z,
                        s.vehicle ? s.men[0].hp : alive(s).length,
                      ]
                        .map(Math.round)
                        .join(","),
                ),
            );
        }
        g.step();
        const count = (side: number) =>
          [2, 3, 4].filter((k) => connected(map, side, k)).length;
        const diff = count(0) - count(1);
        if (diff > 0 && lead < 0) lead = g.time;
        if (lead >= 0 && lost < 0 && diff <= 0) {
          lost = g.time;
          screen = +g
            .side(0)
            .some((u) => !u.vehicle && dist(center(u), m.men[0]) < 10);
        }
        if (death < 0 && !alive(m).length) death = g.time;
        if (tiger < 0 && !alive(t).length) tiger = g.time;
      }
      console.log(
        JSON.stringify({
          us,
          de,
          base,
          i,
          win: g.winner,
          lead,
          lost,
          death,
          tiger,
          screen,
          isolated,
          early,
        }),
      );
    }
  }
}
