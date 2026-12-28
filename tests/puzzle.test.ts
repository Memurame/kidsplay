import { expect, test } from "vitest";
import { kantenErzeugen, teilPfad } from "../src/spiele/puzzle/form";
import { aufteilung, PuzzleLogik, rastetEin } from "../src/spiele/puzzle/logik";

test.each([2, 3, 4])("%i x %i: Aussenkanten gerade, Nachbarn passen ineinander", (n) => {
  const teile = kantenErzeugen(n);
  expect(teile).toHaveLength(n * n);
  teile.forEach(([oben, rechts, unten, links], i) => {
    expect(oben === 0).toBe(i < n);
    expect(unten === 0).toBe(i >= n * (n - 1));
    expect(links === 0).toBe(i % n === 0);
    expect(rechts === 0).toBe(i % n === n - 1);
    if (rechts) expect(teile[i + 1]![3]).toBe(-rechts);
    if (unten) expect(teile[i + n]![0]).toBe(-unten);
  });
});

test("Noppe und Bucht haben dieselbe Kontur", () => {
  const zahlen = (pfad: string) => pfad.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const punkte = (pfad: string) => {
    const z = zahlen(pfad);
    return Array.from({ length: z.length / 2 }, (_, i) => `${z[2 * i]}/${z[2 * i + 1]}`);
  };
  const links = punkte(teilPfad(0, 0, 400, 300, [0, 1, 0, 0]));
  const rechts = punkte(teilPfad(400, 0, 400, 300, [0, 0, 0, -1]));
  const kante = (p: string[]) => p.filter((q) => !/^(0|800)\//.test(q)).sort();
  expect(new Set(kante(links))).toEqual(new Set(kante(rechts)));
});

test.each([[2, 3], [3, 3], [4, 3], [2, 2], [3, 2], [4, 2]])("Seitenlänge %i: höchstens %i Teile sichtbar, am Ende alle gelegt", (n, plaetze) => {
  const spiel = new PuzzleLogik(n, plaetze);
  const gelegt = new Set<number>();
  while (!spiel.fertig) {
    const sichtbar = spiel.ablage.filter((t) => t !== undefined);
    expect(sichtbar).toHaveLength(Math.min(plaetze, n * n - gelegt.size));
    const platz = spiel.ablage.findIndex((t) => t !== undefined);
    gelegt.add(spiel.ablage[platz]!);
    spiel.legen(platz);
  }
  expect(gelegt.size).toBe(n * n);
});

test("rastet bis zu einem Drittel der Teilgrösse ein", () => {
  expect(rastetEin(0, 99, 400, 300)).toBe(true);
  expect(rastetEin(-80, 70, 400, 300)).toBe(false);
});

test.each([[1260, 714], [1004, 514]])("Querformat %i x %i: Ablage links vom Feld", (b, h) => {
  const { feld, ablage, platz } = aufteilung(b, h, 16);
  expect(ablage.breite + 16).toBeCloseTo(feld.links);
  expect(feld.links + feld.breite).toBeCloseTo(b);
  expect(feld.oben).toBeGreaterThanOrEqual(0);
  expect(feld.hoehe).toBeLessThanOrEqual(h);
  expect(platz.hoehe * 3).toBeLessThanOrEqual(h);
  expect(ablage.breite).toBeGreaterThan(b * 0.23);
});

test.each([[340, 654], [370, 758], [800, 1094], [700, 720]])("Hochformat %i x %i: Ablage über dem Feld", (b, h) => {
  const { feld, ablage, platz } = aufteilung(b, h, 16);
  expect(ablage.oben).toBeGreaterThanOrEqual(-0.001);
  expect(ablage.oben + ablage.hoehe + 16).toBeCloseTo(feld.oben);
  expect(feld.oben + feld.hoehe).toBeLessThanOrEqual(h + 0.001);
  expect(feld.links).toBeGreaterThanOrEqual(0);
  expect(feld.breite).toBeLessThanOrEqual(b);
  expect(platz.breite * 3).toBeCloseTo(b);
  expect(platz.hoehe).toBeGreaterThan(h * 0.15);
});

test.each([[340, 654], [370, 758]])("Handy %i x %i: 2 breitere Plätze über dem Feld", (b, h) => {
  const { feld, ablage, platz } = aufteilung(b, h, 16, 2);
  expect(platz.breite * 2).toBeCloseTo(b);
  expect(platz.hoehe).toBeCloseTo(b / 2);
  expect(ablage.oben).toBeGreaterThanOrEqual(0);
  expect(feld.oben + feld.hoehe).toBeLessThanOrEqual(h);
});

test("2 Plätze im Querformat passen links neben das Feld", () => {
  const { feld, ablage, platz } = aufteilung(824, 304, 16, 2);
  expect(platz.hoehe * 2).toBeLessThanOrEqual(304);
  expect(ablage.breite + 16).toBeCloseTo(feld.links);
});
