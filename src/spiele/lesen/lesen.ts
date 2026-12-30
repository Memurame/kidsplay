import "./lesen.css";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { lebensmittel } from "../../core/lebensmittel";
import { sterne } from "../../core/sterne";
import { stimme } from "../../core/stimme";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { haus, lautsprecher, nochmals, stern } from "../../core/symbole";
import { Stufenverlauf } from "../../core/verlauf";
import type { Spiel } from "../liste";
import { flugzeug, podest, STANDHOEHE, wolken } from "./bilder";
import { FRAGEN, LesenLogik } from "./logik";
import { woerter } from "./woerter";

const STUFEN = ["Wörter bis 4 Buchstaben", "Wörter mit 5 bis 6 Buchstaben", "Wörter ab 7 Buchstaben"];
const RUNDEN_PRO_STUFE = 2;
const ANKOMMEN_MS = 1300;
const WEGFLIEGEN_MS = 1500;

function div(klasse: string, inhalt = "") {
  const element = document.createElement("div");
  element.className = klasse;
  element.innerHTML = inhalt;
  return element;
}

/** Die Zeichnungen haben unten verschieden viel Rand. So stehen alle auf der Mitte des Podests. */
function aufstellen(objekt: SVGGElement) {
  const { y, height } = objekt.getBBox();
  const bild = objekt.firstElementChild!;
  bild.setAttribute("y", String(Number(bild.getAttribute("y")) + STANDHOEHE - (y + height)));
}

function starten(container: HTMLElement, zurStartseite: () => void) {
  const verlauf = new Stufenverlauf(RUNDEN_PRO_STUFE);
  let zeitgeber: number | undefined;

  const aufraeumen = () => {
    clearTimeout(zeitgeber);
    stimme.still();
    klang.fliegerStill();
  };
  const hausKnopf = (klasse: string) =>
    knopf(klasse, haus, "Zur Startseite", () => {
      aufraeumen();
      zurStartseite();
    });

  function ansicht(...inhalt: HTMLElement[]) {
    aufraeumen();
    const flaeche = div("spielflaeche lesen-flaeche");
    flaeche.append(div("lesen-landschaft", wolken), ...inhalt);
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
    const logik = new LesenLogik(woerter[stufe]!);
    stimme.bereitmachen(woerter[stufe]!.map((wort) => wort.aufnahme));
    let beschaeftigt = true;

    const zaehler = div("lesen-zaehler", stern.repeat(FRAGEN));
    const himmel = div("lesen-himmel");

    /** Das Flugzeug bringt das Wort, die Objekte erscheinen auf den Podesten. */
    function zeigen() {
      const { text } = logik.gesucht!;
      const flug = div("lesen-flug", `${flugzeug}<span class="lesen-seil"></span><span class="lesen-banner">${text}</span>`);
      flug.style.setProperty("--laenge", String(text.length));

      const podeste = div("lesen-podeste");
      logik.auswahl.forEach((wort, i) => {
        const element: HTMLButtonElement = knopf("lesen-podest", podest(wort.bild, i), wort.text, () => {
          if (beschaeftigt) return;
          if (!logik.tippen(wort)) {
            element.classList.add("wackelt");
            return;
          }
          richtig(element);
        });
        element.addEventListener("animationend", (ereignis) => {
          if (ereignis.animationName === "lesen-wackeln") element.classList.remove("wackelt");
        });
        podeste.append(element);
      });

      himmel.className = "lesen-himmel kommt-an";
      klang.flieger();
      himmel.replaceChildren(flug, podeste);
      podeste.querySelectorAll<SVGGElement>(".lesen-objekt").forEach(aufstellen);
      zeitgeber = window.setTimeout(() => {
        himmel.classList.remove("kommt-an");
        beschaeftigt = false;
      }, ANKOMMEN_MS);
    }

    function richtig(element: HTMLButtonElement) {
      beschaeftigt = true;
      stimme.still();
      element.classList.remove("wackelt");
      element.classList.add("gefunden");
      zaehler.children[logik.gefunden - 1]!.classList.add("gefunden");
      sterne(himmel, element);
      if (logik.fertig) return schluss();
      klang.paar();
      himmel.classList.add("fliegt-weg");
      zeitgeber = window.setTimeout(zeigen, WEGFLIEGEN_MS);
    }

    function schluss() {
      container.querySelectorAll(".haus-oben, .stufen-oben, .oben-rechts").forEach((k) => k.remove());
      himmel.classList.add("fliegt-weg", "alle");
      klang.schluss();
      verlauf.geschafft();
      zeitgeber = window.setTimeout(() => {
        const knoepfe = div("lesen-ende");
        knoepfe.append(
          knopf("rund gross gruen", nochmals, "Nochmals spielen", spielen),
          stufenKnopf("rund gross", stufe, auswaehlen),
          hausKnopf("rund gross"),
        );
        himmel.className = "lesen-himmel";
        himmel.replaceChildren(knoepfe);
      }, WEGFLIEGEN_MS);
    }

    ansicht(
      hausKnopf("rund haus-oben"),
      stufenKnopf("rund stufen-oben", stufe, auswaehlen),
      zaehler,
      knopf("rund oben-rechts", lautsprecher, "Wort anhören", () => {
        if (!beschaeftigt) void stimme.sagen(logik.gesucht!.aufnahme);
      }),
      himmel,
    );
    zeigen();
  }

  spielen();
}

export const lesen: Spiel = {
  id: "lesen",
  name: "Lesen",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><svg x="0" y="16" width="60" height="45">${flugzeug}</svg><svg x="56" y="16" width="64" height="80">${podest(lebensmittel.apfel.bild, 1)}</svg></svg>`,
  starten,
};
