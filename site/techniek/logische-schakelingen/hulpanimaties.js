/* Meer animaties bij de hulpknoppen van Logische schakelingen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, klem, glad, f1, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, schijn, pad, water, lamp } from '../mechanismenlab/animatiedelen.js';

const bit = (x, y, b, r = 15) => rond(x, y, r, b ? TWEE : '#fff') + tekst(x, y + 5, `${b}`, { b: 1 });

/** De bits van n, hoogste eerst. */
export const bits = (n, m) => Array.from({ length: m }, (_, i) => n >> (m - 1 - i) & 1);
export const lampen = maak({
  duur: 16000, hoogte: 206, naam: 'Acht lampen met de waarden 128 tot 1. Bij 0101 1100 branden 64, 16, 8 en 4. Samen 92, in hexadecimaal 5C.',
  teksten: ['Acht lampen, één per bit. 0101 1100: een 1 is aan, een 0 is uit.', 'Elke lamp heeft een vaste waarde. Tel de waarden op waar een lamp brandt: 64 + 16 + 8 + 4 = 92.', 'Voor hexadecimaal maak je groepjes van vier. Elk groepje begint opnieuw met 8, 4, 2, 1.', '4 + 1 = 5 en 8 + 4 = 12, dat is C. Samen 5C.'],
  teken(p, k) {
    const B = bits(92, 8), g = k(2), W = i => g > .5 ? 8 >> i % 4 : 128 >> i; let s = ''; B.forEach((b, i) => { const x = 30 + i * 42 + (i < 4 ? -6 : 12) * g; s += lamp(x, 56, b, 14) + tekst(x, 100, `${b}`, { b: 1, s: 18 }) + (k(1) > .5 ? tekst(x, 126, `${W(i)}`, { s: 14, b: b, k: b ? GOED : '#5b6675' }) : ''); }); if (g > .5) s += [[4, 164], [190, 164]].map(([x, b]) => vlak(x, 26, b, 108, 'none', 8, VAK, 3)).join(''); return s + (k(1) > .5 && g < .5 ? tekst(180, 172, '64 + 16 + 8 + 4 = 92', { b: 1, s: 18, k: GOED }) : '') + schijn(k(3), tekst(86, 166, '4 + 1 = 5', { b: 1 }) + tekst(272, 166, '8 + 4 = 12 = C', { b: 1 }) + tekst(180, 198, '5C', { b: 1, s: 24, k: GOED }));
  }
});

/** De kleur #c2410c als rood, groen, blauw. */
export const KLEUR = ['c2', '41', '0c'].map(h => parseInt(h, 16));
export const kleur = maak({
  duur: 16000, hoogte: 206, naam: 'Drie lampen schijnen samen: veel rood, een beetje groen en bijna geen blauw. Samen geeft dat oranje, kleurcode c2410c.',
  teksten: ['De code #c2410c zijn drie getallen: voor rood, groen en blauw licht.', 'c2 is 194 van de 255. De rode lamp staat ver open.', '41 is 65: een beetje groen. 0c is 12: bijna geen blauw.', 'Het licht samen is oranje. Dat is de kleur van natuurkunde op deze site.'],
  teken(p, k) {
    const u = [k(1), k(2), k(2)], N = ['c2', '41', '0c'], K = ['#d32f2f', '#2e8b3d', '#2f64b0']; let s = tekst(14, 30, '# c2 41 0c', { a: 'start', b: 1, s: 18 }); N.forEach((n, i) => { const y = 48 + i * 50; s += vlak(14, y, 38, 30, '#fff', 4) + tekst(33, y + 21, n, { b: 1, s: 17 }) + vlak(64, y + 4, 128, 22, '#fff', 3) + vlak(64, y + 4, 128 * KLEUR[i] / 255 * u[i], 22, K[i], 3) + (u[i] > .5 ? tekst(200, y + 21, `${KLEUR[i]}`, { a: 'start', b: 1 }) : ''); }); const c = KLEUR.map((w, i) => Math.round(w * u[i]));
    return s + rond(294, 108, 46, `rgb(${c.join(',')})`, INKT, 4) + tekst(294, 178, k(3) > .5 ? 'oranje' : 'samen', { b: 1, k: k(3) > .5 ? '#a8401c' : INKT });
  }
});

