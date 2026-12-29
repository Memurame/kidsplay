import { bilderraetsel } from "./bilderraetsel/bilderraetsel";
import { buchstaben } from "./buchstaben/buchstaben";
import { fuettern } from "./fuettern/fuettern";
import { memory } from "./memory/memory";
import { puzzle } from "./puzzle/puzzle";

export interface Spiel {
  id: string;
  name: string;
  /** SVG für die Kachel auf der Startseite */
  bild: string;
  starten(container: HTMLElement, zurStartseite: () => void): void;
}

// Neues Spiel: eigener Ordner unter src/spiele/ und ein Eintrag hier.
export const spiele: Spiel[] = [memory, puzzle, fuettern, bilderraetsel, buchstaben];
