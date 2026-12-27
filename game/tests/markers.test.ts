import test from "node:test";
import assert from "node:assert/strict";
import {
  beginMarkers,
  reservePanel,
  siteMarker,
  unitMarker,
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
