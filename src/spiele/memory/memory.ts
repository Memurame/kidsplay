import "./memory.css";
import { einstellungen } from "../../core/einstellungen";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { haus, nochmals, pfote } from "../../core/symbole";
import { sterne } from "../../core/sterne";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { tiere, tierNamen } from "../../core/tiere";
import { Stufenverlauf } from "../../core/verlauf";
import type { Spiel } from "../liste";
import { MemoryLogik, spaltenzahl } from "./logik";

const STUFEN = [3, 6, 10];
const RUNDEN_PRO_STUFE = 2;
const PAAR_ZEIGEN_MS = 1000;
const EFFEKT_MS = 900;

const karteImBild = (tier: string, x: number, drehung: number) =>
  `<g transform="translate(${x} 18) rotate(${drehung} 27 32)"><rect width="54" height="64" rx="9" fill="#fff" stroke="#e2a93b" stroke-width="3"/><svg x="5" y="10" width="44" height="44">${tier}</svg></g>`;

function starten(container: HTMLElement, zurStartseite: () => void) {
  const verlauf = new Stufenverlauf(RUNDEN_PRO_STUFE);
  let zeitgeber: number | undefined;
  let beobachter: ResizeObserver | undefined;

  const aufraeumen = () => {
    clearTimeout(zeitgeber);
    beobachter?.disconnect();
  };
  const verlassen = () => {
    aufraeumen();
    zurStartseite();
  };
  const hausKnopf = (klasse: string) => knopf(klasse, haus, "Zur Startseite", verlassen);

  function ansicht(...inhalt: HTMLElement[]) {
    aufraeumen();
    const flaeche = document.createElement("div");
    flaeche.className = "spielflaeche";
    flaeche.append(...inhalt);
    container.replaceChildren(flaeche);
  }

  function stufeWaehlen() {
    const auswahl = stufenAuswahl(
      STUFEN.map((paare) => `${paare} Paare`),
      (stufe) => {
        verlauf.waehlen(stufe);
        spielen();
      },
    );
    ansicht(hausKnopf("rund haus-oben"), auswahl);
  }

  function spielen() {
    const { stufe } = verlauf;
    const logik = new MemoryLogik(tierNamen, STUFEN[stufe]!);
    const feld = document.createElement("div");
    feld.className = "memory-feld";
    const elemente = logik.karten.map((karte, i) =>
      knopf(
        "memory-karte",
        `<span class="innen"><span class="hinten"></span><span class="vorne">${tiere[karte.motiv]}</span></span>`,
        `Karte ${i + 1}`,
        () => antippen(i),
      ),
    );
    feld.append(...elemente);

    const zeichnen = () =>
      logik.karten.forEach(({ status }, i) => {
        elemente[i]!.classList.toggle("offen", status !== "zu");
        elemente[i]!.classList.toggle("weg", status === "weg");
      });

    function antippen(index: number) {
      const ergebnis = logik.aufdecken(index);
      if (ergebnis === "gesperrt") return;
      klang.umdrehen();
      zeichnen();
      if (ergebnis === "erste") return;
      if (ergebnis === "paar") klang.paar();
      zeitgeber = window.setTimeout(
        () => {
          const offene = elemente.filter((_, i) => logik.karten[i]!.status === "offen");
          logik.aufloesen();
          zeichnen();
          if (ergebnis === "paar") offene.forEach((karte) => sterne(feld, karte));
          if (logik.fertig) zeitgeber = window.setTimeout(() => schluss(stufe, logik), EFFEKT_MS);
        },
        ergebnis === "paar" ? PAAR_ZEIGEN_MS : einstellungen.falschMs,
      );
    }

    ansicht(hausKnopf("rund haus-oben"), stufenKnopf("rund stufen-oben", stufe, stufeWaehlen), feld);
    beobachter = new ResizeObserver(() => {
      const spalten = spaltenzahl(logik.karten.length, feld.clientWidth, feld.clientHeight);
      feld.style.gridTemplateColumns = `repeat(${spalten}, minmax(0, 1fr))`;
    });
    beobachter.observe(feld);
  }

  function schluss(stufe: number, logik: MemoryLogik<(typeof tierNamen)[number]>) {
    const parade = document.createElement("div");
    parade.className = "memory-parade";
    [...new Set(logik.karten.map((karte) => karte.motiv))].forEach((tier, i) => {
      const element = document.createElement("div");
      element.innerHTML = tiere[tier];
      element.style.animationDelay = `${i * 0.08}s`;
      parade.append(element);
    });
    const knoepfe = document.createElement("div");
    knoepfe.className = "memory-knoepfe";
    knoepfe.append(knopf("rund gross gruen", nochmals, "Nochmals spielen", spielen), stufenKnopf("rund gross", stufe, stufeWaehlen), hausKnopf("rund gross"));
    const ende = document.createElement("div");
    ende.className = "memory-ende";
    ende.append(parade, knoepfe);
    ansicht(ende);
    klang.schluss();
    verlauf.geschafft();
  }

  container.style.setProperty(
    "--pfote",
    `url("data:image/svg+xml,${encodeURIComponent(pfote("#7db2e8"))}")`,
  );
  spielen();
}

export const memory: Spiel = {
  id: "memory",
  name: "Memory",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${karteImBild(tiere.katze, 6, -8)}${karteImBild(tiere.katze, 60, 8)}</svg>`,
  starten,
};
