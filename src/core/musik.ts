import datei from "../musik/hintergrund.mp3";
import { audioKontext } from "./audio";
import { einstellungen } from "./einstellungen";

/** Aus, leise, mittel, laut */
const PEGEL = [0, 0.1, 0.22, 0.45];
const GEDAEMPFT = 0.3;

let spieler: HTMLAudioElement | undefined;
// Die Lautstärke läuft über einen Regler, weil iPads audio.volume ignorieren.
let regler: GainNode | undefined;
let zeitgeber: ReturnType<typeof setTimeout> | undefined;

function pegeln(faktor = 1) {
  regler?.gain.setTargetAtTime(PEGEL[einstellungen.musik]! * faktor, audioKontext().currentTime, 0.15);
}

/** Startet, pausiert und regelt die Musik passend zu den Einstellungen. */
export function musikAnpassen() {
  if (einstellungen.musik === 0 || document.hidden) {
    spieler?.pause();
    return;
  }
  if (!spieler) {
    const kontext = audioKontext();
    spieler = new Audio(datei);
    spieler.loop = true;
    regler = kontext.createGain();
    regler.gain.value = 0;
    kontext.createMediaElementSource(spieler).connect(regler).connect(kontext.destination);
  }
  pegeln();
  // Ohne Berührung lehnt der Browser ab, dann klappt es bei der nächsten.
  if (spieler.paused) spieler.play().catch(() => {});
}

/** Macht die Musik kurz leiser, zum Beispiel für die Schlussmelodie. */
export function musikDaempfen(ms: number) {
  if (!spieler || spieler.paused) return;
  clearTimeout(zeitgeber);
  pegeln(GEDAEMPFT);
  zeitgeber = setTimeout(() => pegeln(), ms);
}

/** Beginnt bei der ersten Berührung und pausiert, wenn die Seite im Hintergrund ist. */
export function musikBereitmachen() {
  const beiBeruehrung = () => {
    if (!spieler || spieler.paused) musikAnpassen();
  };
  document.addEventListener("pointerup", beiBeruehrung);
  document.addEventListener("click", beiBeruehrung);
  document.addEventListener("visibilitychange", () => {
    if (spieler) musikAnpassen();
  });
}
