import { expect, test } from "vitest";
import { AUSWAHL, FRAGEN, LesenLogik } from "../src/spiele/lesen/logik";
import { woerter } from "../src/spiele/lesen/woerter";

const LAENGEN = [[3, 4], [5, 6], [7, 10]] as const;

test.each([0, 1, 2])("Stufe %i hat genug Wörter in der passenden Länge", (stufe) => {
  const texte = woerter[stufe]!.map((w) => w.text);
  expect(texte.length).toBeGreaterThanOrEqual(FRAGEN);
  for (const text of texte) {
    expect(text.length).toBeGreaterThanOrEqual(LAENGEN[stufe]![0]);
    expect(text.length).toBeLessThanOrEqual(LAENGEN[stufe]![1]);
  }
});

test("alle 22 Bilder kommen genau einmal vor", () => {
  const texte = woerter.flat().map((w) => w.text);
  expect(texte).toHaveLength(22);
  expect(new Set(texte).size).toBe(22);
});

test.each([0, 1, 2])("Stufe %i: eine Runde fragt 5 verschiedene Wörter mit je 4 Objekten", (stufe) => {
  for (let runde = 0; runde < 100; runde++) {
    const logik = new LesenLogik(woerter[stufe]!);
    const gefragt = new Set();
    while (!logik.fertig) {
      expect(new Set(logik.auswahl).size).toBe(AUSWAHL);
      expect(logik.auswahl).toContain(logik.gesucht);
      gefragt.add(logik.gesucht);
      expect(logik.tippen(logik.gesucht!)).toBe(true);
    }
    expect(gefragt.size).toBe(FRAGEN);
  }
});

test("ein falsches Objekt ändert nichts", () => {
  const logik = new LesenLogik(woerter[0]!);
  const { gesucht, auswahl } = logik;
  const falsch = auswahl.find((w) => w !== gesucht)!;
  expect(logik.tippen(falsch)).toBe(false);
  expect(logik.gefunden).toBe(0);
  expect(logik.gesucht).toBe(gesucht);
  expect(logik.auswahl).toBe(auswahl);
});

test("zu jedem Wort gibt es eine Aufnahme", () => {
  const vorhanden = Object.keys(import.meta.glob("../src/klaenge/woerter/*.mp3")).sort();
  const gebraucht = woerter.flat().map((w) => `../src/klaenge/${w.aufnahme}.mp3`);
  expect(gebraucht.sort()).toEqual(vorhanden);
});
