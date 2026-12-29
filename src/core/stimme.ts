import { audioKontext } from "./audio";
import { einstellungen } from "./einstellungen";
import { musikDaempfen } from "./musik";

/** Aus, leise, mittel, laut. Ohne Stimme geht das Spiel nicht, darum bleibt sie auch bei «Aus» leise hörbar. */
const PEGEL = [0.3, 0.3, 0.6, 1];

const adressen = import.meta.glob<string>("../klaenge/buchstaben/*.mp3", {
  eager: true,
  query: "?url",
  import: "default",
});
const geladen = new Map<string, Promise<AudioBuffer>>();

function laden(buchstabe: string) {
  let puffer = geladen.get(buchstabe);
  if (!puffer) {
    puffer = fetch(adressen[`../klaenge/buchstaben/${buchstabe.toLowerCase()}.mp3`]!)
      .then((antwort) => antwort.arrayBuffer())
      .then((daten) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(daten));
    geladen.set(buchstabe, puffer);
    // Beim nächsten Mal nochmals versuchen
    puffer.catch(() => geladen.delete(buchstabe));
  }
  return puffer;
}

let auftrag = 0;
let laufend: AudioBufferSourceNode | undefined;

export const stimme = {
  /** Lädt die Fragen im Voraus, damit sie ohne Verzögerung kommen. */
  bereitmachen: (buchstaben: string[]) => buchstaben.forEach((b) => void laden(b).catch(() => {})),
  /** «Wo ist das …?» Eine neue Frage löst die vorherige ab. */
  async fragen(buchstabe: string) {
    stimme.still();
    const nummer = auftrag;
    const kontext = audioKontext();
    try {
      const puffer = await laden(buchstabe);
      if (nummer !== auftrag) return;
      laufend = kontext.createBufferSource();
      const lautstaerke = kontext.createGain();
      laufend.buffer = puffer;
      lautstaerke.gain.value = PEGEL[einstellungen.effekte]!;
      laufend.connect(lautstaerke).connect(kontext.destination);
      musikDaempfen(puffer.duration * 1000 + 300);
      laufend.start();
    } catch {
      console.warn(`Frage nach «${buchstabe}» konnte nicht geladen werden`);
    }
  },
  still() {
    auftrag++;
    laufend?.stop();
    laufend = undefined;
  },
};
