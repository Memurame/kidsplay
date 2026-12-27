const augen = (links: number, rechts: number, y: number, r = 4.5) =>
  [links, rechts]
    .map(
      (x) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2320"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`,
    )
    .join("");

const mund = (y: number, farbe = "#2b2320") =>
  `<path d="M42 ${y}q4 6 8 0q4 6 8 0" fill="none" stroke="${farbe}" stroke-width="2.5" stroke-linecap="round"/>`;

const svg = (inhalt: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inhalt}</svg>`;

export const tiere = {
  hund: svg(`
    <ellipse cx="50" cy="52" rx="33" ry="35" fill="#c98d56"/>
    <ellipse cx="17" cy="46" rx="11" ry="25" fill="#7d4e2b" transform="rotate(12 17 46)"/>
    <ellipse cx="83" cy="46" rx="11" ry="25" fill="#7d4e2b" transform="rotate(-12 83 46)"/>
    <path d="M45 74h10v9a5 5 0 0 1-10 0z" fill="#f0788c"/>
    <ellipse cx="50" cy="66" rx="19" ry="14" fill="#f6e3cb"/>
    <ellipse cx="50" cy="59" rx="7" ry="5" fill="#2b2320"/>
    ${mund(69)}${augen(37, 63, 42)}`),
  katze: svg(`
    <path d="M17 48L18 10L45 27zM83 48L82 10L55 27z" fill="#f39a3d"/>
    <path d="M23 34L24 20L36 28zM77 34L76 20L64 28z" fill="#f9c3b0"/>
    <ellipse cx="50" cy="56" rx="36" ry="32" fill="#f39a3d"/>
    <path d="M50 25v13M40 27l2 10M60 27l-2 10" stroke="#c96f1c" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="50" cy="69" rx="16" ry="11" fill="#fdebd6"/>
    <path d="M45 62h10l-5 6z" fill="#e8657d"/>
    <path d="M29 66L8 62M29 71L9 75M71 66L92 62M71 71L91 75" stroke="#7a4a1c" stroke-width="2" stroke-linecap="round"/>
    ${mund(70)}${augen(35, 65, 50, 5)}`),
  kuh: svg(`
    <path d="M30 24Q18 20 20 6Q32 10 39 20zM70 24Q82 20 80 6Q68 10 61 20z" fill="#e9d3a4"/>
    <ellipse cx="14" cy="36" rx="13" ry="8" fill="#3a3432" transform="rotate(15 14 36)"/>
    <ellipse cx="86" cy="36" rx="13" ry="8" fill="#3a3432" transform="rotate(-15 86 36)"/>
    <path d="M24 38Q24 16 50 16T76 38L72 74Q50 92 28 74z" fill="#fff" stroke="#d8d2cc" stroke-width="1.5"/>
    <path d="M52 16Q76 16 76 38L74 56Q56 56 55 38Q54 26 52 16z" fill="#3a3432"/>
    <ellipse cx="50" cy="75" rx="28" ry="17" fill="#f6b3b8"/>
    <ellipse cx="40" cy="71" rx="3.5" ry="5" fill="#b8656f"/><ellipse cx="60" cy="71" rx="3.5" ry="5" fill="#b8656f"/>
    <path d="M41 82q9 6 18 0" fill="none" stroke="#b8656f" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="64" cy="43" r="7" fill="#fff"/>${augen(37, 64, 43)}`),
  schwein: svg(`
    <path d="M16 40L15 12L42 25zM84 40L85 12L58 25z" fill="#ec8fa6"/>
    <circle cx="50" cy="54" r="36" fill="#f8b4c4"/>
    <ellipse cx="50" cy="62" rx="16" ry="12" fill="#ec8fa6"/>
    <ellipse cx="44" cy="62" rx="3" ry="5" fill="#a94e68"/><ellipse cx="56" cy="62" rx="3" ry="5" fill="#a94e68"/>
    <path d="M40 79q10 7 20 0" fill="none" stroke="#a94e68" stroke-width="2.5" stroke-linecap="round"/>
    ${augen(33, 67, 45)}`),
  schaf: svg(`
    <g fill="#fffaf0" stroke="#d9cfbd" stroke-width="1.5">
      <circle cx="22" cy="42" r="15"/><circle cx="78" cy="42" r="15"/><circle cx="20" cy="62" r="14"/><circle cx="80" cy="62" r="14"/>
      <circle cx="32" cy="79" r="14"/><circle cx="68" cy="79" r="14"/><circle cx="34" cy="25" r="16"/><circle cx="66" cy="25" r="16"/><circle cx="50" cy="20" r="16"/></g>
    <circle cx="50" cy="53" r="33" fill="#fffaf0"/>
    <ellipse cx="22" cy="49" rx="12" ry="6" fill="#6b5a50" transform="rotate(-18 22 49)"/>
    <ellipse cx="78" cy="49" rx="12" ry="6" fill="#6b5a50" transform="rotate(18 78 49)"/>
    <ellipse cx="50" cy="58" rx="21" ry="27" fill="#8a766a"/>
    <circle cx="41" cy="50" r="7" fill="#fff"/><circle cx="59" cy="50" r="7" fill="#fff"/>
    <ellipse cx="50" cy="67" rx="5" ry="3.5" fill="#2b2320"/>${mund(73)}${augen(41, 59, 50, 4)}
    <circle cx="42" cy="31" r="9" fill="#fffaf0"/><circle cx="58" cy="31" r="9" fill="#fffaf0"/><circle cx="50" cy="28" r="10" fill="#fffaf0"/>`),
  ente: svg(`
    <path d="M50 22Q40 4 34 12Q42 12 46 24M50 22Q54 2 62 8Q54 12 54 24" fill="#f2bd1d"/>
    <circle cx="50" cy="54" r="35" fill="#ffd94a"/>
    <path d="M24 64Q50 50 76 64Q70 84 50 84T24 64z" fill="#e8772e"/>
    <path d="M24 64Q50 48 76 64Q50 76 24 64z" fill="#f7933c"/>
    <circle cx="44" cy="61" r="1.8" fill="#a34d14"/><circle cx="56" cy="61" r="1.8" fill="#a34d14"/>
    ${augen(35, 65, 43, 5)}`),
  frosch: svg(`
    <circle cx="28" cy="28" r="17" fill="#6abf4b"/><circle cx="72" cy="28" r="17" fill="#6abf4b"/>
    <ellipse cx="50" cy="58" rx="42" ry="32" fill="#6abf4b"/>
    <ellipse cx="50" cy="75" rx="27" ry="13" fill="#a9dd86"/>
    <circle cx="28" cy="27" r="11" fill="#fff"/><circle cx="72" cy="27" r="11" fill="#fff"/>
    <path d="M20 58Q50 84 80 58" fill="none" stroke="#2f6e1e" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="45" cy="50" r="1.8" fill="#2f6e1e"/><circle cx="55" cy="50" r="1.8" fill="#2f6e1e"/>
    ${augen(28, 72, 28, 6)}`),
  loewe: svg(`
    <g fill="#b8601c">${Array.from({ length: 12 }, (_, i) => `<circle cx="50" cy="14" r="12" transform="rotate(${i * 30} 50 50)"/>`).join("")}</g>
    <circle cx="50" cy="52" r="38" fill="#d2782a"/>
    <circle cx="27" cy="29" r="9" fill="#f7c65b"/><circle cx="73" cy="29" r="9" fill="#f7c65b"/>
    <circle cx="50" cy="53" r="29" fill="#f7c65b"/>
    <ellipse cx="50" cy="66" rx="15" ry="11" fill="#fdeec9"/>
    <path d="M43 58h14l-7 8z" fill="#7a3d1a"/>${mund(68)}${augen(39, 61, 47)}`),
  elefant: svg(`
    <ellipse cx="19" cy="44" rx="18" ry="27" fill="#8fa3b5"/><ellipse cx="81" cy="44" rx="18" ry="27" fill="#8fa3b5"/>
    <ellipse cx="19" cy="45" rx="11" ry="19" fill="#e9b9c3"/><ellipse cx="81" cy="45" rx="11" ry="19" fill="#e9b9c3"/>
    <ellipse cx="50" cy="44" rx="28" ry="32" fill="#a9bccc"/>
    <path d="M50 54V78Q50 89 62 87" fill="none" stroke="#8fa3b5" stroke-width="17" stroke-linecap="round"/>
    <path d="M50 54V78Q50 89 62 87" fill="none" stroke="#a9bccc" stroke-width="14" stroke-linecap="round"/>
    <path d="M44 63h12M44 71h12" stroke="#8fa3b5" stroke-width="2" stroke-linecap="round"/>
    ${augen(37, 63, 42)}`),
  pinguin: svg(`
    <ellipse cx="50" cy="52" rx="38" ry="42" fill="#34404f"/>
    <path d="M50 38Q42 22 30 28T20 54Q22 86 50 86T80 54Q82 34 70 28T50 38z" fill="#fff"/>
    <path d="M37 56Q50 46 63 56Q50 74 37 56z" fill="#f7933c"/>
    <path d="M37 56Q50 61 63 56" fill="none" stroke="#b85f16" stroke-width="2"/>
    <circle cx="28" cy="62" r="5" fill="#f9c3c9"/><circle cx="72" cy="62" r="5" fill="#f9c3c9"/>
    ${augen(35, 65, 45, 5)}`),
};

export type Tier = keyof typeof tiere;
export const tierNamen = Object.keys(tiere) as Tier[];
