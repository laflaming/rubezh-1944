import test from "node:test";
import assert from "node:assert/strict";
import { drive, tank } from "../src/armor";
import { scoutWheelAngle } from "../src/scoutSteering";
import { order } from "../src/units";
import type { Block } from "../src/map";

for (const reverse of [false, true]) {
  test(`BA-64 front wheels follow the accepted turn, reverse=${reverse}`, () => {
    const s = tank(0, 0, 0, 10, "scout", 2);
    const blocks: Block[] = [];
    const direction = reverse ? -1 : 1;
    s.men[0].angle = 0;
    order(s, { x: 8 * direction, z: 10 + 16 * direction }, blocks);
    s.vehicle!.reverse = reverse;
    const start = s.men[0].phase;
    drive(s, blocks, [s], 0.05);
    assert.equal(Math.sign(s.men[0].phase - start), direction);
    const left = scoutWheelAngle(s.vehicle!, -1);
    const right = scoutWheelAngle(s.vehicle!, 1);
    assert.equal(Math.sign(right), direction);
    assert(right > left);
    assert(Math.max(Math.abs(left), Math.abs(right)) < 0.72);
    assert.equal(scoutWheelAngle({ ...s.vehicle! }, 1), 0);
    s.men[0].route = [];
    s.vehicle!.speed = 0;
    drive(s, blocks, [s], 0.05);
    assert.equal(scoutWheelAngle(s.vehicle!, 1), 0);
  });
}
