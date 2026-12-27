import { mischen } from "../../core/mischen";

export const RUNDEN = 5;
const AUF_DEM_TISCH = [3, 5, 6];

export interface Wunsch<T> {
  essen: T;
  anzahl: number;
  erhalten: number;
}

export class FuetternLogik<T> {
  tisch: T[] = [];
  wuensche: Wunsch<T>[] = [];
  /** Anzahl erfüllter Wünsche in dieser Runde */
  erfuellt = 0;

  constructor(
    private readonly auswahl: readonly T[],
    readonly stufe: number,
    private readonly zufall = Math.random,
  ) {
    this.neuerWunsch();
  }

  get wunschErfuellt() {
    return this.wuensche.every((w) => w.erhalten === w.anzahl);
  }

  get satt() {
    return this.erfuellt === RUNDEN;
  }

  /** Nimmt das Essen an, wenn davon noch etwas gewünscht ist. */
  geben(essen: T) {
    const wunsch = this.wuensche.find((w) => w.essen === essen && w.erhalten < w.anzahl);
    if (!wunsch) return false;
    wunsch.erhalten++;
    // Nur beim Zählen (Stufe 3) geht das Essen auf dem Tisch nicht aus.
    if (this.stufe < 2) this.tisch = this.tisch.filter((t) => t !== essen);
    if (this.wunschErfuellt) this.erfuellt++;
    return true;
  }

  neuerWunsch() {
    const vorher = this.wuensche.map((w) => w.essen);
    const neu = mischen(this.auswahl.filter((e) => !vorher.includes(e)), this.zufall);
    const gewuenscht = neu.slice(0, this.stufe === 0 ? 1 : 2);
    const anzahl = (i: number) => (this.stufe < 2 ? 1 : 2 - i + Math.floor(this.zufall() * 2));
    this.wuensche = gewuenscht.map((essen, i) => ({ essen, anzahl: anzahl(i), erhalten: 0 }));
    const andere = mischen(this.auswahl.filter((e) => !gewuenscht.includes(e)), this.zufall);
    this.tisch = mischen(
      [...gewuenscht, ...andere.slice(0, AUF_DEM_TISCH[this.stufe]! - gewuenscht.length)],
      this.zufall,
    );
  }
}
