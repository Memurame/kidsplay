import { essenNamen, lebensmittel } from "../../core/lebensmittel";
import { tiere, tierNamen, type Tier } from "../../core/tiere";

export interface Wort {
  text: string;
  /** Gesprochenes Wort */
  aufnahme: string;
  bild: string;
}

const TIERWOERTER: Record<Tier, string> = {
  hund: "Hund",
  katze: "Katze",
  kuh: "Kuh",
  schwein: "Schwein",
  schaf: "Schaf",
  ente: "Ente",
  frosch: "Frosch",
  loewe: "Löwe",
  elefant: "Elefant",
  pinguin: "Pinguin",
};

const alle: Wort[] = [
  ...tierNamen.map((tier) => ({ text: TIERWOERTER[tier], aufnahme: `woerter/${tier}`, bild: tiere[tier] })),
  ...essenNamen.map((essen) => ({
    text: lebensmittel[essen].name,
    aufnahme: `woerter/${essen}`,
    bild: lebensmittel[essen].bild,
  })),
];

/** Die Wortlänge bestimmt die Stufe: bis 4, 5 bis 6 oder ab 7 Buchstaben */
const stufeVon = ({ text }: Wort) => (text.length <= 4 ? 0 : text.length <= 6 ? 1 : 2);

export const woerter = [0, 1, 2].map((stufe) => alle.filter((wort) => stufeVon(wort) === stufe));
