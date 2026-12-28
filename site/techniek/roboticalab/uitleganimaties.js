/* Korte animaties bij de hulpknoppen van het lab Robotica (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, mens, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, vink, kruis } from '../mechanismenlab/animatiedelen.js';

const rad = Math.PI / 180;
const kopje = (x, y, k = '#fff') => vlak(x - 10, y - 20, 20, 20, k, 3) + `<path d="M${f1(x + 10)} ${f1(y - 16)}q9 0 9 6t-9 6" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
/** Uiteinden van een arm uit twee delen: a is de hoek van het eerste deel, b de knik ten opzichte van dat deel (graden, omhoog positief). */
export const arm = (x, y, l1, l2, a, b) => { const e = [x + l1 * Math.cos(a * rad), y - l1 * Math.sin(a * rad)]; return { elleboog: e, hand: [e[0] + l2 * Math.cos((a + b) * rad), e[1] - l2 * Math.sin((a + b) * rad)] }; };

export const kast = maak({
  duur: 14000, hoogte: 196, naam: 'Een kast met een la die schuift en een deur die draait.',
  teksten: ['Een kast met een la en een deur. Alles is dicht.', 'Trek de la open. Hij schuift in een rechte lijn. Dat heet een translatie.', 'Trek de deur open. Hij draait om zijn scharnier. Dat heet een rotatie.', 'Elke robot is een stapeling van deze twee: schuivende en draaiende assen.'],
  teken(p, k) {
    const l = 74 * k(1), d = 78 * k(2); let s = lijn(10, 184, 350, 184, INKT, 4) + vlak(60, 30, 110, 154, HOUT, 2) + vlak(68, 96, 94, 80, '#b98f58', 1);
    s += vlak(66 + l, 42, 98, 38, '#e8c998', 2) + rond(164 + l - 12, 61, 5, INKT) + (l > 4 ? lijn(66, 80, 66 + l, 80, INKT, 2) : ''); const b = 94 * Math.cos(d * rad), v = 18 * Math.sin(d * rad);
    s += `<path d="M68 96L${f1(68 + b)} ${f1(96 + v)}V${f1(176 + v)}L68 176Z" fill="#e8c998" stroke="${INKT}" stroke-width="2.5"/>` + rond(68 + b * .86, 136 + v, 4, INKT) + rond(68, 104, 4, FOUT) + rond(68, 168, 4, FOUT);
    s += schijn(k(1), pijl(250, 34, 66, 0, GOED, 6) + tekst(284, 24, 'schuiven', { b: 1, k: GOED })); return s + schijn(k(2), `<path d="M230 150A46 46 0 0 0 276 104" fill="none" stroke="${FOUT}" stroke-width="6"/>` + pijl(272, 114, 5, -18, FOUT, 6) + tekst(300, 154, 'draaien', { b: 1, k: FOUT }));
  }
});