export const rol = maak({
  duur: 16000, hoogte: 206, naam: 'Een vel met de kolommen 00, 01, 11 en 10 wordt opgerold. De linker- en de rechterrand raken elkaar.',
  teksten: ['Vier kolommen: 00, 01, 11, 10. Van elke kolom naar de volgende verandert er één bit.', 'Rol het vel op, met de linkerkant naar de rechterkant toe.', 'Kolom 10 komt naast kolom 00 te liggen. Ook daar verandert maar één bit.', 'Daarom horen vakjes aan de rand bij elkaar. Zo kun je er een groep van maken.'],
  teken(p, k) {
    const r = k(1) * .55 + k(2) * .45, N = ['00', '01', '11', '10'], K = ['#fdeabf', '#dff0fa', '#dff0fa', '#fdeabf']; const T = 300, hoek = r * Math.PI * 1.96; const f = u => { if (r < .01) return [180 + (u - .5) * T, 1]; const R = T / hoek, a = (u - .5) * hoek; return [180 + R * Math.sin(a), -Math.cos(a)]; }; const diep = u => r < .01 ? 0 : (T / hoek) * (1 - Math.cos((u - .5) * hoek)) * .32; const punt = (u, y) => [f(u)[0], y + diep(u)]; const st = []; for (let c = 0; c < 4; c++) for (let q = 0; q < 8; q++) { const u0 = c / 4 + q / 32, u1 = u0 + 1 / 32, m = (u0 + u1) / 2; st.push([diep(m), pad([punt(u0, 44), punt(u1, 44), punt(u1, 134), punt(u0, 134)], K[c], 1, K[c], true) + (q === 0 ? lijn(...punt(u0, 44), ...punt(u0, 134), INKT, 2.5) : '') + (q === 7 && c === 3 ? lijn(...punt(u1, 44), ...punt(u1, 134), INKT, 2.5) : '') + lijn(...punt(u0, 44), ...punt(u1, 44), INKT, 2) + lijn(...punt(u0, 134), ...punt(u1, 134), INKT, 2)]); }
    let s = st.sort((a, b) => a[0] - b[0]).map(q => q[1]).join(''); if (r < .1) s += N.map((n, c) => tekst(180 + (c - 1.5) * 75, 95, n, { b: 1, s: 20 })).join(''); else if (r > .9) s += [0, 3].map(c => { const [x, y] = punt((c + .5) / 4, 95); return tekst(x, y, N[c], { b: 1, s: 20 }); }).join(''); const f2 = Math.round(p); return s + (f2 >= 2 ? pijl(130, 24, 34, 12, GOED, 4) + pijl(230, 24, -34, 12, GOED, 4) + tekst(180, 18, 'randen raken elkaar', { b: 1, k: GOED }) : '') + (f2 === 3 ? tekst(180, 200, 'samen één groep', { b: 1, k: GOED }) : '');
  }
});

