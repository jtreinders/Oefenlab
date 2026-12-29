/* Korte animaties bij de hulpknoppen van het lab Vliegtuig en helikopter (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, mens, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, wiel, vlam, tandwiel } from '../mechanismenlab/animatiedelen.js';
import { pomp } from '../motorenlab/fietspomp.js';

const rad = Math.PI / 180;

export const lepel = maak({
  duur: 18000, hoogte: 214, naam: 'De bolle kant van een lepel raakt een straal water. De straal buigt af en de lepel wordt de andere kant op getrokken.',
  teksten: ['Een straal water valt recht naar beneden. Ernaast hangt een lepel losjes aan een touwtje.', 'De bolle kant raakt de straal. Het water volgt de bolle vorm en buigt naar links.', 'De lepel duwt het water naar links. Het water trekt de lepel dus naar rechts, de straal in.', 'Een vleugel buigt lucht omlaag. De lucht duwt de vleugel daardoor omhoog.'],
  teken(p, k) {
    const u = k(1), x = op([90, 124, 138, 138], k), b = 46 * u; let s = vlak(150, 4, 40, 22, VAK, 3) + vlak(158, 26, 24, 8, INKT, 2);
    const pt = []; for (let y = 34; y <= 206; y += 6) { const v = klem((y - 104) / 40); pt.push([170 - (y > 104 ? b * v * v * .7 + b * klem((y - 144) / 62) * 1.1 : 0), y]); }
    s += pad(pt, KOUD, 13) + pad(pt, WATER, 8) + lijn(x, 20, x, 66, INKT, 2) + lijn(x - 14, 20, x + 14, 20, INKT, 4);
    s += `<path d="M${f1(x - 5)} 64V92Q${f1(x + 26)} 112 ${f1(x + 14)} 138Q${f1(x + 4)} 156 ${f1(x - 6)} 156Q${f1(x + 2)} 124 ${f1(x - 11)} 94V64Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
    s += schijn(u - k(3), pijl(104, 196, -56, 0, KOUD, 6) + tekst(76, 184, 'water', { b: 1 })) + schijn(k(2) - k(3), pijl(206, 116, 60, 0, GOED, 7) + tekst(236, 102, 'lepel', { b: 1 }));
    return s + schijn(k(3), draai(12, 280, 100, `<path d="M216 104Q230 84 264 88Q310 92 344 104Q280 108 216 104Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`) + pijl(280, 84, 0, -48, GOED, 7) + pijl(306, 134, 26, 34, KOUD, 6) + tekst(252, 160, 'lucht', { b: 1 }));
  }
});

export const glijbaan = maak({
  duur: 16000, hoogte: 196, naam: 'Twee ballen komen vlak aan. Over een rechte plank blijft de bal vlak gaan, over een gebogen plank gaat hij schuin omlaag weg.',
  teksten: ['Twee ballen rollen vlak aan. Links komt een rechte plank, rechts een gebogen plank.', 'Op de rechte plank verandert er niets. Op de gebogen plank gaat de bal steeds schuiner.', 'De linkerbal komt er vlak af. De rechterbal gaat schuin omlaag weg.', 'Een gewelfde vleugel doet dat met lucht. Ook als hij zelf niet schuin staat, buigt hij lucht omlaag.'],
  teken(p, k) {
    const u = op([.05, .5, 1, 1], k), boog = v => [198 + v * 110, 70 + 40 * v * v]; const pb = []; for (let i = 0; i <= 20; i++) pb.push(boog(i / 20));
    let s = pad([[14, 70], [134, 70]], INKT, 5) + pad(pb, INKT, 5); const q = u * 1.25, bx = q <= 1 ? boog(q) : [308 + (q - 1) * 110, 110 + (q - 1) * 80];
    s += rond(18 + q * 120, 58, 11, TWEE) + rond(bx[0], bx[1] - 12, 11, TWEE);
    s += schijn(k(2), pijl(110, 100, 46, 0, KOUD, 6) + pijl(284, 134, 42, 32, KOUD, 6)) + tekst(74, 28, 'recht', { b: 1 }) + tekst(258, 28, 'gewelfd', { b: 1 });
    return s + schijn(k(3), `<path d="M196 176Q216 146 256 152Q296 158 330 182Q300 166 256 166Q214 166 196 176Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + `<path d="M18 168Q70 152 132 168Q70 184 18 168Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`);
  }
});

export const krappebocht = maak({
  duur: 16000, hoogte: 206, naam: 'Een fietser volgt een ruime bocht. In een te krappe bocht schiet de fietser rechtdoor.',
  teksten: ['Je fietst hard door een ruime bocht. Dat lukt prima.', 'De bocht wordt krapper. Je kunt hem nog net volgen.', 'Deze bocht is te krap voor je snelheid. Je vliegt er rechtdoor uit.', 'Lucht boven een te schuine vleugel kan de bocht ook niet volgen. Ze laat los en er ontstaan wervels.'],
  teken(p, k) {
    const c = k(2), r = op([120, 74, 34, 34], k), y0 = 64, x0 = 90 + (120 - r) * .75; let s = '';
    const weg = `M20 ${y0}H${f1(x0)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x0 + r)} ${f1(y0 + r)}V200`; s += `<path d="${weg}" fill="none" stroke="${INKT}" stroke-width="42"/><path d="${weg}" fill="none" stroke="#e8edf3" stroke-width="37"/>`;
    const u = (p * 1.47) % 1, L = x0 - 20 + r * Math.PI / 2 + 60; const d = u * L; let q, h; const recht = x0 - 20;
    if (d < recht) { q = [20 + d, y0]; h = 0; } else if (c > .5) { q = [20 + d, y0 - (d - recht) * .1]; h = -8; } else if (d < recht + r * Math.PI / 2) { const a = (d - recht) / r; q = [x0 + r * Math.sin(a), y0 + r - r * Math.cos(a)]; h = a / rad; } else { q = [x0 + r, y0 + r + d - recht - r * Math.PI / 2]; h = 90; }
    s += draai(h, q[0], q[1], lijn(q[0] - 15, q[1], q[0] + 15, q[1], INKT, 5) + rond(q[0] - 2, q[1], 8, HEET));
    s += c > .5 ? pijl(x0 + 34, y0 - 34, 64, 0, FOUT, 6) : '';
    return s + schijn(k(3), vlak(214, 104, 140, 98, '#fff', 6, ZACHT, 2) + draai(24, 284, 156, `<path d="M226 156Q242 142 280 146Q316 150 342 158Q280 162 226 156Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`) + pad([[220, 128], [244, 126], [276, 118], [346, 114]], KOUD, 4) + [0, 1, 2].map(i => `<path d="M${276 + i * 24} ${142 + i * 6}a9 9 0 1 1 -9 -9" fill="none" stroke="${FOUT}" stroke-width="3" transform="rotate(${f1(p * 300 + i * 60)} ${268 + i * 24} ${142 + i * 6})"/>`).join(''));
  }
});

/** Deel van het gewicht dat je langs een helling terugtrekt. */
export const terug = graden => Math.sin(graden * rad);
export const helling = maak({
  duur: 16000, hoogte: 206, naam: 'Een fietser rijdt eerst vlak en daarna omhoog. Hoe steiler, hoe harder de fietser wordt teruggetrokken.',
  teksten: ['Je fietst op een vlakke weg. Alleen de wind houdt je tegen.', 'De weg gaat omhoog. Nu trekt een deel van je gewicht je ook nog terug.', 'Hoe steiler, hoe groter dat deel. Je moet harder trappen om even snel te blijven.', 'Een stijgend vliegtuig heeft daarom meer stuwkracht nodig dan een vliegtuig dat vlak vliegt.'],
  teken(p, k) {
    const a = op([0, 12, 24, 24], k), cx = 180, cy = 150; let s = '', b = '';
    b += lijn(20, cy, 340, cy, INKT, 5) + wiel(cx - 30, cy - 19, 17, p * 900, '#fff') + wiel(cx + 30, cy - 19, 17, p * 900, '#fff') + pad([[cx - 30, cy - 19], [cx - 4, cy - 19], [cx + 20, cy - 48], [cx - 14, cy - 48], [cx - 30, cy - 19]], VAK, 4) + pad([[cx - 4, cy - 19], [cx - 16, cy - 56]], VAK, 4) + pad([[cx + 30, cy - 19], [cx + 18, cy - 60], [cx + 28, cy - 62]], VAK, 4);
    b += pad([[cx - 14, cy - 60], [cx + 8, cy - 44], [cx - 2 + 7 * Math.cos(p * 16), cy - 18 + 7 * Math.sin(p * 16)]], INKT, 6) + lijn(cx - 13, cy - 62, cx + 6, cy - 88, VAK, 14) + lijn(cx + 4, cy - 84, cx + 26, cy - 63, INKT, 5) + rond(cx + 14, cy - 102, 11, HUID);
    b += pijl(cx - 58, cy - 72, -30, 0, KOUD, 6) + (a > 3 ? pijl(cx - 58, cy - 46, -8 - 130 * terug(a), 0, FOUT, 6) : '') + pijl(cx + 54, cy - 46, 24 + 130 * terug(a), 0, GOED, 6);
    s += draai(-a, cx, cy, b); return s + tekst(12, 24, 'wind', { a: 'start', b: 1, k: '#146481' }) + schijn(k(1), tekst(64, 24, 'gewicht', { a: 'start', b: 1, k: FOUT })) + tekst(348, 24, 'trappen', { a: 'end', b: 1, k: GOED });
  }
});

