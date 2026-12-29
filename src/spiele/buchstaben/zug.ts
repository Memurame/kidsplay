import { tiere } from "../../core/tiere";

const FARBEN = ["#ee8791", "#f3b04f", "#6aaee0", "#a58ee0", "#58bcaa"];

const bild = (inhalt: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inhalt}</svg>`;

const schatten = `<ellipse cx="50" cy="95" rx="42" ry="3.5" fill="#5b3a1a" opacity="0.25"/>`;

/** Reifen mit Profil, gelbe Felge mit Schrauben */
function rad(x: number, y: number, r: number) {
  const profil = (2 * Math.PI * (r - 1.2)) / 32;
  const schrauben = Array.from({ length: 5 }, (_, i) => {
    const winkel = (i / 5) * 2 * Math.PI - Math.PI / 2;
    return `<circle cx="${(x + Math.cos(winkel) * r * 0.36).toFixed(1)}" cy="${(y + Math.sin(winkel) * r * 0.36).toFixed(1)}" r="${r * 0.07}" fill="#c98a1b"/>`;
  }).join("");
  return (
    `<circle cx="${x}" cy="${y}" r="${r - 1.2}" fill="#4a4f58"/>` +
    `<circle cx="${x}" cy="${y}" r="${r - 1.2}" fill="none" stroke="#363b43" stroke-width="2.4" stroke-dasharray="${profil}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="#e9a92c"/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="#ffd257"/>` +
    schrauben +
    `<circle cx="${x}" cy="${y}" r="${r * 0.15}" fill="#fff3c9"/>`
  );
}

/** Fährt nach links, am Steuer sitzt der Hund. */
export const traktor = bild(
  schatten +
    `<g class="rauch" fill="#fff"><circle cx="27" cy="15" r="4.5"/><circle cx="22" cy="8" r="3.2"/></g>` +
    // Kupplung und Fahrgestell
    `<path d="M86 77H101" stroke="#5a606b" stroke-width="4" stroke-linecap="round"/><rect x="14" y="70" width="62" height="10" rx="4" fill="#5a606b"/>` +
    // Auspuff
    `<path d="M29 24V46" stroke="#6c737f" stroke-width="5" stroke-linecap="round"/><path d="M25.5 23H32.5" stroke="#4a4f58" stroke-width="3.5" stroke-linecap="round"/>` +
    // Kabine
    `<path d="M49 62L52 17H84Q88 40 88 62z" fill="#dff4ff"/><path d="M57 20L54 44L66 20z" fill="#fff" opacity="0.7"/>` +
    `<svg x="53" y="19" width="34" height="34">${tiere.hund}</svg>` +
    `<path d="M49 62L52 17M84 17Q88 40 88 62" fill="none" stroke="#4aa33f" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M45 17Q46 8 56 8H82Q92 8 93 17Q93 19 91 19H47Q45 19 45 17z" fill="#4aa33f"/><path d="M52 13Q53 11 57 11H76" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.5"/>` +
    // Motorhaube mit Glanz, Lüftung, Kühlergrill und Scheinwerfer
    `<path d="M52 74H11Q7 74 7 69Q7 43 27 43H52z" fill="#6cc454"/><path d="M52 74H11Q7 74 7 69V66H52z" fill="#4aa33f" opacity="0.55"/>` +
    `<path d="M21 47.500Q24 46.5 28 46.500H46" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M33 54H45M33 59H45" stroke="#4aa33f" stroke-width="2.8" stroke-linecap="round"/>` +
    `<path d="M9 61V69" stroke="#4a4f58" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="55" r="5" fill="#fff"/><circle cx="16" cy="55" r="3.5" fill="#ffe27a"/>` +
    // Kotflügel
    `<path d="M44 76A25 25 0 0 1 95 74Q95 77 92 77H46Q44 77 44 76z" fill="#6cc454"/><path d="M50 65A21 21 0 0 1 68 53.5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M10 82A14 14 0 0 1 37 82" fill="none" stroke="#4aa33f" stroke-width="4" stroke-linecap="round"/>` +
    rad(23.5, 84, 11) +
    rad(70, 75, 20),
);

/** Holzwagen; die Kupplung zeigt zum Wagen davor und fehlt beim ersten Wagen nach einer Kurve. */
export const anhaenger = (buchstabe: string, nummer: number, kupplung?: "links" | "rechts") => {
  const farbe = FARBEN[nummer % FARBEN.length]!;
  return bild(
    schatten +
      (kupplung ? `<path d="${kupplung === "links" ? "M-8 77H16" : "M108 77H84"}" stroke="#5a606b" stroke-width="4" stroke-linecap="round"/>` : "") +
      `<rect x="13" y="73" width="74" height="8" rx="4" fill="#5a606b"/>` +
      // Farbiger Rahmen, darin die Bretter
      `<rect x="6" y="12" width="88" height="64" rx="12" fill="${farbe}"/><path d="M6 62V64A12 12 0 0 0 18 76H82A12 12 0 0 0 94 64V62A12 12 0 0 1 82 72H18A12 12 0 0 1 6 62z" opacity="0.14"/>` +
      `<rect x="11.5" y="17.5" width="77" height="52" rx="7" fill="#e8bd85"/><path d="M12 30.500H88M12 43.500H88M12 56.500H88" stroke="#cf9a5f" stroke-width="1.8"/>` +
      `<path d="M18 15H60" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>` +
      // Schild
      `<rect x="20" y="22.5" width="60" height="45" rx="10" fill="#8a5a2b" opacity="0.3"/><rect class="schild" x="20" y="20.5" width="60" height="45" rx="10"/>` +
      `<text x="50" y="60" text-anchor="middle">${buchstabe}</text>` +
      rad(28, 84, 11) +
      rad(72, 84, 11),
  );
};
