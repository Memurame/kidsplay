export function knopf(klasse: string, inhalt: string, beschriftung: string, beiKlick: () => void) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = klasse;
  element.innerHTML = inhalt;
  element.setAttribute("aria-label", beschriftung);
  element.addEventListener("click", beiKlick);
  return element;
}
