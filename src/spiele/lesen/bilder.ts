import { figurKopf } from "../fuettern/figuren";

/** Oben, Seite und Rand */
const FARBEN = [
  ["#ff9aa3", "#ee6f7c", "#cf4f5e"],
  ["#8cc6f5", "#4f9fe0", "#357fbd"],
  ["#ffcf7d", "#f2a33a", "#cf8220"],
  ["#bba9f0", "#8f78d8", "#6f59b8"],
] as const;

/** Auf dieser Höhe im Podestbild steht die Unterkante des Objekts */
export const STANDHOEHE = 106;

/** Rundes Podest, das Objekt steht frei darauf. */
export function podest(objekt: string, nummer: number) {
  const [oben, seite, rand] = FARBEN[nummer % FARBEN.length]!;
  return `<svg viewBox="0 0 120 142" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="60" cy="130" rx="58" ry="11" fill="#2f6b1f" opacity="0.3"/>
    <path d="M6 103V125A54 13 0 0 0 114 125V103z" fill="${seite}"/>
    <path d="M6 118V125A54 13 0 0 0 114 125V118A54 13 0 0 1 6 118z" fill="${rand}"/>
    <ellipse cx="60" cy="103" rx="54" ry="13" fill="${oben}"/>
    <ellipse cx="60" cy="102" rx="34" ry="6" opacity="0.15"/>
    <g class="lesen-objekt"><svg x="10" y="4" width="100" height="100">${objekt}</svg></g>
  </svg>`;
}

/** Fliegt nach links, am Steuer sitzt der Bär. */
export const flugzeug = `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M96 48L104 16Q105 12 109 12H115Q118 12 117 16L112 52z" fill="#c93f3a"/>
  <svg x="42" y="2" width="40" height="40">${figurKopf("baer")}</svg>
  <path d="M34 40Q36 25 47 23" fill="none" stroke="#dff4ff" stroke-width="5" stroke-linecap="round"/>
  <path d="M14 52Q14 37 32 37H84Q104 38 116 47Q118 50 114 53Q96 70 66 71H34Q14 71 14 52z" fill="#ea5a50"/>
  <path d="M16 60Q60 68 112 54Q96 70 66 71H34Q19 71 16 60z" fill="#c93f3a"/>
  <path d="M26 43H76" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  <path d="M44 54H84Q90 54 88 59L84 64Q82 67 78 67H46Q39 67 39 60.500T44 54z" fill="#ffd257"/>
  <path d="M40 70L36 80M56 71L60 80" stroke="#5a606b" stroke-width="4"/>
  <circle cx="35" cy="82" r="7" fill="#4a4f58"/><circle cx="35" cy="82" r="3" fill="#ffd257"/>
  <circle cx="61" cy="82" r="7" fill="#4a4f58"/><circle cx="61" cy="82" r="3" fill="#ffd257"/>
  <ellipse class="lesen-propeller" cx="9" cy="53" rx="3.5" ry="24" fill="#8a6a45"/>
  <circle cx="11" cy="53" r="6" fill="#ffd257"/>
</svg>`;

const wolke = (x: number, y: number, breite: number) =>
  `<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="left:${x}%;top:${y}%;width:${breite}%"><path d="M20 46A15 15 0 0 1 20 17A22 22 0 0 1 60 12A18 18 0 0 1 82 46z" fill="#fff" opacity="0.75"/></svg>`;

export const wolken = wolke(3, 24, 17) + wolke(76, 34, 20) + wolke(38, 52, 14);