export const reik = maak({
  duur: 16000, hoogte: 214, naam: 'Iemand zit aan een ronde tafel. Met gestrekte arm haalt de persoon een halve cirkel, dichtbij is ook lastig.',
  teksten: ['Je zit stil op een stoel. Wat kun je pakken zonder op te staan?', 'Strek je arm en draai hem rond. Verder dan deze boog kom je niet.', 'Vlak voor je borst gaat het ook lastig: je arm is daar te lang voor.', 'Wat ertussen ligt, is je werkbereik. Een robot heeft er ook een, maar dan in drie richtingen.'],
  teken(p, k) {
    const cx = 180, cy = 176, R = 136, r = 42, h = 90 + 62 * Math.sin((p - .5) * 4) * k(1), boog = q => `M${cx - q} ${cy}A${q} ${q} 0 0 1 ${cx + q} ${cy}`;
    let s = schijn(k(3), `<path d="${boog(R)}L${cx + r} ${cy}A${r} ${r} 0 0 0 ${cx - r} ${cy}Z" fill="#cfe8d6" stroke="none"/>`) + schijn(k(1), `<path d="${boog(R)}" fill="none" stroke="${GOED}" stroke-width="4" stroke-dasharray="8 6"/>`) + schijn(k(2), `<path d="${boog(r)}" fill="none" stroke="${FOUT}" stroke-width="4" stroke-dasharray="8 6"/>`);
    const st = k(2) > .5 && k(3) < .5; const e = st ? [[cx + 24, cy - 6], [cx + 74, cy - 34], [cx + 12, cy - 50]] : [[cx + 20, cy - 6], [cx + R * Math.cos(h * rad), cy - R * Math.sin(h * rad)]];
    s += pad(e, INKT, 9) + rond(e.at(-1)[0], e.at(-1)[1], 7, HUID) + `<ellipse cx="${cx}" cy="${cy + 4}" rx="34" ry="14" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + rond(cx, cy, 15, DONKER, INKT, 3);
    [[70, 70, 0], [180, 74, 1], [286, 40, 0]].forEach(([x, y, i]) => { s += kopje(x, y, Math.hypot(x - cx, y - 10 - cy) < R ? TWEE : '#fff'); }); return s + schijn(k(3), tekst(cx - 86, 160, 'bereik', { b: 1, k: GOED }));
  }
});

export const eigenarm = maak({
  duur: 16000, hoogte: 206, naam: 'Een mens tilt een arm op vanuit de schouder en buigt daarna de elleboog. De hand komt hoger en dichterbij.',
  teksten: ['Je arm is ook een robotarm. De schouder en de elleboog zijn de draaipunten.', 'Draai alleen je schouder. Je hele arm gaat mee omhoog.', 'Draai alleen je elleboog. Nu beweegt alleen je onderarm.', 'Met twee gewrichten kies je dus de afstand én de hoogte van je hand.'],
  teken(p, k) {
    const a = op([-70, 10, 10, -18], k), b = op([8, 8, 82, 84], k), x = 110, y = 92, q = arm(x, y, 58, 54, a, b); let s = lijn(20, 200, 340, 200, INKT, 4) + vlak(80, 76, 44, 84, VAK, 16) + lijn(92, 160, 88, 198, INKT, 12) + lijn(112, 160, 116, 198, INKT, 12) + rond(102, 48, 25, HUID, INKT, 3);
    s += lijn(x, y, q.elleboog[0], q.elleboog[1], INKT, 14) + lijn(q.elleboog[0], q.elleboog[1], q.hand[0], q.hand[1], VAK, 12) + rond(q.hand[0], q.hand[1], 10, HUID) + rond(x, y, 7, HEET) + rond(q.elleboog[0], q.elleboog[1], 7, HEET);
    s += schijn(k(3), pijl(110, 184, q.hand[0] - 116, 0, GOED, 5) + tekst(230, 189, 'afstand', { a: 'start', b: 1, k: GOED }) + pijl(306, 160, 0, q.hand[1] - 156, FOUT, 5) + tekst(306, 26, 'hoogte', { b: 1, k: FOUT }));
    return s + tekst(230, 26, ['', 'schouder', 'elleboog', ''][Math.round(p)], { b: 1 });
  }
});

export const glas = maak({
  duur: 16000, hoogte: 206, naam: 'Een arm met een glas water gaat omhoog. Zonder pols kantelt het glas, met een draaiende pols blijft het recht.',
  teksten: ['Je houdt een vol glas vast. Je onderarm ligt vlak.', 'Je tilt je onderarm op en houdt je pols stijf. Het glas kantelt en je morst.', 'Draai je pols even ver terug. Het glas staat weer recht.', 'De hand kwam niet op een andere plek, hij wijst alleen anders. Daarvoor heeft een robot polsassen.'],
  teken(p, k) {
    const a = op([0, 38, 38, 38], k), w = op([0, 0, -38, -38], k), x = 60, y = 158, q = [x + 132 * Math.cos(a * rad), y - 132 * Math.sin(a * rad)], h = a + w; let s = lijn(x, y, q[0], q[1], VAK, 18) + rond(x, y, 11, HEET);
    s += draai(-h, q[0], q[1], lijn(q[0], q[1], q[0] + 34, q[1], HUID, 15) + pad([[q[0] + 26, q[1] - 48], [q[0] + 30, q[1] + 12], [q[0] + 58, q[1] + 12], [q[0] + 62, q[1] - 48]], INKT, 3, '#fff') + `<path d="M${f1(q[0] + 28)} ${f1(q[1] - 28)}H${f1(q[0] + 60)}L${f1(q[0] + 57)} ${f1(q[1] + 10)}H${f1(q[0] + 31)}Z" fill="${WATER}"/>`) + rond(q[0], q[1], 9, HEET);
    if (h > 14) s += [0, 1, 2, 3].map(i => { const u = (p * 4 + i / 4) % 1; return rond(q[0] - 6 - i * 5, q[1] - 46 + u * 90, 4, WATER, KOUD, 1.5); }).join('');
    return s + tekst(300, 184, h > 14 ? 'scheef' : 'recht', { b: 1, s: 18, k: h > 14 ? FOUT : GOED }) + tekst(q[0] + 8, q[1] + 34, 'pols', { b: 1 });
  }
});

export const duimstok = maak({
  duur: 18000, hoogte: 210, naam: 'Een duimstok met twee delen. De hoek van het tweede deel met de grond is de som van beide hoeken.',
  teksten: ['Twee delen van een duimstok liggen plat op tafel.', 'Zet het eerste deel 40° omhoog. Het tweede deel gaat vanzelf mee en staat nu ook op 40°.', 'Knik het tweede deel nog 20° verder. Die 20° meet je vanaf het eerste deel.', 'Met de tafel maakt het tweede deel nu 40° + 20° = 60°.'],
  teken(p, k) {
    const a = 40 * k(1), b = 20 * k(2), x = 60, y = 180, q = arm(x, y, 126, 92, a, b), e = q.elleboog, verl = [e[0] + 74 * Math.cos(a * rad), e[1] - 74 * Math.sin(a * rad)];
    const boog = (c, r, van, tot, k2) => { const p2 = []; for (let i = 0; i <= 16; i++) { const h = (van + (tot - van) * i / 16) * rad; p2.push([c[0] + r * Math.cos(h), c[1] - r * Math.sin(h)]); } return pad(p2, k2, 4); };
    let s = lijn(10, y, 350, y, INKT, 3) + schijn(k(2) - k(3), lijn(e[0], e[1], verl[0], verl[1], VAK, 2, ' stroke-dasharray="6 5"')) + schijn(k(3), lijn(e[0], e[1], e[0] + 90, e[1], VAK, 2, ' stroke-dasharray="6 5"'));
    s += lijn(x, y, e[0], e[1], TWEE, 13) + lijn(e[0], e[1], q.hand[0], q.hand[1], '#fcd989', 13) + rond(x, y, 5, INKT) + rond(e[0], e[1], 5, INKT);
    s += schijn(k(1), boog([x, y], 50, 0, a, FOUT) + tekst(x + 66, y - 14, '40°', { a: 'start', b: 1, k: FOUT })) + schijn(k(2) - k(3), boog(e, 50, a, a + b, GOED) + tekst(e[0] + 56, e[1] - 52, '20°', { a: 'start', b: 1, k: GOED })) + schijn(k(3), boog(e, 40, 0, a + b, DONKER) + tekst(e[0] + 48, e[1] - 16, '60°', { a: 'start', b: 1, s: 18, k: DONKER }));
    return s;
  }
});

export const schaduw = maak({
  duur: 18000, hoogte: 214, naam: 'Van bovenaf gezien wijst een stok schuin over een tegelvloer. Zijn lengte van 5 tegels verdeelt zich over 4 tegels X en 3 tegels Y.',
  teksten: ['Je kijkt van boven op een tegelvloer. Een stok van 5 tegels lang ligt langs X.', 'Draai de stok om zijn voet. Hij blijft 5 lang, maar wijst nu schuin.', 'Hoe ver kom je langs X? Tel 4 tegels.', 'En langs Y? Tel 3 tegels. Zo verdeel je één lengte over twee richtingen.'],
  teken(p, k) {
    const a = 36.87 * k(1), x = 60, y = 176, t = 34, q = [x + 5 * t * Math.cos(a * rad), y - 5 * t * Math.sin(a * rad)]; let s = ''; for (let i = 0; i <= 6; i++) s += lijn(x + i * t, y, x + i * t, y - 4 * t, ZACHT, 2) + (i < 5 ? lijn(x, y - i * t, x + 6 * t, y - i * t, ZACHT, 2) : '');
    s += pijl(x, y, 6 * t + 24, 0, INKT, 3) + pijl(x, y, 0, -4 * t - 20, INKT, 3) + tekst(x + 6 * t + 34, y + 5, 'X', { b: 1, a: 'start' }) + tekst(x - 14, y - 4 * t - 8, 'Y', { b: 1 });
    s += schijn(k(2), lijn(x, y, x + 4 * t, y, HEET, 8) + lijn(q[0], q[1], x + 4 * t, y, VAK, 2, ' stroke-dasharray="5 5"') + tekst(x + 2 * t, y + 24, 'X = 4', { b: 1, k: '#8c2f14' })) + schijn(k(3), lijn(x, y, x, y - 3 * t, GOED, 8) + lijn(q[0], q[1], x, y - 3 * t, VAK, 2, ' stroke-dasharray="5 5"') + tekst(x - 8, y - 1.5 * t + 5, 'Y = 3', { a: 'end', b: 1, k: GOED, s: 14 }));
    return s + lijn(x, y, q[0], q[1], TWEE, 9) + rond(x, y, 7, INKT) + tekst(x + 2.5 * t * Math.cos(a * rad) - 10 * k(1), y - 2.5 * t * Math.sin(a * rad) - 14, '5', { b: 1, s: 18 });
  }
});

export const schat = maak({
  duur: 18000, hoogte: 206, naam: 'Twee schatkaarten. Op de ene staan de stappen en zoek je de plek. Op de andere staat de plek en zoek je de stappen.',
  teksten: ['Twee soorten schatkaarten. Links krijg je stappen, rechts krijg je een kruis.', 'Links volg je de stappen: 3 naar rechts, 2 omhoog. Je komt vanzelf uit. Dat is direct.', 'Rechts weet je waar de schat ligt. Nu moet je zelf stappen bedenken. Dat is invers.', 'Vaak zijn er meer routes goed. Een robotarm heeft ook vaak meer standen voor dezelfde plek.'],
  teken(p, k) {
    const rooster = x0 => { let s = vlak(x0, 34, 150, 120, '#fff8e8', 4); for (let i = 1; i < 5; i++) s += lijn(x0 + i * 30, 34, x0 + i * 30, 154, '#ecd9b0', 1.5); for (let i = 1; i < 4; i++) s += lijn(x0, 34 + i * 30, x0 + 150, 34 + i * 30, '#ecd9b0', 1.5); return s; };
    const A = [[33, 139], [123, 139], [123, 79]], B = [[213, 139], [303, 139], [303, 79]], C = [[213, 139], [213, 79], [303, 79]], deel = (P, u) => { const n = u * 5 * 30, e = n <= (P[1][0] === P[0][0] ? 60 : 90) ? null : 1; const l1 = Math.abs(P[1][0] - P[0][0]) + Math.abs(P[1][1] - P[0][1]); return e || n > l1 ? [P[0], P[1], [P[1][0] + (P[2][0] - P[1][0]) * klem((n - l1) / (150 - l1)), P[1][1] + (P[2][1] - P[1][1]) * klem((n - l1) / (150 - l1))]] : [P[0], [P[0][0] + (P[1][0] - P[0][0]) * n / l1, P[0][1] + (P[1][1] - P[0][1]) * n / l1]]; };
    let s = rooster(18) + rooster(198) + tekst(93, 22, 'direct', { b: 1 }) + tekst(273, 22, 'invers', { b: 1 }) + rond(33, 139, 7, INKT) + rond(213, 139, 7, INKT) + tekst(93, 178, '3 rechts, 2 omhoog', { b: 1 }) + tekst(273, 178, 'schat bij ✕', { b: 1 });
    s += kruis(303, 79, 8); const u = klem((p - .4) * 1.8); if (u > .02) s += pad(deel(A, u), HEET, 5); s += schijn(u > .98 ? k(1) : 0, vink(123, 76)); const v = klem((p - 1.45) * 2), w = klem((p - 2.45) * 2); if (v > .02) s += pad(deel(B, v), HEET, 5); if (w > .02) s += pad(deel(C, w), KOUD, 5);
    return s + (k(2) > .3 && k(2) < .7 ? tekst(240, 110, '?', { b: 1, s: 24 }) : '');
  }
});

export const krijt = maak({
  duur: 16000, hoogte: 206, naam: 'Twee manieren om van A naar B te gaan op een schoolbord: recht, of met een draaiende stijve arm in een boog.',
  teksten: ['Op een bord staan twee punten, A en B. Je wilt van A naar B.', 'Houd je arm stijf en draai alleen je schouder. Het krijtje maakt een boog.', 'Wil je een rechte lijn? Dan moeten schouder en elleboog de hele tijd samenwerken.', 'De boog is makkelijk voor de gewrichten. De rechte lijn is makkelijk te voorspellen. Dat is de keuze.'],
  teken(p, k) {
    const cx = 180, cy = 196, R = 128, A = 150, B = 30, pt = h => [cx + R * Math.cos(h * rad), cy - R * Math.sin(h * rad)], a = pt(A), b = pt(B), u = klem((p - .45) * 1.7), v = klem((p - 1.45) * 1.7); let s = vlak(16, 10, 328, 170, '#2f5d4a', 6, INKT, 4);
    const bo = []; for (let i = 0; i <= 24; i++) { const h = A + (B - A) * i / 24 * u; bo.push(pt(h)); } if (u > .02) s += pad(bo, '#fff', 4); if (v > .02) s += lijn(a[0], a[1], a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, TWEE, 4);
    s += rond(a[0], a[1], 6, '#fff') + rond(b[0], b[1], 6, '#fff') + tekst(a[0] - 18, a[1] + 6, 'A', { b: 1, k: '#fff', s: 18 }) + tekst(b[0] + 18, b[1] + 6, 'B', { b: 1, k: '#fff', s: 18 });
    if (v < .02 || v >= 1 && p > 2.9) { const q = pt(A + (B - A) * u); if (p < 2.5) s += lijn(cx, cy, q[0], q[1], HUID, 11) + rond(q[0], q[1], 5, '#fff'); } else if (p < 2.6) { const x = a[0] + (b[0] - a[0]) * v, y = a[1], d = Math.hypot(x - cx, y - cy), h = Math.atan2(cy - y, x - cx), g = Math.acos(klem(d / 2 / 66, 0, 1)); s += pad([[cx, cy], [cx + 66 * Math.cos(h + g), cy - 66 * Math.sin(h + g)], [x, y]], HUID, 11) + rond(x, y, 5, '#fff'); }
    return s + schijn(k(3), tekst(180, 50, 'boog', { b: 1, k: '#fff' }) + tekst(180, 122, 'recht', { b: 1, k: TWEE }));
  }
});

/** Plek op een rit van 0 naar 1: schokkend (constant) of vloeiend. */
export const vloeiend = u => u * u * u * (10 - 15 * u + 6 * u * u);
export const soep = maak({
  duur: 18000, hoogte: 210, naam: 'Twee karren met een bord soep. De ene vertrekt met een ruk en morst, de andere trekt rustig op.',
  teksten: ['Op twee karren staat een kom soep. Ze moeten even ver, in dezelfde tijd.', 'Boven vertrekt de kar met een ruk. De soep klotst eruit.', 'Onder trekt de kar rustig op. In het midden gaat hij juist sneller.', 'Beide komen tegelijk aan, maar onder zit alle soep er nog in. Zo spaar je ook motoren en werkstuk.'],
  teken(p, k) {
    const u = klem((p - .5) / 2.2), X = [50 + 240 * u, 50 + 240 * vloeiend(u)], ruk = p > .5 && p < 1.5 ? 1 : u >= 1 ? klem((3 - p) * 2) * .7 : 0; let s = '';
    X.forEach((x, i) => { const y = i ? 188 : 92, sl = i ? 0 : ruk * (u >= 1 ? -1 : 1) * 9; s += lijn(6, y + 6, 354, y + 6, INKT, 3) + vlak(x - 34, y - 22, 68, 12, VAK, 2) + rond(x - 20, y - 3, 8, '#fff', INKT, 3) + rond(x + 20, y - 3, 8, '#fff', INKT, 3) + `<path d="M${f1(x - 24)} ${y - 46}Q${f1(x - 20)} ${y - 23} ${f1(x)} ${y - 23}Q${f1(x + 20)} ${y - 23} ${f1(x + 24)} ${y - 46}Z" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + pad([[x - 23, y - 43 - sl], [x + 23, y - 43 + sl], [x + 12, y - 27], [x - 12, y - 27]], HEET, 1, HEET, true); if (!i && p > .55) s += schijn(1, [0, 1, 2].map(j => { const v = klem((p - .55 - j * .1) * 3); return rond(24 + j * 7 - 8 * v, y - 46 + 48 * v, 4, HEET, INKT, 1); }).join('')); });
    return s + tekst(12, 22, 'met een ruk', { a: 'start', b: 1 }) + tekst(12, 122, 'rustig', { a: 'start', b: 1 }) + schijn(k(3), tekst(230, 60, 'gemorst', { b: 1, k: FOUT }) + vink(222, 150));
  }
});

