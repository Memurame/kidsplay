export const pfote = (farbe: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="${farbe}"><path d="M50 48C66 48 80 66 76 79S58 86 50 86S28 92 24 79S34 48 50 48z"/><ellipse cx="19" cy="46" rx="9" ry="12" transform="rotate(-25 19 46)"/><ellipse cx="38" cy="26" rx="10" ry="14" transform="rotate(-8 38 26)"/><ellipse cx="62" cy="26" rx="10" ry="14" transform="rotate(8 62 26)"/><ellipse cx="81" cy="46" rx="9" ry="12" transform="rotate(25 81 46)"/></g></svg>`;

export const haus = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 14L90 50H78V84H58V60H42V84H22V50H10z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg>`;

export const herz = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 88C10 58 6 40 12 26C20 8 42 10 50 28C58 10 80 8 88 26C94 40 90 58 50 88z" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>`;

export const nochmals = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M76 34A31 31 0 1 0 81 54" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M84 12V42H54z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;

export const zahnrad = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="#fff">${Array.from({ length: 8 }, (_, i) => `<rect x="41" y="6" width="18" height="24" rx="5" transform="rotate(${i * 45} 50 50)"/>`).join("")}</g><circle cx="50" cy="50" r="23" fill="none" stroke="#fff" stroke-width="18"/></svg>`;

export const schliessen = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24 24L76 76M76 24L24 76" stroke="#fff" stroke-width="15" stroke-linecap="round"/></svg>`;

export const lautsprecher = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M16 39H32L52 22V78L32 61H16z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M66 36Q76 50 66 64M78 24Q96 50 78 76" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`;

/** Ohne Farbe, die kommt aus dem CSS */
export const stern = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 8L62 37L93 39L69 59L77 90L50 73L23 90L31 59L7 39L38 37z" stroke-width="8" stroke-linejoin="round"/></svg>`;
