import { an, auge, laecheln, wolke, type Szene } from "./szene";

const baum = (farbe: string, dunkel: string) => `
  <path d="M-20 210Q-10 120 -16 60H16Q10 120 22 210z" fill="#8a5a34"/>
  <g fill="${dunkel}"><circle cx="-52" cy="34" r="50"/><circle cx="52" cy="34" r="50"/><circle cy="54" r="46"/></g><g fill="${farbe}"><circle cx="-44" cy="8" r="52"/><circle cx="46" cy="6" r="52"/><circle cy="-34" r="60"/><circle cy="24" r="46"/></g>`;
const apfel = (x: number, y: number, r = 14, farbe = "#e5383b") =>
  `<path d="M${x} ${y - r}q2 -9 9 -11" fill="none" stroke="#6e4322" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="${farbe}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.25}" fill="#fff9"/>`;

const baer = `
  <path d="M-66 130Q-76 30 0 26T66 130z" fill="#a9713f"/><ellipse cy="92" rx="38" ry="42" fill="#d9ae7c"/>
  <circle cx="-42" cy="-50" r="21" fill="#a9713f"/><circle cx="42" cy="-50" r="21" fill="#a9713f"/><circle cx="-42" cy="-50" r="11" fill="#d9ae7c"/><circle cx="42" cy="-50" r="11" fill="#d9ae7c"/>
  <ellipse cy="-12" rx="60" ry="54" fill="#a9713f"/><ellipse cy="10" rx="27" ry="21" fill="#f0d6b0"/><ellipse cy="0" rx="10" ry="7" fill="#2b2320"/>${laecheln(0, 11, 20)}${auge(-23, -20, 7)}${auge(23, -20, 7)}
  <path d="M-58 62Q-88 84 -58 108M58 62Q88 84 58 108" fill="none" stroke="#966135" stroke-width="22" stroke-linecap="round"/>`;
const fliege = (farbe: string, dunkel: string) => `<path d="M0 0L-36 -20V20zM0 0L36 -20V20z" fill="${farbe}" stroke="${farbe}" stroke-width="7" stroke-linejoin="round"/><circle r="10" fill="${dunkel}"/>`;

const ohr = `<ellipse cy="-42" rx="17" ry="50" fill="#d9d3cf"/><ellipse cy="-40" rx="8" ry="36" fill="#f7b9c4"/>`;
const ohrGeknickt = `<path d="M-15 0Q-20 -58 14 -62Q58 -64 62 -14Q58 4 44 -8Q34 -26 16 -24V0z" fill="#d9d3cf"/><path d="M20 -48Q46 -48 51 -18Q36 -34 20 -36z" fill="#f7b9c4"/>`;
const hase = `
  <path d="M-52 130Q-62 34 0 30T52 130z" fill="#d9d3cf"/><ellipse cy="96" rx="30" ry="36" fill="#fff"/>
  <ellipse rx="50" ry="46" fill="#d9d3cf"/><ellipse cy="16" rx="22" ry="15" fill="#fff"/><path d="M-8 6H8L0 14z" fill="#f0788c"/>${laecheln(0, 18, 16)}${auge(-19, -8, 7)}${auge(19, -8, 7)}<circle cx="-34" cy="12" r="7" fill="#f7b9c4"/><circle cx="34" cy="12" r="7" fill="#f7b9c4"/>
  <path d="M-46 70Q-72 88 -48 108M46 70Q72 88 48 108" fill="none" stroke="#c4bcb7" stroke-width="18" stroke-linecap="round"/>`;

const kuchen = (farbe: string) => `
  <ellipse cy="38" rx="78" ry="16" fill="#fff" stroke="#c9d6e2" stroke-width="3"/>
  <path d="M-56 -14V30Q0 50 56 30V-14z" fill="#f0c98a"/><path d="M-56 8Q0 28 56 8" fill="none" stroke="#fff" stroke-width="8"/>
  <path d="M-58 -14Q-58 -36 0 -36T58 -14V-2Q48 14 38 0Q28 20 16 4Q4 22 -8 5Q-20 20 -30 2Q-44 14 -58 -4z" fill="${farbe}"/>
  <path d="M-15 -36Q0 -68 15 -36Q0 -20 -15 -36z" fill="#e5383b"/><path d="M-10 -48L0 -56L10 -48" fill="none" stroke="#3f9e4d" stroke-width="6" stroke-linecap="round"/>`;