export const VAART = [[2, 1], [2, 2], [1, 2], [2, 2]];
export const trapwind = maak({
  duur: 18000, hoogte: 206, naam: 'Een fietser met twee pijlen: trappen en wind. Zijn ze gelijk, dan blijft de snelheid gelijk.',
  teksten: ['Je trapt harder dan de wind terugduwt. Je gaat steeds sneller.', 'Door je snelheid duwt de wind harder. Nu zijn ze gelijk. Je staat niet stil: je blijft even hard rijden.', 'Je trapt minder hard. De wind wint, dus je gaat langzamer.', 'Tellen dus: is er kracht over? Dan verandert de snelheid. Is er niets over, dan blijft ze gelijk.'],
  teken(p, k) {
    const t = op(VAART.map(v => v[0]), k), w = op(VAART.map(v => v[1]), k), v = op([.35, .8, .45, .45], k), cx = 180, y = 128; let s = lijn(10, y, 350, y, INKT, 4) + wiel(cx - 32, y - 20, 18, p * 1100, '#fff') + wiel(cx + 32, y - 20, 18, p * 1100, '#fff');
    s += pad([[cx - 32, y - 20], [cx - 4, y - 20], [cx + 20, y - 50], [cx - 14, y - 50], [cx - 32, y - 20]], VAK, 4) + pad([[cx + 32, y - 20], [cx + 18, y - 62]], VAK, 4) + lijn(cx - 13, y - 62, cx + 6, y - 88, VAK, 14) + lijn(cx + 4, y - 84, cx + 22, y - 62, INKT, 5) + pad([[cx - 14, y - 60], [cx + 8, y - 44], [cx - 2, y - 14]], INKT, 6) + rond(cx + 14, y - 101, 11, HUID);
    s += pijl(cx + 62, y - 50, 40 * t, 0, GOED, 8) + tekst(cx + 66, y - 66, 'trappen', { a: 'start', b: 1, k: GOED }) + pijl(cx - 58, y - 50, -40 * w, 0, FOUT, 8) + tekst(cx - 62, y - 66, 'wind', { a: 'end', b: 1, k: FOUT });
    const X = 180, Y = 200, h = -80 + 160 * v; return s + `<path d="M126 200A54 54 0 0 1 234 200" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + draai(h, X, Y, lijn(X, Y, X, Y - 42, FOUT, 4)) + rond(X, Y - 2, 5, INKT) + tekst(250, 190, ['sneller', 'blijft gelijk', 'langzamer', 'blijft gelijk'][Math.round(p)], { a: 'start', b: 1 }) + tekst(110, 190, 'snelheid', { a: 'end' });
  }
});

const vliegtuig = (x, y, s = 1) => zet(x, y, `<path d="M-56 -6Q-60 -22 -50 -22L-38 -8H34Q54 -6 56 2Q50 12 34 12H-36Q-52 10 -56 -6Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-14 4H18L-2 14H-20Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2"/>`, s);
const hoofd = (x, y) => rond(x, y, 40, HUID, INKT, 3) + rond(x - 14, y - 6, 4, INKT) + rond(x + 14, y - 6, 4, INKT) + pad([[x - 14, y + 16], [x, y + 21], [x + 14, y + 16]], INKT, 3) + `<path d="M${f1(x - 39)} ${f1(y - 10)}Q${f1(x - 30)} ${f1(y - 46)} ${f1(x)} ${f1(y - 43)}Q${f1(x + 30)} ${f1(y - 46)} ${f1(x + 39)} ${f1(y - 10)}Q${f1(x)} ${f1(y - 34)} ${f1(x - 39)} ${f1(y - 10)}Z" fill="${DONKER}" stroke="${INKT}" stroke-width="2"/>`;

export const scheef = maak({
  duur: 14000, hoogte: 196, naam: 'Een hoofd kantelt van oor naar schouder. Een vliegtuig van voren kantelt mee.',
  teksten: ['Kijk recht vooruit. Links zie je je hoofd, rechts een vliegtuig van voren.', 'Breng je oor naar je schouder. Het vliegtuig doet hetzelfde: de ene vleugel zakt.', 'En naar de andere kant. Je neus blijft op dezelfde plek wijzen.', 'Dit heet rollen. De as loopt van de neus naar de staart.'],
  teken(p, k) {
    const a = op([0, 24, -24, 0], k); let s = vlak(58, 128, 64, 60, VAK, 16) + draai(a, 90, 120, vlak(80, 108, 20, 26, HUID, 4) + hoofd(90, 76));
    s += draai(a, 260, 96, lijn(178, 100, 342, 100, INKT, 9) + lijn(180, 100, 340, 100, ZACHT, 5) + rond(260, 96, 23, VAK, INKT, 3) + lijn(260, 74, 260, 46, INKT, 7) + lijn(236, 58, 284, 58, INKT, 5) + rond(220, 110, 9, INKT) + rond(300, 110, 9, INKT) + vlak(248, 84, 24, 9, '#fff', 3));
    return s + schijn(k(3), rond(260, 96, 6, FOUT) + tekst(260, 180, 'rollen', { b: 1, s: 18 }));
  }
});

const opzij = (x, y) => rond(x, y, 38, HUID, INKT, 3) + pad([[x + 36, y - 6], [x + 50, y + 8], [x + 34, y + 12]], INKT, 3, HUID) + rond(x + 18, y - 8, 4, INKT) + lijn(x + 16, y + 20, x + 32, y + 18, INKT, 3) + `<path d="M${f1(x + 16)} ${f1(y - 35)}Q${f1(x - 30)} ${f1(y - 50)} ${f1(x - 38)} ${f1(y + 4)}Q${f1(x - 26)} ${f1(y - 14)} ${f1(x + 16)} ${f1(y - 35)}Z" fill="${DONKER}" stroke="${INKT}" stroke-width="2"/>`;
export const jaknik = maak({
  duur: 14000, hoogte: 196, naam: 'Een hoofd knikt ja. Een vliegtuig van opzij beweegt zijn neus op en neer.',
  teksten: ['Links je hoofd van opzij, rechts een vliegtuig van opzij.', 'Kijk omhoog. De neus van het vliegtuig gaat ook omhoog.', 'Kijk omlaag. De neus gaat naar beneden.', 'Ja knikken heet bij een vliegtuig stampen. De as loopt van vleugel naar vleugel.'],
  teken(p, k) {
    const a = op([0, -20, 20, 0], k); let s = vlak(56, 128, 64, 60, VAK, 16) + draai(a, 86, 116, vlak(76, 106, 20, 28, HUID, 4) + opzij(86, 74)) + draai(a, 262, 96, vliegtuig(262, 96, 1.35));
    return s + schijn(k(3), rond(262, 98, 6, FOUT) + tekst(262, 180, 'stampen', { b: 1, s: 18 }));
  }
});

export const neeschud = maak({
  duur: 14000, hoogte: 206, naam: 'Van bovenaf gezien schudt een hoofd nee. Een vliegtuig van bovenaf draait zijn neus naar links en rechts.',
  teksten: ['Nu kijk je van bovenaf. Links je hoofd met je neus naar boven, rechts een vliegtuig.', 'Draai je hoofd naar links. De neus van het vliegtuig gaat ook naar links.', 'Draai naar rechts. De neus gaat mee. De vleugels blijven even hoog.', 'Nee schudden heet bij een vliegtuig gieren. De as loopt recht van boven naar beneden.'],
  teken(p, k) {
    const a = op([0, -28, 28, 0], k); let s = `<ellipse cx="88" cy="100" rx="70" ry="24" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + draai(a, 88, 100, pad([[80, 60], [88, 46], [96, 60]], INKT, 3, HUID) + rond(88, 98, 38, DONKER, INKT, 3) + `<path d="M56 78Q88 50 120 78Q88 64 56 78Z" fill="${HUID}" stroke="${INKT}" stroke-width="2"/>`);
    s += draai(a, 262, 96, `<path d="M254 40Q262 22 270 40V82L340 108V122L270 112V150L290 164V172L262 166L234 172V164L254 150V112L184 122V108L254 82Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`);
    return s + schijn(k(3), rond(262, 100, 6, FOUT) + tekst(262, 198, 'gieren', { b: 1, s: 18 }));
  }
});

