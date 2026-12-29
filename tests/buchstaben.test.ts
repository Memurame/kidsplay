import { expect, test } from "vitest";
import { ALPHABET, BuchstabenLogik, buchstabenWaehlen, FRAGEN, KURVENBEGINN, zugAnordnen } from "../src/spiele/buchstaben/logik";

test.each([[0, 6, 6], [1, 7, 8], [2, 9, 9]])("Stufe %i: %i bis %i verschiedene Buchstaben", (stufe, min, max) => {
  for (let i = 0; i < 200; i++) {
    const buchstaben = buchstabenWaehlen(stufe);
    expect(buchstaben.length).toBeGreaterThanOrEqual(min);
    expect(buchstaben.length).toBeLessThanOrEqual(max);
    expect(new Set(buchstaben).size).toBe(buchstaben.length);
    for (const b of buchstaben) expect(ALPHABET).toContain(b);
  }
});

test("jeder Buchstabe kommt vor und hat eine Aufnahme", () => {
  const gesehen = new Set(Array.from({ length: 500 }, () => buchstabenWaehlen(1)).flat());
  expect(gesehen.size).toBe(26);
  const aufnahmen = Object.keys(import.meta.glob("../src/klaenge/buchstaben/*.mp3")).sort();
  expect(aufnahmen).toEqual(ALPHABET.map((b) => `../src/klaenge/buchstaben/${b.toLowerCase()}.mp3`));
});

test.each([0, 1, 2])("Stufe %i: nach 5 verschiedenen Buchstaben fertig, falsche zählen nicht", (stufe) => {
  const spiel = new BuchstabenLogik(stufe);
  const gefragt = new Set<string>();
  while (!spiel.fertig) {
    const gesucht = spiel.gesucht!;
    expect(spiel.anhaenger).toContain(gesucht);
    const vorher = spiel.gefunden;
    expect(spiel.tippen(spiel.anhaenger.find((b) => b !== gesucht)!)).toBe(false);
    expect(spiel.gefunden).toBe(vorher);
    expect(spiel.gesucht).toBe(gesucht);
    expect(spiel.tippen(gesucht)).toBe(true);
    gefragt.add(gesucht);
  }
  expect(gefragt.size).toBe(FRAGEN);
  expect(spiel.gesucht).toBeUndefined();
});

test.each([[340, 654], [370, 677], [800, 1050], [1160, 690], [824, 304]])("Zug passt in %i x %i", (b, h) => {
  for (const wagen of [7, 8, 9, 10]) {
    const { zelle, spalten, reihenHoehe, links, plaetze } = zugAnordnen(b, h, wagen);
    expect(plaetze).toHaveLength(wagen);
    expect(new Set(plaetze.map(({ x, y }) => `${Math.round(x)}/${Math.round(y)}`)).size).toBe(wagen);
    for (const { x, y } of plaetze) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(-0.001);
      expect(x + zelle).toBeLessThanOrEqual(b);
      expect(y + zelle).toBeLessThanOrEqual(h + 0.001);
    }
    // Beim Wenden bleibt der nächste Wagen in derselben Spalte
    if (wagen > spalten) expect(plaetze[spalten]!.x).toBeCloseTo(plaetze[spalten - 1]!.x);
    // Die Halbkreise samt Weg bleiben im Bild
    if (wagen > spalten) expect(reihenHoehe / 2 + (0.1 - KURVENBEGINN) * zelle).toBeLessThanOrEqual(links + 0.001);
    expect(zelle).toBeGreaterThan(90);
  }
});
