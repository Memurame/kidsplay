import { klang, type Tierlaut } from "./core/klang";
import { knopf } from "./core/knopf";
import { tiere } from "./core/tiere";
import { elternKnopf } from "./eltern";
import { einstellungsKnopf } from "./einstellungsfenster";
import { spiele } from "./spiele/liste";

const WIESENTIERE: [Tierlaut, string][] = [
  ["kuh", "Kuh"],
  ["schaf", "Schaf"],
  ["hund", "Hund"],
  ["schwein", "Schwein"],
  ["ente", "Ente"],
];

function wiesentier(tier: Tierlaut, name: string) {
  const element = knopf("wiesentier", tiere[tier], name, () => {
    klang.tier(tier);
    element.firstElementChild!.animate(
      [
        { transform: "none" },
        { transform: "translateY(-28%) scale(0.96, 1.05)", offset: 0.35 },
        { transform: "translateY(0) scale(1.06, 0.93)", offset: 0.75 },
        { transform: "none" },
      ],
      { duration: 500, easing: "ease-out" },
    );
  });
  return element;
}

export function startseite(app: HTMLElement) {
  const seite = document.createElement("div");
  seite.className = "startseite";

  const kopf = document.createElement("header");
  if (__APP_NAME__) {
    const titel = document.createElement("h1");
    titel.textContent = __APP_NAME__;
    kopf.append(titel);
  }
  kopf.append(einstellungsKnopf(app));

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
  wiese.innerHTML = `<div class="wiesentiere"></div><div class="gras"></div>`;
  wiese.firstElementChild!.append(...WIESENTIERE.map(([tier, name]) => wiesentier(tier, name)));

  seite.append(kopf, kacheln, wiese, ...elternKnopf(app));
  app.replaceChildren(seite);
}
