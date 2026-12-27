import { expect, test } from "vitest";
import { naechstesBild } from "../src/core/bildfolge";

test("zeigt alle Bilder der Reihe nach und beginnt von vorne", () => {
  let gemerkt: string | null = null;
  const folge = Array.from({ length: 8 }, () => {
    const bild = naechstesBild(6, gemerkt);
    gemerkt = String(bild);
    return bild;
  });
  expect(folge).toEqual([0, 1, 2, 3, 4, 5, 0, 1]);
});

test.each(["", "abc", "-3", "1.5"])("ungültiger Speicherwert %j ergibt ein gültiges Bild", (wert) => {
  expect([0, 1]).toContain(naechstesBild(6, wert));
});

test("bleibt gültig, wenn es später weniger Bilder gibt", () => {
  expect(naechstesBild(3, "9")).toBeLessThan(3);
});
