import "./fuettern.css";
import { klang } from "../../core/klang";
import { knopf } from "../../core/knopf";
import { sterne } from "../../core/sterne";
import { stufenAuswahl, stufenKnopf } from "../../core/stufen";
import { haus, nochmals } from "../../core/symbole";
import type { Spiel } from "../liste";
import { figurArten, figurGanz, figurKopf, figurName, type Figur } from "./figuren";
import { essenNamen, lebensmittel, type Essen } from "./lebensmittel";
import { FuetternLogik } from "./logik";

const STUFEN = ["Ein Wunsch", "Zwei Wünsche", "Wünsche zählen"];
const KAUEN_MS = 1000;
const WEIGERN_MS = 900;

type Laune = "normal" | "offen" | "kaut" | "nein" | "satt";

const div = (klasse: string, inhalt = "") => {
  const element = document.createElement("div");
  element.className = klasse;
  element.innerHTML = inhalt;
  return element;
};

const mitte = (element: Element) => {
  const r = element.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

function starten(container: HTMLElement, zurStartseite: () => void) {
  let zeitgeber: number | undefined;

  const hausKnopf = (klasse: string) =>
    knopf(klasse, haus, "Zur Startseite", () => {
      clearTimeout(zeitgeber);
      zurStartseite();
    });

  function ansicht(...inhalt: HTMLElement[]) {
    clearTimeout(zeitgeber);
    const flaeche = div("spielflaeche");
    flaeche.append(...inhalt);
    container.replaceChildren(flaeche);
  }

  const stufeWaehlen = () => ansicht(hausKnopf("rund haus-oben"), stufenAuswahl(STUFEN, tierWaehlen));

  function tierWaehlen(stufe: number) {
    const auswahl = div("stufen");
    for (const figur of figurArten) {
      auswahl.append(
        knopf("stufe fuettern-wahl", figurKopf(figur), figurName(figur), () => spielen(stufe, figur)),
      );
    }
    ansicht(hausKnopf("rund haus-oben"), stufenKnopf("rund stufen-oben", stufe, stufeWaehlen), auswahl);
  }

  function spielen(stufe: number, figur: Figur) {
    const logik = new FuetternLogik<Essen>(essenNamen, stufe);
    const tier = div("fuettern-tier", figurGanz(figur));
    const blase = div("fuettern-blase");
    const tisch = div("fuettern-tisch");
    const szene = div("fuettern-szene");
    szene.append(tier, blase, tisch);
    const maul = tier.querySelector(".maul")!;

    let beschaeftigt = false;
    let gezogen: { element: HTMLElement; zeiger: number; x: number; y: number } | undefined;

    const laune = (neu: Laune) => (tier.dataset.laune = neu);

    function blaseZeichnen() {
      blase.replaceChildren(
        ...logik.wuensche.map(({ essen, anzahl, erhalten }) => {
          const reihe = div("reihe");
          for (let i = 0; i < anzahl; i++) {
            const bild = div(i < erhalten ? "wunsch erhalten" : "wunsch", lebensmittel[essen].bild);
            bild.dataset.essen = essen;
            reihe.append(bild);
          }
          return reihe;
        }),
      );
    }

    function tischDecken() {
      tisch.replaceChildren(...logik.tisch.map(essenHinlegen));
    }

    /** Liegt das gezogene Essen nahe genug am Mund? */
    function beimMund(element: HTMLElement) {
      const a = mitte(element);
      const b = mitte(maul);
      const kopf = tier.querySelector(".kopf")!.getBoundingClientRect();
      return Math.hypot(a.x - b.x, a.y - b.y) < kopf.width * 0.55;
    }

    function essenHinlegen(essen: Essen) {
      const element = div("fuettern-essen", lebensmittel[essen].bild);
      element.dataset.essen = essen;

      element.addEventListener("dragstart", (e) => e.preventDefault());
      element.addEventListener("pointerdown", (e) => {
        if (gezogen || beschaeftigt || e.button !== 0) return;
        e.preventDefault();
        element.setPointerCapture(e.pointerId);
        gezogen = { element, zeiger: e.pointerId, x: e.clientX, y: e.clientY };
        element.classList.remove("gleitet");
        element.classList.add("gezogen");
      });
      element.addEventListener("pointermove", (e) => {
        if (gezogen?.zeiger !== e.pointerId) return;
        element.style.transform = `translate(${e.clientX - gezogen.x}px, ${e.clientY - gezogen.y}px) scale(1.15)`;
        laune(beimMund(element) ? "offen" : "normal");
      });
      const loslassen = (e: PointerEvent, geben: boolean) => {
        if (gezogen?.zeiger !== e.pointerId) return;
        const start = gezogen;
        gezogen = undefined;
        element.classList.remove("gezogen");
        element.classList.add("gleitet");
        if (!geben || !beimMund(element)) {
          element.style.transform = "";
          laune("normal");
        } else if (logik.geben(essen)) {
          essenLassen(element, e.clientX - start.x, e.clientY - start.y);
        } else {
          weigern(element);
        }
      };
      element.addEventListener("pointerup", (e) => loslassen(e, true));
      element.addEventListener("pointercancel", (e) => loslassen(e, false));
      return element;
    }

    function weigern(element: HTMLElement) {
      beschaeftigt = true;
      element.style.transform = "";
      laune("nein");
      zeitgeber = window.setTimeout(() => {
        beschaeftigt = false;
        laune("normal");
      }, WEIGERN_MS);
    }

    function essenLassen(element: HTMLElement, dx: number, dy: number) {
      beschaeftigt = true;
      const a = mitte(element);
      const b = mitte(maul);
      element.style.transform = `translate(${dx + b.x - a.x}px, ${dy + b.y - a.y}px) scale(0.1)`;
      element.classList.add("gegessen");
      klang.paar();
      laune("kaut");
      kruemeln();
      blaseZeichnen();
      zeitgeber = window.setTimeout(() => {
        if (logik.satt) return sattSein();
        beschaeftigt = false;
        laune("normal");
        if (logik.wunschErfuellt) {
          logik.neuerWunsch();
          blaseZeichnen();
          tischDecken();
        } else if (logik.tisch.includes(element.dataset.essen as Essen)) {
          element.replaceWith(essenHinlegen(element.dataset.essen as Essen));
        }
      }, KAUEN_MS);
    }

    function kruemeln() {
      const rahmen = szene.getBoundingClientRect();
      const { x, y } = mitte(maul);
      for (let i = 0; i < 8; i++) {
        const kruemel = div("fuettern-kruemel");
        kruemel.style.left = `${x - rahmen.left}px`;
        kruemel.style.top = `${y - rahmen.top}px`;
        kruemel.style.setProperty("--x", `${(i - 3.5) * 16}px`);
        kruemel.style.animationDelay = `${0.15 + (i % 4) * 0.13}s`;
        kruemel.addEventListener("animationend", () => kruemel.remove());
        szene.append(kruemel);
      }
    }

    function sattSein() {
      laune("satt");
      container.querySelectorAll(".haus-oben, .stufen-oben").forEach((k) => k.remove());
      blase.remove();
      tisch.replaceChildren();
      sterne(szene, tier);
      klang.schluss();
      zeitgeber = window.setTimeout(() => {
        tisch.append(
          knopf("rund gross gruen", nochmals, "Nochmals spielen", () => spielen(stufe, figur)),
          stufenKnopf("rund gross", stufe, stufeWaehlen),
          hausKnopf("rund gross"),
        );
      }, 900);
    }

    laune("normal");
    blaseZeichnen();
    tischDecken();
    ansicht(hausKnopf("rund haus-oben"), stufenKnopf("rund stufen-oben", stufe, stufeWaehlen), szene);
  }

  stufeWaehlen();
}

export const fuettern: Spiel = {
  id: "fuettern",
  name: "Füttern",
  bild: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><svg x="2" y="14" width="84" height="74">${figurKopf("baer")}</svg><svg x="74" y="52" width="42" height="42">${lebensmittel.apfel.bild}</svg></svg>`,
  starten,
};
