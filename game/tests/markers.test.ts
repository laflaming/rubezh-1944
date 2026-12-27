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

test("edge warnings find room around group shortcuts and dense controls", () => {
  beginMarkers(568, 320);
  const panels = [
    { x: 88, z: 221, w: 148, h: 46 },
    { x: 53, z: 125, w: 78, h: 78 },
    { x: 284, z: 285, w: 540, h: 46 },
    { x: 461, z: 225, w: 186, h: 46 },
    { x: 390, z: 173, w: 328, h: 46 },
  ];
  for (const p of panels) reservePanel(p, p.w, p.h);
  const a = warningMarker(0, pt(16.5, 223.8)),
    b = warningMarker(1, pt(16.5, 223.8));
  assert(a && b);
  for (const warning of [a, b]) {
    assert(
      warning.x >= 66 &&
        warning.x <= 502 &&
        warning.z >= 15 &&
        warning.z <= 305,
    );
    for (const p of panels)
      assert(
        Math.abs(warning.x - p.x) >= (132 + p.w) / 2 ||
          Math.abs(warning.z - p.z) >= (30 + p.h) / 2,
      );
  }
  assert(Math.abs(a.x - b.x) >= 132 || Math.abs(a.z - b.z) >= 30);
});
test("unit labels respect visible group shortcuts without an artillery warning", () => {
  beginMarkers(740, 360);
  const panel = { x: 88, z: 261, w: 148, h: 46 };
  reservePanel(panel, panel.w, panel.h);
  const p = unitMarker(0, pt(88, 274), false);
  assert(p);
  assert(
    Math.abs(p.x - panel.x) >= (50 + panel.w) / 2 ||
      Math.abs(p.z - panel.z) >= (23 + panel.h) / 2,
  );
});
