import type { Battle } from "./combat";
import type { Squad } from "./units";

// Orders can move a garrison to its door immediately. Simultaneous AI teams
// must observe the field before either team issues orders at this instant.
// This transient cache expires at the next simulation time and is not used by
// rendering, targeting, or the next simulation step.
const frames = new WeakMap<
  Battle,
  { time: number; used: Set<number>; contacts: Squad[][] }
>();
export function decisionContacts(g: Battle, team: number) {
  let frame = frames.get(g);
  if (!frame || frame.time !== g.time || frame.used.has(team)) {
    frame = {
      time: g.time,
      used: new Set(),
      contacts: [0, 1].map((t) =>
        g
          .contacts(t)
          .map((s) => ({
            ...s,
            vehicle: s.vehicle ? { ...s.vehicle } : undefined,
            men: s.men
              .filter((m) => m.arrivedAt !== g.time)
              .map((m) => ({ ...m })),
          }))
          .filter((s) => s.men.length),
      ),
    };
    frames.set(g, frame);
  }
  frame.used.add(team);
  return frame.contacts[team];
}
