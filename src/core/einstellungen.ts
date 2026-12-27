const SCHLUESSEL = "kidsplay.einstellungen";

/** Wie lange zwei falsche Memory-Karten offen bleiben, in Millisekunden */
export const FALSCH_DAUERN = [1500, 2500, 4000];

/** Lautstärken für Musik und Effekte, gespeichert wird die Nummer */
export const LAUTSTAERKEN = ["Aus", "Leise", "Mittel", "Laut"];

export interface Einstellungen {
  musik: number;
  effekte: number;
  falschMs: number;
  automatischSchwerer: boolean;
}

/** Fehlende oder ungültige Werte werden durch die Vorgabe ersetzt. */
export function einstellungenLesen(text: string | null): Einstellungen {
  let werte: Partial<Record<keyof Einstellungen, unknown>> = {};
  try {
    werte = Object(JSON.parse(text ?? "{}"));
  } catch {
    // unlesbar, es gelten die Vorgaben
  }
  const lautstaerke = (wert: unknown, vorgabe: number) =>
    typeof wert === "number" && wert in LAUTSTAERKEN ? wert : vorgabe;
  return {
    musik: lautstaerke(werte.musik, 0),
    effekte: lautstaerke(werte.effekte, 2),
    falschMs: FALSCH_DAUERN.find((ms) => ms === werte.falschMs) ?? FALSCH_DAUERN[0]!,
    automatischSchwerer: werte.automatischSchwerer !== false,
  };
}

function gespeichert() {
  try {
    return localStorage.getItem(SCHLUESSEL);
  } catch {
    return null;
  }
}

export const einstellungen = einstellungenLesen(gespeichert());

export function einstellen(neu: Partial<Einstellungen>) {
  Object.assign(einstellungen, neu);
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(einstellungen));
  } catch {
    // Speicher gesperrt: gilt nur bis zum Neuladen
  }
}