const pilz = `<path d="M-18 60Q-10 20 -16 0H16Q10 20 18 60Q0 70 -18 60z" fill="#fbeed8"/><path d="M-62 8Q-54 -56 0 -58T62 8Q0 26 -62 8z" fill="#e5484d"/><g fill="#fff"><circle cx="-28" cy="-18" r="10"/><circle cx="6" cy="-36" r="9"/><circle cx="32" cy="-12" r="11"/><circle cx="0" cy="-6" r="7"/></g>${auge(-7, 26, 4)}${auge(7, 26, 4)}${laecheln(0, 34, 11)}`;

const stacheln = Array.from({ length: 11 }, (_, i) => {
  const w = Math.PI * (0.98 - i * 0.075);
  const p = (winkel: number, r: number) => `${(12 + Math.cos(winkel) * r * -1).toFixed(1)} ${(20 - Math.sin(winkel) * r * 0.92).toFixed(1)}`;
  return `M${p(w + 0.13, 52)}L${p(w, 78)}L${p(w - 0.13, 52)}z`;
}).join("");
const igel = `
  <path d="${stacheln}" fill="#6b4a33"/><path d="M-44 34Q-44 -36 14 -36T68 34z" fill="#7d583e"/>
  <path d="M-34 36Q-92 38 -84 22Q-62 -14 -30 -12Q-10 10 -20 36z" fill="#f0d0a4"/><path d="M-34 36Q20 48 62 34Q40 16 -18 20z" fill="#f0d0a4"/>
  <circle cx="-86" cy="20" r="9" fill="#2b2320"/>${auge(-52, 6, 6)}<path d="M-70 28q10 8 20 0" fill="none" stroke="#2b2320" stroke-width="4" stroke-linecap="round"/>
  <g fill="#d9ae7c"><ellipse cx="-14" cy="42" rx="14" ry="7"/><ellipse cx="42" cy="42" rx="14" ry="7"/></g>`;

const schmetterling = `<g fill="#f28bd0"><ellipse cx="-26" cy="-16" rx="27" ry="23" transform="rotate(28 -26 -16)"/><ellipse cx="26" cy="-16" rx="27" ry="23" transform="rotate(-28 26 -16)"/></g><g fill="#ffb84d"><ellipse cx="-19" cy="18" rx="18" ry="16"/><ellipse cx="19" cy="18" rx="18" ry="16"/></g><g fill="#fff"><circle cx="-29" cy="-18" r="8"/><circle cx="29" cy="-18" r="8"/></g><path d="M-3 -26Q-8 -42 -16 -42M3 -26Q8 -42 16 -42" fill="none" stroke="#4a3547" stroke-width="4" stroke-linecap="round"/><rect x="-6" y="-28" width="12" height="58" rx="6" fill="#4a3547"/>`;

const eule = `
  <path d="M-34 -30L-32 -56L-12 -42H12L32 -56L34 -30z" fill="#a8733f"/><ellipse rx="38" ry="46" fill="#a8733f"/><ellipse cy="16" rx="23" ry="26" fill="#ecd0a0"/>
  <path d="M-36 -8Q-52 16 -30 36zM36 -8Q52 16 30 36z" fill="#875627"/>
  <circle cx="-16" cy="-20" r="17" fill="#fff"/><circle cx="16" cy="-20" r="17" fill="#fff"/>${auge(-14, -20, 8)}${auge(14, -20, 8)}<path d="M-7 -10H7L0 4z" fill="#f7933c"/>
  <g fill="#f7933c"><ellipse cx="-12" cy="46" rx="9" ry="6"/><ellipse cx="12" cy="46" rx="9" ry="6"/></g>`;

