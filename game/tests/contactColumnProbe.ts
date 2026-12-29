import { writeFileSync } from "node:fs";
import { Battle } from "../src/combat";
import { tank, wrap } from "../src/armor";
import { order, recruit } from "../src/units";
import { pt, dist } from "../src/map";
import { bindWorld } from "../src/worlds";
import { hullRadius, charge, type Chassis } from "../src/weapons";

const rows = [],
  armed = process.argv.includes("--armed");
for (const army of [0, 1, 2] as const)
  for (const east of [false, true]) {
    const local = (x: number, z: number) =>
        east ? pt(25 + z, 35 - x) : pt(25 + x, 35 + z),
      blocks = bindWorld(
        [-1, 1].map((side) => ({
          ...local(side * 10, 0),
          w: east ? 20 : 15,
          d: east ? 15 : 20,
          hp: 300,
          kind: "house",
        })),
        "forest",
      ),
      g = new Battle(blocks, 0, 0, Math.random, true, false, false, [
        army,
        army === 1 ? 2 : 1,
      ]);
    g.next = 1e6;
    g.seed = 19440623;
    for (const s of g.squads)
      for (const m of s.men) {
        m.hp = 0;
        m.cool = 999;
      }
    Object.assign(g.squads[3].men[0], pt(-60, -60), { hp: 100 });
    const kinds: Chassis[] =
        army === 0
          ? ["destroyer", "armor", "scout", "carrier"]
          : army === 1
            ? ["heavy", "armor", "scout", "carrier"]
            : ["destroyer", "armor", "scout", "carrier"],
      actors = kinds.map((kind, i) => {
        const sign = i % 2 ? -1 : 1,
          p = local(0, sign * (18 + Math.floor(i / 2) * 8)),
          s = tank(0, 4 + i, p.x, p.z, kind, army);
        s.men[0].angle = (east ? Math.PI / 2 : 0) + (sign > 0 ? Math.PI : 0);
        s.vehicle!.turret = s.men[0].angle;
        order(s, local(0, -sign * (18 + Math.floor(i / 2) * 8)), blocks);
        g.squads[s.id] = s;
        return s;
      });
    let contactAt: number | undefined,
      shots = 0,
      enemyShots = 0,
      held = 0,
      yielded = false,
      minGap = Infinity,
      yaw = 0;
    for (let tick = 0; tick < 3600; tick++) {
      if (contactAt == null && actors.some((s) => s.vehicle!.traffic)) {
        contactAt = g.time;
        const at = local(0, 18),
          e = recruit(1, at.x, at.z, 2, false, army === 1 ? 2 : 1);
        if (!armed) for (const m of e.men) m.cool = 999;
        g.squads[2] = e;
      }
      if (contactAt != null && g.time > contactAt + 8)
        for (const m of g.squads[2].men) m.hp = 0;
      const angles = actors.map((s) => s.men[0].angle);
      g.step();
      for (const [i, s] of actors.entries()) {
        yaw += Math.abs(wrap(s.men[0].angle - angles[i]));
        yielded ||= !!s.vehicle!.traffic;
        if (s.marchContact) held++;
      }
      shots += g.shots.filter(
        (f) =>
          f.age === 0 &&
          f.kind !== "impact" &&
          f.kind !== "bounce" &&
          actors.some((s) => dist(s.men[0], f.from) < 0.1),
      ).length;
      enemyShots += g.shots.filter(
        (f) =>
          f.age === 0 &&
          f.kind !== "impact" &&
          f.kind !== "bounce" &&
          g.squads[2].men.some((m) => dist(m, f.from) < 0.1),
      ).length;
      for (let i = 0; i < 4; i++)
        for (let j = i + 1; j < 4; j++)
          minGap = Math.min(
            minGap,
            dist(actors[i].men[0], actors[j].men[0]) -
              hullRadius(kinds[i]) -
              hullRadius(kinds[j]),
          );
      if (
        contactAt != null &&
        g.time > contactAt + 9 &&
        actors.every(
          (s) =>
            !s.marchContact &&
            !s.men[0].route.length &&
            dist(s.men[0], s.goal) < 0.75,
        )
      )
        break;
    }
    const row = {
      army,
      east,
      armed,
      pop: kinds.reduce((n, k) => n + charge[k], 0),
      time: g.time,
      contactAt,
      shots,
      enemyShots,
      held,
      yielded,
      minGap,
      yaw,
      distances: actors.map((s) => dist(s.men[0], s.goal)),
      hp: actors.map((s) => s.men[0].hp),
    };
    rows.push(row);
    console.log(JSON.stringify(row));
  }
writeFileSync(
  process.argv.find((a) => a.startsWith("--out="))?.slice(6) ??
    "reports/contact90-columns.json",
  JSON.stringify(rows, null, 2),
);
