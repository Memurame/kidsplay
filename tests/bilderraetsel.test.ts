import { expect, test } from "vitest";
import { RaetselLogik } from "../src/spiele/bilderraetsel/logik";
import { szenen } from "../src/spiele/bilderraetsel/szenen";
import { BREITE, HOEHE } from "../src/spiele/bilderraetsel/szenen/szene";

const stellen = Array.from({ length: 9 }, (_, i) => ({ x: i * 100, y: 100, r: 60 }));

test.each([3, 6, 9])("wählt %i verschiedene Unterschiede", (anzahl) => {
  const { aktiv } = new RaetselLogik(stellen, anzahl);
  expect(new Set(aktiv).size).toBe(anzahl);
  expect(aktiv.every((nummer) => nummer >= 0 && nummer < 9)).toBe(true);
});

test("findet jeden Unterschied einmal und ist danach fertig", () => {
  const logik = new RaetselLogik(stellen, 3);
  for (const nummer of logik.aktiv) {
    expect(logik.fertig).toBe(false);
    expect(logik.tippen(nummer * 100, 100)).toBe(nummer);
  }
  expect(logik.fertig).toBe(true);
});

test("daneben getippt zählt nicht", () => {
  const logik = new RaetselLogik(stellen, 9);
  expect(logik.tippen(100, 170)).toBeUndefined();
  expect(logik.gefunden.size).toBe(0);
});

test("nicht ausgewählte Unterschiede zählen nicht", () => {
  const logik = new RaetselLogik(stellen.map((s) => ({ ...s, r: 40 })), 3);
  const andere = stellen.findIndex((_, i) => !logik.aktiv.includes(i));
  expect(logik.tippen(andere * 100, 100)).toBeUndefined();
});

test("bei überlappenden Flächen gewinnt die nähere", () => {
  expect(new RaetselLogik(stellen, 9).tippen(145, 100)).toBe(1);
  expect(new RaetselLogik(stellen, 9).tippen(155, 100)).toBe(2);
});

test("jede Szene hat neun Unterschiede im Bild, die sich einzeln umschalten lassen", () => {
  for (const szene of szenen) {
    expect(szene.stellen).toHaveLength(9);
    const normal = szene.zeichnen((_, a) => a);
    szene.stellen.forEach(({ x, y, r }, nummer) => {
      expect(r).toBeGreaterThanOrEqual(50);
      expect(x > 0 && x < BREITE && y > 0 && y < HOEHE).toBe(true);
      expect(szene.zeichnen((n, a, b) => (n === nummer ? b : a))).not.toBe(normal);
    });
  }
});
