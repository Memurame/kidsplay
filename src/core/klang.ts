import auftischen from "../klaenge/auftischen.mp3";
import einrasten from "../klaenge/einrasten.mp3";
import essen from "../klaenge/essen.mp3";
import flieger from "../klaenge/flieger.mp3";
import paar from "../klaenge/paar.mp3";
import schluss from "../klaenge/schluss.mp3";
import ente from "../klaenge/tiere/ente.mp3";
import hund from "../klaenge/tiere/hund.mp3";
import kuh from "../klaenge/tiere/kuh.mp3";
import schaf from "../klaenge/tiere/schaf.mp3";
import schwein from "../klaenge/tiere/schwein.mp3";
import umdrehen from "../klaenge/umdrehen.mp3";
import weigern from "../klaenge/weigern.mp3";
import { audioKontext } from "./audio";
import { einstellungen } from "./einstellungen";
import { musikDaempfen } from "./musik";

/** Aus, leise, mittel, laut */
const PEGEL = [0, 0.3, 0.6, 1];

const tierlaute = { ente, hund, kuh, schaf, schwein };
export type Tierlaut = keyof typeof tierlaute;

const dateien = { auftischen, einrasten, essen, flieger, paar, schluss, umdrehen, weigern, ...tierlaute };
type Name = keyof typeof dateien;
const geladen = new Map<Name, AudioBuffer>();

/** Lädt alle Klänge im Voraus, damit sie beim Antippen ohne Verzögerung kommen. */
export function klaengeLaden() {
  const dekoder = new OfflineAudioContext(1, 1, 44100);
  for (const [name, url] of Object.entries(dateien) as [Name, string][]) {
    fetch(url)
      .then((antwort) => antwort.arrayBuffer())
      .then((daten) => dekoder.decodeAudioData(daten))
      .then((puffer) => geladen.set(name, puffer))
      .catch(() => console.warn(`Klang «${name}» konnte nicht geladen werden`));
  }
}

function abspielen(name: Name, verzoegerung = 0) {
  const pegel = PEGEL[einstellungen.effekte]!;
  const puffer = geladen.get(name);
  if (pegel === 0 || !puffer) return;
  const kontext = audioKontext();
  const quelle = kontext.createBufferSource();
  const lautstaerke = kontext.createGain();
  quelle.buffer = puffer;
  lautstaerke.gain.value = pegel;
  quelle.connect(lautstaerke).connect(kontext.destination);
  quelle.start(kontext.currentTime + verzoegerung);
  return quelle;
}

let letzterTierlaut: AudioBufferSourceNode | undefined;
let letzterFlieger: AudioBufferSourceNode | undefined;

export const klang = {
  umdrehen: () => abspielen("umdrehen"),
  einrasten: () => abspielen("einrasten"),
  paar: () => abspielen("paar", 0.12),
  essen: () => abspielen("essen"),
  weigern: () => abspielen("weigern"),
  /** Es ist immer nur ein Tier zu hören, das neue löst das vorherige ab. */
  tier: (tier: Tierlaut) => {
    letzterTierlaut?.stop();
    letzterTierlaut = abspielen(tier);
  },
  /** Propeller, solange das Flugzeug hereinfliegt */
  flieger: () => {
    letzterFlieger = abspielen("flieger");
  },
  fliegerStill: () => letzterFlieger?.stop(),
  auftischen: (sekunden: number) => abspielen("auftischen", sekunden),
  schluss: () => {
    if (einstellungen.effekte > 0) musikDaempfen(2300);
    abspielen("schluss");
  },
};
