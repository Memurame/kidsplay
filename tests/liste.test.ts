import { expect, test } from "vitest";
import { spiele } from "../src/spiele/liste";

test("jede Spiel-ID kommt nur einmal vor", () => {
  const ids = spiele.map((spiel) => spiel.id);
  expect(new Set(ids).size).toBe(ids.length);
});
