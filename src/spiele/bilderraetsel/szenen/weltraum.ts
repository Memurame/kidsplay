import { an, auge, laecheln, type Szene } from "./szene";

const sterne = [
  [40, 60], [300, 40], [520, 40], [760, 40], [60, 300], [250, 230], [540, 230], [770, 260], [500, 380], [300, 560],
  [30, 400], [470, 540], [290, 130], [560, 330], [220, 420], [720, 340], [330, 470], [30, 200],
]
  .map(([x, y], i) => `<path d="M0 -9L2.5 -2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5 -2.5z" transform="translate(${x} ${y}) scale(${i % 3 ? 0.8 : 1.3})"/>`)
  .join("");

const spitze = (farbe: string) => `<path d="M-52 -70Q-40 -138 0 -166Q40 -138 52 -70z" fill="${farbe}"/>`;
const rakete = `
  <path d="M-50 30L-98 92V126L-44 100zM50 30L98 92V126L44 100z" fill="#e5484d"/>
  <path d="M-52 -72H52Q70 20 42 110H-42Q-70 20 -52 -72z" fill="#f4f6fb"/><path d="M28 -72H52Q70 20 42 110H20Q42 20 28 -72z" fill="#d5dbea"/>
  <rect x="-34" y="108" width="68" height="16" rx="6" fill="#8791ad"/>
  <circle cy="-10" r="34" fill="#8791ad"/><circle cy="-10" r="26" fill="#9fdcff"/>
  <g><circle cx="-13" cy="-28" r="7" fill="#c98d56"/><circle cx="13" cy="-28" r="7" fill="#c98d56"/><circle cy="-10" r="20" fill="#c98d56"/><ellipse cy="-3" rx="9" ry="6" fill="#f6e3cb"/><circle cy="-6" r="3" fill="#2b2320"/>${auge(-8, -14, 3)}${auge(8, -14, 3)}</g>
  <path d="M-46 66H46" stroke="#e5484d" stroke-width="12"/>`;
const flamme = `<path d="M-32 0Q-44 48 0 92Q44 48 32 0z" fill="#ff8c2e"/><path d="M-17 0Q-24 34 0 60Q24 34 17 0z" fill="#ffe04d"/>`;

const ringHinten = `<path d="M-100 14A100 26 -12 0 1 98 -22" fill="none" stroke="#f4c95d" stroke-width="15"/>`;
const ringVorne = `<path d="M-100 14A100 26 -12 0 0 98 -22" fill="none" stroke="#ffdf8a" stroke-width="15"/>`;
const saturn = `<circle r="58" fill="#b68be8"/><path d="M-53 -24Q0 -6 53 -24M-57 12Q0 32 57 12" fill="none" stroke="#9a6bd3" stroke-width="11"/>`;

const planet = (farbe: string, dunkel: string) =>
  `<circle r="66" fill="${farbe}"/><g fill="${dunkel}"><circle cx="-24" cy="-24" r="15"/><circle cx="26" cy="-34" r="8"/><circle cx="28" cy="16" r="18"/><circle cx="-26" cy="28" r="10"/></g>`;

const ufo = (farbe: string, dunkel: string) => `
  <path d="M-42 -6Q-42 -62 0 -62T42 -6z" fill="#bfeeff"/><circle cy="-22" r="20" fill="#f2a5d0"/>${auge(-7, -26, 4)}${auge(7, -26, 4)}${laecheln(0, -16, 12)}
  <path d="M-42 -6Q-42 -62 0 -62T42 -6z" fill="#ffffff30"/>
  <ellipse cy="10" rx="86" ry="26" fill="${dunkel}"/><ellipse cy="3" rx="86" ry="22" fill="${farbe}"/>
  <g fill="#ffe04d"><circle cx="-58" cy="5" r="8"/><circle cx="-20" cy="13" r="8"/><circle cx="20" cy="13" r="8"/><circle cx="58" cy="5" r="8"/></g>`;

const komet = `
  <path d="M-6 -26L-96 -32L-60 -14L-108 -2L-60 8L-92 28L-6 24z" fill="#ff9a3d"/><path d="M-6 -16L-66 -14L-40 0L-66 12L-6 16z" fill="#ffd84d"/>
  <path d="M10 -38L21 -13L48 -10L28 8L34 35L10 21L-14 35L-8 8L-28 -10L-1 -13z" fill="#ffe04d" stroke="#ffe04d" stroke-width="8" stroke-linejoin="round"/>${auge(2, -3, 4.5)}${auge(18, -3, 4.5)}${laecheln(10, 7, 12)}`;

