import { an, auge, laecheln, seestern, wolke, type Szene } from "./szene";

const strahlen = Array.from({ length: 12 }, (_, i) => `<rect x="-5" y="-74" width="10" height="20" rx="5" transform="rotate(${i * 30})"/>`).join("");
const sonne = `<g fill="#ffc52e">${strahlen}</g><circle r="46" fill="#ffd84d"/>${laecheln(0, 14, 34, "#b5701a")}`;
const sonnenbrille = `<path d="M-40 -14H40" stroke="#2b2f45" stroke-width="6"/><path d="M-36 -16H-4V-6Q-6 10 -20 10T-36 -6zM36 -16H4V-6Q6 10 20 10T36 -6z" fill="#2b2f45"/><path d="M-30 -10l8 0M10 -10l8 0" stroke="#8fa0d8" stroke-width="4" stroke-linecap="round"/>`;

const boot = (segel: string) => `
  <path d="M0 -72V20" stroke="#8a5a34" stroke-width="7"/>
  <path d="M8 -70Q58 -30 56 8H8z" fill="${segel}"/><path d="M-8 -56Q-42 -20 -42 8H-8z" fill="#fff"/>
  <path d="M-62 18H66Q56 50 36 50H-34Q-54 50 -62 18z" fill="#a8683a"/><path d="M-60 24H63" stroke="#fff" stroke-width="6"/>`;

const moewe = `
  <path d="M-8 -6Q-6 -46 -44 -54Q-34 -14 -14 6z" fill="#c9d6e2"/>
  <path d="M-52 12Q-10 -22 26 -14Q48 -32 58 -12Q56 22 10 24Q-20 26 -52 12z" fill="#fff" stroke="#c9d6e2" stroke-width="3"/>
  <path d="M6 -8Q14 -46 -12 -62Q-22 -20 -10 2z" fill="#dfe8f0" stroke="#c9d6e2" stroke-width="2"/>
  <path d="M57 -14L82 -5L56 2z" fill="#f7933c"/>${auge(44, -12, 5)}`;

const schirm = (farbe: string) => `
  <path d="M0 -8V205" stroke="#b9824f" stroke-width="10" stroke-linecap="round"/>
  <path d="M-125 40Q-115 -78 0 -84Q115 -78 125 40Q104 22 83 40Q62 22 42 40Q21 22 0 40Q-21 22 -42 40Q-62 22 -83 40Q-104 22 -125 40z" fill="#fff"/>
  <g fill="${farbe}"><path d="M0 -84Q-115 -78 -125 40Q-104 22 -83 40Q-74 -40 0 -84z"/><path d="M0 -84Q-44 -40 -42 40Q-21 22 0 40Q21 22 42 40Q44 -40 0 -84z"/><path d="M0 -84Q115 -78 125 40Q104 22 83 40Q74 -40 0 -84z"/></g>
  <circle cy="-86" r="8" fill="${farbe}"/>`;

const zinnen = (x: number, y: number, breite: number, hoehe: number) =>
  `<path d="M${x} ${y + hoehe}V${y}h${breite / 5}v12h${breite / 5}v-12h${breite / 5}v12h${breite / 5}v-12h${breite / 5}V${y + hoehe}z"/>`;
const burg = `
  <g fill="#e0b45c" stroke="#c4933c" stroke-width="4" stroke-linejoin="round">${zinnen(-35, -78, 70, 100)}${zinnen(-105, -24, 64, 90)}${zinnen(41, -24, 64, 90)}<path d="M-60 66V8H60V66z"/></g>
  <path d="M-130 68Q-110 44 -84 62H84Q112 44 130 68z" fill="#e0b45c"/>
  <path d="M-20 66V40a20 20 0 0 1 40 0V66z" fill="#8d6526"/>
  <g fill="#8d6526"><rect x="-8" y="-46" width="16" height="24" rx="8"/><rect x="-80" y="6" width="14" height="20" rx="7"/><rect x="66" y="6" width="14" height="20" rx="7"/></g>`;
const fahne = `<path d="M0 42V-32" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><path d="M3 -32L50 -16L3 2z" fill="#e5484d"/>`;

