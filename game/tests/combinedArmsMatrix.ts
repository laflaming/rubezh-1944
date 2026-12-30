import assert from "node:assert/strict";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { performance } from "node:perf_hooks";
import { combinedCases, combinedArmy, caseId } from "./combinedArmsFixture";
import { snapshot, restore } from "../src/save";
import { alive } from "../src/units";
import { population, popCap, connected } from "../src/supply";
import type { Battle } from "../src/combat";

mkdirSync("reports", { recursive: true });
const pilot = process.argv.includes("--pilot");
const output = pilot
  ? "reports/combined-arms-pilot.json"
  : "reports/combined-arms.json";
const cases = pilot ? combinedCases.slice(0, 2) : combinedCases;
const rows: any[] = [];
const sourceCommit = execFileSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
const version = JSON.parse(readFileSync("package.json", "utf8")).version;
const runtimeFiles = execFileSync("git", ["ls-files", "src"], {
  encoding: "utf8",
})
  .trim()
  .split("\n");
const runtimeFingerprint = createHash("sha256")
  .update(
    JSON.stringify(
      runtimeFiles.map((p) => [
        p,
        createHash("sha256").update(readFileSync(p)).digest("hex"),
      ]),
    ),
  )
  .digest("hex");
const fingerprint = (g: Battle, v: ReturnType<typeof combinedArmy>["view"]) =>
  createHash("sha256")
    .update(JSON.stringify(snapshot(g, v).state))
    .digest("hex");
