import { adjust, focus, ground, renderer, resize } from "./view";
export function controls(
  tap: (x: number, y: number) => void,
  preview: (x: number, y: number) => boolean,
  clearPreview: () => void,
  hold: (x: number, y: number) => boolean,
) {
  let pts = new Map<number, PointerEvent>(),
    drag = false,
    tracking = false;
  let timer: number | undefined;
  const c = renderer.domElement;
  c.onpointerdown = (e) => {
    window.clearTimeout(timer);
    c.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, e);
    drag = pts.size > 1;
    if (drag) clearPreview();
    tracking = !drag && preview(e.clientX, e.clientY);
    if (!tracking && !drag)
      timer = window.setTimeout(() => {
        if (!drag && pts.has(e.pointerId))
          tracking = hold(e.clientX, e.clientY);
      }, 380);
  };
  c.onpointermove = (e) => {
    let a = pts.get(e.pointerId);
    if (!a) return;
    if (tracking) {
      preview(e.clientX, e.clientY);
      pts.set(e.pointerId, e);
      return;
    }
    const other = [...pts.values()].find((v) => v !== a);
    if (other) {
      let dx = other.clientX,
        dy = other.clientY;
      let angle = (v: PointerEvent) =>
        Math.atan2(v.clientY - dy, v.clientX - dx);
      let len = (v: PointerEvent) =>
        Math.max(10, Math.hypot(v.clientY - dy, v.clientX - dx));
      adjust(angle(e) - angle(a), len(a) / len(e));
    } else {
      if (!drag && Math.hypot(e.clientX - a.clientX, e.clientY - a.clientY) < 7)
        return;
      if (!drag) clearPreview();
      drag = true;
      focus.add(ground(a.clientX, a.clientY).sub(ground(e.clientX, e.clientY)));
      adjust();
    }
    pts.set(e.pointerId, e);
  };
  c.onpointerup = (e) => {
    window.clearTimeout(timer);
    if (
      !drag &&
      pts.has(e.pointerId) &&
      (!tracking || preview(e.clientX, e.clientY))
    )
      tap(e.clientX, e.clientY);
    tracking = false;
    clearPreview();
    pts.delete(e.pointerId);
  };
  c.onpointercancel = (e) => {
    window.clearTimeout(timer);
    tracking = false;
    clearPreview();
    pts.delete(e.pointerId);
    drag = true;
  };
  c.onwheel = (e) => adjust(0, Math.exp(e.deltaY * 0.001));
  c.oncontextmenu = (e) => e.preventDefault();
  onresize = () => resize();
  onkeydown = (e) => {
    if (e.key == "q" || e.key == "e") adjust(e.key == "q" ? -0.15 : 0.15);
  };
}
