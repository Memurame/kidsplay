import "./bilderraetsel.css";
import { bildWeiter } from "../../core/bildfolge";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { sterne } from "../../core/sterne";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { haus, nochmals } from "../../core/symbole";
import { Stufenverlauf } from "../../core/verlauf";
import type { Spiel } from "../liste";
import { RaetselLogik } from "./logik";
import { szenen } from "./szenen";
import { BREITE, HOEHE, type Stelle } from "./szenen/szene";

const STUFEN = [3, 6, 9];
const RUNDEN_PRO_STUFE = 2;
const HILFE_MS = 20_000;
const FUNKELN_MS = 2400;

const STERN = "M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37z";
const zaehlstern = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${STERN}" stroke-width="8" stroke-linejoin="round"/></svg>`;

const kreis = ({ x, y, r }: Stelle) =>
  `<g class="raetsel-kreis"><circle cx="${x}" cy="${y}" r="${r}" stroke="#fff" stroke-width="15"/><circle cx="${x}" cy="${y}" r="${r}" stroke="#f25f8b" stroke-width="8"/></g>`;

const funkeln = ({ x, y, r }: Stelle) =>
  Array.from({ length: 6 }, (_, i) => {
    const winkel = (i / 6) * 2 * Math.PI;
    const [sx, sy] = [x + Math.cos(winkel) * r * 0.75, y + Math.sin(winkel) * r * 0.75];
    return `<g transform="translate(${sx} ${sy})"><path class="funke" style="animation-delay: ${i * 120}ms" d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7z"/></g>`;
  }).join("");

function starten(container: HTMLElement, zurStartseite: () => void) {
  const verlauf = new Stufenverlauf(RUNDEN_PRO_STUFE);
  let hilfe: number | undefined;
  let zeitgeber: number | undefined;

  const aufraeumen = () => {
    clearTimeout(hilfe);
    clearTimeout(zeitgeber);
  };
  const hausKnopf = (klasse: string) =>
    knopf(klasse, haus, "Zur Startseite", () => {
      aufraeumen();
      zurStartseite();
    });

  function ansicht(...inhalt: HTMLElement[]) {
    aufraeumen();
    const flaeche = document.createElement("div");
    flaeche.className = "spielflaeche";
    flaeche.append(...inhalt);
    container.replaceChildren(flaeche);
  }

  function auswaehlen() {
    const auswahl = stufenAuswahl(
      STUFEN.map((n) => `${n} Unterschiede`),
      (stufe) => {
        verlauf.waehlen(stufe);
        spielen();
      },
    );
    ansicht(hausKnopf("rund haus-oben"), auswahl);
  }

  function spielen() {
    const szene = szenen[bildWeiter("bilderraetsel", szenen.length)]!;
    const { stufe } = verlauf;
    const logik = new RaetselLogik(szene.stellen, STUFEN[stufe]!);

    const zaehler = document.createElement("div");
    zaehler.className = "raetsel-zaehler";
    zaehler.innerHTML = zaehlstern.repeat(logik.aktiv.length);

    const tisch = document.createElement("div");
    tisch.className = "raetsel-tisch";
    const bilder = [false, true].map((veraendert) => {
      const element = document.createElement("div");
      element.className = "raetsel-bild";
      const inhalt = szene.zeichnen((nummer, normal, anders) =>
        veraendert && logik.aktiv.includes(nummer) ? anders : normal,
      );
      element.innerHTML = `<svg viewBox="0 0 ${BREITE} ${HOEHE}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inhalt}<g class="kreise"></g><g class="hilfe"></g></svg>`;
      element.addEventListener("pointerdown", (e) => tippen(e, element));
      element.addEventListener("animationend", (e) => {
        if (e.target === element) element.classList.remove("wackelt");
      });
      return element;
    });
    tisch.append(...bilder);

    const inBeiden = (klasse: string) => bilder.map((bild) => bild.querySelector(`.${klasse}`)!);
    const hilfeWeg = () => inBeiden("hilfe").forEach((g) => g.replaceChildren());

    function hilfeStellen() {
      clearTimeout(hilfe);
      hilfe = window.setTimeout(() => {
        const stelle = szene.stellen[logik.offen[0]!]!;
        inBeiden("hilfe").forEach((g) => (g.innerHTML = funkeln(stelle)));
        hilfe = window.setTimeout(() => {
          hilfeWeg();
          hilfeStellen();
        }, FUNKELN_MS);
      }, HILFE_MS);
    }

    function tippen(e: PointerEvent, element: HTMLElement) {
      if (logik.fertig || e.button !== 0) return;
      const r = element.querySelector("svg")!.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * BREITE;
      const y = ((e.clientY - r.top) / r.height) * HOEHE;
      const treffer = logik.tippen(x, y);
      if (treffer === undefined) {
        // Ein Tipp auf einen schon gefundenen Unterschied ist kein Fehler.
        const schonGefunden = [...logik.gefunden].some((nummer) => {
          const stelle = szene.stellen[nummer]!;
          return Math.hypot(x - stelle.x, y - stelle.y) <= stelle.r;
        });
        if (!schonGefunden) element.classList.add("wackelt");
        return;
      }
      inBeiden("kreise").forEach((g) => g.insertAdjacentHTML("beforeend", kreis(szene.stellen[treffer]!)));
      zaehler.children[logik.gefunden.size - 1]!.classList.add("gefunden");
      klang.paar();
      hilfeWeg();
      if (logik.fertig) {
        clearTimeout(hilfe);
        zeitgeber = window.setTimeout(schluss, 900);
      } else {
        hilfeStellen();
      }
    }

    function schluss() {
      container.querySelectorAll(".haus-oben, .stufen-oben").forEach((k) => k.remove());
      bilder.forEach((bild) => sterne(tisch, bild));
      klang.schluss();
      verlauf.geschafft();
      zeitgeber = window.setTimeout(() => {
        const knoepfe = document.createElement("div");
        knoepfe.className = "raetsel-ende";
        knoepfe.append(
          knopf("rund gross gruen", nochmals, "Nochmals spielen", spielen),
          stufenKnopf("rund gross", stufe, auswaehlen),
          hausKnopf("rund gross"),
        );
        tisch.append(knoepfe);
        tisch.classList.add("geschafft");
      }, 900);
    }

    ansicht(hausKnopf("rund haus-oben"), stufenKnopf("rund stufen-oben", stufe, auswaehlen), zaehler, tisch);
    hilfeStellen();
  }

  spielen();
}

const minibild = (stern: string) =>
  `<rect width="50" height="62" rx="6" fill="#bdeaff" stroke="#e0a83c" stroke-width="4"/><path d="M2 44Q26 30 48 44V56a4 4 0 0 1 -4 4H6a4 4 0 0 1 -4 -4z" fill="#7ccb52"/><circle cx="14" cy="16" r="7" fill="#ffc52e"/><path d="${STERN}" transform="translate(17 25) scale(0.28)" fill="${stern}" stroke="${stern}" stroke-width="8" stroke-linejoin="round"/>`;

export const bilderraetsel: Spiel = {
  id: "bilderraetsel",
  name: "Bilderrätsel",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="translate(6 12)">${minibild("#e5484d")}</g><g transform="translate(64 12)">${minibild("#3b82d6")}</g><path d="M100 78L112 92" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><circle cx="88" cy="62" r="20" fill="#ffffff40" stroke="#5a6b80" stroke-width="6"/></svg>`,
  starten,
};
