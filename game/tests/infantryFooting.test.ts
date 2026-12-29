import test from "node:test";
import assert from "node:assert/strict";
import { bridgeDeck } from "../src/bridgeDeck";
import { infantryFooting } from "../src/infantryFooting";
import { height } from "../src/map";
import { worlds } from "../src/worlds";

test("each boot follows its own ground height and heading reverses its slope", () => {
  const x = -17,
    z = 13;
  const ground = height(x, z);
  const ahead = infantryFooting(worlds.crossing, x, z, 0, ground);
  const behind = infantryFooting(worlds.crossing, x, z, Math.PI, ground);
  assert.notEqual(ahead(-0.15, 0.3, 0).lift, ahead(0.15, 0.3, 0).lift);
  const north = ahead(0.15, -0.04, 0);
  const south = behind(-0.15, -0.04, 0);
  assert(north.pitch * south.pitch < 0);
  assert(Math.abs(north.pitch + south.pitch) < 1e-10);
  assert(Math.abs(north.lift - south.lift) < 1e-10);
});

test("boots on a bridge use the deck and the two ends of a boot can straddle it", () => {
  const { crossing, valley, forest } = worlds;
  assert.equal(bridgeDeck(-42, 0, valley, 0), 0.1);
  assert.equal(bridgeDeck(0, 0, valley, 0), 0);
  assert.equal(bridgeDeck(0, 0, forest, 0), 0);
  const deck = infantryFooting(crossing, 0, 0, 0, 0)(0.115, 0, 0);
  assert(Math.abs(deck.lift - 0.055) < 1e-10);
  assert.equal(Math.abs(deck.pitch), 0);
  const bank = infantryFooting(
    crossing,
    0,
    3.59,
    0,
    height(0, 3.59),
  )(0.115, 0, 0);
  assert(bank.pitch > 0);
  const tilted = infantryFooting(crossing, 0, 0, 0, 0)(0.115, 0, 0.38);
  assert(tilted.lift > deck.lift);
  assert.equal(tilted.pitch, 0.38);
});
