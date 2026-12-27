import test from "node:test";
import assert from "node:assert/strict";
import {
  beginMarkers,
  reservePanel,
  siteMarker,
  unitMarker,
  warningMarker,
  warningBadges,
} from "../src/markers";
import { pt } from "../src/map";
test("site and unit labels avoid the reserved tutorial hint", () => {
  beginMarkers(740, 360);
  reservePanel(pt(370, 80), 592, 64);
  const site = siteMarker(pt(240, 70), "West ford");
  assert(site);
  assert(site.z > 123);
  const unit = unitMarker(2, pt(400, 90), false);
  if (unit) assert(unit.z > 127);
});
test("the lesson target can hide a conflicting sector label", () => {
  beginMarkers(740, 360);
  reservePanel(pt(370, 120), 300, 160);
  const label = siteMarker(pt(370, 110), "Bridge");
  assert.equal(label, undefined);
  beginMarkers(740, 360);
  assert(siteMarker(pt(370, 110), "Bridge"));
});

for (const [width, height] of [
  [640, 320],
  [740, 360],
  [844, 390],
])
  test(`artillery warnings reserve space before unit and sector labels at ${width}x${height}`, () => {
    beginMarkers(width, height);
    const anchor = pt(width / 2, height / 2);
    const a = warningMarker(0, anchor),
      b = warningMarker(1, anchor);
    assert(a && b);
    const disjoint = (
      p: { x: number; z: number },
      w: number,
      h: number,
      q: { x: number; z: number },
      v: number,
      k: number,
    ) =>
      Math.abs(p.x - q.x) >= (w + v) / 2 || Math.abs(p.z - q.z) >= (h + k) / 2;
    assert(disjoint(a, 132, 30, b, 132, 30));
    for (const [p, w, h] of [
      [unitMarker(5, anchor, true), 107, 23],
      [siteMarker(anchor, "Северный склад"), 101, 14],
    ] as const) {
      if (p) {
        assert(disjoint(a, 132, 30, p, w, h));
        assert(disjoint(b, 132, 30, p, w, h));
      }
    }
    assert.equal(warningBadges.size, 2);
    assert.equal(warningBadges.get(0), a);
  });
test("warning reservations clear with the frame and remain inside viewport edges", () => {
  beginMarkers(640, 320);
  const p = warningMarker(0, pt(5, 160));
  assert(p);
  assert(p.x >= 66 && p.x <= 640 - 66 && p.z >= 15 && p.z <= 320 - 15);
  beginMarkers(740, 360);
  assert.equal(warningBadges.size, 0);
  assert.equal(warningMarker(1, pt(-100, 150)), undefined);
  assert.equal(warningBadges.size, 0);
});