export const boek = maak({
  duur: 16000, hoogte: 206, naam: 'Een boek tussen twee handen. Bij te zacht duwen glijdt het weg, bij harder duwen blijft het hangen.',
  teksten: ['Je klemt een boek tussen twee handen. Je handen zitten opzij, niet eronder.', 'Duw je te zacht, dan glijdt het boek naar beneden.', 'Duw je harder, dan houdt de wrijving het vast.', 'Opzij duwen geeft dus een kracht omhoog. Een robot duwt voor de zekerheid harder dan net genoeg.'],
  teken(p, k) {
    const f = op([26, 12, 46, 52], k), y = op([92, 150, 92, 92], k); let s = lijn(10, 200, 350, 200, INKT, 4) + vlak(158, y - 34, 44, 72, '#c8553d', 2, INKT, 3) + lijn(166, y - 34, 166, y + 38, '#fff', 2);
    s += [[-1], [1]].map(([q]) => zet(180 + q * 24, 92, `<g transform="scale(${-q} 1)">` + vlak(-8, -26, 13, 52, HUID, 5) + lijn(-4, 0, -54, 16, HUID, 15) + lijn(-44, 13, -92, 28, VAK, 18) + '</g>')).join('');
    s += pijl(180 - 40 - f - 18, 52, f + 10, 0, HEET, 5) + pijl(180 + 40 + f + 18, 52, -f - 10, 0, HEET, 5) + pijl(180, y, 0, 46, FOUT, 5); s += k(2) > .5 ? pijl(148, 128, 0, -42, GOED, 5) + pijl(212, 128, 0, -42, GOED, 5) : '';
    return s + tekst(70, 34, 'duwen', { b: 1, k: '#8c2f14' }) + tekst(236, 186, 'gewicht', { a: 'start', b: 1, k: FOUT }) + schijn(k(2), tekst(236, 166, 'wrijving', { a: 'start', b: 1, k: GOED }));
  }
});

