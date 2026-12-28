import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { decisionContacts } from "../src/decisionContacts";
import { createMap } from "../src/maps";
import { strategy } from "../src/strategy";
import { population } from "../src/supply";
import { alive } from "../src/units";

function nearby() {
  const g = new Battle([], 0, 2);
  for (const s of g.squads) for (const m of s.men) m.z *= 0.1;
  return g;
}
test("simultaneous observations retain positions before orders move an enemy", () => {
  const g = nearby(),
    s = g.squads[0];
  const before = alive(s).map((m) => ({ x: m.x, z: m.z }));
  decisionContacts(g, 0);
  for (const m of s.men) m.x += 8;
  const contact = decisionContacts(g, 1).find((u) => u.id === s.id)!;
  assert.deepEqual(
    contact.men.map((m) => ({ x: m.x, z: m.z })),
    before,
  );
  assert.notDeepEqual(contact.men, s.men);
});
test("a new simulation instant or repeated decision refreshes observations", () => {
  const g = nearby(),
    s = g.squads[2];
  const a = decisionContacts(g, 0).find((u) => u.id === s.id)!.men[0].x;
  s.men[0].x += 1;
  assert.equal(
    decisionContacts(g, 0).find((u) => u.id === s.id)!.men[0].x,
    a + 1,
  );
  s.men[0].x += 1;
  g.time += 0.05;
  assert.equal(
    decisionContacts(g, 0).find((u) => u.id === s.id)!.men[0].x,
    a + 2,
  );
});
test("decision observations exclude unseen enemies and same-instant replacements", () => {
  const g = nearby();
  g.squads[2].men[0].arrivedAt = g.time;
  for (const m of g.squads[3].men) m.z = -60;
  const contacts = decisionContacts(g, 0);
  assert(!contacts.some((s) => s.id === 3));
  assert.equal(contacts.find((s) => s.id === 2)!.men.length, 4);
});
test("forest garrison withdrawal has identical outcomes in both AI decision orders", () => {
  function run(first: number) {
    const g = new Battle(
      createMap("forest"),
      0,
      2,
      Math.random,
      true,
      true,
      false,
      [2, 1],
    );
    g.seed = 19537148;
    g.next = Infinity;
    for (let tick = 0; tick < 12000 && g.winner < 0; tick++) {
      if (tick % 25 === 0) {
        strategy(g, first);
        strategy(g, 1 - first);
      }
      g.step();
    }
    assert(g.winner >= 0);
    return {
      winner: g.winner,
      time: g.time,
      score: g.score,
      population: [population(g, 0), population(g, 1)],
      squads: g.squads,
    };
  }
  assert.deepEqual(run(0), run(1));
});
