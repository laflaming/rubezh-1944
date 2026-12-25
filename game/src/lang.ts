export let english = false;
try {
  english = localStorage.getItem("language") === "en";
} catch {}
export function L(ru: string, en: string) {
  return english ? en : ru;
}
export function language(en: boolean) {
  english = en;
  document.documentElement.lang = en ? "en" : "ru";
  document.title = L("Рубеж 1944 · Переправа", "Rubezh 1944 · Crossing");
  try {
    localStorage.setItem("language", en ? "en" : "ru");
  } catch {}
}
if (typeof document !== "undefined") language(english);