export const recept = maak({
  duur: 18000, hoogte: 210, naam: 'Een robot voert een lijstje letterlijk uit. Er ontbreekt een regel: het glas omdraaien. De melk loopt over tafel.',
  teksten: ['Een robot krijgt drie regels: pak de melk, giet, zet terug.', 'Hij voert ze precies zo uit. Eerst pakt hij de melk.', 'Hij giet. Maar het glas stond op zijn kop. Dat stond niet in de lijst.', 'Een robot raadt niet wat je bedoelt. Jij moet elke stap opschrijven, in de goede volgorde.'],
  teken(p, k) {
    const st = Math.round(p); let s = vlak(14, 16, 126, 112, '#fff', 4) + ['pak de melk', 'giet', 'zet terug'].map((t, i) => (st === i + 1 && st < 3 ? vlak(18, 30 + i * 32, 118, 26, '#fdeabf', 3, '#fdeabf', 0) : '') + tekst(26, 48 + i * 32, t, { a: 'start', b: st === i + 1 ? 1 : 0 })).join('') + schijn(k(3), tekst(77, 156, '+ draai het glas', { b: 1, k: GOED }));
    s += lijn(156, 190, 350, 190, HOUT, 10); const mx = op([318, 290, 268, 318], k), my = op([158, 96, 78, 158], k), a = op([0, 0, -115, 0], k); s += pad([[208, 184], [204, 142], [240, 142], [236, 184]], INKT, 3, '#fff') + schijn(k(2), `<path d="M176 184Q196 174 222 178Q256 172 272 184Z" fill="#fff" stroke="${KOUD}" stroke-width="2.5"/>`);
    if (k(2) > .5 && k(3) < .3) s += lijn(238, 88, 234, 138, '#fff', 8) + lijn(238, 88, 234, 138, KOUD, 1.5); s += draai(a, mx, my, vlak(mx - 18, my - 26, 36, 52, WATER, 2) + pad([[mx - 18, my - 26], [mx, my - 42], [mx + 18, my - 26]], INKT, 2, '#fff', true) + tekst(mx, my + 6, 'melk', { s: 14, b: 1 }));
    if (k(1) > .3 && k(3) < .7) s += vlak(mx + 14, my - 8, 14, 16, VAK, 2) + lijn(mx + 26, my, 350, 26, VAK, 9); return s;
  }
});

