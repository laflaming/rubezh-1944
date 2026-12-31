// Decorative symbols do not replace the live Russian button labels.
export function setupCombatHud() {
  const symbols: Record<string, string> = {
    group:
      '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    back: '<path d="m11 5-7 7 7 7m9-14-7 7 7 7"/>',
    reverse: '<path d="M20 12H4m6-6-6 6 6 6"/>',
    repair:
      '<path d="m14 6 4 4m-9 5-5 5m5-5 6-6M14 3a6 6 0 0 0-5 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-5l-4 2-5-5 2-4Z"/>',
  };
  for (const [id, shape] of Object.entries(symbols)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
    document
      .getElementById(id)!
      .style.setProperty(
        "--order-icon",
        `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
      );
  }
  const hud = document.getElementById("hud")!;
  // Hints follow the actual number of command rows, including cancel labels.
  new ResizeObserver(([entry]) => {
    hud.style.setProperty(
      "--command-height",
      `${entry.borderBoxSize?.[0]?.blockSize ?? entry.target.getBoundingClientRect().height}px`,
    );
  }).observe(document.getElementById("actions")!);
}
