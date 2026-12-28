export type Army = 0 | 1 | 2;
export const armyNames = ["США", "Германия", "СССР"] as const;

// Team remains one of the two combat sides. Army identifies its equipment.
export function armyOf(s: { team: number; army?: Army }): Army {
  return s.army ?? (s.team as Army);
}
export function specialAllowed(army: Army, unit: "heavy" | "destroyer") {
  return army === 2 || unit === (army === 1 ? "heavy" : "destroyer");
}
