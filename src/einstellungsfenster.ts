import "./einstellungsfenster.css";
import { einstellen, einstellungen, FALSCH_DAUERN, LAUTSTAERKEN } from "./core/einstellungen";
import { danebenSchliesst, fensterInhalt, fensterZeigen } from "./core/fenster";
import { klang } from "./core/klang";
import { knopf } from "./core/knopf";
import { musikAnpassen } from "./core/musik";
import { zahnrad } from "./core/symbole";
import { elternOeffnen } from "./eltern";
import { installieren, vomSymbolGestartet } from "./installieren";

const HALTEN_MS = 2000;
const HINWEIS_MS = 2000;

/** Öffnet sich erst nach 2 Sekunden Halten, damit Kinder nichts aus Versehen verstellen. */
export function einstellungsKnopf(container: HTMLElement) {
  const element = knopf("rund oben-rechts halten", zahnrad, "Einstellungen, 2 Sekunden halten", () => {});
  let zeitgeber: number | undefined;
  const abbrechen = () => {
    clearTimeout(zeitgeber);
    element.classList.remove("haelt");
  };
  element.addEventListener("pointerdown", () => {
    abbrechen();
    element.classList.add("haelt");
    zeitgeber = window.setTimeout(() => {
      abbrechen();
      if (element.isConnected) fensterOeffnen(container);
    }, HALTEN_MS);
  });
  element.addEventListener("pointerup", () => {
    if (element.classList.contains("haelt")) hinweisZeigen(element);
  });
  for (const ende of ["pointerup", "pointercancel", "pointerleave"]) element.addEventListener(ende, abbrechen);
  element.addEventListener("contextmenu", (e) => e.preventDefault());
  return element;
}

function hinweisZeigen(element: HTMLElement) {
  element.parentElement?.querySelector(".halten-hinweis")?.remove();
  const hinweis = document.createElement("div");
  hinweis.className = "halten-hinweis";
  hinweis.textContent = "2 Sekunden halten";
  element.after(hinweis);
  setTimeout(() => hinweis.remove(), HINWEIS_MS);
}

function zeile(titel: string, erklaerung: string, ...knoepfe: HTMLElement[]) {
  const element = document.createElement("div");
  element.className = "einstellung";
  element.innerHTML = `<div><strong>${titel}</strong><small>${erklaerung}</small></div>`;
  const auswahl = document.createElement("div");
  auswahl.className = "auswahl";
  auswahl.append(...knoepfe);
  element.append(auswahl);
  return element;
}

/** Knöpfe, von denen immer genau einer gewählt ist */
function wahl<T>(optionen: [string, T][], aktuell: () => T, setzen: (wert: T) => void) {
  const knoepfe = optionen.map(([text, wert]) =>
    knopf("wahl", text, text, () => {
      setzen(wert);
      markieren();
    }),
  );
  const markieren = () =>
    knoepfe.forEach((k, i) => k.setAttribute("aria-pressed", String(optionen[i]![1] === aktuell())));
  markieren();
  return knoepfe;
}

function fensterOeffnen(container: HTMLElement) {
  const fenster = document.createElement("dialog");

  const stufen = LAUTSTAERKEN.map((text, i): [string, number] => [text, i]);

  const zeilen = [
    zeile(
      "Musik",
      "Im Hintergrund",
      ...wahl(stufen, () => einstellungen.musik, (musik) => {
        einstellen({ musik });
        musikAnpassen();
      }),
    ),
    zeile(
      "Effekte",
      "Klänge in den Spielen",
      ...wahl(stufen, () => einstellungen.effekte, (effekte) => {
        einstellen({ effekte });
        klang.paar();
      }),
    ),
    zeile(
      "Memory",
      "So lange bleiben zwei falsche Karten offen",
      ...wahl(
        FALSCH_DAUERN.map((ms): [string, number] => [`${String(ms / 1000).replace(".", ",")} s`, ms]),
        () => einstellungen.falschMs,
        (falschMs) => einstellen({ falschMs }),
      ),
    ),
    zeile(
      "Automatisch schwerer",
      "Aus: Jedes Spiel bleibt leicht, bis man selbst eine Stufe wählt",
      ...wahl(
        [
          ["Ein", true],
          ["Aus", false],
        ],
        () => einstellungen.automatischSchwerer,
        (automatischSchwerer) => einstellen({ automatischSchwerer }),
      ),
    ),
  ];
  if (!vomSymbolGestartet()) {
    zeilen.push(
      zeile(
        "Auf Startbildschirm",
        "Startet dann ohne Adressleiste",
        knopf("ausloeser", "Hinzufügen", "Auf Startbildschirm hinzufügen", () => void installieren(fenster)),
      ),
    );
  }
  if (__ELTERN__) {
    zeilen.push(
      zeile(
        "Für Eltern",
        "Datenschutz und Kontakt",
        knopf("ausloeser", "Ansehen", "Für Eltern ansehen", () => elternOeffnen(container)),
      ),
    );
  }
  fensterInhalt(fenster, "Einstellungen", ...zeilen);
  danebenSchliesst(fenster);
  fensterZeigen(container, fenster);
}
