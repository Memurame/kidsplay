import "./puzzle.css";
import { bildWeiter } from "../../core/bildfolge";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { sterne } from "../../core/sterne";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { haus, nochmals } from "../../core/symbole";
import { Stufenverlauf } from "../../core/verlauf";
import type { Spiel } from "../liste";
import { kantenErzeugen, NOPPE, teilPfad } from "./form";
import { aufteilung, PLAETZE, PLAETZE_HANDY, PuzzleLogik, rastetEin } from "./logik";

// Neues Bild: Datei im Format 4:3 in den Ordner bilder legen.
const BILDER = Object.values(
  import.meta.glob<string>("./bilder/*.{svg,png,jpg,webp}", { eager: true, query: "?url", import: "default" }),
);
const STUFEN = [2, 3, 4];
const RUNDEN_PRO_STUFE = 2;
const BREITE = 1600;
const HOEHE = 1200;
const ABSTAND = 16;
const HANDY_HOCHFORMAT = "(orientation: portrait) and (max-width: 600px)";

interface Teil {
  element: HTMLElement;
  nummer: number;
  platz: number;
  gelegt: boolean;
}

const konturBild = (mitTeilen: boolean) => {
  const linien = kantenErzeugen(2, () => 0).map(
    (k, i) => `<path d="${teilPfad(8 + (i % 2) * 52, 8 + (i >> 1) * 39, 52, 39, k)}"/>`,
  );
  return `<svg viewBox="0 0 120 94" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"><rect x="8" y="8" width="104" height="78"/>${mitTeilen ? linien.join("") : ""}</g></svg>`;
};