export const vogel = maak({
  duur: 16000, hoogte: 200, naam: 'Een vogel vliegt snel met smalle vleugels. Bij het landen spreidt hij vleugels en staart breed uit.',
  teksten: ['Een vogel vliegt snel. Zijn vleugels zijn smal en gestrekt.', 'Hij wil landen en moet langzaam vliegen. Hij maakt zijn vleugels groter en boller.', 'Zo houdt hij genoeg lift bij lage snelheid. De bolle vleugels remmen hem ook af.', 'Een vliegtuig doet dat met flaps en slats. In de lucht klapt het ze daarna weer in.'],
  teken(p, k) {
    const u = op([0, .6, 1, 1], k), x = op([90, 130, 170, 176], k), y = op([56, 76, 112, 128], k), a = -22 * u, sl = 6 * Math.sin(p * 18) * (1 - u); let s = lijn(10, 184, 350, 184, GROEN, 8);
    s += draai(a, x, y, `<path d="M${f1(x + 6)} ${f1(y - 4)}Q${f1(x - 20 + 6 * u)} ${f1(y - 34 - 24 * u + sl)} ${f1(x - 70 + 30 * u)} ${f1(y - 30 - 40 * u + sl)}Q${f1(x - 60 + 10 * u)} ${f1(y - 12 + 4 * u)} ${f1(x - 22 - 8 * u)} ${f1(y + 2)}Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="34" ry="13" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>` + rond(x + 34, y - 8, 11, VAK) + rond(x + 37, y - 10, 2.5, '#fff', INKT, 1) + pad([[x + 44, y - 10], [x + 58, y - 5], [x + 44, y - 2]], INKT, 2, TWEE, true) + pad([[x - 30, y], [x - 62, y - 6 - 8 * u], [x - 66, y + 6 + 18 * u]], INKT, 2.5, ZACHT, true) + schijn(u, lijn(x + 4, y + 12, x + 16, y + 34, TWEE, 4) + lijn(x - 6, y + 12, x + 4, y + 34, TWEE, 4)));
    s += pijl(248, 40, 78 - 46 * u, 0, DONKER, 7) + tekst(248, 26, u > .5 ? 'langzaam' : 'snel', { a: 'start', b: 1 });
    return s + schijn(k(2), pijl(x - 6, y - 70, 0, -34, GOED, 6) + pijl(x - 84, y + 2, -46, 0, FOUT, 6));
  }
});

