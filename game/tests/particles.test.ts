import test from "node:test";
import assert from "node:assert/strict";
import { impactBudget } from "../src/particles";

test("All 32 visible hits retain smoke and debris without exhausting the pools", () => {
  for (let n = 1; n <= 32; n++) {
    const { clouds, fragments } = impactBudget(n);
    assert.ok(clouds >= 2 && n * clouds <= 80);
    assert.ok(fragments >= 3 && n * fragments <= 96);
  }
  assert.deepEqual(impactBudget(1), { clouds: 10, fragments: 9 });
  assert.deepEqual(impactBudget(0), { clouds: 0, fragments: 0 });
});
