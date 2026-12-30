import "./buchstaben.css";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { sterne } from "../../core/sterne";
import { stimme } from "../../core/stimme";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { haus, lautsprecher, nochmals, stern } from "../../core/symbole";
import { Stufenverlauf } from "../../core/verlauf";
import type { Spiel } from "../liste";
import { funken } from "./funken";
import { BuchstabenLogik, FRAGEN, zugAnordnen } from "./logik";
import { feldweg } from "./weg";
import { anhaenger, traktor } from "./zug";

const STUFEN = ["6 Anhänger", "7 bis 8 Anhänger", "9 Anhänger"];
const RUNDEN_PRO_STUFE = 2;
const FAHREN_MS = 1200;
const FREUDE_MS = 1100;
const WACKELN_MS = 450;

/** «Wo ist das …?» */
const frage = (buchstabe: string) => `buchstaben/${buchstabe.toLowerCase()}`;

function starten(container: HTMLElement, zurStartseite: () => void) {
  const verlauf = new Stufenverlauf(RUNDEN_PRO_STUFE);
  let zeitgeber: number | undefined;
  let beobachter: ResizeObserver | undefined;

  const aufraeumen = () => {
    clearTimeout(zeitgeber);
    beobachter?.disconnect();
    stimme.still();
  };
  const hausKnopf = (klasse: string) =>
    knopf(klasse, haus, "Zur Startseite", () => {
      aufraeumen();
      zurStartseite();
    });

  function ansicht(...inhalt: HTMLElement[]) {
    aufraeumen();
    const flaeche = document.createElement("div");
    flaeche.className = "spielflaeche buchstaben-wiese";
    flaeche.append(...inhalt);
    container.replaceChildren(flaeche);
  }

  function auswaehlen() {
    const auswahl = stufenAuswahl(STUFEN, (stufe) => {
      verlauf.waehlen(stufe);
      spielen();
    });
    ansicht(hausKnopf("rund haus-oben"), auswahl);
  }

  function spielen() {
    const { stufe } = verlauf;
    const logik = new BuchstabenLogik(stufe);
    stimme.bereitmachen(logik.anhaenger.map(frage));
    let beschaeftigt = true;

    const zaehler = document.createElement("div");
    zaehler.className = "buchstaben-zaehler";
    zaehler.innerHTML = stern.repeat(FRAGEN);

    const zug = document.createElement("div");
    zug.className = "buchstaben-zug";
    const strasse = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    strasse.setAttribute("class", "buchstaben-strasse");

    const zugmaschine = document.createElement("div");
    zugmaschine.className = "buchstaben-wagen";
    zugmaschine.innerHTML = traktor;
    const wagen: HTMLElement[] = [
      zugmaschine,
      ...logik.anhaenger.map((buchstabe) => {
        const element: HTMLButtonElement = knopf("buchstaben-wagen", "", buchstabe, () => tippen(buchstabe, element));
        element.addEventListener("animationend", () => element.classList.remove("wackelt"));
        return element;
      }),
    ];
    zug.append(strasse, ...wagen);

    function anordnen() {
      const { clientWidth: breite, clientHeight: hoehe } = zug;
      const anordnung = zugAnordnen(breite, hoehe, wagen.length);
      const { zelle, plaetze } = anordnung;
      wagen.forEach((element, i) => {
        const { reihe, x, y } = plaetze[i]!;
        const nachRechts = reihe % 2 === 1;
        Object.assign(element.style, { left: `${x}px`, top: `${y}px`, width: `${zelle}px` });
        element.style.setProperty("--fahrt", nachRechts ? "1" : "-1");
        if (i === 0) return;
        const nachKurve = plaetze[i - 1]!.reihe !== reihe;
        element.innerHTML = anhaenger(logik.anhaenger[i - 1]!, i - 1, nachKurve ? undefined : nachRechts ? "rechts" : "links");
      });
      strasse.innerHTML = feldweg(breite, anordnung);
    }

    const fragen = () => {
      if (logik.gesucht) void stimme.sagen(frage(logik.gesucht));
    };

    function tippen(buchstabe: string, element: HTMLButtonElement) {
      if (beschaeftigt) return;
      clearTimeout(zeitgeber);
      if (!logik.tippen(buchstabe)) {
        stimme.still();
        element.classList.add("wackelt");
        zeitgeber = window.setTimeout(fragen, WACKELN_MS);
        return;
      }
      beschaeftigt = true;
      stimme.still();
      element.classList.remove("wackelt");
      element.classList.add("gefunden");
      element.disabled = true;
      zaehler.children[logik.gefunden - 1]!.classList.add("gefunden");
      funken(zug, element);
      klang.paar();
      zeitgeber = window.setTimeout(() => {
        if (logik.fertig) return schluss();
        beschaeftigt = false;
        fragen();
      }, FREUDE_MS);
    }

    function schluss() {
      container.querySelectorAll(".haus-oben, .stufen-oben, .oben-rechts").forEach((k) => k.remove());
      zug.classList.add("faehrt-weg");
      sterne(zug, strasse.parentElement!);
      klang.schluss();
      verlauf.geschafft();
      zeitgeber = window.setTimeout(() => {
        const knoepfe = document.createElement("div");
        knoepfe.className = "buchstaben-ende";
        knoepfe.append(
          knopf("rund gross gruen", nochmals, "Nochmals spielen", spielen),
          stufenKnopf("rund gross", stufe, auswaehlen),
          hausKnopf("rund gross"),
        );
        zug.append(knoepfe);
      }, FAHREN_MS);
    }

    ansicht(
      hausKnopf("rund haus-oben"),
      stufenKnopf("rund stufen-oben", stufe, auswaehlen),
      zaehler,
      knopf("rund oben-rechts", lautsprecher, "Nochmals hören", () => {
        if (beschaeftigt) return;
        clearTimeout(zeitgeber);
        fragen();
      }),
      zug,
    );
    anordnen();
    beobachter = new ResizeObserver(anordnen);
    beobachter.observe(zug);
    zug.classList.add("faehrt-ein");
    zeitgeber = window.setTimeout(() => {
      zug.classList.remove("faehrt-ein");
      beschaeftigt = false;
      fragen();
    }, FAHREN_MS);
  }

  spielen();
}

export const buchstaben: Spiel = {
  id: "buchstaben",
  name: "Buchstaben",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><svg class="buchstaben-wagen" x="0" y="22" width="60" height="60" overflow="visible">${traktor}</svg><svg class="buchstaben-wagen" x="60" y="22" width="60" height="60" overflow="visible">${anhaenger("A", 0, "links")}</svg></svg>`,
  starten,
};
