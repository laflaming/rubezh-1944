import test from "node:test";
import assert from "node:assert/strict";
import { Battle } from "../src/combat";
import { observe, reportBook, lifetime } from "../src/recon";
import { tank } from "../src/armor";
import { pt } from "../src/map";
import { recruit } from "../src/units";
for (const team of [0, 1]) {
  test("hidden losses and movement cannot update a report " + team, () => {
    const g = new Battle([], team);
    const friend = tank(team, 0, 0, 12),
      enemy = tank(1 - team, 1, 0, -12);
    g.squads = [friend, enemy];
    const book = reportBook();
    const tick = (time: number) =>
      observe(book, g.contacts(team), g.side(team), g.blocks, time);
    assert.deepEqual(tick(0), []);
    assert.equal(book.size, 1);
    friend.men[0].z = 25;
    const first = tick(1);
    assert.equal(first.length, 1);
    assert.equal(first[0].vehicle, true);
    assert.equal(first[0].z, -12);
    enemy.men[0].x = 14;
    enemy.men[0].hp = 0;
    assert.deepEqual(tick(2), first);
    assert.deepEqual(tick(lifetime), []);
    assert.equal(book.size, 0);
  });
}
test("reacquiring a contact replaces its old position and a clear empty spot removes it", () => {
  const friend = tank(0, 0, 0, 10),
    enemy = tank(1, 1, 0, -10);
  const book = reportBook([{ id: 1, time: 0, x: 25, z: -30, vehicle: true }]);
  assert.deepEqual(observe(book, [enemy], [friend], [], 1), []);
  assert.equal(book.get(1)?.x, 0);
  assert.deepEqual(observe(book, [], [friend], [], 2), []);
  assert.equal(book.size, 0);
});
test("only observed men contribute to a report", () => {
  const g = new Battle([]);
  const observer = tank(0, 0, 0, 12),
    inf = recruit(1, 0, -25, 1);
  g.squads = [observer, inf];
  const book = reportBook();
  Object.assign(inf.men[0], pt(1, -12));
  observe(book, g.contacts(0), [observer], [], 3);
  assert.deepEqual([book.get(1)?.x, book.get(1)?.z], [1, -12]);
  assert.equal(book.get(1)?.vehicle, false);
});
test("a saved report retains its original deadline and cannot travel back in time", () => {
  const saved = [{ id: 1, time: 2, x: 0, z: 0, vehicle: true }];
  const book = reportBook(saved);
  assert.equal(observe(book, [], [], [], 10).length, 1);
  assert.equal(observe(book, [], [], [], 11).length, 0);
  assert.equal(observe(reportBook(saved), [], [], [], 1).length, 0);
  assert.equal(reportBook().size, 0);
});
