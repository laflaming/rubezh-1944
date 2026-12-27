import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { village } from "../src/map";
import { debrief } from "../src/debrief";
test("ongoing battles reveal no final statistics", () => {
  const g = new Battle(village());
  assert.equal(debrief(g), "");
  g.squads[2].men[0].hp = 0;
  assert.equal(debrief(g), "");
});
test("combined arms reports all infantry and vehicle losses", () => {
  const g = new Battle(village(), 0, 1, Math.random, true);
  g.winner = 0;
  g.squads[0].men[0].hp = 0;
  g.squads[2].men.forEach((m) => (m.hp = 0));
  g.squads[5].men[0].hp = 0;
  const html = debrief(g);
  assert.match(html, /<th>Потери пехоты<\/th><td>1<\/td><td>5<\/td>/);
  assert.match(html, /<th>Бойцов осталось<\/th><td>9<\/td><td>5<\/td>/);
  assert.match(html, /<th>Потери техники<\/th><td>0<\/td><td>1<\/td>/);
  assert.ok(!html.includes("Захваты"));
});
test("annihilation omits irrelevant victory points and infantry-only omits vehicles", () => {
  const g = new Battle(village());
  g.winner = 2;
  g.annihilation = true;
  const html = debrief(g);
  assert.ok(!html.includes("Очки") && !html.includes("Потери техники"));
  assert.ok(html.includes("Потери пехоты"));
});
test("supply includes replacement losses and capture counts", () => {
  const g = new Battle(village(), 0, 1, Math.random, true, true);
  g.winner = 1;
  g.supply!.teams[0].replaced = 3;
  g.squads[0].men[0].hp = 0;
  const html = debrief(g);
  assert.match(html, /<th>Потери пехоты<\/th><td>4<\/td><td>0<\/td>/);
  assert.ok(html.includes("Захваты") && html.includes("Очки"));
});
