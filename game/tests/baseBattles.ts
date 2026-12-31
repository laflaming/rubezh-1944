import { newMatch } from "../src/modes";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
import { snapshot, restore } from "../src/save";
import { worlds, type WorldId } from "../src/worlds";
import { population, popCap } from "../src/supply";
import { facilityReady } from "../src/base";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const only = process.argv.find((a) => a.startsWith("--world="))?.slice(8) as
  WorldId | undefined;
const rows: any[] = [];
mkdirSync("reports", { recursive: true });
for (const world of only
  ? [only]
  : (["crossing", "railway", "district"] as const))
  for (const army of [2, 0])
    for (const seed of [19441018, 19441019]) {
      const g = newMatch(createMap(world), army, 2, 2, "infantry", {
        baseBuilding: true,
      });
      g.next = Infinity;
      g.seed = seed;
      const view = {
        x: 0,
        z: worlds[world].hub,
        yaw: 0.27,
        zoom: 46,
        selected: [0],
        fog: new Uint8Array(worlds[world].fog ** 2),
      };
      let shadow: ReturnType<typeof restore> | undefined,
        compared = 0,
        maxRecords = 0,
        maxQueues = 0;
      const built = new Set<string>();
      const started = performance.now();
      const fingerprint = (g: typeof shadow) =>
        createHash("sha256")
          .update(JSON.stringify(snapshot(g!, view).state))
          .digest("hex");
      for (let tick = 0; tick < 18000 && g.winner < 0; tick++) {
        if (tick % 25 === 0)
          for (const t of [0, 1]) {
            strategy(g, t);
            if (shadow) strategy(shadow, t);
          }
        g.step();
        if (shadow) {
          shadow.step();
          assert.equal(fingerprint(g), fingerprint(shadow));
          if (++compared === 300) shadow = undefined;
        }
        if (tick === 1199) shadow = restore(snapshot(g, view));
        maxRecords = Math.max(maxRecords, g.base!.facilities.length);
        maxQueues = Math.max(
          maxQueues,
          g.base!.facilities.filter((f) => f.queue).length,
        );
        for (const f of g.base!.facilities)
          if (facilityReady(g, f)) built.add(`${f.team}/${f.kind}`);
        if (tick % 100 === 0) {
          for (const t of [0, 1]) {
            assert(population(g, t) <= popCap);
            const bank = g.supply!.teams[t];
            for (const v of [bank.men, bank.ammo, bank.fuel, g.score[t]])
              assert(Number.isFinite(v) && v >= 0);
          }
          for (const s of g.squads) {
            assert.equal(s.id, g.squads.indexOf(s));
            for (const m of s.men) assert(Number.isFinite(m.x + m.z + m.hp));
          }
        }
      }
      assert.equal(compared, 300);
      const row = {
        world,
        army,
        seed,
        seconds: Number(g.time.toFixed(2)),
        winner: g.winner,
        score: g.score,
        produced: g.supply!.teams.map((t) => t.produced),
        built: [...built].sort(),
        maxRecords,
        maxQueues,
        compared,
        wallMs: Number((performance.now() - started).toFixed(1)),
      };
      rows.push(row);
      writeFileSync(
        `reports/base-battles${only ? "-" + only : ""}.json`,
        JSON.stringify(rows, null, 2),
      );
      console.log(JSON.stringify(row));
    }