export const sluis = maak({
  duur: 18000, hoogte: 206, naam: 'Een sluis met twee deuren die nooit tegelijk open zijn. Een bootje gaat eerst de kolk in en daarna pas verder, precies één stap per keer.',
  teksten: ['Een flipflop is twee latches achter elkaar, zoals een sluis met twee deuren.', 'Klok laag: deur 1 is open, deur 2 is dicht. De waarde gaat naar binnen, maar nog niet verder.', 'De klok gaat omhoog. Deur 1 gaat dicht en deur 2 open. De waarde gaat door naar de uitgang.', 'De deuren zijn nooit tegelijk open. Per flank gaat er dus precies één waarde door.'],
  teken(p, k) {
    const d2 = 1 - klem((p - 1.6) / .2), x = 46 + 122 * k(1) + 134 * klem((p - 1.85) / .6); const D1 = p < .3 ? 1 : p < 1.5 ? 1 - klem((p - .3) / .2) : klem((p - 1.3) / .2); let s = water(0, 92, 360, 60) + lijn(0, 152, 360, 152, INKT, 5); s += [[108, D1, 'deur 1'], [236, d2, 'deur 2']].map(([a, d, n]) => vlak(a - 5, 152 - 86 * d, 10, 86 * d, d > .5 ? FOUT : GOED, 1) + rond(a, 50, 7, d > .5 ? FOUT : GOED) + tekst(a, 34, n, { b: 1 })).join(''); s += `<path d="M${f1(x - 28)} 88H${f1(x + 28)}L${f1(x + 18)} 108H${f1(x - 18)}Z" fill="${HEET}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + rond(x, 72, 14, TWEE) + tekst(x, 77, '1', { b: 1 });
    const kl = p > 1.55 ? 1 : 0; s += pad([[40, 194], [180, 194], [180, 170], [320, 170]], '#9aa6b4', 3) + rond(40 + 280 * p / 3, kl ? 170 : 194, 6, INKT) + tekst(34, 174, 'klok', { a: 'start', b: 1, s: 14 }) + tekst(30, 136, 'D', { b: 1, s: 18 }) + tekst(334, 136, 'Q', { b: 1, s: 18 }); return s;
  }
});

/** Stand van de teller (QC, QB, QA) na n pulsen. */
export const stand = n => bits(n % 8, 3);
export const kilometers = maak({
  duur: 20000, hoogte: 206, naam: 'Een kilometerteller springt van 099 naar 100. Een binaire teller springt op dezelfde manier van 011 naar 100.',
  teksten: ['Een kilometerteller op 099. Rechts staan alle cijfers op hun hoogste stand: 9.', 'Eén kilometer erbij: 100. De negens worden 0 en het volgende cijfer springt één verder.', 'Binair is de hoogste stand een 1. De teller staat op 011.', 'Eén puls erbij: 100. QA en QB worden 0, en QC klapt om naar 1.'],
  teken(p, k) {
    const a = 1 - k(2), z = k(1), y = k(3); const rolt = (x, oud, nieuw, u, kl) => `<svg x="${x - 34}" y="52" width="68" height="84" viewBox="0 0 68 84">` + vlak(1, 1, 66, 82, kl, 6, INKT, 3) + tekst(34, 58 - 84 * u, oud, { b: 1, s: 46 }) + tekst(34, 142 - 84 * u, nieuw, { b: 1, s: 46 }) + '</svg>'; let s = schijn(a, ['0', '9', '9'].map((c, i) => rolt(100 + i * 80, c, i ? '0' : '1', z, i ? '#fdeabf' : '#fff')).join('') + tekst(180, 32, 'kilometerteller', { b: 1, s: 17 }) + tekst(180, 172, z > .5 ? '99 + 1 = 100' : '', { b: 1, s: 17, k: GOED }));
    s += schijn(1 - a, [0, 1, 1].map((c, i) => rolt(100 + i * 80, `${c}`, `${1 - c}`, y, c ? '#fdeabf' : '#fff')).join('') + ['QC', 'QB', 'QA'].map((n, i) => tekst(100 + i * 80, 42, n, { b: 1, s: 17 })).join('') + tekst(180, 172, y > .5 ? 'alle drie tegelijk' : 'QA en QB staan op 1', { b: 1, s: 17, k: y > .5 ? GOED : INKT })); return s;
  }
});

/** Volgende toestand van de machine die 0 en direct daarna 1 zoekt: VOLGENDE[toestand][bit]. */
export const VOLGENDE = [[1, 0], [1, 2], [1, 0]], INVOER = [0, 0, 1, 1, 0, 1];
export const LOOP = INVOER.reduce((r, b) => [...r, VOLGENDE[r.at(-1)][b]], [0]);
export const bord = maak({
  duur: 22000, hoogte: 206, naam: 'Een bordspel met drie vakken S0, S1 en S2. Bij elke bit springt de pion naar een vak. Op S2 gaat de lamp aan.',
  teksten: ['Zie het als een bordspel. De pion staat op S0. De rij bits onderaan zegt waar hij heen gaat.', 'Twee nullen: naar S1, en daar blijven. S1 betekent: de laatste bit was een 0.', 'Dan twee keer een 1: naar S2, de lamp gaat aan, en daarna terug naar S0.', 'Weer 0 en dan 1: via S1 naar S2. De lamp brandt voor de tweede keer.'],
  teken(p, k) {
    const n = klem(p / 3) * 6, i = Math.min(5, Math.floor(n)), u = n >= 6 ? 1 : glad(klem((n - i) / .6)), P = [[70, 82], [180, 82], [290, 82]], a = P[LOOP[i]], b = P[LOOP[i + 1]], x = a[0] + (b[0] - a[0]) * u, y = 74 - 40 * Math.sin(Math.PI * u) * (n >= 6 ? 0 : 1); const nu = u > .9 ? LOOP[i + 1] : LOOP[i]; let s = lijn(70, 90, 290, 90, '#9aa6b4', 5) + P.map(([q, w], j) => `<ellipse cx="${q}" cy="${w + 10}" rx="40" ry="20" fill="${j === nu ? '#fdeabf' : '#fff'}" stroke="${INKT}" stroke-width="3"/>` + tekst(q, w + 48, `S${j}`, { b: 1, s: 17 })).join('') + lamp(336, 38, nu === 2 ? 1 : 0, 13);
    s += pad([[x - 11, y + 18], [x - 5, y - 4], [x + 5, y - 4], [x + 11, y + 18]], INKT, 2.5, HEET, true) + rond(x, y - 10, 9, HEET); return s + INVOER.map((c, j) => vlak(66 + j * 40, 152, 30, 32, j === i && n < 6 && n > 0 ? '#fdeabf' : '#fff', 4, j < n && n > 0 ? INKT : '#9aa6b4', j === i ? 3.5 : 2) + tekst(81 + j * 40, 174, `${c}`, { b: 1, s: 18 })).join('') + tekst(30, 174, 'invoer', { b: 1, s: 14 });
  }
});

/** Kolommen van 6 + 7, van rechts naar links: [A, B, carry in, som, carry uit]. */
export const KOLOMMEN = [0, 1, 2, 3].reduce((r, i) => { const A = 6 >> i & 1, B = 7 >> i & 1, c = r.length ? r.at(-1)[4] : 0, t = A + B + c; return [...r, [A, B, c, t & 1, t >> 1]]; }, []);
export const onthouden = maak({
  duur: 20000, hoogte: 206, naam: '0110 en 0111 onder elkaar opgeteld, van rechts naar links. Bij 1 plus 1 schrijf je 0 op en onthoud je 1. De uitkomst is 1101, dat is 13.',
  teksten: ['6 + 7 in binair, onder elkaar. Begin rechts: 0 + 1 = 1.', 'Volgende kolom: 1 + 1 = 10. Schrijf 0 op en onthoud 1. Die 1 gaat naar links.', 'Nu 1 + 1 + 1 = 11. Schrijf 1 op en onthoud weer 1.', 'Laatste kolom: 0 + 0 + 1 = 1. Er staat 1101: 8 + 4 + 1 = 13.'],
  teken(p, k) {
    const X = i => 276 - i * 62; let s = tekst(26, 82, '6', { b: 1 }) + tekst(26, 122, '7', { b: 1 }) + tekst(26, 176, k(3) > .5 ? '13' : '', { b: 1, k: GOED }) + lijn(56, 144, 312, 144, INKT, 3) + tekst(332, 122, '+', { b: 1, s: 22 }) + tekst(8, 32, 'onthoud', { a: 'start', b: 1, s: 14, k: FOUT }); const nu = Math.round(p); s += vlak(X(nu) - 24, 14, 48, 178, '#fdeabf', 8, '#fdeabf', 0); KOLOMMEN.forEach(([A, B, c, t, o], i) => { s += bit(X(i), 76, A) + bit(X(i), 116, B); const u = i ? k(i) : 1; if (u > .3) s += schijn(u, tekst(X(i), 180, `${t}`, { b: 1, s: 24, k: GOED })); if (o) { const w = klem(k(i) * 1.6 - .3); if (k(i) > .2) s += rond(X(i) - 62 * w, 32, 12, '#fff', FOUT, 2.5) + tekst(X(i) - 62 * w, 37, '1', { b: 1, k: FOUT }); } }); return s;
  }
});

registreer({ 'log-lampen': lampen, 'log-kleur': kleur, 'log-rol': rol, 'log-sluis': sluis, 'log-kilometers': kilometers, 'log-bord': bord, 'log-onthouden': onthouden });
