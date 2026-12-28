import { mischen } from "../../core/mischen";

export const PLAETZE = 3;
/** Auf dem Handy im Hochformat, damit die Teile grösser sind */
export const PLAETZE_HANDY = 2;

/** Teile sind Nummern von 0 bis n*n-1, zeilenweise ab oben links. */
export class PuzzleLogik {
  readonly ablage: (number | undefined)[];
  private readonly rest: number[];
  private gelegt = 0;

  constructor(
    readonly n: number,
    plaetze = PLAETZE,
  ) {
    this.rest = mischen(Array.from({ length: n * n }, (_, i) => i));
    this.ablage = this.rest.splice(0, plaetze);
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

/** Lage des 4:3-Felds und der Ablage: im Hochformat darüber, sonst links davon. */
export function aufteilung(breite: number, hoehe: number, abstand: number, plaetze = PLAETZE) {
  const hochformat = hoehe > breite;
  if (hochformat) {
    const feldBreite = Math.min(breite, ((hoehe * 0.76 - abstand) * 4) / 3);
    const feldHoehe = (feldBreite * 3) / 4;
    const platzBreite = breite / plaetze;
    const platzHoehe = Math.min(hoehe - abstand - feldHoehe, platzBreite);
    const ablageOben = (hoehe - platzHoehe - abstand - feldHoehe) / 2;
    return {
      hochformat,
      feld: { links: (breite - feldBreite) / 2, oben: ablageOben + platzHoehe + abstand, breite: feldBreite, hoehe: feldHoehe },
      ablage: { links: 0, oben: ablageOben, breite, hoehe: platzHoehe },
      platz: { breite: platzBreite, hoehe: platzHoehe },
    };
  }
  const feldBreite = Math.min(breite * 0.76 - abstand, (hoehe * 4) / 3);
  const feldHoehe = (feldBreite * 3) / 4;
  const ablageBreite = breite - abstand - feldBreite;
  const platzHoehe = Math.min(hoehe / plaetze, ablageBreite);
  return {
    hochformat,
    feld: { links: breite - feldBreite, oben: (hoehe - feldHoehe) / 2, breite: feldBreite, hoehe: feldHoehe },
    ablage: { links: 0, oben: (hoehe - plaetze * platzHoehe) / 2, breite: ablageBreite, hoehe: plaetze * platzHoehe },
    platz: { breite: ablageBreite, hoehe: platzHoehe },
  };
}