export const herhaal = maak({
  duur: 18000, hoogte: 214, naam: 'Vier keer dezelfde regels worden twee regels met het woord herhaal. Een poppetje loopt vier treden op.',
  teksten: ['Je wilt een trap van 4 treden op. Je kunt 4 keer hetzelfde opschrijven.', 'Korter: HERHAAL 4, STAP, EINDE. Het blok tussen HERHAAL en EINDE gebeurt 4 keer.', 'Na elke ronde springt het programma terug naar het begin van het blok.', 'Is de teller bij 4, dan gaat het pas verder na EINDE. Vergeet EINDE dus niet.'],
  teken(p, k) {
    const n = op([0, 0, 2, 4], k), i = Math.min(4, Math.floor(n + .02)); let s = schijn(1 - k(1), ['STAP', 'STAP', 'STAP', 'STAP'].map((t, j) => vlak(20, 26 + j * 36, 116, 28, ZACHT, 4) + tekst(78, 46 + j * 36, t, { b: 1 })).join(''));
    s += schijn(k(1), vlak(20, 34, 116, 30, TWEE, 4) + tekst(78, 55, 'HERHAAL 4', { b: 1 }) + vlak(40, 70, 96, 30, ZACHT, 4) + tekst(88, 91, 'STAP', { b: 1 }) + vlak(20, 106, 116, 30, TWEE, 4) + tekst(78, 127, 'EINDE', { b: 1 }) + tekst(78, 176, `ronde ${i}`, { b: 1, s: 18, k: DONKER }));
    s += schijn(k(2) - k(3) * .7, `<path d="M142 120H156V84H146" fill="none" stroke="${DONKER}" stroke-width="4"/>` + pijl(158, 84, -16, 0, DONKER, 4)); const T = []; for (let j = 0; j <= 4; j++) T.push([176 + j * 36, 194 - j * 24]); for (let j = 0; j < 4; j++) s += vlak(194 + j * 36, 194 - (j + 1) * 24, 36 * (4 - j) + 4, 24, HOUT, 0, INKT, 2);
    s += lijn(166, 194, 354, 194, INKT, 3); const u = n - i, x = 178 + (i + u) * 34, y = 194 - (i + (u > .5 ? 1 : 0)) * 24 - (u > .02 ? 14 * Math.sin(u * Math.PI) : 0); return s + zet(x, y, `<g transform="scale(.6)">${mens(0, 0)}</g>`);
  }
});

