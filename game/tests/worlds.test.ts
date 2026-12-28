import assert from "node:assert/strict";
import test from "node:test";
import { createMap } from "../src/maps";
import { worlds, worldOf, bindWorld, inheritWorld } from "../src/worlds";
import { pt, free, path, dist } from "../src/map";
import { Battle } from "../src/combat";
import { vehicleObstacles } from "../src/mobility";
import { hullRadius } from "../src/weapons";
import { march, recruit, alive } from "../src/units";
import { tank } from "../src/armor";
import { moveMixed } from "../src/mixedMove";
import { snapshot, restore } from "../src/save";
import { reveal, explored, size } from "../src/fog";
import { newMatch } from "../src/modes";
import { request, logistics, costs, basesOf } from "../src/supply";

for (const id of ["valley", "forest"] as const) {
  test(id + " is deterministic, larger, and has settlements and cover", () => {
    const b = createMap(id),
      w = worlds[id];
    assert.deepEqual(b, createMap(id));
    assert.equal(worldOf(b), w);
    assert(w.extent > 36);
    assert(b.filter((o) => o.kind === "house").length >= 10);
    assert(b.filter((o) => o.kind === "tree").length > 100);
    for (const [x, z] of w.villages)
      assert(
        b.some(
          (o) =>
            o.kind === "house" &&
            Math.abs(o.x - x) <= 7 &&
            Math.abs(o.z - z) <= 7,
        ),
        "В каждой деревне есть доступные для занятия дома",
      );
    assert(
      b.some((o) => o.kind === "wall") && b.some((o) => o.kind === "fence"),
    );
    assert(free(pt(0, w.base), b, 1.83));
    for (const x of w.crossings) assert(free(pt(x, 0), b, 1.83));
  });
  test(
    id + " preserves boundaries in vehicle filters and temporary detours",
    () => {
      const b = createMap(id),
        filtered = vehicleObstacles(b, "heavy"),
        extended = inheritWorld(b, [...b]);
      assert.equal(worldOf(filtered).id, id);
      assert.equal(worldOf(extended).id, id);
      assert(free(pt(0, worlds[id].base), filtered, 1.83));
      assert(!free(pt(worlds[id].bound + 1, 20), filtered));
    },
  );
  test(
    id + " initial squads and reinforcements spawn at its own depots",
    () => {
      const g = new Battle(createMap(id), 0, 1, Math.random, true, true),
        w = worlds[id];
      assert.equal(g.worldId, id);
      assert.equal(g.supply!.nodes[0].z, w.hub);
      assert.equal(basesOf(g.supply)[0].z, w.base);
      for (const s of g.squads)
        for (const m of alive(s))
          assert(
            free(m, g.blocks, s.vehicle ? hullRadius(s.vehicle.kind) : 0.32),
          );
      assert.equal(request(g, 0, "infantry"), "");
      g.time = costs.infantry.time + 0.01;
      logistics(g, 0);
      assert(g.squads[6].men.every((m) => Math.abs(m.z - w.base) < 2));
    },
  );
  test(
    id + " mixed group reaches the opposite bank beyond the old boundary",
    () => {
      const blocks = createMap(id),
        w = worlds[id],
        all = [
          recruit(0, 0, w.hub + 4, 0, false, 2),
          tank(0, 1, 0, w.hub + 10, "armor", 2),
        ];
      assert.equal(moveMixed(all, pt(0, -w.hub), blocks, all), 0);
      const targets = all.map((s) => alive(s).map((m) => m.route.at(-1)!));
      for (let i = 0; i < 2200; i++) march(all, blocks, 0.05);
      assert(
        all.every((s, j) =>
          alive(s).every((m, i) => dist(m, targets[j][i]) < 0.3),
        ),
      );
    },
  );
  test(id + " saves its world, navigation binding and full fog grid", () => {
    const g = new Battle(
        createMap(id),
        0,
        1,
        Math.random,
        true,
        true,
        false,
        [2, 1],
      ),
      w = worlds[id];
    g.next = Infinity;
    const v = {
        x: 0,
        z: w.hub,
        zoom: 46,
        yaw: 0.27,
        selected: [0],
        fog: new Uint8Array(w.fog * w.fog),
      },
      saved = snapshot(g, v),
      copy = restore(saved);
    assert.equal(saved.schema, 2);
    assert.equal(copy.worldId, id);
    assert.equal(worldOf(copy.blocks).id, id);
    assert.equal(worldOf(vehicleObstacles(copy.blocks)).id, id);
    for (let i = 0; i < 20; i++) {
      g.step();
      copy.step();
    }
    assert.deepEqual(snapshot(g, v).state, snapshot(copy, v).state);
    assert.throws(() =>
      restore({ ...saved, view: { ...v, fog: new Uint8Array(9216) } }),
    );
  });
  test(
    id + " fog reveals distant troops and retains the expanded indexing",
    () => {
      const b = createMap(id),
        s = recruit(0, 0, worlds[id].hub + 4, 0);
      reveal([s], b);
      assert.equal(size, worlds[id].fog);
      assert.equal(explored.length, size * size);
      const x = Math.round(s.men[0].x),
        z = Math.round(s.men[0].z);
      assert.equal(explored[x + size / 2 + (z + size / 2) * size], 255);
    },
  );
}
test("large grid cell keys remain distinct on opposite sides of x=50", () => {
  const b = bindWorld([], "forest"),
    route = path(pt(-94, -94), pt(94, 94), b, 1.83);
  assert.deepEqual(route.at(-1), pt(94, 94));
  assert(route.every((p) => free(p, b, 1.83)));
  assert(route.length < 250);
});
test("forest has dry crossroads and German players face the Soviet army", () => {
  const b = createMap("forest"),
    g = newMatch(b, 1, 1, 2, "infantry");
  assert.deepEqual(g.armies, [2, 1]);
  assert(free(pt(20, 0), b));
  const training = newMatch(b, 2, 1, 4, "armor");
  assert.equal(training.worldId, "crossing");
});
