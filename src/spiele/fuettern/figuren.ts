interface Aussehen {
  name: string;
  fell: string;
  dunkel: string;
  hell: string;
  ohren: string;
  /** Zeichnung über dem Kopf, aber unter Augen und Mund */
  gesicht: string;
}

const aussehen = {
  baer: {
    name: "Bär",
    fell: "#b07a48",
    dunkel: "#8a5a30",
    hell: "#f2d9b5",
    ohren: `<circle cx="112" cy="90" r="36" fill="#b07a48"/><circle cx="288" cy="90" r="36" fill="#b07a48"/><circle cx="112" cy="90" r="20" fill="#f2d9b5"/><circle cx="288" cy="90" r="20" fill="#f2d9b5"/>`,
    gesicht: `<ellipse cx="200" cy="210" rx="58" ry="44" fill="#f2d9b5"/><ellipse cx="200" cy="184" rx="18" ry="12" fill="#3a2820"/>`,
  },
  hase: {
    name: "Hase",
    fell: "#d9d2cc",
    dunkel: "#b3a9a1",
    hell: "#fffaf4",
    ohren: `<g fill="#d9d2cc"><ellipse cx="156" cy="66" rx="27" ry="64" transform="rotate(-8 156 66)"/><ellipse cx="244" cy="66" rx="27" ry="64" transform="rotate(8 244 66)"/></g><g fill="#f4b6c0"><ellipse cx="156" cy="70" rx="13" ry="46" transform="rotate(-8 156 70)"/><ellipse cx="244" cy="70" rx="13" ry="46" transform="rotate(8 244 70)"/></g>`,
    gesicht: `<ellipse cx="200" cy="212" rx="54" ry="40" fill="#fffaf4"/><path d="M186 178h28l-14 16z" fill="#e8798d" stroke="#e8798d" stroke-width="6" stroke-linejoin="round"/><path d="M128 200L70 190M128 214L72 222M272 200L330 190M272 214L328 222" stroke="#a0958c" stroke-width="4" stroke-linecap="round"/>`,
  },
  affe: {
    name: "Affe",
    fell: "#7d5236",
    dunkel: "#5f3c26",
    hell: "#f0c9a0",
    ohren: `<circle cx="84" cy="170" r="36" fill="#7d5236"/><circle cx="316" cy="170" r="36" fill="#7d5236"/><circle cx="84" cy="170" r="20" fill="#f0c9a0"/><circle cx="316" cy="170" r="20" fill="#f0c9a0"/><path d="M186 82Q180 50 200 40Q198 56 214 48Q206 62 214 82z" fill="#7d5236"/>`,
    gesicht: `<circle cx="162" cy="150" r="42" fill="#f0c9a0"/><circle cx="238" cy="150" r="42" fill="#f0c9a0"/><ellipse cx="200" cy="208" rx="76" ry="50" fill="#f0c9a0"/><circle cx="192" cy="184" r="4.5" fill="#5f3c26"/><circle cx="208" cy="184" r="4.5" fill="#5f3c26"/>`,
  },
} satisfies Record<string, Aussehen>;

export type Figur = keyof typeof aussehen;
export const figurArten = Object.keys(aussehen) as Figur[];
export const figurName = (figur: Figur) => aussehen[figur].name;

const auge = (x: number) =>
  `<circle cx="${x}" cy="150" r="12" fill="#2b2320"/><circle cx="${x + 4}" cy="146" r="4" fill="#fff"/>`;

const strich = (d: string) =>
  `<path d="${d}" fill="none" stroke="#3a2820" stroke-width="6" stroke-linecap="round"/>`;

const kopf = ({ fell, ohren, gesicht }: Aussehen) => `<g class="kopf">${ohren}
  <ellipse cx="200" cy="170" rx="112" ry="100" fill="${fell}"/>${gesicht}
  <g class="augen-offen">${auge(160)}${auge(240)}</g>
  <g class="augen-froh">${strich("M146 154Q160 136 174 154")}${strich("M226 154Q240 136 254 154")}</g>
  <g class="mund-normal">${strich("M176 212Q200 236 224 212")}</g>
  <g class="mund-offen"><ellipse cx="200" cy="224" rx="32" ry="26" fill="#7d2331"/><ellipse cx="200" cy="238" rx="19" ry="10" fill="#f0788c"/></g>
  <g class="mund-kaut"><ellipse cx="200" cy="220" rx="26" ry="12" fill="#7d2331"/></g>
  <g class="mund-zu">${strich("M174 224Q187 210 200 222T226 220")}<circle cx="136" cy="206" r="17" fill="#f08c8c" opacity=".6"/><circle cx="264" cy="206" r="17" fill="#f08c8c" opacity=".6"/></g>
  <circle class="maul" cx="200" cy="220" r="2" fill="none"/></g>`;

export const figurKopf = (figur: Figur) =>
  `<svg viewBox="40 0 320 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${kopf(aussehen[figur])}</svg>`;

export function figurGanz(figur: Figur) {
  const a = aussehen[figur];
  const arm = (klasse: string, d: string) =>
    `<path class="${klasse}" d="${d}" fill="none" stroke="${a.dunkel}" stroke-width="42" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="200" cy="390" rx="122" ry="135" fill="${a.fell}"/><ellipse cx="200" cy="385" rx="80" ry="96" fill="${a.hell}"/>
    ${arm("arm", "M100 330Q60 390 88 450")}${arm("arm arm-rechts", "M300 330Q340 390 312 450")}
    ${arm("arm-reibt", "M300 330Q336 400 226 385")}${kopf(a)}</svg>`;
}
