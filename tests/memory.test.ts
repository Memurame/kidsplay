import { expect, test } from "vitest";
import { tierNamen } from "../src/core/tiere";
import { MemoryLogik, spaltenzahl } from "../src/spiele/memory/logik";

const partner = (spiel: MemoryLogik<string>, i: number) =>
  spiel.karten.findIndex((k, j) => j !== i && k.motiv === spiel.karten[i]!.motiv);
const fremde = (spiel: MemoryLogik<string>, i: number) =>
  spiel.karten.findIndex((k) => k.motiv !== spiel.karten[i]!.motiv);

test.each([3, 6, 10])("%i Paare: jedes Tier genau zweimal, alle verdeckt", (paare) => {
  const { karten } = new MemoryLogik(tierNamen, paare);
  expect(karten).toHaveLength(paare * 2);
  expect(new Set(karten.map((k) => k.motiv)).size).toBe(paare);
  for (const k of karten) {
    expect(karten.filter((x) => x.motiv === k.motiv)).toHaveLength(2);
    expect(k.status).toBe("zu");
  }
});

test("richtiges Paar verschwindet", () => {
  const spiel = new MemoryLogik(tierNamen, 3);
  const b = partner(spiel, 0);
  expect(spiel.aufdecken(0)).toBe("erste");
  expect(spiel.aufdecken(b)).toBe("paar");
  spiel.aufloesen();
  expect([spiel.karten[0]!.status, spiel.karten[b]!.status]).toEqual(["weg", "weg"]);
  expect(spiel.aufdecken(0)).toBe("gesperrt");
});

test("falsches Paar wird wieder zugedeckt, dritte Karte ist gesperrt", () => {
  const spiel = new MemoryLogik(tierNamen, 3);
  const b = fremde(spiel, 0);
  spiel.aufdecken(0);
  expect(spiel.aufdecken(0)).toBe("gesperrt");
  expect(spiel.aufdecken(b)).toBe("falsch");
  expect(spiel.aufdecken(partner(spiel, 0))).toBe("gesperrt");
  spiel.aufloesen();
  expect(spiel.karten.every((k) => k.status === "zu")).toBe(true);
});

test("fertig erst, wenn alle Paare weg sind", () => {
  const spiel = new MemoryLogik(tierNamen, 10);
  spiel.karten.forEach((karte, i) => {
    if (karte.status !== "zu") return;
    expect(spiel.fertig).toBe(false);
    spiel.aufdecken(i);
    spiel.aufdecken(partner(spiel, i));
    spiel.aufloesen();
  });
  expect(spiel.fertig).toBe(true);
});

test.each([
  [1260, 714, [3, 4, 5]],
  [780, 1194, [2, 3, 4]],
])("Spalten bei %i x %i: nur volle Reihen", (breite, hoehe, erwartet) => {
  expect([6, 12, 20].map((n) => spaltenzahl(n, breite, hoehe))).toEqual(erwartet);
});