export const bandpomp = pomp({ ruimte: [1, .55, .35, .35], graden: [20, 60, 100, 100], bereik: [0, 120], naam: 'Een zuiger perst lucht samen. De lucht wordt heter.',
  teksten: ['Een pomp vol lucht van 20 °C. De opening is dicht.', 'Je duwt de zuiger in. De lucht zit op elkaar: de druk stijgt.', 'De lucht wordt ook heet, zonder vlam. Een fietspomp voelt daarom warm na het pompen.', 'De compressor van een straalmotor doet dit ook, maar dan met draaiende schoepen en zonder te stoppen.'] });

export const kaarsmolen = maak({
  duur: 18000, hoogte: 204, naam: 'Hete lucht van een kaars laat een molentje draaien. Aan dezelfde as zit een ventilator.',
  teksten: ['Boven een kaars staat een molentje. De hete lucht stijgt en laat het draaien.', 'Aan dezelfde as zit een ventilator. Die draait vanzelf mee.', 'De ventilator blaast lucht naar de vlam. De vlam brandt beter en het molentje draait harder.', 'In een straalmotor zit het ook zo: achterin haalt de turbine energie uit het hete gas, de as brengt die naar voren.'],
  teken(p, k) {
    const f = op([.8, .8, 1.35, 1.35], k), hk = p < 2 ? p * 500 : 1000 + (p - 2) * 1000, schoep = (x, a) => [0, 1, 2].map(i => { const h = Math.cos((a + i * 60) * rad); return `<ellipse cx="${x}" cy="70" rx="6" ry="${f1(5 + 34 * Math.abs(h))}" fill="${i % 2 ? ZACHT : VAK}" stroke="${INKT}" stroke-width="2"/>`; }).join('');
    let s = lijn(20, 190, 340, 190, INKT, 4) + lijn(72, 70, 282, 70, INKT, 6) + lijn(180, 70, 180, 40, VAK, 5) + lijn(150, 40, 210, 40, VAK, 5) + schoep(276, hk) + vlak(262, 156, 28, 34, '#fff', 3) + vlam(276, 156, f);
    s += Array.from({ length: 5 }, (_, i) => { const u = (p * 2.2 + i / 5) % 1; return rond(276 + 14 * Math.sin(i * 3), 116 - u * 86, 3.5, HEET, '#fff', 1); }).join('') + schijn(k(1), schoep(78, hk + 20)) + schijn(k(2), [0, 1, 2].map(i => pijl(96 + ((p * 3 + i / 3) % 1) * 80, 118 + i * 16, 38, 6, KOUD, 5)).join(''));
    return s + tekst(276, 22, k(3) > .5 ? 'turbine' : 'molentje', { b: 1 }) + schijn(k(1), tekst(78, 22, k(3) > .5 ? 'compressor' : 'ventilator', { b: 1 }));
  }
});

/** Gooien van een kar: impuls telt voor de duw, energie telt voor de brandstof. */
export const WORP = { veel: { n: 4, v: 1 }, weinig: { n: 1, v: 4 } };
export const duw = w => w.n * w.v, kost = w => w.n * w.v * w.v;
export const ballenkar = maak({
  duur: 20000, hoogte: 214, naam: 'Twee karren. Van de ene gaan vier ballen rustig weg, van de andere één bal heel hard. De duw is gelijk, de energie niet.',
  teksten: ['Op twee karren staat iemand met ballen. Boven zijn het vier ballen, onder is het er één.', 'Boven gooi je vier ballen rustig weg. Onder gooi je één bal vier keer zo hard.', 'Beide karren krijgen dezelfde duw en rollen even hard weg.', 'Maar die ene harde worp kost vier keer zo veel energie. Veel lucht rustig wegblazen is dus zuiniger.'],
  teken(p, k) {
    let s = ''; const u = klem(p - .5), v = klem((p - .5) / 2.5); [[92, WORP.veel], [186, WORP.weinig]].forEach(([y, w]) => {
      const x = 150 + 60 * v; s += lijn(6, y + 6, 354, y + 6, INKT, 3) + vlak(x - 24, y - 16, 62, 12, HOUT, 2) + rond(x - 12, y - 1, 6, '#fff', INKT, 3) + rond(x + 26, y - 1, 6, '#fff', INKT, 3) + zet(x + 6, y - 16, `<g transform="scale(.55)">${mens(0, 0, lijn(-6, -64, -34, -58, INKT, 7))}</g>`);
      for (let i = 0; i < w.n; i++) s += rond(x - 22 - (i % 2) * 11 - u * (w.v === 1 ? 34 + i * 9 : 260), y - 46 + (i > 1 ? 11 : 0) , 6, TWEE).replace(/cx="(-[\d.]+)"/, 'cx="-20"');
      s += schijn(k(2), pijl(x + 46, y - 34, 40, 0, GOED, 6)); if (k(3) > .02) for (let i = 0; i < kost(w); i++) s += schijn(k(3), vlak(8 + (i % 8) * 13, y - 68 + Math.floor(i / 8) * 13, 10, 10, HEET, 1));
    });
    return s + schijn(k(3), tekst(120, 34, 'energie', { a: 'start', b: 1, k: '#8c2f14' }));
  }
});

