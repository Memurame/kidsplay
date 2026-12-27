import { einstellungen } from "./einstellungen";

const HOECHSTE = 2;

/** Beginnt leicht und steigt nach geschafften Runden. Eine gewählte Stufe bleibt fest. */
export class Stufenverlauf {
  stufe = 0;
  private runden = 0;
  private fest = false;

  constructor(private readonly rundenProStufe: number) {}

  waehlen(stufe: number) {
    this.stufe = stufe;
    this.fest = true;
  }

  geschafft() {
    if (this.fest || this.stufe === HOECHSTE || !einstellungen.automatischSchwerer) return;
    this.runden++;
    if (this.runden < this.rundenProStufe) return;
    this.stufe++;
    this.runden = 0;
  }
}
