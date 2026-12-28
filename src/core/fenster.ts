import "./fenster.css";
import { knopf } from "./knopf";
import { schliessen } from "./symbole";

/** Überschrift, X zum Schliessen und Inhalt */
export function fensterInhalt(fenster: HTMLDialogElement, titel: string, ...inhalt: HTMLElement[]) {
  const ueberschrift = document.createElement("h2");
  ueberschrift.textContent = titel;
  const element = document.createElement("div");
  element.className = "inhalt";
  element.append(
    knopf("rund schliessen", schliessen, "Schliessen", () => fenster.close()),
    ueberschrift,
    ...inhalt,
  );
  fenster.replaceChildren(element);
}

export function fensterZeigen(container: HTMLElement, fenster: HTMLDialogElement) {
  fenster.classList.add("fenster");
  fenster.addEventListener("close", () => fenster.remove());
  container.append(fenster);
  fenster.showModal();
}

/** Ein Tipp neben das Fenster schliesst es. */
export function danebenSchliesst(fenster: HTMLDialogElement) {
  // Der Inhalt füllt das Fenster, ein Klick auf das Fenster selbst liegt also daneben.
  fenster.addEventListener("click", (e) => {
    if (e.target === fenster) fenster.close();
  });
}
