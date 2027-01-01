import type { Battle } from "./combat";
import { productionQueues } from "./productionQueues";
import { openFactory, productionTab } from "./basePanel";
let root: HTMLElement | undefined, previous: Battle | undefined;
const cards = new Map<string, HTMLElement>();
export function renderProductionQueues(g: Battle) {
  const container = document.getElementById("queue")!;
  if (root !== container) {
    root = container;
    cards.clear();
  }
  if (previous !== g) {
    container.replaceChildren();
    cards.clear();
    previous = g;
  }
  const rows = productionQueues(g);
  if (!rows.length) {
    container.textContent = g.supply?.teams[g.player].trained
      ? "Подготовка завершена"
      : "Производство свободно";
    cards.clear();
    return;
  }
  if (!container.querySelector(".queueGrid")) {
    container.replaceChildren();
    const title = document.createElement("b"),
      grid = document.createElement("div");
    title.className = "queueHeading";
    grid.className = "queueGrid";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Активные заказы производства");
    container.append(title, grid);
  }
  const count = rows.length;
  container.querySelector(".queueHeading")!.textContent =
    `Производство · ${count} ${count === 1 ? "заказ" : count < 5 ? "заказа" : "заказов"}`;
  const grid = container.querySelector<HTMLElement>(".queueGrid")!;
  for (const row of rows) {
    let card = cards.get(row.key);
    if (!card) {
      card = document.createElement(row.kind ? "button" : "div");
      card.className = "queueCard";
      card.dataset.queue = row.key;
      if (row.kind) {
        const kind = row.kind;
        card.onclick = () => {
          openFactory(g, kind);
          const tab = document.getElementById("facility-" + kind)!;
          tab.focus({ preventScroll: true });
          tab.scrollIntoView({ block: "nearest" });
        };
      }
      const label = document.createElement("b"),
        detail = document.createElement("small"),
        progress = document.createElement("progress");
      label.className = "queueUnit";
      detail.className = "queueDetail";
      const facility = document.createElement("span"),
        time = document.createElement("span");
      facility.className = "queueFacility";
      time.className = "queueTime";
      detail.append(facility, time);
      progress.max = 100;
      card.append(label, detail, progress);
      grid.append(card);
      cards.set(row.key, card);
    }
    const state = row.waiting ? "Готов · ожидает выхода" : `${row.remaining} с`;
    const description = `${row.label} · ${row.facility} · ${state}`;
    card.querySelector(".queueUnit")!.textContent = row.label;
    card.querySelector(".queueFacility")!.textContent = row.facility;
    card.querySelector(".queueTime")!.textContent = row.waiting
      ? "Ждёт выхода"
      : `${row.remaining} с`;
    card.title = description;
    card.setAttribute(
      "aria-label",
      row.kind ? `Открыть производство: ${description}` : description,
    );
    card.classList.toggle("active", !!row.kind && row.kind === productionTab());
    if (row.kind)
      card.setAttribute("aria-pressed", String(row.kind === productionTab()));
    const progress = card.querySelector("progress")!;
    progress.value = row.progress * 100;
    progress.setAttribute("aria-label", `Подготовка: ${row.label}`);
  }
  for (const [key, card] of cards)
    if (!rows.some((r) => r.key === key)) {
      card.remove();
      cards.delete(key);
    }
}
