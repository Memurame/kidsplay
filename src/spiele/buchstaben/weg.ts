import type { zugAnordnen } from "./logik";
import { KURVENBEGINN } from "./logik";

const bueschel = (x: number, y: number, groesse: number, blume: boolean) =>
  `<g transform="translate(${x} ${y}) scale(${groesse / 20})"><path d="M-7 0Q-8 -7 -12 -10M-2.5 0Q-3 -10 -5 -15M2.5 0Q3 -9 6 -14M7 0Q8 -6 12 -8" fill="none" stroke="#4f9f3a" stroke-width="3.2" stroke-linecap="round"/>${blume ? `<circle cx="-5" cy="-16" r="4.5" fill="#fff"/><circle cx="-5" cy="-16" r="2" fill="#ffc52e"/>` : ""}</g>`;

/** Der Feldweg unter den Rädern: gerade Reihen, dazwischen runde Halbkreise */
export function feldweg(breite: number, anordnung: ReturnType<typeof zugAnordnen>) {
  const { zelle, spalten, reihen, reihenHoehe, links, oben } = anordnung;
  const radius = reihenHoehe / 2;
  const rechterRand = links + (spalten - KURVENBEGINN) * zelle;
  const linkerRand = links + KURVENBEGINN * zelle;
  const hoehe = (reihe: number) => oben + (reihe + 1) * reihenHoehe - zelle * 0.04;

  let weg = `M${-breite} ${hoehe(0)}`;
  let gras = "";
  for (let reihe = 0; reihe < reihen; reihe++) {
    const nachRechts = reihe % 2 === 0;
    if (reihe === reihen - 1) weg += `H${nachRechts ? 2 * breite : -breite}`;
    else {
      const rand = nachRechts ? rechterRand : linkerRand;
      weg += `H${rand}A${radius} ${radius} 0 0 ${nachRechts ? 1 : 0} ${rand} ${hoehe(reihe + 1)}`;
    }
    for (let i = 0; i < spalten; i++) {
      const x = links + (i + (reihe % 2 === 0 ? 0.3 : 0.62)) * zelle;
      gras += bueschel(x, hoehe(reihe) + zelle * 0.17, zelle * 0.13, (reihe + i) % 2 === 0);
    }
  }
  const spur = (klasse: string, dicke: number, mehr = "") =>
    `<path class="${klasse}" d="${weg}" stroke-width="${zelle * dicke}"${mehr}/>`;
  return (
    spur("weg-rand", 0.2) +
    spur("weg-erde", 0.145) +
    spur("weg-mitte", 0.08) +
    spur("weg-steine", 0.022, ` stroke-dasharray="0 ${zelle * 0.23} 0 ${zelle * 0.14}"`) +
    gras
  );
}
