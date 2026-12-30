const svg = (inhalt: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inhalt}</svg>`;

const kreise = (punkte: [number, number][], r: number, farbe: string) =>
  punkte.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${farbe}"/>`).join("");

export const lebensmittel = {
  apfel: {
    name: "Apfel",
    bild: svg(`<path d="M50 32Q52 18 60 10" fill="none" stroke="#7a4a25" stroke-width="6" stroke-linecap="round"/>
      <path d="M57 22Q70 6 86 16Q76 32 57 22z" fill="#5cb947"/>
      <path d="M50 32C34 20 10 30 12 58C14 82 34 98 50 90C66 98 86 82 88 58C90 30 66 20 50 32z" fill="#e2453c"/>
      <ellipse cx="30" cy="48" rx="7" ry="12" fill="#f58b80" transform="rotate(20 30 48)"/>`),
  },
  banane: {
    name: "Banane",
    bild: svg(`<path d="M22 14C16 60 44 92 90 80C94 78 93 71 88 70C60 68 42 48 36 12C34 7 23 7 22 14z" fill="#ffd83d"/>
      <path d="M29 22C32 56 52 76 84 76" fill="none" stroke="#e0aa1e" stroke-width="4" stroke-linecap="round"/>
      <path d="M21 16L23 5H34L36 14z" fill="#7a5a22"/><circle cx="90" cy="75" r="5" fill="#7a5a22"/>`),
  },
  karotte: {
    name: "Karotte",
    bild: svg(`<path d="M66 34Q60 10 72 6Q78 16 70 34Q78 14 92 16Q92 28 72 36Q88 30 95 40Q86 48 68 40z" fill="#4fa336"/>
      <path d="M56 26Q76 24 76 46Q58 78 12 94Q6 94 8 88Q24 44 56 26z" fill="#f58a2a"/>
      <path d="M46 40L58 50M34 56L46 65M52 68L60 73" stroke="#cf6a14" stroke-width="4" stroke-linecap="round"/>`),
  },
  erdbeere: {
    name: "Erdbeere",
    bild: svg(`<path d="M50 94C24 80 10 56 14 38C20 22 40 22 50 28C60 22 80 22 86 38C90 56 76 80 50 94z" fill="#e8384f"/>
      <path d="M50 30L30 40L32 26L16 22L38 18L50 6L62 18L84 22L68 26L70 40z" fill="#4fa336"/>
      ${kreise([[32, 52], [50, 48], [68, 52], [40, 66], [60, 66], [50, 80]], 3, "#ffe08a")}`),
  },
  birne: {
    name: "Birne",
    bild: svg(`<path d="M50 20Q50 10 56 5" fill="none" stroke="#7a4a25" stroke-width="6" stroke-linecap="round"/>
      <path d="M54 16Q66 4 80 12Q70 26 54 16z" fill="#5cb947"/>
      <path d="M50 17C36 17 36 34 32 44C28 54 16 60 18 74C20 90 36 95 50 95S80 90 82 74C84 60 72 54 68 44C64 34 64 17 50 17z" fill="#c5d94a"/>
      <ellipse cx="33" cy="70" rx="6" ry="11" fill="#e3ef91"/>`),
  },
  trauben: {
    name: "Trauben",
    bild: svg(`<path d="M50 24V8" stroke="#7a4a25" stroke-width="6" stroke-linecap="round"/><path d="M52 18Q66 0 84 12Q74 30 52 18z" fill="#5cb947"/>
      ${kreise([[26, 34], [50, 32], [74, 34]], 14, "#8450b8")}${kreise([[38, 53], [62, 53]], 14, "#9a66cc")}${kreise([[50, 74]], 14, "#8450b8")}
      ${kreise([[22, 30], [46, 28], [70, 30], [34, 49], [58, 49], [46, 70]], 3.5, "#d3b5ee")}`),
  },
  brot: {
    name: "Brot",
    bild: svg(`<path d="M22 88Q14 88 14 80V52Q4 46 6 34Q10 16 50 16T94 34Q96 46 86 52V80Q86 88 78 88z" fill="#b9732f"/>
      <path d="M26 80Q22 80 22 76V47Q13 43 14 35Q18 24 50 24T86 35Q87 43 78 47V76Q78 80 74 80z" fill="#f3d39c"/>
      ${kreise([[36, 42], [60, 38], [48, 58], [66, 62], [34, 68]], 3, "#dcb173")}`),
  },
  kaese: {
    name: "Käse",
    bild: svg(`<path d="M6 54L70 16Q92 26 94 54z" fill="#ffe27a"/><path d="M6 54H94V84H6z" fill="#fbc531"/>
      ${kreise([[28, 69], [76, 72]], 8, "#dfa31a")}${kreise([[53, 64]], 6, "#dfa31a")}<ellipse cx="66" cy="38" rx="9" ry="6" fill="#eebd35"/>`),
  },
  fisch: {
    name: "Fisch",
    bild: svg(`<path d="M66 50L95 26Q88 50 95 74z" fill="#3c8fc4"/><path d="M36 28Q48 10 60 30z" fill="#3c8fc4"/>
      <ellipse cx="42" cy="50" rx="37" ry="25" fill="#5ab4e5"/><path d="M34 28Q46 50 34 72" fill="none" stroke="#3c8fc4" stroke-width="4"/>
      <path d="M50 40q8 10 0 20M62 42q6 8 0 16" fill="none" stroke="#a5dbf6" stroke-width="4" stroke-linecap="round"/>
      <circle cx="21" cy="44" r="6" fill="#fff"/><circle cx="20" cy="44" r="3" fill="#2b2320"/>`),
  },
  honig: {
    name: "Honig",
    bild: svg(`<path d="M22 30H78Q90 42 88 62Q86 92 70 92H30Q14 92 12 62Q10 42 22 30z" fill="#f5a81c"/>
      <rect x="20" y="12" width="60" height="20" rx="7" fill="#d9503f"/><path d="M22 32H78V42Q70 54 64 42Q56 60 48 42Q38 50 34 42H22z" fill="#ffc94d"/>
      <path d="M50 52L66 61V78L50 87L34 78V61z" fill="#fff3c9"/><path d="M50 60L59 65V75L50 80L41 75V65z" fill="#f5a81c"/>`),
  },
  mais: {
    name: "Maiskolben",
    bild: svg(`<ellipse cx="50" cy="42" rx="21" ry="38" fill="#ffd23f"/>
      ${[18, 30, 42, 54, 66].map((y) => kreise([[40, y], [50, y - 2], [60, y]], 4, "#f0ae1c")).join("")}
      <path d="M50 96Q14 84 18 38Q38 50 50 96z" fill="#5cb947"/><path d="M50 96Q86 84 82 38Q62 50 50 96z" fill="#4fa336"/>`),
  },
  melone: {
    name: "Melone",
    bild: svg(`<path d="M4 34H96Q92 84 50 86T4 34z" fill="#3f9a3a"/><path d="M11 34H89Q84 76 50 78T11 34z" fill="#e6f5cf"/><path d="M17 34H83Q78 70 50 71T17 34z" fill="#ef4f5f"/>
      <g fill="#3a2320">${[[32, 45], [50, 44], [68, 45], [41, 57], [59, 57]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4.4"/>`).join("")}</g>`),
  },
};

export type Essen = keyof typeof lebensmittel;
export const essenNamen = Object.keys(lebensmittel) as Essen[];