const korb = `<path d="M-46 -4Q-40 -70 0 -70T46 -4" fill="none" stroke="#a87038" stroke-width="10"/><path d="M-34 -8L-22 -46Q-12 -54 -8 -42L-4 -8z" fill="#e9b765"/><path d="M4 -4Q8 -40 32 -34Q46 -20 38 -4z" fill="#ffd84d"/><path d="M-58 -10H58L46 46H-46z" fill="#c98d4a"/><path d="M-53 10H53M-49 28H49" stroke="#a87038" stroke-width="5"/><path d="M-30 -8L-26 44M0 -8V44M30 -8L26 44" stroke="#a87038" stroke-width="4"/><rect x="-62" y="-16" width="124" height="14" rx="7" fill="#a87038"/>`;

const blume = (x: number, y: number, farbe: string) =>
  an(x, y, `<path d="M0 0V26" stroke="#3b8a34" stroke-width="4"/><g fill="${farbe}">${[0, 72, 144, 216, 288].map((w) => `<circle cy="-9" r="6.5" transform="rotate(${w})"/>`).join("")}</g><circle r="5" fill="#ffd84d"/>`);

export const waldpicknick: Szene = {
  stellen: [
    { x: 250, y: 318, r: 56 },
    { x: 562, y: 190, r: 68 },
    { x: 405, y: 432, r: 78 },
    { x: 85, y: 500, r: 75 },
    { x: 690, y: 515, r: 95 },
    { x: 535, y: 470, r: 50 },
    { x: 400, y: 170, r: 60 },
    { x: 100, y: 150, r: 95 },
    { x: 712, y: 215, r: 66 },
  ],
  zeichnen: (wahl) => `
    <rect width="800" height="600" fill="#c4ecff"/>${wolke(330, 65, 0.8)}${wolke(530, 90, 0.65)}
    <path d="M0 270Q150 190 330 250T640 240T800 230V600H0z" fill="#a6dc85"/><path d="M0 330Q200 280 420 315T800 300V600H0z" fill="#7ccb52"/>
    ${an(100, 150, baum("#5fb548", "#469a36") + wahl(7, [[-60, 0], [-14, -56], [44, -22], [-8, 14], [66, 30]].map(([x, y]) => apfel(x!, y!)).join(""), ""))}
    ${an(712, 130, baum("#4fa85a", "#3a8c47"), 1.05)}
    <path d="M640 268H784" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/>
    ${wahl(8, an(712, 215, eule), "")}
    ${an(250, 270, baer)}${an(250, 318, wahl(0, fliege("#e5484d", "#b5282d"), fliege("#ffd23f", "#e0a51c")))}
    ${an(522, 235, `<g transform="translate(-22 -6) rotate(-10)">${ohr}</g>` + wahl(1, `<g transform="translate(22 -6) rotate(10)">${ohr}</g>`, `<g transform="translate(24 -2)">${ohrGeknickt}</g>`))}${an(522, 270, hase)}
    <path d="M150 400H640L720 540H80z" fill="#fff"/>
    <g fill="#ef6f6c"><path d="M150 400H232L186 540H80zM313 400H395L400 540H293zM477 400H558L613 540H507z"/></g><path d="M130 435H660L684 477H106z" fill="#ef6f6c80"/>
    ${an(255, 455, korb)}
    ${an(405, 440, wahl(2, kuchen("#f79ac0"), kuchen("#7d4a2a")))}
    ${wahl(5, apfel(535, 470, 27, "#a6dc3c"), "")}
    ${wahl(6, an(400, 170, schmetterling), "")}
    ${wahl(3, an(85, 500, pilz), an(85, 525, pilz, 0.55))}
    ${wahl(4, an(700, 520, igel), an(680, 520, igel, -1))}
    ${blume(200, 565, "#fff")}${blume(330, 570, "#f28bd0")}${blume(560, 562, "#fff")}${blume(30, 400, "#f28bd0")}${blume(770, 420, "#fff")}`,
};