function starten(container: HTMLElement, zurStartseite: () => void) {
  const verlauf = new Stufenverlauf(RUNDEN_PRO_STUFE);
  let mitTeilen = true;
  let zeitgeber: number | undefined;
  let beobachter: ResizeObserver | undefined;

  const aufraeumen = () => {
    clearTimeout(zeitgeber);
    beobachter?.disconnect();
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
      STUFEN.map((n) => `${n * n} Teile`),
      (stufe) => {
        verlauf.waehlen(stufe);
        spielen();
      },
    );
    ansicht(hausKnopf("rund haus-oben"), auswahl);
  }

  function spielen() {
    const bild = BILDER[bildWeiter("puzzle", BILDER.length)]!;
    const { stufe } = verlauf;
    const n = STUFEN[stufe]!;
    // Gilt bis zum Schluss der Runde, auch wenn das Gerät gedreht wird.
    const plaetze = matchMedia(HANDY_HOCHFORMAT).matches ? PLAETZE_HANDY : PLAETZE;
    const logik = new PuzzleLogik(n, plaetze);
    const kanten = kantenErzeugen(n);

    const breite = BREITE / n;
    const hoehe = HOEHE / n;
    const rand = Math.min(breite, hoehe) * NOPPE + 6;
    const pfad = (nummer: number) =>
      teilPfad((nummer % n) * breite, Math.floor(nummer / n) * hoehe, breite, hoehe, kanten[nummer]!);

    const feld = document.createElement("div");
    feld.className = "puzzle-feld";
    const linien = kanten.map((_, i) => `<path d="${pfad(i)}"/>`).join("");
    feld.innerHTML = `<svg viewBox="0 0 ${BREITE} ${HOEHE}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="teillinien">${linien}</g><rect width="${BREITE}" height="${HOEHE}"/></svg>`;

    const schalter = knopf("rund kontur-schalter oben-rechts", "", "Konturen der Teile", () => {
      mitTeilen = !mitTeilen;
      konturZeigen();
    });
    function konturZeigen() {
      feld.classList.toggle("ohne-teillinien", !mitTeilen);
      schalter.innerHTML = konturBild(mitTeilen);
      schalter.setAttribute("aria-pressed", String(mitTeilen));
    }
    konturZeigen();

    const tisch = document.createElement("div");
    tisch.className = "puzzle-tisch";
    tisch.append(feld);

    const teile: Teil[] = [];
    let masse = aufteilung(1, 1, 0, plaetze);
    let gezogen: { teil: Teil; zeiger: number; dx: number; dy: number; x: number; y: number } | undefined;

    const massstab = () => masse.feld.breite / BREITE;

    /** Mitte und Grösse, die ein Teil im Ruhezustand hat. */
    function ruhelage(teil: Teil) {
      const m = massstab();
      if (teil.gelegt) {
        return {
          x: masse.feld.links + ((teil.nummer % n) + 0.5) * breite * m,
          y: masse.feld.oben + (Math.floor(teil.nummer / n) + 0.5) * hoehe * m,
          s: 1,
        };
      }
      const { hochformat, ablage, platz } = masse;
      const voll = { b: (breite + 2 * rand) * m, h: (hoehe + 2 * rand) * m };
      return {
        x: ablage.links + ((hochformat ? teil.platz : 0) + 0.5) * platz.breite,
        y: ablage.oben + ((hochformat ? 0 : teil.platz) + 0.5) * platz.hoehe,
        s: Math.min(1, (platz.breite - 8) / voll.b, (platz.hoehe - 8) / voll.h),
      };
    }

    function setzen(teil: Teil, { x, y, s }: { x: number; y: number; s: number }) {
      teil.element.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
    }

    function legen(element: HTMLElement, lage: typeof masse.feld) {
      Object.assign(element.style, {
        left: `${lage.links}px`,
        top: `${lage.oben}px`,
        width: `${lage.breite}px`,
        height: `${lage.hoehe}px`,
      });
    }

    function knoepfeAnordnen(knoepfe: HTMLElement) {
      knoepfe.classList.toggle("nebeneinander", masse.hochformat);
      legen(knoepfe, masse.ablage);
    }

    function anordnen() {
      gezogen = undefined;
      masse = aufteilung(tisch.clientWidth, tisch.clientHeight, ABSTAND, plaetze);
      legen(feld, masse.feld);
      const knoepfe = tisch.querySelector<HTMLElement>(".puzzle-knoepfe");
      if (knoepfe) knoepfeAnordnen(knoepfe);
      for (const teil of teile) {
        teil.element.classList.remove("gleitet", "gezogen");
        teil.element.style.width = `${(breite + 2 * rand) * massstab()}px`;
        setzen(teil, ruhelage(teil));
      }
    }

    const zeigerPosition = (e: PointerEvent) => {
      const r = tisch.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    function teilBereitlegen(platz: number) {
      const nummer = logik.ablage[platz];
      if (nummer === undefined) return;
      const links = (nummer % n) * breite - rand;
      const oben = Math.floor(nummer / n) * hoehe - rand;
      const element = document.createElement("div");
      element.className = "puzzle-teil";
      element.dataset.nummer = String(nummer);
      element.innerHTML =
        `<svg viewBox="${links} ${oben} ${breite + 2 * rand} ${hoehe + 2 * rand}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<clipPath id="teil-${nummer}"><path d="${pfad(nummer)}"/></clipPath>` +
        `<image href="${bild}" width="${BREITE}" height="${HOEHE}" preserveAspectRatio="xMidYMid slice" clip-path="url(#teil-${nummer})"/>` +
        `<path class="rand" d="${pfad(nummer)}"/></svg>`;
      const teil: Teil = { element, nummer, platz, gelegt: false };
      element.style.width = `${(breite + 2 * rand) * massstab()}px`;
      setzen(teil, ruhelage(teil));

      element.addEventListener("dragstart", (e) => e.preventDefault());
      element.addEventListener("pointerdown", (e) => {
        if (gezogen || teil.gelegt || e.button !== 0) return;
        e.preventDefault();
        element.setPointerCapture(e.pointerId);
        const { x, y, s } = ruhelage(teil);
        const zeiger = zeigerPosition(e);
        // Der Finger bleibt an derselben Stelle des Teils, auch wenn es grösser wird.
        gezogen = { teil, zeiger: e.pointerId, dx: (x - zeiger.x) / s, dy: (y - zeiger.y) / s, x, y };
        element.classList.remove("gleitet");
        element.classList.add("gezogen");
        ziehen(e);
      });
      element.addEventListener("pointermove", ziehen);
      element.addEventListener("pointerup", (e) => loslassen(e, true));
      element.addEventListener("pointercancel", (e) => loslassen(e, false));

      teile.push(teil);
      tisch.append(element);
    }

    function ziehen(e: PointerEvent) {
      if (gezogen?.zeiger !== e.pointerId) return;
      const zeiger = zeigerPosition(e);
      gezogen.x = zeiger.x + gezogen.dx;
      gezogen.y = zeiger.y + gezogen.dy;
      setzen(gezogen.teil, { x: gezogen.x, y: gezogen.y, s: 1 });
    }

    function loslassen(e: PointerEvent, pruefen: boolean) {
      if (gezogen?.zeiger !== e.pointerId) return;
      const { teil, x, y } = gezogen;
      gezogen = undefined;
      const ziel = ruhelage({ ...teil, gelegt: true });
      const m = massstab();
      teil.element.classList.remove("gezogen");
      teil.element.classList.add("gleitet");
      if (pruefen && rastetEin(x - ziel.x, y - ziel.y, breite * m, hoehe * m)) {
        teil.gelegt = true;
        teil.element.classList.add("gelegt");
        klang.einrasten();
        logik.legen(teil.platz);
        teilBereitlegen(teil.platz);
        if (logik.fertig) zeitgeber = window.setTimeout(schluss, 500);
      }
      setzen(teil, ruhelage(teil));
    }

    function schluss() {
      container.querySelectorAll(".haus-oben, .stufen-oben, .kontur-schalter").forEach((k) => k.remove());
      sterne(tisch, feld);
      klang.schluss();
      verlauf.geschafft();
      zeitgeber = window.setTimeout(() => {
        const knoepfe = document.createElement("div");
        knoepfe.className = "puzzle-knoepfe";
        knoepfeAnordnen(knoepfe);
        knoepfe.append(
          knopf("rund gross gruen", nochmals, "Nochmals spielen", spielen),
          stufenKnopf("rund gross", stufe, auswaehlen),
          hausKnopf("rund gross"),
        );
        tisch.append(knoepfe);
      }, 900);
    }

    ansicht(hausKnopf("rund haus-oben"), stufenKnopf("rund stufen-oben", stufe, auswaehlen), schalter, tisch);
    logik.ablage.forEach((_, platz) => teilBereitlegen(platz));
    anordnen();
    beobachter = new ResizeObserver(anordnen);
    beobachter.observe(tisch);
  }

  spielen();
}

export const puzzle: Spiel = {
  id: "puzzle",
  name: "Puzzle",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${teilPfad(30, 26, 58, 58, [1, 1, -1, -1])}" fill="#5cb947" stroke="#3d8a2c" stroke-width="3" stroke-linejoin="round"/></svg>`,
  starten,
};
