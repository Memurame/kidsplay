import { mischen } from "../../core/mischen";

export interface Karte<T> {
  motiv: T;
  status: "zu" | "offen" | "weg";
}

export type Ergebnis = "gesperrt" | "erste" | "paar" | "falsch";

export class MemoryLogik<T> {
  readonly karten: Karte<T>[];

  constructor(motive: readonly T[], paare: number) {
    const auswahl = mischen(motive).slice(0, paare);
    this.karten = mischen([...auswahl, ...auswahl]).map((motiv) => ({ motiv, status: "zu" }));
  }

  private get offene() {
    return this.karten.filter((karte) => karte.status === "offen");
  }

  get fertig() {
    return this.karten.every((karte) => karte.status === "weg");
  }

  aufdecken(index: number): Ergebnis {
    const karte = this.karten[index];
    if (!karte || karte.status !== "zu" || this.offene.length === 2) return "gesperrt";
    karte.status = "offen";
    const [a, b] = this.offene;
    if (!a || !b) return "erste";
    return a.motiv === b.motiv ? "paar" : "falsch";
  }

  /** Gleiche Karten verschwinden, verschiedene werden wieder zugedeckt. */
  aufloesen() {
    const [a, b] = this.offene;
    if (!a || !b) return;
    a.status = b.status = a.motiv === b.motiv ? "weg" : "zu";
  }
}

/** Spaltenzahl mit nur vollen Reihen, bei der die Karten möglichst wenig verzerrt sind. */
export function spaltenzahl(anzahl: number, breite: number, hoehe: number) {
  let beste = 1;
  let groessteSeite = 0;
  for (let spalten = 1; spalten <= anzahl; spalten++) {
    if (anzahl % spalten !== 0) continue;
    const kurzeSeite = Math.min(breite / spalten, hoehe / (anzahl / spalten));
    if (kurzeSeite > groessteSeite) {
      groessteSeite = kurzeSeite;
      beste = spalten;
    }
  }
  return beste;
}
