type RailState = { ids: number[]; width: number; target: HTMLElement };
const previous = new WeakMap<HTMLElement, RailState>();
export function revealSelection(rail: HTMLElement, ids: number[]) {
  const before = previous.get(rail),
    width = rail.clientWidth;
  const changed =
    ids.length !== before?.ids.length ||
    ids.some((id, i) => id !== before?.ids[i]);
  const id = changed
    ? ((before ? ids.find((id) => !before.ids.includes(id)) : undefined) ??
      ids[0])
    : before
      ? Number(before.target.id.slice(1))
      : ids[0];
  const target = rail.querySelector<HTMLElement>("#s" + id);
  if (!target) return;
  const active = document.activeElement;
  const focusInside = active instanceof HTMLElement && rail.contains(active);
  const focusMismatch =
    focusInside && !ids.includes(Number(active.id.slice(1)));
  if (
    !changed &&
    before?.width === width &&
    before.target === target &&
    !focusMismatch
  )
    return;
  if ((changed || focusMismatch) && focusInside) {
    target.focus({ preventScroll: true });
  }
  previous.set(rail, { ids: [...ids], width, target });
  const box = target.getBoundingClientRect(),
    viewport = rail.getBoundingClientRect();
  if (box.left < viewport.left) rail.scrollLeft += box.left - viewport.left;
  else if (box.right > viewport.right)
    rail.scrollLeft += box.right - viewport.right;
}