export const hond = maak({
  duur: 16000, hoogte: 210, naam: 'Een hond aan een lange lijn kan bij het bloembed komen, maar dat mag niet. Er staat een hekje om.',
  teksten: ['Een hond staat aan een lange lijn. Binnen de cirkel kan hij overal komen.', 'In de cirkel ligt ook een bloembed. Daar kán hij komen, maar daar mág hij niet komen.', 'Je zet er een hekje om. De lijn is niet korter geworden, toch is er minder ruimte.', 'Bij een robot zijn dat ook twee dingen: het werkbereik en de verboden zone.'],
  teken(p, k) {
    const cx = 150, cy = 108, R = 96, h = op([200, 330, 250, 120], k) + 6 * Math.sin(p * 12), r = op([70, 62, 74, 60], k), x = cx + r * Math.cos(h * rad), y = cy + r * Math.sin(h * rad); let s = rond(cx, cy, R, '#e3f0dc', GOED, 3) + zet(212, 78, vlak(-26, -22, 52, 40, '#b98f58', 6) + [[-14, -8], [6, -10], [-4, 8], [16, 6]].map(([a, b], i) => rond(a, b, 7, i % 2 ? HEET : TWEE)).join(''));
    s += schijn(k(2), vlak(178, 48, 68, 58, 'none', 0, FOUT, 4) + [0, 1, 2, 3, 4].map(i => lijn(178 + i * 17, 42, 178 + i * 17, 54, FOUT, 4) + lijn(178 + i * 17, 100, 178 + i * 17, 112, FOUT, 4)).join('')); s += lijn(cx, cy, x, y, INKT, 2.5) + rond(cx, cy, 6, INKT);
    s += zet(x, y, vlak(-18, -10, 32, 16, DONKER, 7) + rond(17, -8, 9, DONKER) + pad([[12, -16], [8, -4]], INKT, 4) + rond(20, -10, 2, '#fff', '#fff', 0) + rond(26, -6, 2.5, INKT) + [-12, -4, 6, 12].map(a => lijn(a, 6, a, 15, DONKER, 4)).join('') + lijn(-18, -6, -28, -14, DONKER, 4));
    return s + tekst(262, 172, 'kan', { a: 'start', b: 1, s: 18, k: GOED }) + schijn(k(1), tekst(262, 60, 'mag niet', { a: 'start', b: 1, k: FOUT }));
  }
});