export const ventilatorkar = maak({
  duur: 16000, hoogte: 190, naam: 'Een karretje met een ventilator zit vast aan een touw. Pas zonder touw komt het vooruit.',
  teksten: ['Een ventilator op een karretje blaast lucht naar links. Het karretje zit vast aan een touw.', 'Het touw staat strak. Er is dus wel degelijk kracht naar rechts.', 'Het karretje komt niet vooruit. De kracht doet dan geen nuttig werk.', 'Maak het touw los en het karretje rijdt weg. Nu levert dezelfde kracht nuttig vermogen.'],
  teken(p, k) {
    const x = 160 + 84 * klem((p - 2.4) / .6), los = k(3) > .3; let s = lijn(6, 164, 354, 164, INKT, 4) + vlak(20, 110, 12, 54, HOUT, 2) + (los ? pad([[26, 134], [50, 150], [78, 160]], DONKER, 3) : lijn(26, 134, x - 40, 134, DONKER, 3.5));
    s += vlak(x - 40, 126, 90, 14, VAK, 3) + rond(x - 22, 150, 13, '#fff', INKT, 4) + rond(x + 32, 150, 13, '#fff', INKT, 4) + lijn(x + 14, 126, x + 14, 84, INKT, 6) + vlak(x + 2, 70, 34, 24, TWEE, 4) + [0, 1].map(i => `<ellipse cx="${f1(x - 4)}" cy="82" rx="5" ry="${f1(8 + 30 * Math.abs(Math.cos(p * 30 + i * 1.57)))}" fill="${ZACHT}" stroke="${INKT}" stroke-width="2"/>`).join('');
    for (let i = 0; i < 9; i++) { const u = (p * 3 + i / 9) % 1; s += rond(x - 18 - u * 120, 56 + (i * 23) % 54, 3.5, KOUD, '#fff', 1); }
    s += schijn(k(1), pijl(x + 58, 100, 42, 0, GOED, 7)); return s + schijn(k(2), tekst(180, 30, los ? 'kracht én weg' : 'wel kracht, geen weg', { b: 1, s: 17, k: los ? GOED : FOUT }));
  }
});

/** Trapomwentelingen voor dezelfde afstand. */
export const RONDJES = { licht: 4, zwaar: 2 };
export const versnelling = maak({
  duur: 18000, hoogte: 210, naam: 'Twee fietsers rijden even hard. In de lichte versnelling draaien de trappers twee keer zo snel als in de zware.',
  teksten: ['Twee fietsers. Boven een lichte versnelling, onder een zware.', 'Ze rijden even hard. Boven moeten de trappers veel vaker rond.', 'Bij hoge snelheid trapt de lichte versnelling door. De zware pakt dan nog goed.', 'Een grove propellerspoed is de zware versnelling: per rondje een grotere hap lucht. Handig bij hoge snelheid.'],
  teken(p, k) {
    let s = ''; [[84, RONDJES.licht, 12, 'licht'], [186, RONDJES.zwaar, 24, 'zwaar']].forEach(([y, n, r, t]) => {
      s += lijn(6, y, 354, y, INKT, 3); const u = p / 3, x = 66, a = u * n * 360 * 1.5; s += tandwiel(x + 40, y - 36, r + 6, r === 12 ? 10 : 18, a, TWEE) + draai(a, x + 40, y - 36, lijn(x + 40, y - 36, x + 40, y - 36 + 30, INKT, 5) + lijn(x + 30, y - 6, x + 50, y - 6, INKT, 5));
      s += rond(x + 150, y - 36, 14, ZACHT) + lijn(x + 40, y - 36 - r - 3, x + 150, y - 50, VAK, 2.5) + lijn(x + 40, y - 36 + r + 3, x + 150, y - 22, VAK, 2.5) + wiel(x + 150, y - 34, 32, u * 1300, 'none');
      s += tekst(12, y - 60, t, { a: 'start', b: 1 }) + schijn(k(1), tekst(336, y - 40, `${n}×`, { a: 'end', b: 1, s: 20, k: DONKER }) + tekst(336, y - 20, 'rond', { a: 'end' }));
    });
    return s;
  }
});

export const jaloezie = maak({
  duur: 14000, hoogte: 196, naam: 'Een jaloezie. Aan één koord kantelen alle latjes tegelijk evenveel.',
  teksten: ['Een jaloezie heeft veel latjes. Ze liggen nu bijna plat.', 'Trek aan het koord. Alle latjes kantelen tegelijk en evenveel.', 'Trek de andere kant op en ze gaan samen weer terug.', 'De collectieve hendel doet dat met alle rotorbladen. Overal in de cirkel verandert de hoek evenveel.'],
  teken(p, k) {
    const a = op([4, 38, 6, 30], k), t = op([0, 44, 4, 34], k); let s = vlak(66, 12, 200, 14, VAK, 3); for (let i = 0; i < 6; i++) { const y = 46 + i * 24; s += [110, 166, 222].map(x => draai(-a, x, y, vlak(x - 25, y - 3, 50, 7, ZACHT, 3))).join(''); }
    s += lijn(110, 26, 110, 176, INKT, 1.5) + lijn(166, 26, 166, 176, INKT, 1.5) + lijn(222, 26, 222, 176, INKT, 1.5) + lijn(300, 19, 300, 88 + t, INKT, 2.5) + lijn(266, 19, 300, 19, INKT, 2.5) + vlak(293, 88 + t, 14, 26, HOUT, 6);
    return s + (Math.abs(p - 1) < .45 || p > 2.5 ? pijl(328, 80, 0, 44, DONKER, 6) : Math.abs(p - 2) < .45 ? pijl(328, 124, 0, -44, DONKER, 6) : '') + tekst(40, 100, `${Math.round(a)}°`, { b: 1, s: 18, k: DONKER });
  }
});

/** Hoogte op een scheve ronde vloer bij hoek a (graden): één keer hoog en één keer laag per rondje. */
export const hoogteVloer = a => Math.cos(a * rad);
export const scheveDraaimolen = maak({
  duur: 18000, hoogte: 214, naam: 'Iemand loopt een rondje over een scheve ronde vloer. In elk rondje ga je één keer omhoog en één keer omlaag.',
  teksten: ['Een ronde vloer ligt scheef: links hoog, rechts laag. De vloer zelf staat stil.', 'Je loopt een rondje langs de rand. Links kom je op het hoogste punt.', 'Loop je door, dan ben je rechts juist laag. Elk rondje opnieuw.', 'Het stangetje van een rotorblad loopt zo mee over de schuine ring. Daardoor verandert de bladhoek per rondje.'],
  teken(p, k) {
    const a = op([90, 0, 180, 450], k), cx = 140, cy = 100, X = q => cx - 104 * Math.cos(q * rad), Y = q => cy + 30 * Math.sin(q * rad) - 26 * hoogteVloer(q); const e = []; for (let q = 0; q <= 360; q += 10) e.push([X(q), Y(q)]);
    let s = pad([...e.slice(0, 19), [X(180), Y(180) + 12], ...e.slice(0, 19).reverse().map(([x, y]) => [x, y + 12])], INKT, 2, VAK, true) + pad(e, INKT, 3, HOUT, true) + lijn(10, 184, 270, 184, INKT, 3) + lijn(cx, 128, cx, 184, VAK, 8);
    s += zet(X(a), Y(a) + 2, `<g transform="scale(.6)">${mens(0, 0)}</g>`); s += tekst(18, 172, 'hoog', { b: 1, a: 'start' }) + tekst(262, 172, 'laag', { b: 1, a: 'end' });
    const h = hoogteVloer(a); s += lijn(318, 40, 318, 160, VAK, 4) + rond(318, 100 - 48 * h, 10, HEET) + tekst(318, 24, 'hoogte', { b: 1 }); return s;
  }
});