for (const config of cases) {
  const id = caseId(config);
  if (rows.some((r) => r.id === id)) continue;
  const started = performance.now();
  let { g, view, opening, preparationSeconds } = combinedArmy(config);
  const originalProduced = g.supply!.teams.map((b) => b.produced);
  const metrics = {
    shells: {} as Record<string, number>,
    jobs: { sandbags: 0, repair: 0 },
    repairStarts: 0,
    supplyCuts: 0,
    supplyConnections: 0,
    maxSquads: g.squads.length,
    maxActors: 0,
    maxPopulation: [0, 0],
    maxStateBytes: 0,
  };
  let seenShells = new WeakSet<object>(),
    seenJobs = new WeakSet<object>(),
    lastRepair = new Set<number>();
  let links = [0, 1].map((t) =>
    g.supply!.nodes.map((_, i) => connected(g.supply!, t, i)),
  );
  const samples: any[] = [],
    loads: any[] = [];
  let shadow: Battle | undefined,
    shadowLeft = 0;
  const maxTicks = (config.profile === "long" ? 600 : 480) * 20;
  for (let tick = 0; tick < maxTicks && g.winner < 0; tick++) {
    if (tick % 25 === 0) {
      g.think(g.player);
      shadow?.think(shadow.player);
    }
    g.step();
    shadow?.step();
    for (const f of g.shells)
      if (!seenShells.has(f)) {
        seenShells.add(f);
        const key = `${f.team}/${f.kind ?? "armor"}`;
        metrics.shells[key] = (metrics.shells[key] ?? 0) + 1;
      }
    for (const s of g.squads) {
      const job = s.engineer?.job;
      if (job && !seenJobs.has(job)) {
        seenJobs.add(job);
        metrics.jobs[job.kind]++;
      }
    }
    const repairing = new Set(
      g.squads.filter((s) => s.vehicle?.repair).map((s) => s.id),
    );
    for (const id of repairing) if (!lastRepair.has(id)) metrics.repairStarts++;
    lastRepair = repairing;
    const now = [0, 1].map((t) =>
      g.supply!.nodes.map((_, i) => connected(g.supply!, t, i)),
    );
    now.forEach((list, t) =>
      list.forEach((value, i) => {
        if (links[t][i] && !value) metrics.supplyCuts++;
        if (!links[t][i] && value) metrics.supplyConnections++;
      }),
    );
    links = now;
    metrics.maxSquads = Math.max(metrics.maxSquads, g.squads.length);
    metrics.maxActors = Math.max(
      metrics.maxActors,
      g.squads.flatMap(alive).length,
    );
    if (shadow && --shadowLeft === 0) {
      assert.equal(
        fingerprint(g, view),
        fingerprint(shadow, view),
        `${id}: divergence after loading`,
      );
      g = shadow;
      shadow = undefined;
      seenShells = new WeakSet(g.shells);
      seenJobs = new WeakSet(
        g.squads.flatMap((s) => (s.engineer?.job ? [s.engineer.job] : [])),
      );
      loads.at(-1).verifiedSeconds = 6;
    }
    if (tick + 1 === 600 || (tick + 1 === 3600 && config.profile === "long")) {
      const data = snapshot(g, view);
      shadow = restore(data);
      shadowLeft = 120;
      loads.push({ at: g.time, verifiedSeconds: 0 });
      if (
        config.world === "farmland" &&
        config.ally === 2 &&
        config.mode === "supply" &&
        config.profile === "standard" &&
        tick + 1 === 600
      )
        writeFileSync(
          "reports/combined-arms-checkpoint.json",
          JSON.stringify({
            ...data,
            view: { ...data.view, fog: Array.from(data.view.fog) },
          }),
        );
    }
    if (tick % 100 === 0) {
      for (const [index, s] of g.squads.entries()) {
        assert.equal(s.id, index, `${id}: squad ID`);
        assert.equal(s.army, g.armies[s.team], `${id}: army`);
        for (const m of s.men)
          assert(Number.isFinite(m.x + m.z + m.hp), `${id}: nonfinite unit`);
      }
      for (const t of [0, 1]) {
        const bank = g.supply!.teams[t];
        for (const n of [bank.men, bank.ammo, bank.fuel, g.score[t]])
          assert(Number.isFinite(n) && n >= -1e-8, `${id}: invalid resources`);
        const pop = population(g, t);
        assert(pop <= popCap, `${id}: population ${pop}`);
        metrics.maxPopulation[t] = Math.max(metrics.maxPopulation[t], pop);
        assert(
          g.blocks.filter((b) => b.fieldwork === t).length <= 6,
          `${id}: fieldwork limit`,
        );
      }
    }
    if (tick % 400 === 0) {
      const bytes = JSON.stringify(snapshot(g, view)).length;
      metrics.maxStateBytes = Math.max(metrics.maxStateBytes, bytes);
      samples.push({
        time: Number(g.time.toFixed(2)),
        score: g.score.map((n) => Number(n.toFixed(2))),
        population: [0, 1].map((t) => population(g, t)),
        alive: [0, 1].map((t) => g.side(t).length),
        records: g.squads.length,
        fieldworks: [0, 1].map(
          (t) => g.blocks.filter((b) => b.fieldwork === t).length,
        ),
      });
    }
  }
  if (shadow)
    assert.equal(
      fingerprint(g, view),
      fingerprint(shadow, view),
      `${id}: final loaded state`,
    );
  assert(loads.length > 0, `${id}: no loading checkpoint`);
  const row = {
    id,
    config,
    sourceCommit,
    version,
    runtimeFingerprint,
    preparationSeconds,
    opening,
    seconds: Number(g.time.toFixed(2)),
    winner: g.winner,
    completed: g.winner >= 0,
    score: g.score,
    producedDuringBattle: g.supply!.teams.map(
      (b, t) => b.produced - originalProduced[t],
    ),
    captures: g.supply!.teams.map((b) => b.captured),
    metrics,
    loads,
    samples,
    wallClockMs: Number((performance.now() - started).toFixed(1)),
  };
  rows.push(row);
  writeFileSync(output, JSON.stringify(rows, null, 2));
  console.log(
    JSON.stringify({
      id,
      seconds: row.seconds,
      winner: row.winner,
      shells: metrics.shells,
      jobs: metrics.jobs,
      loads: loads.length,
      wallClockMs: row.wallClockMs,
    }),
  );
}
