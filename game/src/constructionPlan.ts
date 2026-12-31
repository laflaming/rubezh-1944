import type { Battle } from "./combat";
import type { Squad } from "./units";
import type { Point } from "./map";
import {
  buildingPlacementReason,
  facilitySpecs,
  facilityName,
  type FacilityKind,
} from "./base";
import {
  fieldSpecs,
  fieldWorkReason,
  type FieldKind,
} from "./fieldEngineering";
import { buildStatus, sandbagShape, engineerRules } from "./engineer";
export type ConstructionKind =
  { base: FacilityKind } | { field: FieldKind } | { sandbags: true };
// The same read-only checks are used by the real order. No routes or payment here.
export function constructionPlan(
  g: Battle,
  s: Squad,
  kind: ConstructionKind,
  p: Point,
) {
  if ("base" in kind) {
    const c = facilitySpecs[kind.base];
    return {
      ...p,
      w: c.w,
      d: c.d,
      label: facilityName(g, s.team, kind.base),
      price: `${c.men} резервов · ${c.fuel} топлива`,
      reason: buildingPlacementReason(g, s, kind.base, p),
    };
  }
  if ("field" in kind) {
    const c = fieldSpecs[kind.field],
      ammo = kind.field === "atMine" && s.army === 0 ? 10 : c.ammo;
    return {
      ...p,
      w: c.w,
      d: c.d,
      label: c.label,
      price: `${c.men} резервов · ${ammo} боеп.`,
      reason: fieldWorkReason(g, s, kind.field, p),
    };
  }
  return {
    ...sandbagShape(s, p),
    label: "Мешки",
    price: `${engineerRules.cost} резервов`,
    reason: buildStatus(g, s, p),
  };
}
