const ANZAHL = 26;
const FARBEN = ["#ffd23f", "#ff9f1c", "#fff3a0", "#ff7b2e"];
const STERN = "M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37z";

/** Sprüht etwa eine Sekunde lang Funken und Sternchen rund um einen Wagen. */
export function funken(feld: HTMLElement, wagen: HTMLElement) {
  const element = document.createElement("div");
  element.className = "buchstaben-funken";
  const { left, top, width } = wagen.style;
  Object.assign(element.style, { left, top, width, height: width });
  element.innerHTML = Array.from({ length: ANZAHL }, (_, i) => {
    const winkel = ((i + Math.random() * 0.8) / ANZAHL) * 2 * Math.PI;
    const weite = 60 + Math.random() * 35;
    const farbe = FARBEN[i % FARBEN.length]!;
    const form = i % 3 === 0 ? `<path d="${STERN}"/>` : `<circle cx="50" cy="50" r="26"/>`;
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="--winkel:${winkel}rad;--weite:${weite};animation-delay:${Math.round(Math.random() * 300)}ms" fill="${farbe}">${form}</svg>`;
  }).join("");
  feld.append(element);
  window.setTimeout(() => element.remove(), 1100);
}
