import { audioKontext } from "./audio";
import { einstellungen } from "./einstellungen";
import { musikDaempfen } from "./musik";

/** Aus, leise, mittel, laut. Ohne Stimme geht das Spiel nicht, darum bleibt sie auch bei «Aus» leise hörbar. */
const PEGEL = [0.3, 0.3, 0.6, 1];

/** Aufnahmen nach Ordner und Name, zum Beispiel «buchstaben/a» oder «woerter/ente» */
const adressen = import.meta.glob<string>(["../klaenge/buchstaben/*.mp3", "../klaenge/woerter/*.mp3"], {
  eager: true,
  query: "?url",
  import: "default",
});
const geladen = new Map<string, Promise<AudioBuffer>>();

function laden(aufnahme: string) {
  let puffer = geladen.get(aufnahme);
  if (!puffer) {
    puffer = fetch(adressen[`../klaenge/${aufnahme}.mp3`]!)
      .then((antwort) => antwort.arrayBuffer())
      .then((daten) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(daten));
    geladen.set(aufnahme, puffer);
    // Beim nächsten Mal nochmals versuchen
    puffer.catch(() => geladen.delete(aufnahme));
  }
  return puffer;
}

let auftrag = 0;
let laufend: AudioBufferSourceNode | undefined;

export const stimme = {
  /** Lädt die Aufnahmen im Voraus, damit sie ohne Verzögerung kommen. */
  bereitmachen: (aufnahmen: string[]) => aufnahmen.forEach((a) => void laden(a).catch(() => {})),
  /** Eine neue Aufnahme löst die vorherige ab. */
  async sagen(aufnahme: string) {
    stimme.still();
    const nummer = auftrag;
    const kontext = audioKontext();
    try {
      const puffer = await laden(aufnahme);
      if (nummer !== auftrag) return;
      laufend = kontext.createBufferSource();
      const lautstaerke = kontext.createGain();
      laufend.buffer = puffer;
      lautstaerke.gain.value = PEGEL[einstellungen.effekte]!;
      laufend.connect(lautstaerke).connect(kontext.destination);
      musikDaempfen(puffer.duration * 1000 + 300);
      laufend.start();
    } catch {
      console.warn(`Aufnahme «${aufnahme}» konnte nicht geladen werden`);
    }
  },
  still() {
    auftrag++;
    laufend?.stop();
    laufend = undefined;
  },
};
