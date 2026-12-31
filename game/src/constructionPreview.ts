import type { constructionPlan } from "./constructionPlan";
import type { Point } from "./map";
const layer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
layer.id = "constructionPreview";
layer.setAttribute("aria-hidden", "true");
layer.innerHTML = '<path/><circle r="10"/><path class="symbol"/>';
export function constructionPreview(
  plan: ReturnType<typeof constructionPlan> | undefined,
  project: (p: Point, h?: number) => Point,
) {
  if (!layer.parentNode) document.getElementById("hud")!.prepend(layer);
  layer.style.display = plan ? "block" : "none";
  if (!plan) return;
  layer.dataset.state = plan.reason ? "invalid" : "valid";
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([x, z]) =>
    project(
      { x: plan.x + (x * plan.w) / 2, z: plan.z + (z * plan.d) / 2 },
      0.15,
    ),
  );
  layer.children[0].setAttribute(
    "d",
    corners
      .map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.z.toFixed(1))
      .join(" ") + " Z",
  );
  const c = project(plan, 0.2);
  layer.children[1].setAttribute("cx", String(c.x));
  layer.children[1].setAttribute("cy", String(c.z));
  layer.children[2].setAttribute(
    "d",
    plan.reason
      ? `M${c.x - 3} ${c.z - 3}l6 6m-6 0l6 -6`
      : `M${c.x - 4} ${c.z}l3 3l5 -6`,
  );
  return `${plan.label} · ${plan.price} · ${plan.reason || "Место подходит"} · Отпустите для приказа`;
}
