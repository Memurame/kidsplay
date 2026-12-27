/** Richtung einer Kante, von der Teilmitte aus gesehen: 1 Noppe, -1 Bucht, 0 gerade. */
export type Kante = -1 | 0 | 1;
/** oben, rechts, unten, links */
export type Kanten = [Kante, Kante, Kante, Kante];

export const NOPPE = 0.24;

/** Kanten aller Teile, zeilenweise. Nachbarn passen immer ineinander. */
export function kantenErzeugen(n: number, zufall = Math.random): Kanten[] {
  const teile: Kanten[] = Array.from({ length: n * n }, () => [0, 0, 0, 0]);
  const richtung = (): Kante => (zufall() < 0.5 ? 1 : -1);
  for (let i = 0; i < n * n; i++) {
    if (i % n < n - 1) {
      const r = richtung();
      teile[i]![1] = r;
      teile[i + 1]![3] = -r as Kante;
    }
    if (i + n < n * n) {
      const r = richtung();
      teile[i]![2] = r;
      teile[i + n]![0] = -r as Kante;
    }
  }
  return teile;
}

/** SVG-Pfad eines Teils, dessen Rechteck bei x/y beginnt. */
export function teilPfad(x: number, y: number, breite: number, hoehe: number, kanten: Kanten) {
  const k = Math.min(breite, hoehe) * NOPPE;
  const ecken = [
    [x, y],
    [x + breite, y],
    [x + breite, y + hoehe],
    [x, y + hoehe],
  ] as const;
  let pfad = `M${x} ${y}`;
  kanten.forEach((kante, i) => {
    const [ax, ay] = ecken[i]!;
    const [bx, by] = ecken[(i + 1) % 4]!;
    if (kante !== 0) {
      const laenge = Math.hypot(bx - ax, by - ay);
      const [rx, ry] = [(bx - ax) / laenge, (by - ay) / laenge];
      // u entlang der Kante ab Mitte, v nach aussen, beides in Noppengrössen
      const p = (u: number, v: number) => {
        const aussen = v * kante * k;
        const px = (ax + bx) / 2 + rx * u * k + ry * aussen;
        const py = (ay + by) / 2 + ry * u * k - rx * aussen;
        return `${px.toFixed(1)} ${py.toFixed(1)}`;
      };
      pfad +=
        `L${p(-0.55, 0)}C${p(-0.25, 0)} ${p(-0.25, 0.2)} ${p(-0.38, 0.38)}` +
        `C${p(-0.62, 0.7)} ${p(-0.35, 1)} ${p(0, 1)}C${p(0.35, 1)} ${p(0.62, 0.7)} ${p(0.38, 0.38)}` +
        `C${p(0.25, 0.2)} ${p(0.25, 0)} ${p(0.55, 0)}`;
    }
    pfad += `L${bx} ${by}`;
  });
  return `${pfad}Z`;
}
