import { an, auge, laecheln, seestern, type Szene } from "./szene";

const fisch = (farbe: string, dunkel: string) => `
  <path d="M44 0L92 -38Q82 0 92 38z" fill="${dunkel}"/><path d="M-16 -40Q6 -72 34 -34z" fill="${dunkel}"/>
  <ellipse rx="66" ry="44" fill="${farbe}"/>
  <path d="M-8 -43Q12 0 -8 43Q8 44 20 41Q38 0 20 -41Q8 -44 -8 -43z" fill="#fff"/>
  <path d="M8 6Q34 4 36 24Q16 32 8 6z" fill="${dunkel}"/>
  <circle cx="-36" cy="-10" r="12" fill="#fff"/>${auge(-38, -10, 7)}<path d="M-58 14q10 10 20 2" fill="none" stroke="#2b2320" stroke-width="4" stroke-linecap="round"/>`;

const krake = (farbe: string, dunkel: string) => `
  <g fill="none" stroke="${dunkel}" stroke-width="22" stroke-linecap="round"><path d="M-48 40Q-62 84 -98 70"/><path d="M48 40Q62 84 98 70"/><path d="M-16 50Q-14 92 -40 104"/><path d="M16 50Q14 92 40 104"/></g>
  <g fill="none" stroke="${farbe}" stroke-width="22" stroke-linecap="round"><path d="M-34 46Q-40 96 -74 100"/><path d="M34 46Q40 96 74 100"/><path d="M0 50V102"/></g>
  <path d="M-62 10Q-66 -74 0 -76T62 10Q64 62 0 62T-62 10z" fill="${farbe}"/>
  <circle cx="-22" cy="-8" r="17" fill="#fff"/><circle cx="22" cy="-8" r="17" fill="#fff"/>${auge(-20, -6, 9)}${auge(20, -6, 9)}
  ${laecheln(0, 22, 30)}<circle cx="-42" cy="18" r="8" fill="#fff5"/><circle cx="42" cy="18" r="8" fill="#fff5"/>`;

const truheHinten = `<path d="M-68 -20L-58 -74Q0 -98 58 -74L68 -20z" fill="#6e4322"/><path d="M-58 -26L-50 -66Q0 -84 50 -66L58 -26z" fill="#4c2c14"/>`;
const gold = `<path d="M-56 -10Q-44 -46 -16 -44Q6 -66 26 -42Q50 -42 56 -10z" fill="#ffc52e"/><g fill="#ffe07a" stroke="#d99a12" stroke-width="3"><circle cx="-30" cy="-26" r="12"/><circle cx="2" cy="-40" r="12"/><circle cx="32" cy="-26" r="12"/><circle cx="2" cy="-18" r="12"/></g><path d="M-14 -50l10 -12l10 12l-10 14z" fill="#e5484d"/>`;
const truheVorne = `<rect x="-70" y="-20" width="140" height="66" rx="8" fill="#9a6233"/><path d="M-70 4H70M-70 26H70" stroke="#7b4a24" stroke-width="4"/><g fill="#e8b93c"><rect x="-52" y="-20" width="14" height="66"/><rect x="38" y="-20" width="14" height="66"/><rect x="-14" y="-24" width="28" height="30" rx="5"/></g><circle cy="-12" r="5" fill="#4c2c14"/>`;

const schildkroete = `
  <g fill="#8ccf6a"><path d="M-30 22Q-54 34 -62 58Q-28 60 -12 32z"/><path d="M30 22Q52 34 56 56Q26 58 14 32z"/><path d="M52 14L82 26L56 30z"/><circle cx="-76" cy="-6" r="26"/></g>
  <path d="M-62 24Q-60 -48 0 -50T62 24z" fill="#3f9e4d"/><path d="M-66 24Q0 42 66 24" fill="none" stroke="#e9d48a" stroke-width="12" stroke-linecap="round"/>
  <g fill="#74c365"><circle cx="0" cy="-20" r="15"/><circle cx="-32" cy="2" r="11"/><circle cx="32" cy="2" r="11"/></g>
  ${auge(-84, -12, 6)}<path d="M-96 2q8 9 18 4" fill="none" stroke="#2b2320" stroke-width="4" stroke-linecap="round"/>`;