export const ladder = maak({
  duur: 16000, hoogte: 206, naam: 'Van bovenaf: iemand loopt met een lange ladder door een bocht. De persoon past erdoor, het uiteinde raakt de muur.',
  teksten: ['Je draagt een lange ladder door een gang. Je kijkt er van bovenaf op.', 'Jij kunt makkelijk door de bocht. Je let alleen op je eigen voeten.', 'Au! De punt van de ladder raakt de muur.', 'Bij een robot moet je dus alles controleren: niet alleen de hand, ook de rest van de arm, de hele weg lang.'],
  teken(p, k) {
    const x = op([70, 158, 196, 196], k), y = op([70, 70, 74, 74], k), a = op([0, 0, 26, 26], k); let s = vlak(4, 4, 352, 198, '#c9d0d9', 0, '#c9d0d9', 0) + `<path d="M4 34H246V202H166V106H4Z" fill="#fff" stroke="${INKT}" stroke-width="4"/>`;
    s += draai(a, x, y, lijn(x - 62, y - 7, x + 62, y - 7, HOUT, 5) + lijn(x - 62, y + 7, x + 62, y + 7, HOUT, 5) + Array.from({ length: 9 }, (_, i) => lijn(x - 56 + i * 14, y - 7, x - 56 + i * 14, y + 7, HOUT, 3)).join('')) + `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="9" ry="16" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + rond(x, y, 8, DONKER);
    const e = [246, y + 24]; return s + schijn(k(2), [0, 1, 2, 3, 4].map(i => { const h = (-60 + i * 30) * rad; return lijn(e[0] + 8 * Math.cos(h), e[1] + 8 * Math.sin(h), e[0] + 24 * Math.cos(h), e[1] + 24 * Math.sin(h), FOUT, 5); }).join('') + tekst(306, 60, 'botst!', { b: 1, s: 18, k: FOUT }));
  }
});

registreer({ 'robot-kast': kast, 'robot-reik': reik, 'robot-eigenarm': eigenarm, 'robot-glas': glas, 'robot-duimstok': duimstok, 'robot-schaduw': schaduw, 'robot-schat': schat, 'robot-krijt': krijt, 'robot-soep': soep, 'robot-boek': boek, 'robot-recept': recept, 'robot-herhaal': herhaal, 'robot-hond': hond, 'robot-ladder': ladder });