const schere = `<path d="M38 -2Q62 -8 62 -30" fill="none" stroke="#d9432f" stroke-width="9" stroke-linecap="round"/><path d="M62 -26Q40 -36 50 -62Q56 -50 64 -46Q70 -54 80 -58Q86 -34 62 -26z" fill="#ee5b43"/>`;
const krebs = `
  <g fill="none" stroke="#d9432f" stroke-width="7" stroke-linecap="round"><path d="M-34 18L-56 34M-24 26L-40 46M34 18L56 34M24 26L40 46"/></g>
  ${schere}<g transform="scale(-1 1)">${schere}</g>
  <path d="M-14 -20V-38M14 -20V-38" stroke="#d9432f" stroke-width="6"/>
  <ellipse cy="6" rx="46" ry="32" fill="#ee5b43"/><circle cx="-14" cy="-42" r="11" fill="#fff"/><circle cx="14" cy="-42" r="11" fill="#fff"/>${auge(-13, -41, 6)}${auge(13, -41, 6)}${laecheln(0, 8, 26, "#8f2417")}`;

const ball = `
  <circle r="42" fill="#fff"/>
  <path d="M0 0L-21 -36.4A42 42 0 0 1 21 -36.4z" fill="#e5484d"/><path d="M0 0L42 0A42 42 0 0 1 21 36.4z" fill="#3b82d6"/><path d="M0 0L-21 36.4A42 42 0 0 1 -42 0z" fill="#ffc52e"/>
  <circle r="8" fill="#fff"/><circle r="42" fill="none" stroke="#0002" stroke-width="3"/>`;

export const strand: Szene = {
  stellen: [
    { x: 95, y: 92, r: 70 },
    { x: 330, y: 240, r: 75 },
    { x: 495, y: 95, r: 72 },
    { x: 660, y: 262, r: 125 },
    { x: 215, y: 330, r: 58 },
    { x: 418, y: 515, r: 85 },
    { x: 530, y: 415, r: 62 },
    { x: 80, y: 530, r: 62 },
    { x: 280, y: 78, r: 70 },
  ],
  zeichnen: (wahl) => `
    <rect width="800" height="600" fill="#bdeaff"/>
    <rect y="250" width="800" height="130" fill="#45b0dd"/>
    <path d="M0 292q20 -12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#8fd6f0" stroke-width="5"/>
    <path d="M0 352Q110 322 230 344T480 346T800 330V600H0z" fill="#fff"/>
    <path d="M0 364Q110 334 230 356T480 358T800 342V600H0z" fill="#f8dfa0"/>
    <g fill="#e5c478"><circle cx="300" cy="560" r="5"/><circle cx="180" cy="575" r="4"/><circle cx="485" cy="575" r="5"/><circle cx="340" cy="420" r="4"/><circle cx="60" cy="420" r="5"/><circle cx="760" cy="420" r="4"/><circle cx="440" cy="400" r="4"/></g>
    ${wolke(690, 90, 0.9)}
    ${an(95, 92, sonne + wahl(0, sonnenbrille, auge(-15, -8, 6) + auge(15, -8, 6)))}
    ${wahl(8, wolke(280, 78), "")}
    ${an(330, 252, wahl(1, boot("#e5484d"), boot("#ffd23f")))}
    <path d="M250 302q20 -12 40 0t40 0t40 0t40 0V318H250z" fill="#45b0dd"/><path d="M250 302q20 -12 40 0t40 0t40 0t40 0" fill="none" stroke="#8fd6f0" stroke-width="5"/>
    ${wahl(2, an(490, 105, moewe), an(500, 105, moewe, -1))}
    <path d="M560 500L770 476L796 548L578 578z" fill="#5fc0c8"/><path d="M596 496L618 572M650 490L674 565M704 484L730 557" stroke="#fff" stroke-width="13"/>
    ${an(660, 285, wahl(3, schirm("#f2653a"), schirm("#7d5bd0")))}
    ${wahl(4, an(215, 330, fahne), "")}${an(215, 440, burg)}
    ${wahl(6, an(530, 415, ball), "")}
    ${wahl(5, an(418, 520, krebs), an(418, 535, krebs, 0.6))}
    ${an(80, 530, wahl(7, seestern("#ff9a4d", "#e87a2a"), seestern("#5fa8f0", "#3b82d6")))}`,
};
