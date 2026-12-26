import { Battle } from "../src/combat";
import { village, pt, dist } from "../src/map";
import { strategy } from "../src/strategy";
import { order, alive, center } from "../src/units";
const n = Number(process.argv[2] ?? 8);
const active = process.argv.includes("--active");
const seconds = process.argv.includes("--long") ? 60 : 35;
const offset = Number(process.argv[3]) || 0;
for (const t of [0, 1])
  for (const z of [-6, -12]) {
    let survivors = 0,
      losses = 0,
      captured = 0,
      held = 0,
      armor = 0,
      defeated = 0,
      returned = 0,
      withdrew = 0;
    for (let seed = 1; seed <= n; seed++) {
      const sign = t ? -1 : 1,
        g = new Battle(village(), t, 1, Math.random, true, true, true),
        s = g.squads[t * 2],
        car = g.squads[5 - t],
        support = g.squads[4 + t],
        ford = g.supply!.nodes[t ? 2 : 4];
      g.seed = (seed + offset) * 104729;
      g.next = Infinity;
      g.time = 10;
      g.supply!.teams[t].opening = "flank";
      s.men.forEach((m, i) =>
        Object.assign(m, pt((22 + i * 0.5) * sign, 6 * sign)),
      );
      Object.assign(car.men[0], pt(23 * sign, z * sign));
      Object.assign(support.men[0], pt(23 * sign, 18 * sign));
      order(s, pt(23 * sign, 0), g.blocks, true);
      let back = false,
        again = false,
        taken = false;
      for (let i = 0; i < seconds * 20 && g.winner < 0; i++) {
        if (i % 50 === 0) {
          strategy(g, t);
          if (active) strategy(g, 1 - t);
          if (seed === 1 && process.argv.includes("--trace"))
            console.error(
              t,
              z,
              i / 20,
              ...[s, support].map((u) =>
                alive(u).length
                  ? [center(u).x, center(u).z, u.goal.x, u.goal.z]
                      .map(Math.round)
                      .join(",")
                  : "lost",
              ),
              car.men[0].hp,
            );
        }
        const before = alive(s).length;
        g.step();
        losses += before - alive(s).length;
        if (
          s.regroupUntil > g.time &&
          alive(s).length &&
          dist(center(s), ford) > 9
        )
          back = true;
        if (back && alive(s).some((m) => dist(m, ford) <= 4.4)) again = true;
        if (ford.owner === t) taken = true;
      }
      survivors += alive(s).length;
      captured += +taken;
      held += +(ford.owner === t && !ford.contested);
      armor += +!!alive(support).length;
      defeated += +!alive(car).length;
      returned += +again;
      withdrew += +back;
    }
    console.log(
      JSON.stringify({
        t,
        z,
        n,
        survivors,
        losses,
        captured,
        held,
        armor,
        defeated,
        returned,
        withdrew,
      }),
    );
  }