const alien = `
  <path d="M-18 -72Q-24 -98 -38 -102M18 -72Q24 -98 38 -102" fill="none" stroke="#5aa83c" stroke-width="7" stroke-linecap="round"/><circle cx="-40" cy="-103" r="9" fill="#ffd84d"/><circle cx="40" cy="-103" r="9" fill="#ffd84d"/>
  <path d="M-40 26Q-70 14 -74 -12M40 26Q66 30 76 50" fill="none" stroke="#7ccf55" stroke-width="15" stroke-linecap="round"/>
  <path d="M-34 10Q-46 78 -26 82H26Q46 78 34 10z" fill="#7ccf55"/><ellipse cy="50" rx="20" ry="22" fill="#b5ea94"/>
  <ellipse cy="-28" rx="58" ry="50" fill="#7ccf55"/>${laecheln(0, -4, 38)}`;
const augapfel = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>${auge(x, y, r * 0.55)}`;

const satellit = `
  <g transform="rotate(-18)"><path d="M-60 0H60" stroke="#aab4cc" stroke-width="8"/><g fill="#4d8fe0" stroke="#cfe0ff" stroke-width="4"><rect x="-86" y="-24" width="50" height="48"/><rect x="36" y="-24" width="50" height="48"/></g><path d="M-61 -24V24M61 -24V24M-86 0H-36M36 0H86" stroke="#cfe0ff" stroke-width="3"/>
  <rect x="-24" y="-30" width="48" height="60" rx="8" fill="#e6ebf5"/><circle r="11" fill="#e5484d"/><path d="M0 -30V-46" stroke="#aab4cc" stroke-width="6"/><circle cy="-50" r="7" fill="#ffd84d"/></g>`;

const flagge = `<path d="M0 60V-54" stroke="#cfd6e6" stroke-width="7" stroke-linecap="round"/><path d="M3 -54Q22 -66 38 -54T70 -54V-14Q54 -4 38 -14T3 -14z" fill="#e5484d"/><circle cx="36" cy="-34" r="10" fill="#ffd84d"/>`;

export const weltraum: Szene = {
  stellen: [
    { x: 400, y: 458, r: 60 },
    { x: 400, y: 198, r: 62 },
    { x: 655, y: 125, r: 105 },
    { x: 115, y: 490, r: 78 },
    { x: 610, y: 395, r: 66 },
    { x: 140, y: 150, r: 95 },
    { x: 400, y: 72, r: 70 },
    { x: 740, y: 450, r: 66 },
    { x: 205, y: 320, r: 88 },
  ],
  zeichnen: (wahl) => `
    <rect width="800" height="600" fill="#232a63"/><circle cx="640" cy="180" r="260" fill="#2c3576"/><circle cx="120" cy="430" r="230" fill="#2c3576"/>
    <g fill="#fff6c9">${sterne}</g>
    ${an(655, 125, wahl(2, ringHinten + saturn + ringVorne, saturn))}
    ${an(115, 490, wahl(3, planet("#ff8f5a", "#e56f3a"), planet("#b8f0e4", "#7fd6c4")))}
    ${an(140, 160, wahl(5, ufo("#8fa6d8", "#6a80b5"), ufo("#c93a6e", "#96284f")))}
    ${wahl(8, an(205, 320, satellit), "")}
    ${an(400, 310, wahl(0, an(0, 122, flamme), "") + rakete + wahl(1, spitze("#e5484d"), spitze("#ffc52e")))}
    ${wahl(6, an(415, 60, komet, 0.8), an(385, 60, komet, -0.8))}
    <ellipse cx="640" cy="640" rx="290" ry="135" fill="#c9cede"/><g fill="#aeb5ca"><ellipse cx="520" cy="560" rx="26" ry="10"/><ellipse cx="700" cy="565" rx="34" ry="13"/><ellipse cx="600" cy="585" rx="18" ry="7"/></g>
    ${wahl(7, an(714, 460, flagge), "")}
    ${an(610, 435, alien + wahl(4, augapfel(-30, -36, 15) + augapfel(0, -46, 15) + augapfel(30, -36, 15), augapfel(0, -40, 22)))}`,
};
