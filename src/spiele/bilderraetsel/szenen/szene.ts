/** Mitte und Radius der Trefferfläche */
export interface Stelle {
  x: number;
  y: number;
  r: number;
}

/** Wählt für den Unterschied mit dieser Nummer zwischen der normalen und der anderen Zeichnung. */
export type Wahl = (nummer: number, normal: string, anders: string) => string;

export interface Szene {
  /** Neun Stellen, ihre Position in der Liste ist die Nummer des Unterschieds */
  stellen: Stelle[];
  zeichnen(wahl: Wahl): string;
}

export const BREITE = 800;
export const HOEHE = 600;

/** Setzt eine um den Nullpunkt gezeichnete Figur an ihren Platz. Negatives sx spiegelt sie. */
export const an = (x: number, y: number, inhalt: string, sx = 1, sy = Math.abs(sx)) =>
  `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${inhalt}</g>`;

export const auge = (x: number, y: number, r = 6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2320"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;

export const laecheln = (x: number, y: number, breite: number, farbe = "#2b2320") =>
  `<path d="M${x - breite / 2} ${y}q${breite / 2} ${breite * 0.6} ${breite} 0" fill="none" stroke="${farbe}" stroke-width="4" stroke-linecap="round"/>`;

export const wolke = (x: number, y: number, s = 1) =>
  an(x, y, `<g fill="#fff"><circle cx="-38" cy="8" r="24"/><circle cx="-8" cy="-10" r="34"/><circle cx="30" cy="2" r="28"/><rect x="-60" y="6" width="118" height="26" rx="13"/></g>`, s);

export const seestern = (farbe: string, rand: string) =>
  `<path d="M0 -40L12 -13L40 -11L18 8L26 36L0 20L-26 36L-18 8L-40 -11L-12 -13z" fill="${farbe}" stroke="${rand}" stroke-width="9" stroke-linejoin="round"/><path d="M0 -40L12 -13L40 -11L18 8L26 36L0 20L-26 36L-18 8L-40 -11L-12 -13z" fill="${farbe}"/>${auge(-8, -3, 4.5)}${auge(8, -3, 4.5)}${laecheln(0, 7, 12)}`;
