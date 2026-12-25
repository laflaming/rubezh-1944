const previous = new WeakMap<HTMLElement, string>();
export function markup(element: HTMLElement, html: string) {
  if (previous.get(element) === html) return;
  previous.set(element, html);
  element.innerHTML = html;
}
