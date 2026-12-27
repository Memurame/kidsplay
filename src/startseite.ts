import { knopf } from "./core/knopf";
import { zahnrad } from "./core/symbole";
import { tiere, type Tier } from "./core/tiere";
import { spiele } from "./spiele/liste";

const WIESENTIERE: Tier[] = ["kuh", "schaf", "hund", "schwein", "ente"];

export function startseite(app: HTMLElement) {
  const seite = document.createElement("div");
  seite.className = "startseite";

  const titel = document.createElement("h1");
  titel.textContent = __APP_NAME__;

  // Vorerst nur das Symbol, noch ohne Funktion.
  const einstellungen = document.createElement("div");
  einstellungen.className = "rund";
  einstellungen.innerHTML = zahnrad;

  const kopf = document.createElement("header");
  kopf.append(titel, einstellungen);

  const kacheln = document.createElement("div");
  kacheln.className = "kacheln";
  for (const spiel of spiele) {
    kacheln.append(
      knopf("kachel", `${spiel.bild}<span>${spiel.name}</span>`, spiel.name, () =>
        spiel.starten(app, () => startseite(app)),
      ),
    );
  }

  const wiese = document.createElement("div");
  wiese.className = "wiese";
  wiese.innerHTML = `<div class="wiesentiere">${WIESENTIERE.map((tier) => tiere[tier]).join("")}</div><div class="gras"></div>`;

  seite.append(kopf, kacheln, wiese);
  app.replaceChildren(seite);
}
