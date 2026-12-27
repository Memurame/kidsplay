import { expect, test } from "vitest";
import { Stufenverlauf } from "../src/core/verlauf";

const stufen = (verlauf: Stufenverlauf, runden: number) =>
  Array.from({ length: runden }, () => {
    const gespielt = verlauf.stufe;
    verlauf.geschafft();
    return gespielt;
  });

test("steigt nach zwei Runden und bleibt auf der höchsten Stufe", () => {
  expect(stufen(new Stufenverlauf(2), 7)).toEqual([0, 0, 1, 1, 2, 2, 2]);
});

test("steigt nach einer Runde", () => {
  expect(stufen(new Stufenverlauf(1), 4)).toEqual([0, 1, 2, 2]);
});

test.each([0, 1, 2])("gewählte Stufe %i bleibt fest", (stufe) => {
  const verlauf = new Stufenverlauf(1);
  verlauf.geschafft();
  verlauf.waehlen(stufe);
  expect(stufen(verlauf, 4)).toEqual([stufe, stufe, stufe, stufe]);
});
