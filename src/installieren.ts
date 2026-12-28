import "./installieren.css";
import { fensterInhalt } from "./core/fenster";

/** Ereignis von Chrome und Edge, fehlt in den Typen von TypeScript */
interface InstallierEreignis extends Event {
  prompt(): Promise<unknown>;
}

let angebot: InstallierEreignis | undefined;

/** Merkt sich das Angebot des Browsers. Es kommt kurz nach dem Laden, also vor dem Öffnen der Einstellungen. */
export function installierenBereitmachen() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    angebot = e as InstallierEreignis;
  });
  window.addEventListener("appinstalled", () => (angebot = undefined));
}

export const vomSymbolGestartet = () =>
  matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches ||
  (navigator as { standalone?: boolean }).standalone === true;

// iPads geben sich als Mac aus, haben aber einen Touchscreen.
const istApple = () =>
  /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const zeichen = (inhalt: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="#3478bd" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${inhalt}</g></svg>`;
const teilen = zeichen(`<path d="M34 40H22V90H78V40H66M50 62V10M32 27L50 9L68 27"/>`);
const plus = zeichen(`<rect x="14" y="14" width="72" height="72" rx="16"/><path d="M50 33V67M33 50H67"/>`);
const menue = zeichen(`<path d="M50 20v.1M50 50v.1M50 80v.1" stroke-width="15"/>`);
const symbol = `<img src="/symbol-192.png" alt="">`;

const SCHRITTE_APPLE = [
  [teilen, "In Safari auf <strong>Teilen</strong> tippen"],
  [plus, "<strong>Zum Home-Bildschirm</strong> wählen. Nicht zu sehen? In der Liste nach unten schieben."],
  [symbol, "Auf <strong>Hinzufügen</strong> tippen und künftig über den Bären starten"],
];
const SCHRITTE_ANDERE = [
  [menue, "Das <strong>Menü</strong> des Browsers öffnen"],
  [plus, "<strong>App installieren</strong> oder <strong>Zum Startbildschirm hinzufügen</strong> wählen. Das kann nicht jeder Browser."],
  [symbol, "Bestätigen und künftig über den Bären starten"],
];

/** Fragt direkt nach der Installation oder zeigt im Fenster, wie es von Hand geht. */
export async function installieren(fenster: HTMLDialogElement) {
  if (angebot) {
    const frage = angebot;
    // Der Browser erlaubt die Frage nur einmal pro Angebot.
    angebot = undefined;
    await frage.prompt();
    fenster.close();
    return;
  }
  const liste = document.createElement("ol");
  liste.className = "schritte";
  liste.innerHTML = (istApple() ? SCHRITTE_APPLE : SCHRITTE_ANDERE)
    .map(([bild, text]) => `<li>${bild}<span>${text}</span></li>`)
    .join("");
  fensterInhalt(fenster, "Auf Startbildschirm", liste);
}
