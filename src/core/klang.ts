let kontext: AudioContext | undefined;

function ton(frequenz: number, start: number, dauer: number) {
  // Browser erlauben Ton erst nach einer Berührung, darum hier und nicht beim Laden.
  kontext ??= new AudioContext();
  if (kontext.state !== "running") void kontext.resume();
  const beginn = kontext.currentTime + start;
  const oszillator = kontext.createOscillator();
  const lautstaerke = kontext.createGain();
  oszillator.type = "triangle";
  oszillator.frequency.value = frequenz;
  lautstaerke.gain.setValueAtTime(0.0001, beginn);
  lautstaerke.gain.exponentialRampToValueAtTime(0.25, beginn + 0.02);
  lautstaerke.gain.exponentialRampToValueAtTime(0.0001, beginn + dauer);
  oszillator.connect(lautstaerke).connect(kontext.destination);
  oszillator.start(beginn);
  oszillator.stop(beginn + dauer);
}

export const klang = {
  umdrehen: () => ton(440, 0, 0.12),
  einrasten: () => ton(660, 0, 0.18),
  paar: () => [523, 784].forEach((f, i) => ton(f, 0.15 + i * 0.13, 0.3)),
  schluss: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.17, i === 5 ? 0.8 : 0.3)),
};
