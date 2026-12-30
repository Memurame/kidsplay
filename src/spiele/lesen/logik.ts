import { mischen } from "../../core/mischen";

export const FRAGEN = 5;
export const AUSWAHL = 4;

export class LesenLogik<T> {
  /** Anzahl richtig gelesener Wörter in dieser Runde */
  gefunden = 0;
  /** Objekte, die gerade zur Auswahl stehen */
  auswahl: T[] = [];
  private readonly fragen: T[];

  constructor(
    private readonly woerter: readonly T[],
    private readonly zufall = Math.random,
  ) {
    this.fragen = mischen(woerter, zufall).slice(0, FRAGEN);
    this.auswaehlen();
  }

  /** Das Wort, das gerade auf dem Banner steht */
  get gesucht(): T | undefined {
    return this.fragen[this.gefunden];
  }

  get fertig() {
    return this.gefunden === FRAGEN;
  }

  /** Beim richtigen Objekt steht danach schon die nächste Auswahl bereit. */
  tippen(wort: T) {
    if (this.fertig || wort !== this.gesucht) return false;
    this.gefunden++;
    if (!this.fertig) this.auswaehlen();
    return true;
  }

  private auswaehlen() {
    const gesucht = this.gesucht!;
    const andere = mischen(this.woerter.filter((w) => w !== gesucht), this.zufall);
    this.auswahl = mischen([gesucht, ...andere.slice(0, AUSWAHL - 1)], this.zufall);
  }
}
