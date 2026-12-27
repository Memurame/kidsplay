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

test.each([2, 3, 4])("%i x %i: höchstens 3 Teile sichtbar, am Ende alle gelegt", (n) => {
  const spiel = new PuzzleLogik(n);
  const gelegt = new Set<number>();
  while (!spiel.fertig) {
    const sichtbar = spiel.ablage.filter((t) => t !== undefined);
    expect(sichtbar).toHaveLength(Math.min(3, n * n - gelegt.size));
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

test.each([[1260, 714], [780, 1194], [1004, 514]])("Feld und Ablage passen in %i x %i", (b, h) => {
  const a = aufteilung(b, h, 16);
  expect(a.feldBreite + a.ablageBreite + 16).toBeCloseTo(b);
  expect(a.feldHoehe).toBeLessThanOrEqual(h);
  expect(a.platzHoehe * 3).toBeLessThanOrEqual(h);
  expect(a.ablageBreite).toBeGreaterThan(b * 0.23);
});