const koralle = (farbe: string) => `<g fill="none" stroke="${farbe}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d="M0 60V-52M0 24Q-46 20 -46 -24M0 0Q44 -4 44 -46M-46 0Q-68 -8 -68 -26M44 -18Q66 -20 68 -34"/></g>`;
const tang = (farbe: string) => `<g fill="none" stroke="${farbe}" stroke-width="15" stroke-linecap="round"><path d="M-24 70Q-48 40 -26 12T-30 -44"/><path d="M4 70Q-16 34 6 0T0 -74"/><path d="M30 70Q48 40 28 14T36 -34"/></g>`;

const qualle = (farbe: string, dunkel: string) => `
  <g fill="none" stroke="${dunkel}" stroke-width="7" stroke-linecap="round"><path d="M-30 6q-10 16 0 28t0 26"/><path d="M-10 6q-10 18 0 32t0 30"/><path d="M10 6q-10 18 0 32t0 30"/><path d="M30 6q-10 16 0 28t0 26"/></g>
  <path d="M-50 10Q-50 -52 0 -52T50 10Q38 0 25 10Q12 0 0 10Q-12 0 -25 10Q-38 0 -50 10z" fill="${farbe}"/>${auge(-15, -20, 6)}${auge(15, -20, 6)}${laecheln(0, -9, 16)}`;

const blasen = (x: number, y: number) =>
  `<g fill="#ffffff40" stroke="#ffffffb0" stroke-width="3"><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x + 20}" cy="${y - 32}" r="9"/><circle cx="${x + 2}" cy="${y - 58}" r="6"/></g>`;

export const unterwasser: Szene = {
  stellen: [
    { x: 185, y: 125, r: 95 },
    { x: 620, y: 180, r: 110 },
    { x: 420, y: 442, r: 72 },
    { x: 135, y: 340, r: 95 },
    { x: 710, y: 450, r: 85 },
    { x: 255, y: 460, r: 78 },
    { x: 565, y: 525, r: 58 },
    { x: 410, y: 75, r: 62 },
    { x: 380, y: 260, r: 72 },
  ],
  zeichnen: (wahl) => `
    <rect width="800" height="600" fill="#2f9fd6"/><rect y="200" width="800" height="400" fill="#2790c8"/><rect y="370" width="800" height="230" fill="#1f80b8"/>
    <path d="M120 0H210L90 600H-60zM380 0H440L400 600H270zM620 0H730L760 600H590z" fill="#ffffff14"/>
    <path d="M0 500Q80 440 170 490T360 500T560 480T800 470V600H0z" fill="#1a6c9e"/>
    <path d="M0 540Q120 490 260 520T520 510T800 505V600H0z" fill="#f0d696"/>
    <g fill="#d9b96c"><circle cx="70" cy="570" r="5"/><circle cx="330" cy="560" r="5"/><circle cx="470" cy="575" r="4"/><circle cx="660" cy="565" r="5"/><circle cx="190" cy="560" r="4"/></g>
    <g fill="#8aa0ad"><ellipse cx="45" cy="535" rx="52" ry="30"/><ellipse cx="775" cy="545" rx="48" ry="34"/></g>
    ${blasen(300, 170)}${blasen(505, 370)}${blasen(740, 340)}${blasen(40, 210)}
    ${wahl(0, an(175, 125, fisch("#ff9a3d", "#ea7420")), an(195, 125, fisch("#ff9a3d", "#ea7420"), -1))}
    ${an(620, 170, wahl(1, krake("#a67be0", "#8a5cc9"), krake("#ffc04d", "#f0982c")))}
    ${wahl(7, an(410, 75, fisch("#ffdf4d", "#f0b91f"), 0.55), "")}
    ${an(380, 255, wahl(8, qualle("#ff9ccb", "#f27db4"), qualle("#6b45b8", "#57359c")))}
    ${wahl(3, an(145, 335, schildkroete), an(150, 345, schildkroete, 0.6))}
    ${wahl(5, an(255, 460, tang("#3fae5a")), "")}
    ${an(420, 485, truheHinten + wahl(2, gold, "") + truheVorne)}
    ${an(710, 455, wahl(4, koralle("#f2607d"), koralle("#ffc52e")))}
    ${wahl(6, an(565, 525, seestern("#ff8c5a", "#e86a35")), "")}`,
};
