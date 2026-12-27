/** Das Bild nach dem zuletzt gezeigten, nach dem letzten wieder das erste. */
export function naechstesBild(anzahl: number, gemerkt: string | null) {
  const zuletzt = gemerkt === null ? NaN : Number(gemerkt);
  return Number.isInteger(zuletzt) && zuletzt >= 0 ? (zuletzt + 1) % anzahl : 0;
}

// Ist der Speicher im Browser gesperrt, gilt die Reihenfolge nur bis zum Neuladen.
const ersatz = new Map<string, string>();

function gemerktesBild(schluessel: string) {
  try {
    return localStorage.getItem(schluessel) ?? ersatz.get(schluessel) ?? null;
  } catch {
    return ersatz.get(schluessel) ?? null;
  }
}

/** Schaltet für dieses Spiel ein Bild weiter und merkt es sich. */
export function bildWeiter(spiel: string, anzahl: number) {
  const schluessel = `kidsplay.${spiel}.bild`;
  const bild = naechstesBild(anzahl, gemerktesBild(schluessel));
  ersatz.set(schluessel, String(bild));
  try {
    localStorage.setItem(schluessel, String(bild));
  } catch {
    // siehe oben
  }
  return bild;
}
