import { mischen } from "../../core/mischen";

export const PLAETZE = 3;

/** Teile sind Nummern von 0 bis n*n-1, zeilenweise ab oben links. */
export class PuzzleLogik {
  readonly ablage: (number | undefined)[];
  private readonly rest: number[];
  private gelegt = 0;

  constructor(readonly n: number) {
    this.rest = mischen(Array.from({ length: n * n }, (_, i) => i));
    this.ablage = this.rest.splice(0, PLAETZE);
  }

  get fertig() {
    return this.gelegt === this.n * this.n;
  }

  /** Legt das Teil ins Feld und füllt seinen Platz mit dem nächsten auf. */
  legen(platz: number) {
    if (this.ablage[platz] === undefined) return;
    this.gelegt++;
    this.ablage[platz] = this.rest.shift();
  }
}

/** Rastet ein, wenn die Mitte höchstens ein Drittel der Teilgrösse daneben liegt. */
export const rastetEin = (dx: number, dy: number, breite: number, hoehe: number) =>
  Math.hypot(dx, dy) <= Math.min(breite, hoehe) / 3;

/** Grösse des 4:3-Felds und der Ablage links davon. */
export function aufteilung(breite: number, hoehe: number, abstand: number) {
  const feldBreite = Math.min(breite * 0.76 - abstand, (hoehe * 4) / 3);
  const ablageBreite = breite - abstand - feldBreite;
  return {
    ablageBreite,
    platzHoehe: Math.min(hoehe / PLAETZE, ablageBreite),
    feldBreite,
    feldHoehe: (feldBreite * 3) / 4,
  };
}
