import type { Squad } from "./units";
import { dist } from "./map";

export function rank(s: Squad) {
  return s.xp >= 12 ? 2 : s.xp >= 5 ? 1 : 0;
}
export function recover(s: Squad, dt: number, rallied = false) {
  const count = s.men.filter((m) => m.hp > 0).length;
  const lost = Math.max(0, s.strength - count);
  s.strength = count;
  const veteran = rank(s);
  const quiet = s.stress < 0.18 && !s.men.some((m) => m.hp > 0 && m.alert > 0);
  const rate = rallied
    ? 0.085
    : quiet
      ? s.inside
        ? 0.05
        : 0.03
      : s.stress > 0.62
        ? -0.062
        : 0;
  s.morale = Math.min(
    1,
    Math.max(0, s.morale - lost * (0.175 - 0.025 * veteran) + dt * rate),
  );
  s.stress = Math.max(
    0,
    s.stress -
      dt *
        (rallied ? 0.42 : 0.095) *
        (1 + 0.12 * veteran) *
        (0.72 + 0.28 * s.morale),
  );
}
export function accuracy(s: Squad) {
  return (1 + 0.045 * rank(s)) * (0.7 + 0.3 * s.morale);
}
export function resetBounds(s: Squad) {
  s.byRush = false;
  s.bounding = false;
  s.leg = 0;
  for (const m of s.men) m.covering = false;
}
// Fire teams keep their original indices even after casualties.
export function rotateTeams(s: Squad, dt: number) {
  const men = s.men.filter((m) => m.hp > 0);
  const moving = men.filter((m) => m.route.length);
  if (
    !s.bounding ||
    s.house != null ||
    s.boarding != null ||
    men.length < 2 ||
    !moving.length
  ) {
    resetBounds(s);
    return;
  }
  if (!s.leg) {
    s.wave = 0;
    men.forEach((m, i) => (m.fireteam = i % 2));
  }
  if (s.leg >= 1.65 || !moving.some((m) => m.fireteam === s.wave)) {
    s.wave = 1 - s.wave;
    s.leg = 0;
  }
  s.leg += dt;
  for (const m of men) {
    m.covering = m.fireteam !== s.wave && m.route.length > 0;
    if (m.covering) {
      m.walk = 0;
      m.alert = Math.max(m.alert, 0.35);
      if (m.kick <= 0 && m.cool <= 0 && dist(m, s.goal) > 0.1)
        m.angle = Math.atan2(s.goal.x - m.x, s.goal.z - m.z);
    }
  }
}
