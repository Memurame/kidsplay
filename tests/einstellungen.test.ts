import { afterEach, expect, test } from "vitest";
import { einstellen, einstellungenLesen } from "../src/core/einstellungen";
import { Stufenverlauf } from "../src/core/verlauf";

const vorgabe = { musik: 0, effekte: 2, falschMs: 1500, automatischSchwerer: true };

afterEach(() => einstellen(vorgabe));

test.each([null, "", "kaputt", "null", "5", '{"falschMs":99,"musik":"x","effekte":7}'])("%j ergibt die Vorgaben", (text) => {
  expect(einstellungenLesen(text)).toEqual(vorgabe);
});

test("gespeicherte Werte werden übernommen", () => {
  const werte = { musik: 2, effekte: 3, falschMs: 4000, automatischSchwerer: false };
  expect(einstellungenLesen(JSON.stringify(werte))).toEqual(werte);
});

test("ohne automatisches Steigen bleibt es leicht, eine gewählte Stufe gilt trotzdem", () => {
  einstellen({ automatischSchwerer: false });
  const verlauf = new Stufenverlauf(1);
  verlauf.geschafft();
  verlauf.geschafft();
  expect(verlauf.stufe).toBe(0);
  verlauf.waehlen(2);
  expect(verlauf.stufe).toBe(2);
});
