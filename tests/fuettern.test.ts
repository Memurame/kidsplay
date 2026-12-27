import { expect, test } from "vitest";
import { essenNamen } from "../src/spiele/fuettern/lebensmittel";
import { FuetternLogik } from "../src/spiele/fuettern/logik";

test.each([[0, 3, 1], [1, 5, 2], [2, 6, 2]])("Stufe %i: %i Lebensmittel, %i gewünscht", (stufe, tisch, arten) => {
  for (let i = 0; i < 50; i++) {
    const spiel = new FuetternLogik(essenNamen, stufe);
    expect(new Set(spiel.tisch).size).toBe(tisch);
    expect(spiel.wuensche).toHaveLength(arten);
    for (const w of spiel.wuensche) {
      expect(spiel.tisch).toContain(w.essen);
      expect(w.anzahl).toBeGreaterThanOrEqual(1);
      expect(w.anzahl).toBeLessThanOrEqual(stufe === 2 ? 3 : 1);
    }
    if (stufe === 2) expect(spiel.wuensche.reduce((s, w) => s + w.anzahl, 0)).toBeGreaterThanOrEqual(3);
  }
});

test.each([0, 1, 2])("Stufe %i: nach genau 5 erfüllten Wünschen satt", (stufe) => {
  const spiel = new FuetternLogik(essenNamen, stufe);
  for (let runde = 1; runde <= 5; runde++) {
    for (const { essen, anzahl } of [...spiel.wuensche].reverse()) {
      for (let i = 0; i < anzahl; i++) {
        expect(spiel.satt).toBe(false);
        expect(spiel.geben(essen)).toBe(true);
      }
      expect(spiel.geben(essen)).toBe(false);
      expect(spiel.tisch.includes(essen)).toBe(stufe === 2);
    }
    expect(spiel.wunschErfuellt).toBe(true);
    expect(spiel.satt).toBe(runde === 5);
    const vorher = spiel.wuensche.map((w) => w.essen);
    spiel.neuerWunsch();
    for (const w of spiel.wuensche) expect(vorher).not.toContain(w.essen);
  }
});

test("falsches Essen wird abgelehnt und bleibt auf dem Tisch", () => {
  const spiel = new FuetternLogik(essenNamen, 0);
  const falsch = spiel.tisch.find((e) => e !== spiel.wuensche[0]!.essen)!;
  expect(spiel.geben(falsch)).toBe(false);
  expect(spiel.tisch).toContain(falsch);
  expect(spiel.wuensche[0]!.erhalten).toBe(0);
});
