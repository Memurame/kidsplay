import "./eltern.css";
import { danebenSchliesst, fensterInhalt, fensterZeigen } from "./core/fenster";
import { knopf } from "./core/knopf";

const WEBSITE = "https://kinderspielwiese.ch";

function abschnitt(titel: string, ...texte: string[]) {
  const element = document.createElement("section");
  const ueberschrift = document.createElement("h3");
  ueberschrift.textContent = titel;
  element.append(ueberschrift);
  for (const text of texte) {
    const absatz = document.createElement("p");
    absatz.textContent = text;
    element.append(absatz);
  }
  return element;
}

function websiteAbschnitt() {
  const link = document.createElement("a");
  link.href = WEBSITE;
  link.textContent = "Zur Website";
  const element = abschnitt("Über die Spielwiese");
  element.className = "website";
  element.append(link);
  return element;
}

/** Website, Datenschutz und Kontakt. Ohne die Angaben aus vite.config.ts gibt es die Seite nicht. */
export function elternOeffnen(container: HTMLElement) {
  if (!__ELTERN__) return;
  const { name, email, hosting } = __ELTERN__;
  const fenster = document.createElement("dialog");
  fensterInhalt(
    fenster,
    "Für Eltern",
    websiteAbschnitt(),
    abschnitt("Kostenlos", "Alle Spiele sind kostenlos, ohne Werbung und ohne Anmeldung."),
    abschnitt(
      "Auf diesem Gerät gespeichert",
      "Die App merkt sich im Browser die Einstellungen und das zuletzt gezeigte Bild. Das bleibt auf dem Gerät. Zum Löschen entfernst du im Browser die Websitedaten. Es gibt keine Cookies und kein Tracking.",
    ),
    abschnitt(
      "Beim Aufruf der Seite",
      `Die App ist gehostet bei: ${hosting}. Der Server erhält beim Aufruf technische Angaben wie IP-Adresse, Uhrzeit und Browser und kann sie in einem Protokoll speichern. Das dient dazu, die Seite auszuliefern und sicher zu betreiben.`,
    ),
    abschnitt(
      "Verantwortlich und Kontakt",
      `${name}, ${email}`,
      "Die App selbst sammelt keine Daten über dich oder dein Kind. Bei Fragen kannst du dich gern melden.",
    ),
  );
  fenster.classList.add("eltern");
  danebenSchliesst(fenster);
  fensterZeigen(container, fenster);
}

export const elternKnopf = (container: HTMLElement) =>
  __ELTERN__ ? [knopf("eltern-link", "Für Eltern", "Für Eltern", () => elternOeffnen(container))] : [];
