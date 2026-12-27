import { knopf } from "./knopf";
import { pfote } from "./symbole";

const pfoten = (stufe: number) => pfote("#fff").repeat(stufe + 1);

/** Grosse Knöpfe mit 1, 2, 3 Pfoten. Stufen zählen ab 0. */
export function stufenAuswahl(beschriftungen: string[], waehlen: (stufe: number) => void) {
  const auswahl = document.createElement("div");
  auswahl.className = "stufen";
  beschriftungen.forEach((text, stufe) =>
    auswahl.append(knopf(`stufe stufe-${stufe + 1}`, pfoten(stufe), text, () => waehlen(stufe))),
  );
  return auswahl;
}

/** Zeigt Pfotenzahl und Farbe der aktuellen Stufe. */
export const stufenKnopf = (klasse: string, stufe: number, beiKlick: () => void) =>
  knopf(`${klasse} stufenwahl stufe-${stufe + 1}`, pfoten(stufe), "Schwierigkeit wählen", beiKlick);