/** Ronde pijl van hoek a naar hoek b (graden); is b kleiner dan a, dan loopt hij linksom. */
export function boogpijl(cx, cy, r, a, b, k, d = 6) {
  const q = h => [cx + r * Math.cos(h * rad), cy + r * Math.sin(h * rad)], p = []; for (let i = 0; i <= 24; i++) p.push(q(a + (b - a) * i / 24));
  const e = q(b), z = Math.sign(b - a), t = (b + z * 12) * rad; return pad(p, k, d) + pijl(e[0] + z * 14 * Math.sin(t), e[1] - z * 14 * Math.cos(t), -z * 20 * Math.sin(t), z * 20 * Math.cos(t), k, d);
}
export const kruk = maak({
  duur: 16000, hoogte: 206, naam: 'Iemand zit op een draaikruk met een wiel in de handen. Draait het wiel de ene kant op, dan draait de persoon de andere kant op.',
  teksten: ['Je zit op een draaikruk en houdt een plat wiel boven je hoofd. Alles staat stil.', 'Je geeft het wiel een flinke zwaai linksom.', 'Terwijl je duwt, draai je zelf rechtsom. Het wiel duwt namelijk terug.', 'Een rotor duwt zo ook tegen de romp. Een helikopter moet daar iets tegenover zetten.'],
  teken(p, k) {
    const w = op([0, 160, 900, 1500], k), l = op([0, 30, 150, 230], k), cx = 130, cy = 104; let s = rond(cx, cy, 88, '#fff', INKT, 5) + draai(-w, cx, cy, [0, 45, 90, 135].map(h => draai(h, cx, cy, lijn(cx - 86, cy, cx + 86, cy, ZACHT, 5))).join('') + rond(cx + 86, cy, 7, HEET));
    s += draai(l, cx, cy, `<ellipse cx="${cx}" cy="${cy}" rx="44" ry="20" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + lijn(cx - 38, cy, cx - 28, cy - 42, INKT, 9) + lijn(cx + 38, cy, cx + 28, cy - 42, INKT, 9) + pad([[cx - 5, cy - 18], [cx, cy - 27], [cx + 5, cy - 18]], INKT, 2, HUID) + rond(cx, cy, 19, DONKER, INKT, 3));
    s += schijn(k(1), boogpijl(278, 78, 32, -40, -320, HEET) + tekst(278, 30, 'wiel', { b: 1 }));
    return s + schijn(k(2), boogpijl(278, 162, 27, 220, 480, VAK) + tekst(330, 166, 'jij', { b: 1 }));
  }
});

export const esdoorn = maak({
  duur: 16000, hoogte: 210, naam: 'Een zaadje van een esdoorn valt draaiend naar beneden, veel langzamer dan een knikker.',
  teksten: ['Een knikker en een zaadje van een esdoorn vallen tegelijk. Het zaadje heeft één vleugeltje.', 'De lucht stroomt van onderen langs het vleugeltje. Daardoor gaat het draaien.', 'Het draaiende vleugeltje remt de val. De knikker ligt allang op de grond.', 'Zo kan een helikopter zonder motor landen: de opstromende lucht houdt de rotor aan het draaien.'],
  teken(p, k) {
    const y1 = Math.min(184, 24 + 160 * klem(p / .9) ** 2), y2 = 24 + op([0, 46, 100, 142], k), c = Math.cos(p * 30) * klem(p * 3); let s = lijn(10, 196, 350, 196, GROEN, 8) + rond(80, y1, 10, KOUD);
    const L = p < .15 ? 50 : 52 * c; s += `<path d="M220 ${f1(y2)}Q${f1(220 + L * .5)} ${f1(y2 - 20)} ${f1(220 + L)} ${f1(y2 - 8)}Q${f1(220 + L * .6)} ${f1(y2 + 6)} 220 ${f1(y2 + 4)}Z" fill="${HOUT}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>` + rond(220, y2 + 2, 8, DONKER);
    s += schijn(k(1), `<ellipse cx="220" cy="${f1(y2 - 6)}" rx="54" ry="11" fill="none" stroke="${VAK}" stroke-width="2" stroke-dasharray="6 5"/>` + [180, 220, 260].map((x, i) => y2 < 150 ? pijl(x, Math.min(188, y2 + 52), 0, -28, KOUD, 5) : '').join(''));
    return s + tekst(120, 188, 'knikker', { a: 'start', b: 1 }) + tekst(300, 60, 'zaadje', { b: 1 });
  }
});

export const sprong = maak({
  duur: 16000, hoogte: 214, naam: 'Twee mensen springen van een muurtje. Met stijve benen is de klap kort en hard, met gebogen knieën lang en zacht.',
  teksten: ['Twee mensen springen van een muurtje.', 'Links landt iemand met stijve benen. Alles stopt in één klap.', 'Rechts buigen de knieën mee. De klap wordt verdeeld over een langere weg en is veel kleiner.', 'Een veerpoot werkt als die knieën. De demper zorgt dat je daarna niet weer omhoog veert.'],
  teken(p, k) {
    const v = klem(p / .8), y = 190, h = 60 * (1 - v * v), b = k(2) * (1 - .55 * k(3)); let s = lijn(6, y, 354, y, INKT, 4);
    s += lijn(96, y - h, 100, y - h - 38, INKT, 7) + lijn(108, y - h, 102, y - h - 38, INKT, 7) + vlak(90, y - h - 80, 22, 46, VAK, 10) + rond(101, y - h - 94, 13, HUID);
    const z = 22 * klem((p - .8) * 3) * (.4 + .6 * b), yy = y - h; s += [0, 10].map(d => pad([[246 + d, yy], [260 + d + z * .5, yy - 18 + z * .3], [248 + d * .5, yy - 38 + z]], INKT, 7)).join('') + vlak(238, yy - 80 + z, 22, 46, VAK, 10) + rond(249, yy - 94 + z, 13, HUID);
    s += schijn(k(1), pijl(40, y - 4, 0, -96, FOUT, 9) + tekst(40, 76, 'klap', { b: 1, k: FOUT }) + [-1, 1].map(q => lijn(101 + q * 22, y - 6, 101 + q * 36, y - 16, FOUT, 4)).join('')) + schijn(k(2), pijl(316, y - 4, 0, -34, GOED, 9) + tekst(316, y - 48, 'klap', { b: 1, k: GOED }));
    return s + tekst(101, 209, 'stijf', { b: 1 }) + tekst(255, 209, 'gebogen', { b: 1 });
  }
});

export const step = maak({
  duur: 16000, hoogte: 196, naam: 'Iemand remt met een voet op een gladde vloer. Pas als er gewicht op de voet staat, remt hij goed.',
  teksten: ['Je staat op een step en remt met je voet. Je voet raakt de grond maar net.', 'Dat remt bijna niet. Er drukt te weinig gewicht op je voet.', 'Zet je meer gewicht op je voet, dan krijgt je schoen grip en remt hij veel harder.', 'Bij een vliegtuig is dat net zo. Zolang de vleugels het dragen, staan de wielen er te licht op om te remmen.'],
  teken(p, k) {
    const g = k(2), x = 170 + 12 * Math.sin(Math.min(p, 2) * 2), y = 172; let s = lijn(6, y, 354, y, INKT, 4); for (let i = 0; i < 6; i++) { const u = ((i / 6 - (p < 2 ? p * 1.4 : 2.8 + (p - 2) * .3)) % 1 + 1) % 1; s += lijn(u * 344 + 6, y + 10, u * 344 + 26, y + 10, VAK, 3); }
    s += rond(x - 54, y - 12, 12, '#fff', INKT, 4) + rond(x + 56, y - 12, 12, '#fff', INKT, 4) + lijn(x - 54, y - 16, x + 46, y - 16, VAK, 7) + lijn(x + 56, y - 12, x + 40, y - 92, VAK, 6) + lijn(x + 28, y - 94, x + 54, y - 90, INKT, 5);
    const d = 5 * g; s += pad([[x - 6, y - 58 + d], [x + 8, y - 38], [x + 4, y - 20]], INKT, 8) + pad([[x - 10, y - 58 + d], [x - 22, y - 32], [x - 28, y - 7]], INKT, 8) + lijn(x - 34, y - 4, x - 14, y - 4, DONKER, 8) + vlak(x - 19, y - 102 + d, 22, 48, VAK, 10) + lijn(x - 4, y - 90 + d, x + 34, y - 92, INKT, 6) + rond(x - 8, y - 116 + d, 13, HUID);
    s += pijl(x - 26, y - 80, 0, 22 + 44 * g, FOUT, 4 + 5 * g) + pijl(x - 72, y - 40, -14 - 72 * g, 0, GOED, 4 + 5 * g) + tekst(x - 78, y - 56, 'remmen', { a: 'end', b: 1, k: GOED });
    return s + tekst(300, 34, g > .5 ? 'veel gewicht' : 'weinig gewicht', { b: 1 });
  }
});

export const kussens = maak({
  duur: 16000, hoogte: 220, naam: 'Een stapel kussens. Onderop zijn de kussens platgedrukt, bovenop zijn ze dik.',
  teksten: ['Leg een grote stapel kussens. Elk kussen is even zwaar.', 'Het onderste kussen draagt alles en is platgedrukt. Het bovenste draagt niets en is dik.', 'Met de lucht om de aarde is het net zo. Onderin zitten de deeltjes dicht op elkaar.', 'Hoe hoger je vliegt, hoe minder lucht er nog boven je is. De druk is daar dus laag.'],
  teken(p, k) {
    const H = [12, 16, 21, 27, 34, 42], u = k(1), L = k(2); let y = 206, s = lijn(6, 208, 354, 208, INKT, 4); H.forEach((h, i) => { const q = 25 + (h - 25) * u; y -= q + 1; s += vlak(50, y, 120, q, i % 2 ? '#d6ecf6' : ZACHT, Math.min(12, q / 2), INKT, 2.5); });
    let z = 206; H.forEach((h, i) => { const a = z - h; for (let j = 0; j < 8; j++) s += schijn(L, rond(216 + (j * 47 + i * 23) % 88 + 2 * Math.sin(p * 20 + j), a + 3 + (j * 19 + i * 7) % Math.max(4, h - 4), 3, KOUD, KOUD, 0)); z -= h + 1; });
    s += schijn(L, pad([[208, 46], [208, 206], [314, 206], [314, 46]], VAK, 2)); return s + schijn(k(3), vliegtuig(262, 34, .7) + tekst(334, 74, 'ijl', { b: 1 }) + tekst(336, 196, 'dicht', { b: 1 }));
  }
});

/** Dikte van een chipszak: de lucht erin wil evenveel druk als buiten. */
export const chips = maak({
  duur: 16000, hoogte: 206, naam: 'Een dichte zak chips gaat mee een berg op. Hoe hoger, hoe boller de zak.',
  teksten: ['Beneden is de druk in en buiten de zak even groot. De zak is slap.', 'Je neemt hem mee de berg op. Buiten wordt de druk lager, binnen zit nog dezelfde lucht.', 'De lucht binnen duwt nu harder dan de lucht buiten. De zak staat bol en strak.', 'De romp van een vliegtuig is zo’n bolle zak. De wand moet het verschil tussen binnen en buiten tegenhouden.'],
  teken(p, k) {
    const u = op([0, .5, 1, 1], k), x = op([54, 128, 214, 214], k), y = op([166, 116, 62, 62], k), b = 5 + 15 * u; let s = pad([[6, 204], [40, 190], [214, 84], [250, 84], [354, 204]], INKT, 3, '#dfe5ee', true);
    s += `<path d="M${f1(x - 18)} ${f1(y - 26)}H${f1(x + 18)}Q${f1(x + 18 + b)} ${f1(y)} ${f1(x + 18)} ${f1(y + 22)}H${f1(x - 18)}Q${f1(x - 18 - b)} ${f1(y)} ${f1(x - 18)} ${f1(y - 26)}Z" fill="${TWEE}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + tekst(x, y + 3, 'chips', { s: 14, b: 1 });
    s += schijn(u, [-1, 1].map(q => pijl(x + q * 50, y - 2, q * -1 * (30 - 18 * u) * .7, 0, KOUD, 5)).join('')); s += tekst(322, 30, 'buiten', { b: 1 }) + vlak(302, 38, 40, 10, '#fff', 2) + vlak(302, 38, 40 * (1 - .4 * u), 10, KOUD, 2) + tekst(322, 72, 'binnen', { b: 1 }) + vlak(302, 80, 40, 10, HEET, 2);
    return s;
  }
});

export const badkuip = maak({
  duur: 18000, hoogte: 206, naam: 'Een badkuip met een lopende kraan. De opening in de bodem bepaalt hoe hoog het water staat.',
  teksten: ['Een bad met een kraan die altijd loopt. Er stroomt evenveel weg als erin komt. Het peil staat goed.', 'De kraan gaat harder. Er komt meer in dan eruit gaat, dus het peil stijgt boven de streep.', 'Je zet de afvoer verder open. Er stroomt meer weg en het peil zakt.', 'Bij de streep is het weer in evenwicht. De cabine werkt ook zo, met lucht in plaats van water.'],
  teken(p, k) {
    const h = op([70, 100, 84, 70], k), o = op([8, 8, 24, 16], k), kr = op([6, 13, 13, 13], k), x = 70, y = 160; let s = vlak(x, y - h, 210, h, WATER, 0, WATER, 0) + vlak(118 - kr / 2, 34, kr, y - h - 34, KOUD, 0, KOUD, 0) + pad([[60, 26], [118, 26], [118, 36]], VAK, 12);
    s += pad([[x, 40], [x, y], [196 - o / 2, y]], INKT, 5) + pad([[196 + o / 2, y], [x + 210, y], [x + 210, 40]], INKT, 5) + vlak(196 - o / 2 + 1, y, o - 2, 40, KOUD, 0, KOUD, 0) + lijn(x + 6, y - 70, x + 204, y - 70, GOED, 2.5, ' stroke-dasharray="7 5"') + tekst(290, y - 65, 'doel', { a: 'start', b: 1, k: GOED });
    s += lijn(196 + o / 2, y + 7, 196 + o / 2 + 40, y + 7, DONKER, 6) + tekst(250, 196, 'afvoer', { a: 'start', b: 1 }) + tekst(134, 24, 'toevoer', { a: 'start', b: 1 }); return s;
  }
});

export const karhelling = maak({
  duur: 17000, hoogte: 206, naam: 'Een kar op een vlakke weg en op een helling. De weg draagt de kar, de persoon duwt extra.',
  teksten: ['Je duwt een kar over een vlakke weg. De weg draagt de kar. Je duwt alleen een beetje.', 'Nu ga je een helling op. De weg draagt de kar nog steeds, zelfs iets minder.', 'Een deel van het gewicht trekt de kar terug. Daarvoor moet je harder duwen.', 'Een klimmend vliegtuig doet hetzelfde: de vleugel draagt, de motoren duwen extra.'],
  teken(p, k) {
    const h = -16 * k(1), v = k(3), duw = 34 + 44 * k(2);
    let s = draai(h, 60, 168, lijn(10, 168, 350, 168, INKT, 5) + schijn(1 - v, vlak(170, 112, 84, 40, HOUT, 4) + rond(188, 158, 9, INKT) + rond(236, 158, 9, INKT) + mens(142, 164, lijn(142, 104, 172, 124, INKT, 7))) + schijn(v, `<path d="M150 146H262Q292 146 300 130Q292 116 262 114H176L152 84H140L150 120Z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M196 138L232 138L206 158Z" fill="${VAK}"/>`) + pijl(212, 108, 0, -56, GOED, 7) + pijl(264, 132, duw, 0, HEET, 7));
    return s + tekst(64, 28, v > .5 ? 'vleugel draagt' : 'weg draagt', { b: 1, k: GOED }) + (k(2) > .5 ? tekst(262, 196, v > .5 ? 'motoren duwen extra' : 'harder duwen', { a: 'middle', b: 1, k: DONKER }) : '');
  }
});
export const ijssteen = maak({
  duur: 16000, hoogte: 190, naam: 'Een steen glijdt over glad ijs. Zonder remmende kracht houdt hij dezelfde snelheid. Met een duw even groot als de wrijving ook.',
  teksten: ['Je geeft een steen op glad ijs een zet.', 'Daarna glijdt hij door, ook al duwt niemand meer. Hij houdt zijn snelheid.', 'Op ruw ijs remt de wrijving hem af. Duw je even hard als de wrijving, dan blijft de snelheid ook gelijk.', 'Zo vliegt een vliegtuig door: de stuwkracht is precies even groot als de weerstand.'],
  teken(p, k) {
    const x = 60 + 60 * k(1) + 70 * k(2) + 30 * k(3), v = k(3); let s = vlak(8, 140, 344, 28, k(2) > .5 && v < .5 ? '#c3d3dc' : '#dff1f8', 0, KOUD, 2);
    s += schijn(1 - v, `<path d="M${f1(x - 30)} 138Q${f1(x - 36)} 112 ${f1(x)} 110Q${f1(x + 36)} 112 ${f1(x + 30)} 138Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + pad([[x, 110], [x, 98], [x + 20, 98]], INKT, 6)) + schijn(v, `<path d="M130 124H242Q272 124 280 108Q272 94 242 92H156L132 62H120L130 98Z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M176 116L212 116L186 136Z" fill="${VAK}"/>`);
    if (k(1) < .3) s += pijl(6, 124, 26, 0, HEET, 6);
    if (k(2) > .2) { const a = v > .5 ? 122 : x - 38, b = v > .5 ? 286 : x + 38; s += pijl(b, 118, 46, 0, GOED, 6) + pijl(a, 118, -46, 0, FOUT, 6); }
    return s + tekst(180, 34, k(1) > .5 ? 'snelheid blijft gelijk' : '', { b: 1, k: GOED });
  }
});

registreer({ 'lucht-kar': karhelling, 'lucht-ijssteen': ijssteen, 'lucht-lepel': lepel, 'lucht-glijbaan': glijbaan, 'lucht-krappebocht': krappebocht, 'lucht-helling': helling, 'lucht-trapwind': trapwind, 'lucht-scheef': scheef, 'lucht-jaknik': jaknik, 'lucht-neeschud': neeschud, 'lucht-vogel': vogel,
  'lucht-bandpomp': bandpomp, 'lucht-kaarsmolen': kaarsmolen, 'lucht-ballenkar': ballenkar, 'lucht-ventilatorkar': ventilatorkar, 'lucht-versnelling': versnelling, 'lucht-jaloezie': jaloezie, 'lucht-draaimolen': scheveDraaimolen, 'lucht-kruk': kruk, 'lucht-esdoorn': esdoorn,
  'lucht-sprong': sprong, 'lucht-step': step, 'lucht-kussens': kussens, 'lucht-chips': chips, 'lucht-badkuip': badkuip });
