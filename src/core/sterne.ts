const FARBEN = ["#ffd23f", "#ff8c42", "#f25f8b", "#5cb947", "#8a6de0"];
const ANZAHL = 12;

const stern = (farbe: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37z" fill="${farbe}" stroke="${farbe}" stroke-width="8" stroke-linejoin="round"/></svg>`;

/** Lässt aus der Mitte des Elements bunte Sterne nach aussen fliegen. */
export function sterne(feld: HTMLElement, mitte: HTMLElement) {
  const weite = Math.min(mitte.offsetWidth, mitte.offsetHeight) * 0.75;
  for (let i = 0; i < ANZAHL; i++) {
    const winkel = (i / ANZAHL) * 2 * Math.PI;
    const element = document.createElement("span");
    element.className = "stern-fliegt";
    element.innerHTML = stern(FARBEN[i % FARBEN.length]!);
    element.style.left = `${mitte.offsetLeft + mitte.offsetWidth / 2}px`;
    element.style.top = `${mitte.offsetTop + mitte.offsetHeight / 2}px`;
    element.style.width = `${weite * 0.3}px`;
    element.style.setProperty("--x", `${Math.cos(winkel) * weite}px`);
    element.style.setProperty("--y", `${Math.sin(winkel) * weite}px`);
    element.addEventListener("animationend", () => element.remove());
    feld.append(element);
  }
}
