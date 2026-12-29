import { mischen } from "../../core/mischen";

export const FRAGEN = 5;
export const ALPHABET = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
/** Gut zu unterscheiden, für den Anfang */
const DEUTLICH = [..."AEHIKLMOSTUZ"];
/** Sehen einander ähnlich, jeder Buchstabe kommt höchstens einmal vor */
const AEHNLICH = ["MNW", "BPR", "EFT", "CGS", "DOQ", "UVY", "IJL", "HKX"];

/** Buchstaben auf den Anhängern: 6 deutliche, 7 bis 8 beliebige oder 9 mit ähnlichen nebeneinander */
export function buchstabenWaehlen(stufe: number, zufall = Math.random) {
  if (stufe === 0) return mischen(DEUTLICH, zufall).slice(0, 6);
  if (stufe === 1) return mischen(ALPHABET, zufall).slice(0, 7 + Math.floor(zufall() * 2));
  return mischen(AEHNLICH, zufall)
    .slice(0, 3)
    .flatMap((gruppe) => mischen([...gruppe], zufall));
}

export class BuchstabenLogik {
  readonly anhaenger: string[];
  /** Anzahl gefundener Buchstaben in dieser Runde */
  gefunden = 0;
  private readonly fragen: string[];

  constructor(stufe: number, zufall = Math.random) {
    this.anhaenger = buchstabenWaehlen(stufe, zufall);
    this.fragen = mischen(this.anhaenger, zufall).slice(0, FRAGEN);
  }

  /** Der Buchstabe, nach dem gerade gefragt wird */
  get gesucht(): string | undefined {
    return this.fragen[this.gefunden];
  }

  get fertig() {
    return this.gefunden === FRAGEN;
  }

  tippen(buchstabe: string) {
    if (buchstabe !== this.gesucht) return false;
    this.gefunden++;
    return true;
  }
}

/** So weit innen am Reihenende beginnt die Kurve, in Zellen */
export const KURVENBEGINN = 0.12;
/** Kleinster und grösster Abstand zweier Reihen, in Zellen */
const REIHE_MIN = 1.18;
const REIHE_MAX = 1.3;
/** Platz neben den Reihen für den Halbkreis samt halber Wegbreite, in Zellen */
const KURVE = REIHE_MAX / 2 - KURVENBEGINN + 0.1;

/**
 * Verteilt den Zug so auf Reihen, dass die Wagen möglichst gross sind.
 * Er fährt in Schlangenlinien: jede zweite Reihe läuft von rechts nach links.
 */
export function zugAnordnen(breite: number, hoehe: number, wagen: number) {
  let zelle = 0;
  let spalten = 1;
  for (let n = 1; n <= wagen; n++) {
    const groesse = Math.min(breite / (n + 2 * KURVE), hoehe / (Math.ceil(wagen / n) * REIHE_MIN));
    if (groesse > zelle) [zelle, spalten] = [groesse, n];
  }
  const reihen = Math.ceil(wagen / spalten);
  const reihenHoehe = Math.min(hoehe / reihen, zelle * REIHE_MAX);
  const links = (breite - spalten * zelle) / 2;
  const oben = (hoehe - reihen * reihenHoehe) / 2;
  return {
    zelle,
    spalten,
    reihen,
    reihenHoehe,
    links,
    oben,
    /** Ecke oben links von jedem Wagen, der Traktor zuerst */
    plaetze: Array.from({ length: wagen }, (_, i) => {
      const reihe = Math.floor(i / spalten);
      const spalte = reihe % 2 === 0 ? i % spalten : spalten - 1 - (i % spalten);
      return { reihe, x: links + spalte * zelle, y: oben + (reihe + 1) * reihenHoehe - zelle };
    }),
  };
}
