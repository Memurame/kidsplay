import { mischen } from "../../core/mischen";
import type { Stelle } from "./szenen/szene";

export class RaetselLogik {
  /** Nummern der Unterschiede in dieser Runde */
  readonly aktiv: number[];
  readonly gefunden = new Set<number>();

  constructor(
    private readonly stellen: readonly Stelle[],
    anzahl: number,
    zufall = Math.random,
  ) {
    this.aktiv = mischen([...stellen.keys()], zufall).slice(0, anzahl);
  }

  get offen() {
    return this.aktiv.filter((nummer) => !this.gefunden.has(nummer));
  }

  get fertig() {
    return this.offen.length === 0;
  }

  /** Der nächstgelegene offene Unterschied an diesem Punkt gilt als gefunden. */
  tippen(x: number, y: number) {
    let treffer: number | undefined;
    let naechste = Infinity;
    for (const nummer of this.offen) {
      const stelle = this.stellen[nummer]!;
      const abstand = Math.hypot(x - stelle.x, y - stelle.y);
      if (abstand <= stelle.r && abstand < naechste) {
        treffer = nummer;
        naechste = abstand;
      }
    }
    if (treffer !== undefined) this.gefunden.add(treffer);
    return treffer;
  }
}
