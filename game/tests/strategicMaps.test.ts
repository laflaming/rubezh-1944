import test from "node:test";
import assert from "node:assert/strict";
import { createMap } from "../src/maps";
import { worlds } from "../src/worlds";
import { free, dist, pt } from "../src/map";
import { vehiclePath } from "../src/mobility";
import { Battle } from "../src/combat";
import { alive } from "../src/units";
import { newMatch } from "../src/modes";
import {
  createSupply,
  connected,
  income,
  logistics,
  supplied,
  request,
} from "../src/supply";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
for (const id of ["farmland", "railway"] as const) {
  const w = worlds[id];
  const game = () => {
    const g = new Battle(
      createMap(id),
      0,
      2,
      Math.random,
      true,
      true,
      false,
      [2, 1],
    );
    g.next = Infinity;
    g.seed = 19440814;
    return g;
  };
  test(
    id +
      " has a distinct reproducible larger layout and nine clear capture sites",
    () => {
      const blocks = createMap(id);
      assert.deepEqual(blocks, createMap(id));
      assert(w.extent > 96);
      assert.equal(w.sectors!.length, 9);
      assert(blocks.filter((b) => b.kind === "house").length >= 16);
      assert(blocks.filter((b) => b.kind === "wall").length >= 12);
      for (const n of w.sectors!)
        assert(free(n, blocks, 1.83), JSON.stringify(n));
      assert(free(pt(0, w.base), blocks, 1.83));
      if (id === "railway")
        for (const b of blocks)
          assert(
            Math.abs(b.x) - b.w / 2 >= 22 || Math.abs(b.z) - b.d / 2 >= 90,
            "Железнодорожный двор свободен от домов и деревьев",
          );
    },
  );
  test(
    id + " preserves all three armies, modes, and valid initial deployment",
    () => {
      for (const army of [0, 1, 2])
        for (const mode of [0, 1, 2, 3, 5]) {
          const g = newMatch(createMap(id), army, 2, mode, "infantry");
          assert.equal(g.worldId, id);
          assert.equal(g.armies[g.player], army);
          if (mode === 2 || mode === 5) assert.equal(g.supply!.nodes.length, 9);
          for (const s of g.squads)
            for (const m of alive(s))
              assert(free(m, g.blocks, s.vehicle ? 1.83 : 0.32));
        }
    },
  );
  test(
    id +
      " has complete heavy vehicle routes from the base to every capture site",
    () => {
      const b = createMap(id);
      for (const n of w.sectors!) {
        const route = vehiclePath(
          pt(0, w.base),
          n,
          b,
          "heavy",
          1.83,
          w.extent * 4,
        );
        assert(
          route.length && dist(route.at(-1)!, n) < 0.01,
          JSON.stringify(n),
        );
      }
    },
  );
  test(
    id +
      " capture provides ammunition but only a connected victory point drains score",
    () => {
      const g = game(),
        s = g.supply!,
        baseline = income(s, 0),
        point = s.nodes[5];
      for (const m of g.squads[0].men) Object.assign(m, pt(point.x, point.z));
      logistics(g, 5.1);
      assert.equal(point.owner, 0);
      assert(connected(s, 0, 5));
      assert(income(s, 0).ammo > baseline.ammo + 1);
      assert.equal(income(s, 0).flags, 0);
      assert.deepEqual(g.score, [120, 120]);
      for (const m of g.squads[0].men)
        Object.assign(m, pt(s.nodes[2].x, s.nodes[2].z));
      logistics(g, 5.1);
      assert.equal(s.nodes[2].owner, 0);
      assert.equal(income(s, 0).flags, 1);
      assert(g.score[1] < 120);
    },
  );
  test(
    id +
      " contested or lost intermediate territory cuts income and field repairs",
    () => {
      const s = createSupply(id);
      s.nodes[5].owner = s.nodes[2].owner = 0;
      assert(connected(s, 0, 2));
      assert(supplied(s, 0, s.nodes[2]));
      s.nodes[5].contested = true;
      assert(!connected(s, 0, 2));
      assert(!supplied(s, 0, s.nodes[2]));
      assert.equal(income(s, 0).flags, 0);
      s.nodes[5].contested = false;
      s.nodes[5].owner = 1;
      assert(!connected(s, 0, 2));
      for (const i of [6, 3, 8]) s.nodes[i].owner = 0;
      assert(connected(s, 0, 2));
      assert(supplied(s, 0, s.nodes[2]));
      s.nodes[0].contested = true;
      assert(!connected(s, 0, 2));
    },
  );
  test(
    id +
      " income differentiates fuel from ammo without counting resource sites as victory flags",
    () => {
      const s = createSupply(id),
        baseline = income(s, 0);
      s.nodes[6].owner = 0;
      assert(income(s, 0).fuel > baseline.fuel + 1);
      assert.equal(income(s, 0).flags, 0);
      s.nodes[5].owner = 0;
      assert(income(s, 0).ammo > baseline.ammo + 1);
      s.nodes[3].owner = 0;
      assert.equal(income(s, 0).flags, 1);
    },
  );
  test(
    id +
      " AI first claims an adjacent resource link rather than an isolated enemy rear",
    () => {
      const g = game();
      strategy(g, 0);
      for (const s of g.squads.slice(0, 2))
        assert(
          [5, 6].some((i) => dist(s.goal, g.supply!.nodes[i]) < 8),
          JSON.stringify(s.goal),
        );
    },
  );
  test(
    id +
      " saves and continues capture, supply links, fog and production exactly",
    () => {
      const g = game();
      g.supply!.nodes[5].owner = 0;
      g.supply!.nodes[2].owner = 0;
      assert.equal(request(g, 0, "infantry"), "");
      const data = snapshot(g, {
          x: 100,
          z: 80,
          yaw: 0.7,
          zoom: 60,
          selected: [0],
          fog: new Uint8Array(w.fog * w.fog),
        }),
        copy = restore(data);
      assert.equal(copy.worldId, id);
      assert.equal(copy.supply!.nodes.length, 9);
      for (let i = 0; i < 80; i++) {
        g.step();
        copy.step();
      }
      assert.deepEqual(copy.squads, g.squads);
      assert.deepEqual(copy.supply, g.supply);
      assert.deepEqual(copy.score, g.score);
    },
  );
}
