let kontext: AudioContext | undefined;

/** Browser erlauben Ton erst nach einer Berührung, darum entsteht der Kontext erst bei Bedarf. */
export function audioKontext() {
  kontext ??= new AudioContext();
  if (kontext.state !== "running") void kontext.resume();
  return kontext;
}
