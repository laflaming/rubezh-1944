import test from "node:test";
import assert from "node:assert/strict";
import { productionOverviewScene } from "./productionOverviewScene";
import { productionQueues } from "../src/productionQueues";
import { actionLabels } from "../src/actionLabels";
import { cancelProduction } from "../src/base";
import { costs, request } from "../src/supply";
import { Battle } from "../src/combat";
import { restore, snapshot } from "../src/save";
for (const army of [0, 1, 2] as const)
  test(`all four own queues are read-only and use army labels ${army}`, () => {
    const { g, t } = productionOverviewScene(army),
      before = JSON.stringify(g);
    const rows = productionQueues(g);
    assert.equal(rows.length, 4);
    assert.deepEqual(
      rows.map((r) => r.kind),
      ["hq", "barracks", "support", "motor"],
    );
    assert.equal(rows[0].label, actionLabels(army).engineer);
    assert.equal(rows[2].label, actionLabels(army).mortar);
    assert(
      rows.every(
        (r) =>
          r.remaining === costs[r.unit].time && r.progress === 0 && !r.waiting,
      ),
    );
    assert.equal(JSON.stringify(g), before);
    const other = productionQueues(g, 1 - t);
    assert(!other.some((r) => rows.some((own) => r.key === own.key)));
  });
test("elapsed preparation and a ready order awaiting exit never mutate the queue", () => {
  const { g } = productionOverviewScene();
  const now = g.time;
  g.time += 4;
  const scout = productionQueues(g).find((r) => r.unit === "scout")!;
  assert.equal(scout.remaining, 4);
  assert.equal(scout.progress, 0.5);
  g.time = now + 20;
  const before = JSON.stringify(g),
    rows = productionQueues(g);
  assert(rows.every((r) => r.progress === 1 && r.waiting && r.remaining === 0));
  assert.equal(JSON.stringify(g), before);
});
test("future deadlines clamp progress without changing the saved time", () => {
  const { g } = productionOverviewScene(2, true);
  const before = JSON.stringify(g);
  assert(
    productionQueues(g).every((r) => r.progress === 0 && r.remaining > 60),
  );
  assert.equal(JSON.stringify(g), before);
});
test("cancelled, destroyed, and unfinished facilities leave the overview without a refund side effect", () => {
  const { g, t } = productionOverviewScene();
  const f = g.base!.facilities.find(
    (f) => f.team === t && f.kind === "barracks",
  )!;
  const bank = g.supply!.teams[t],
    men = bank.men;
  assert.equal(cancelProduction(g, t, f.id), "");
  assert.equal(bank.men, men + costs.infantry.men);
  const hq = g.base!.facilities.find((f) => f.team === t && f.kind === "hq")!;
  g.blocks[hq.block].hp = 0;
  const support = g.base!.facilities.find(
    (f) => f.team === t && f.kind === "support",
  )!;
  g.blocks[support.block].unfinished = true;
  const before = JSON.stringify(g);
  assert.deepEqual(
    productionQueues(g).map((r) => r.kind),
    ["motor"],
  );
  assert.equal(JSON.stringify(g), before);
});
test("save/load keeps every queue and its progress without new save fields", () => {
  const { g, view } = productionOverviewScene();
  g.time += 3.25;
  const data = snapshot(g, view),
    copy = restore(data);
  assert.deepEqual(productionQueues(copy), productionQueues(g));
  assert(!JSON.stringify(data).includes("queueGrid"));
  assert(!JSON.stringify(data).includes("ProductionRow"));
});
test("legacy headquarters and non-supply battles preserve their queues", () => {
  const g = new Battle([], 0, 1, Math.random, true, true);
  g.base = undefined;
  g.supply!.teams[0].men = 480;
  for (const s of g.side(0)) if (!s.engineer) for (const m of s.men) m.hp = 0;
  assert.equal(request(g, 0, "engineer"), "");
  const rows = productionQueues(g);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].key, "legacy");
  assert.equal(rows[0].kind, undefined);
  assert.equal(rows[0].facility, "Штаб");
  const before = JSON.stringify(g);
  productionQueues(g);
  assert.equal(JSON.stringify(g), before);
  g.supply = undefined;
  assert.deepEqual(productionQueues(g), []);
});
