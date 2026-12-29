import type { World } from "./worlds";

export const deckWidth = 6.9;
export const plankHeight = 0.13;
export const plankDepth = 0.465;
export const plankSpacing = 0.48;
export const planksPerSide = 7;
export const deckY = 0.035;

export const deckTop = deckY + plankHeight / 2;
export const deckEnd = planksPerSide * plankSpacing + plankDepth / 2;

export function bridgeDeck(x: number, z: number, world: World, ground: number) {
  if (
    Math.abs(z) <= deckEnd &&
    world.bridges.some((center) => Math.abs(x - center) <= deckWidth / 2)
  ) {
    return Math.max(ground, deckTop);
  }
  return ground;
}
