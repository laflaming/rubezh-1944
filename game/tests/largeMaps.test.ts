import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createMap, layoutKey } from "../src/maps";
import { worlds, worldOf, type WorldId } from "../src/worlds";
import { pt, free, dist } from "../src/map";
import { vehiclePath, vehicleObstacles } from "../src/mobility";
import { driveCorridor } from "../src/vehicleSteering";
import { newMatch } from "../src/modes";
import { alive, march, recruit } from "../src/units";
import { tank } from "../src/armor";
import { moveMixed } from "../src/mixedMove";
import { snapshot, restore } from "../src/save";
import { request, costs, logistics, connected, income } from "../src/supply";

const legacy: Partial<Record<WorldId, string>> = {
  farmland: "82288e2f203c157cf4e3aee7c5a9bb58dd1d38d9fc52783ad898bf6bdbc80cb9",
  railway: "df61d6572a8d9e44e96393574e5c4fcb61e1118aa8df72ab41fcee48fe84930e",
  crossing: "ca610754e830e3e87f64a2577fd1f778e1248654197820ffc7ae405436abcaa4",
  valley: "19da8d66c2105e197ec52ff7259decc2faf58f1016988c034e93b1d9d1595ba0",
  forest: "021ff1dd6cc0610994be2e5dde028d3cdef64c3b6b5117efa56048a92ae3aa67",
};
test("adding operational maps preserves every existing deterministic layout", () => {
  for (const [id, hash] of Object.entries(legacy))
    assert.equal(
      createHash("sha256")
        .update(layoutKey(createMap(id as WorldId)))
        .digest("hex"),
      hash,
      id,
    );
});
for (const id of ["frontier", "district"] as const) {
  const w = worlds[id];
  test(`${id}: large original layout, clear depots/capture sites, complete fog coverage`, () => {
    const b = createMap(id);
    assert.deepEqual(b, createMap(id));
    assert.equal(worldOf(b), w);
    assert.equal(w.extent * 2, id === "frontier" ? 512 : 640);
    assert(w.fog >= w.extent * 2 + 32);
    assert(w.span >= w.extent * 2);
    assert.equal(w.sectors!.length, 25);
    assert.equal(w.villages.length, id === "frontier" ? 14 : 18);
    assert(b.filter((b) => b.kind === "house").length >= 35);
    assert(b.filter((b) => b.kind === "tree").length >= 700);
    for (const n of [...w.sectors!, pt(0, w.base), pt(0, -w.base)])
      assert(free(n, b, 1.83), `${id}: blocked ${JSON.stringify(n)}`);
    for (const b0 of b)
      assert(
        Math.abs(b0.x) + b0.w / 2 < w.extent &&
          Math.abs(b0.z) + b0.d / 2 < w.extent,
      );
  });
  test(`${id}: all armies and playable modes deploy clear of obstacles`, () => {
    for (const army of [0, 1, 2])
      for (const mode of [0, 1, 2, 3, 5]) {
        const g = newMatch(createMap(id), army, 2, mode, "infantry");
        assert.equal(g.armies[g.player], army);
        assert.equal(g.worldId, id);
        for (const s of g.squads)
          for (const m of alive(s))
            assert(
              free(m, g.blocks, s.vehicle ? 1.83 : 0.32),
              `${army}/${mode}/${s.id}`,
            );
      }
  });
  test(`${id}: heavy routes reach all25 sectors from both depots`, () => {
    const b = createMap(id),
      obstacles = vehicleObstacles(b, "heavy");
    for (const sign of [-1, 1])
      for (const n of w.sectors!) {
        const from = pt(0, sign * w.base),
          route = vehiclePath(from, n, b, "heavy", 1.83, w.extent * 4);
        assert(
          route.length && dist(route.at(-1)!, n) < 0.01,
          `${sign}/${JSON.stringify(n)}`,
        );
        let previous = from;
        for (const p of route) {
          assert(driveCorridor(previous, p, obstacles, 1.7));
          previous = p;
        }
      }
  });
  test(`${id}: distant paid reinforcements, resource connectivity and save continuation`, () => {
    const g = newMatch(createMap(id), 2, 2, 2, "infantry");
    g.next = Infinity;
    g.seed = 19440917;
    assert.equal(request(g, 0, "engineer"), "");
    g.time = costs.engineer.time + 0.01;
    logistics(g, 0);
    assert(g.squads.at(-1)!.engineer);
    assert(alive(g.squads.at(-1)!).every((m) => Math.abs(m.z - w.base) < 3));
    for (const i of [7, 12, 3]) g.supply!.nodes[i].owner = 0;
    assert(connected(g.supply!, 0, 3));
    assert.equal(income(g.supply!, 0).flags, 1);
    g.supply!.nodes[7].contested = true;
    assert(!connected(g.supply!, 0, 3));
    g.supply!.nodes[7].contested = false;
    const view = {
      x: 0,
      z: w.base,
      yaw: 0.27,
      zoom: 90,
      selected: [0],
      fog: new Uint8Array(w.fog * w.fog),
    };
    const loaded = restore(snapshot(g, view));
    assert.equal(worldOf(loaded.blocks).id, id);
    for (let i = 0; i < 60; i++) {
      g.step();
      loaded.step();
    }
    assert.deepEqual(snapshot(g, view).state, snapshot(loaded, view).state);
  });
  test(`${id}: mixed infantry and armour cross beyond the old 288 metre map`, () => {
    const blocks = createMap(id),
      units = [
        recruit(0, 0, w.hub + 4, 0, false, 2),
        tank(0, 1, 4, w.hub + 9, "armor", 2),
      ];
    assert.equal(moveMixed(units, pt(0, -w.hub), blocks, units), 0);
    const targets = units.map((s) => alive(s).map((m) => m.route.at(-1)!));
    for (
      let tick = 0;
      tick < 12000 && units.some((s) => alive(s).some((m) => m.route.length));
      tick++
    )
      march(units, blocks, 0.05);
    for (const [j, s] of units.entries())
      for (const [i, m] of alive(s).entries())
        assert(dist(m, targets[j][i]) < 0.4, `${id}/${j}/${i}/${m.z}`);
  });
}

import { strategy } from "../src/strategy";
import { place } from "./repairSupplyFixture";
for (const id of ["frontier", "district"] as const)
  test(`${id}: AI advances from captured rear resources to an unclaimed front`, () => {
    const g = newMatch(createMap(id), 2, 2, 2, "infantry");
    g.time = 90;
    g.next = Infinity;
    const map = g.supply!;
    Object.assign(map.teams[0], { men: 0, ammo: 0, fuel: 0, produced: 1 });
    for (const n of map.nodes) if (n.z > 0) n.owner = 0;
    place(g.squads[0], map.nodes[10]);
    place(g.squads[1], map.nodes[14]);
    place(g.squads[4], map.nodes[0]);
    strategy(g, 0);
    assert(
      g.side(0).some((s) => s.goal.z < 40),
      JSON.stringify(g.side(0).map((s) => s.goal)),
    );
  });
