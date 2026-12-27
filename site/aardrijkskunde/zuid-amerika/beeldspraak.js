// Animaties bij vergelijkingen in de hulpteksten van Zuid-Amerika (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, wolk } from '../beweging.js';
import { klem, deel, f, doek, pijl, hand, zie, maak, mens, munt, bak, drup, kop } from '../beeldspraak-basis.js';
import { spar, reus } from '../landschapszones/beeld.js';
const vloer = (y = 316, k = '#b98f62') => `<path d="M0 ${y}H900" stroke="${k}" stroke-width="10"/>`;

/* door een sleutelgat kijken */
function sleutelgat(t) {
  const u = deel(t, .45, .8), r = 74 + u * 620; let s = `<rect width="900" height="360" fill="#dcebf5"/><path d="M0 250H900V360H0Z" fill="#d9c98a"/>` + reus(450, 268, .9) + `<path d="M60 250L200 90L330 250Z" fill="#8a7466" stroke="${INKT}" stroke-width="3"/><path d="M168 126L200 90L230 126L200 116Z" fill="#fff"/>${[0, 1, 2, 3].map(i => `<rect x="${620 + i * 58}" y="${120 + (i % 2) * 40}" width="44" height="${140 - (i % 2) * 40}" fill="#8b98a6" stroke="${INKT}" stroke-width="3"/>`).join('')}<path d="M560 310h260" stroke="#e0a33a" stroke-width="16" stroke-dasharray="26 12"/>`;
  s += `<path fill-rule="evenodd" d="M0 0H900V360H0ZM${f(450 - r)} 170a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z" fill="#5b3b22"/>`; if (u < .3) s += kop(450, 338, 'sleutelgat', 24);
  return { svg: doek(s), tekst: t < .45 ? 'Door een sleutelgat zie je alleen één boom: Zuid-Amerika is regenwoud.' : 'De deur gaat open. Er zijn ook bergen, steden en akkers. Zo vul je een stereotiep beeld aan.' };
}
/* tapijt schuift tegen de muur */
function tapijt(t) {
  const u = deel(t, .12, .75), L = 520 - u * 210, x0 = 170, P = [...Array(61)].map((_, i) => { const w = i / 60, x = x0 + w * L; return [x, 300 - Math.max(0, 1 - Math.abs(w - .14) / .2) * u * 150 * (.72 + .28 * Math.cos(w * 62))]; });
  const s = vloer() + `<rect x="120" y="40" width="50" height="276" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/><path d="M${P.map(p => p.map(f).join(' ')).join('L')}" fill="none" stroke="${INKT}" stroke-width="26" stroke-linejoin="round"/><path d="M${P.map(p => p.map(f).join(' ')).join('L')}" fill="none" stroke="#b8531b" stroke-width="19" stroke-linejoin="round"/>` + pijl(x0 + L + 130, 292, -90, 0, '#1f5f8a', 12) + kop(330, 60, u > .5 ? 'plooien = Andes' : '', 26) + kop(720, 250, 'plaat schuift', 24) + kop(144, 30, 'muur', 21);
  return { svg: doek(s), tekst: t < .4 ? 'Je schuift een tapijt tegen de muur.' : 'Bij de muur komen plooien omhoog. Verderop blijft het tapijt vlak. Zo ligt de Andes aan de rand die botst.' };
}
/* natte spons tegen een muur */
function spons(t) {
  const u = deel(t, .08, .4), k = deel(t, .4, .75), b = 170 - k * 90, x = 760 - u * 262 - 0; let s = vloer() + `<path d="M380 316L450 60L520 316Z" fill="#8a7466" stroke="${INKT}" stroke-width="4"/>` + kop(450, 44, 'Andes', 24);
  s += `<rect x="${f(x)}" y="120" width="${f(b)}" height="110" rx="16" fill="${k > .6 ? '#ecd98a' : '#e0b84a'}" stroke="${INKT}" stroke-width="4"/>${[...Array(9)].map((_, i) => `<circle cx="${f(x + b * (.15 + i % 3 * .33))}" cy="${142 + Math.floor(i / 3) * 32}" r="7" fill="#b98f2a"/>`).join('')}` + hand(x + b + 46, 176, -1); if (k > 0 && t < .92) for (let i = 0; i < 9; i++) { const w = (t * 9 + i / 9) % 1; s += drup(x + 14 + toeval(i, 1) * b * .8, 236 + w * 70, 8); }
  s += zie(k > .3, `<ellipse cx="650" cy="316" rx="${f(90 * k)}" ry="9" fill="${WATER}"/>`) + kop(180, 290, 'blijft droog', 25) + kop(740, 80, 'spons = lucht', 24);
  return { svg: doek(s), tekst: t < .4 ? 'De passaat brengt vochtige lucht, zoals jij een natte spons aanduwt.' : t < .76 ? 'Tegen de Andes wordt de spons uitgeknepen. Daar valt de regen.' : 'Aan de andere kant komt niets meer uit de spons. Dat is de regenschaduw.' };
}
/* vriesdeur open */
function vriesdeur(t) {
  const u = deel(t, .18, .8); let s = vloer() + `<rect x="60" y="60" width="170" height="250" rx="10" fill="#e2e8f0" stroke="${INKT}" stroke-width="5"/><rect x="78" y="78" width="134" height="214" fill="#bfe0f0" stroke="${INKT}" stroke-width="3"/>` + (t > .14 ? `<path d="M230 60L300 40V330L230 310Z" fill="#f1f5f9" stroke="${INKT}" stroke-width="5"/>` : `<rect x="60" y="60" width="170" height="250" rx="10" fill="#f1f5f9" stroke="${INKT}" stroke-width="5"/>`);
  if (u > 0) for (let i = 0; i < 16; i++) { const w = (t * 1.6 + i / 16) % 1; s += `<ellipse cx="${f(240 + w * 600 * u)}" cy="${f(286 - Math.sin(w * 9 + i) * 8)}" rx="42" ry="14" fill="#a9d3e6" opacity="${f(.75 * (1 - w))}"/>`; } s += mens(700, 312, 1.4, '#b8531b') + kop(560, 90, 'warme lucht', 25) + kop(500, 250, u > .3 ? 'koude lucht blijft laag' : '', 24) + `<g opacity="${u > .6 ? 1 : 0}">${pijl(420, 200, 0, -60, '#b3261e', 9)}<path d="M396 152l48 36m0 -36l-48 36" stroke="#b3261e" stroke-width="8"/></g>`;
  return { svg: doek(s), tekst: t < .5 ? 'Zet de vriezer open. De koude lucht kruipt over de vloer.' : 'Koude lucht is zwaar en stijgt niet op. Boven koud zeewater is dat ook zo, dus er ontstaan geen buien.' };
}
/* ventilator boven een badkuip */
function badkuip(t) {
  const aan = t < .46 ? deel(t, .04, .3) : 1 - deel(t, .5, .8), sch = aan * 34; let s = `<path d="M150 130H750Q746 320 640 320H260Q154 320 150 130Z" fill="#fff" stroke="${INKT}" stroke-width="6"/><clipPath id="zakuip"><path d="M156 60H744L742 130Q738 314 638 314H262Q160 314 156 130Z"/></clipPath><g clip-path="url(#zakuip)"><path d="M160 ${f(170 - sch)}L740 ${f(170 + sch)}Q726 310 636 310H264Q176 310 160 ${f(170 - sch)}Z" fill="#2f6fa0"/><path d="M160 ${f(170 - sch)}L740 ${f(170 + sch)}L738 ${f(184 + sch + (1 - aan) * 40)}L164 ${f(228 + aan * 34)}Z" fill="#e58a5a"/></g>`;
  const rad = t < .5 ? t * 2200 : 1100 + deel(t, .5, .6) * 200; s += `<g transform="translate(820 110)"><path d="M0 0V190" stroke="${INKT}" stroke-width="8"/><g transform="rotate(${f(rad)})">${[0, 120, 240].map(a => `<ellipse cx="0" cy="-34" rx="14" ry="34" transform="rotate(${a})" fill="#8b98a6" stroke="${INKT}" stroke-width="3"/>`).join('')}</g><circle r="11" fill="${INKT}"/></g>`; if (aan > .4) for (let i = 0; i < 3; i++) s += pijl(720 - i * 160, 90 + i * 10, -70, 0, '#1f5f8a', 8);
  const ex = 640 - aan * 420; s += `<g transform="translate(${f(ex)} ${f(170 + sch * ((ex - 450) / 290) - 4)})"><path d="M-34 0Q-30 -26 0 -20Q4 -50 24 -46Q40 -44 36 -28L48 -22L34 -16Q34 8 0 8T-34 0Z" fill="#f2c230" stroke="${INKT}" stroke-width="3"/><circle cx="26" cy="-34" r="3"/></g>` + kop(120, 60, 'Indonesië', 23) + kop(700, 350, 'Peru', 23) + kop(500, 40, t < .5 ? 'ventilator = passaat' : 'ventilator uit', 24);
  return { svg: doek(s), tekst: t < .48 ? 'Een ventilator blaast het warme water naar één kant van het bad.' : t < .8 ? 'De ventilator valt uit.' : 'Het warme water stroomt terug. Bij Peru ligt nu een dikke warme laag: El Niño.' };
}
/* flat met verdiepingen */
function flat(t) {
  const V = [['tropisch', '#3f9a4a'], ['lente', '#8fbf5a'], ['herfst', '#d6b85a'], ['winter', '#b99a6b'], ['sneeuw', '#eef4fa']], n = Math.min(4, Math.floor(t * 5.2)); let s = vloer(350); V.forEach(([a, k], i) => { const y = 284 - i * 64; s += `<rect x="260" y="${y}" width="380" height="62" fill="${k}" stroke="${INKT}" stroke-width="4"/>` + kop(560, y + 40, a, 24); }); const ly = 284 - Math.min(4, t * 5) * 64;
  s += `<rect x="180" y="24" width="72" height="324" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/><rect x="186" y="${f(ly + 2)}" width="60" height="58" fill="#fff" stroke="${INKT}" stroke-width="3"/><g transform="translate(216 ${f(ly + 56)}) scale(.62)">${mens(0, 0, 1, '#1f5f8a')}</g>` + kop(790, 304 - n * 64, ['24 °C', '18 °C', '12 °C', '6 °C', '0 °C'][n], 27) + kop(90, 304 - n * 64, ['cacao', 'koffie', 'aardappel', 'lama’s', 'ijs'][n], 24);
  return { svg: doek(s), tekst: 'In deze flat is het op elke verdieping kouder. In de tropische Andes liggen de klimaten ook boven elkaar.' };
}
/* tuinsproeier zwaait */
function sproeier(t) {
  const a = Math.sin(t * Math.PI * 4 - .9), P = [[150, 'Orinoco'], [450, 'Amazone'], [750, 'Paraná']]; let s = `<path d="M0 260H900V360H0Z" fill="#b7c58a"/><rect x="430" y="30" width="40" height="30" rx="6" fill="#4a5568"/>`; const X0 = 450 + a * 300;
  for (let i = 0; i < 26; i++) { const w = (t * 14 + toeval(i, 1)) % 1, z = (toeval(i, 2) - .5) * 210; s += drup(450 + (X0 + z - 450) * w, 58 + w * w * 200, 7); } P.forEach(([x, n]) => { const nat = klem(1 - Math.abs(X0 - x) / 260); s += `<ellipse cx="${x}" cy="292" rx="${f(40 + 70 * nat)}" ry="${f(10 + 12 * nat)}" fill="${WATER}" stroke="${INKT}" stroke-width="2"/>` + kop(x, 344, n, 24); });
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .5 ? 'Een sproeier zwaait heen en weer. Elke plek krijgt op een ander moment het meeste water.' : 'De regengordel doet dat in een jaar. Daarom piekt elke rivier in een andere maand.' };
}
/* vergiet: suiker spoelt weg, knikkers blijven */
function vergiet(t) {
  const u = deel(t, .15, .8); let s = `<path d="M280 120H620Q610 230 450 236Q290 230 280 120Z" fill="#dfe5ec" stroke="${INKT}" stroke-width="5"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${350 + i * 50}" cy="${204 + (i % 2) * 10}" r="5" fill="${INKT}"/>`).join('')}`; for (let i = 0; i < 44; i++) if (toeval(i, 5) > u) s += `<rect x="${f(320 + toeval(i, 1) * 250)}" y="${f(128 + toeval(i, 2) * 60)}" width="11" height="11" fill="#fff" stroke="#8b98a6" stroke-width="1.5"/>`; for (let i = 0; i < 7; i++) s += `<circle cx="${350 + i * 33}" cy="${f(176 + (i % 2) * 14 + Math.sin(i) * 5)}" r="13" fill="#d98a5a" stroke="${INKT}" stroke-width="3"/>`;
  s += `<path d="M430 0H470V36H430Z" fill="#8b98a6" stroke="${INKT}" stroke-width="3"/>`; if (t > .12 && t < .88) for (let i = 0; i < 8; i++) { const w = (t * 11 + i / 8) % 1; s += drup(440 + (i % 3) * 10, 40 + w * 90, 7) + drup(350 + i * 28, 240 + w * 90, 7); } s += kop(740, 60, 'water = regen', 24) + kop(740, 170, 'knikkers =', 23) + kop(740, 200, 'aluminium', 23) + kop(150, 300, u > .3 ? 'suiker spoelt weg' : 'suiker', 23);
  return { svg: doek(s), tekst: t < .4 ? 'In een vergiet liggen suiker en knikkers. Je zet de kraan open.' : 'De suiker lost op en spoelt weg. De knikkers blijven. Zo blijft aluminium achter in een tropische bodem.' };
}
/* pizza van twintig stukken */
function pizza(t) {
  const N = [1, 2, 3, 4, 10], K = ['#8a5a3c', '#b08a5a', '#4f8f3d', '#2f6db0', '#5b4aa8'], u = deel(t, .2, .75); let i0 = 0, s = vloer(340); const stuk = (x, y, r, a) => `<path d="M${f(x)} ${f(y)}L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}A${r} ${r} 0 0 1 ${f(x + Math.cos(a + .314) * r)} ${f(y + Math.sin(a + .314) * r)}Z" fill="#f2c25a" stroke="#a8562a" stroke-width="3"/>`;
  N.forEach((n, p) => { const X = 110 + p * 170; s += mens(X, 332, 1.25, K[p]); for (let j = 0; j < n; j++, i0++) { const w = deel(u, i0 / 26, i0 / 26 + .23), a = i0 * .314, x2 = X + 44 + (j % 2) * 34, y2 = 318 - Math.floor(j / 2) * 30; s += stuk(450 + (x2 - 450) * w, 90 + (y2 - 90) * w, 78 - 42 * w, a + (1.3 - a) * w); } }); s += zie(t > .78, kop(790, 70, 'de helft', 26) + kop(110, 150, '1 stuk', 24));
  return { svg: doek(s), tekst: t < .25 ? 'Vijf mensen delen een pizza van twintig stukken, zoals het inkomen in Brazilië.' : t < .78 ? 'Van links naar rechts krijgt iedereen meer.' : 'De rijkste krijgt ruim de helft. De armste krijgt nog geen heel stuk.' };
}
/* ijsverkoper */
function ijs(t) {
  const zon = t < .3 || (t > .56 && t < .7), bei = t > .5, s0 = zon ? '#d5ecfa' : '#b9c4cf', geld = !bei ? (t < .3 ? Math.floor(deel(t, .04, .28) * 9) : Math.max(0, 9 - Math.floor(deel(t, .3, .46) * 9))) : 6; let s = vloer(330) + (zon ? `<circle cx="780" cy="70" r="42" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>` : wolk(760, 70, 1.1, '#6d7a8e') + [...Array(18)].map((_, i) => drup(560 + toeval(i, 1) * 320, 100 + ((t * 9 + toeval(i, 2)) % 1) * 200, 7)).join(''));
  s += `<rect x="300" y="180" width="220" height="130" rx="10" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M280 180L310 110H510L540 180Z" fill="#e0709a" stroke="${INKT}" stroke-width="4"/><circle cx="345" cy="316" r="18" fill="#4a5568"/><circle cx="475" cy="316" r="18" fill="#4a5568"/><path d="M350 270L334 222H366Z" fill="#d9a05a" stroke="${INKT}" stroke-width="3"/><circle cx="350" cy="214" r="20" fill="#f7c6d5" stroke="${INKT}" stroke-width="3"/>` + zie(bei, `<path d="M420 230Q460 184 500 230Z" fill="#1f5f8a" stroke="${INKT}" stroke-width="3"/><path d="M460 230V270q0 12 12 10" stroke="${INKT}" stroke-width="5" fill="none"/>`) + mens(230, 326, 1.4, '#4f8f3d'); for (let i = 0; i < geld; i++) s += munt(60 + (i % 3) * 34, 310 - Math.floor(i / 3) * 30, 15);
  return { svg: doek(s, 360, s0), tekst: t < .3 ? 'Je verkoopt alleen ijs. Schijnt de zon, dan stroomt het geld binnen.' : t < .5 ? 'Dan regent het weken. Je hebt niets anders en je geld raakt op.' : 'Verkoop je ook paraplu’s, dan verdien je bij elk weer. Dat is diversificatie.' };
}
/* citroenen of limonade */
function limonade(t) {
  const cit = (x, y, r = 22) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${r}" ry="${r * .75}" fill="#f2d230" stroke="${INKT}" stroke-width="3"/>`, u = deel(t, .5, .7); let s = `<path d="M450 20V330" stroke="#cbd5e1" stroke-width="4"/>` + vloer(330); const g = deel(t, .08, .4); for (let i = 0; i < 3; i++) s += cit(130 + i * 50 + g * 170, 296 - (i % 2) * 16); s += zie(g > .9, munt(140, 200, 24)) + kop(225, 60, 'zo verkopen', 26) + kop(225, 130, g > .9 ? '1 munt' : '', 26);
  if (u < 1) for (let i = 0; i < 3; i++) s += cit(560 + i * 50, 296 - (i % 2) * 16 - u * 60, 22 * (1 - u) + .1); s += `<g opacity="${f(u)}">${[0, 1, 2].map(i => `<path d="M${540 + i * 90} 230H${600 + i * 90}L${592 + i * 90} 322H${548 + i * 90}Z" fill="#fbeea0" stroke="${INKT}" stroke-width="4"/><path d="M${580 + i * 90} 240L${598 + i * 90} 190" stroke="#c4302b" stroke-width="6"/>`).join('')}</g>` + kop(675, 60, 'eerst bewerken', 26); for (let i = 0; i < 6; i++) if (t > .74 + i * .03) s += munt(560 + i * 46, 130, 20);
  return { svg: doek(s), tekst: t < .48 ? 'Je verkoopt drie citroenen en krijgt één munt.' : 'Maak je er eerst limonade van, dan verdien je meer. Dat heet exportvalorisatie.' };
}
/* draadje uit een trui */
function trui(t) {
  const u = deel(t, .15, .85); let s = `<path d="M300 60L380 40Q450 76 520 40L600 60L700 180L640 220L590 170V330H310V170L260 220L200 180Z" fill="#2f7a3a" stroke="${INKT}" stroke-width="5"/>${[...Array(8)].map((_, i) => `<path d="M318 ${190 + i * 18}H582" stroke="#246030" stroke-width="3" stroke-dasharray="9 6"/>`).join('')}`; const r = u * 92; s += `<path d="M${[...Array(18)].map((_, i) => { const a = i / 18 * 6.283, q = r * (.75 + toeval(i, 3) * .45); return `${f(470 + Math.cos(a) * q * 1.1)} ${f(240 + Math.sin(a) * q * .85)}`; }).join('L')}Z" fill="#e0d27a" stroke="${INKT}" stroke-width="${r > 4 ? 3 : 0}"/>`;
  s += `<path d="M470 240Q${f(600 + u * 60)} ${f(260 - Math.sin(t * 30) * 14)} ${f(620 + u * 190)} 200" stroke="#246030" stroke-width="7" fill="none"/>` + `<g transform="translate(${f(1290 + u * 190 - 640)} 0)">${hand(20, 200, -1)}</g>` + kop(130, 90, 'trui = bos', 25) + kop(770, 60, 'draadje = weg', 25);
  return { svg: doek(s), tekst: t < .3 ? 'Je trekt aan één los draadje.' : 'Het gat wordt groter en groter. Zo begint ontbossing met één weg.' };
}
/* vaas op tafel en een kat */
function vaas(t) {
  const i = t < .36 ? 0 : t < .68 ? 1 : 2, u = [t / .36, (t - .36) / .32, (t - .68) / .32][i], sprong = deel(u, .15, .5), val = deel(u, .5, .8), rand = i !== 1; let s = vloer(330) + `<path d="M260 190H640M290 190V326M610 190V326" stroke="#8a5a2b" stroke-width="14"/>`; const kx = 60 + sprong * (rand ? 470 : 470), ky = 180 - Math.sin(sprong * Math.PI) * 70 + (1 - sprong) * 140, vx = rand ? 610 + val * 90 : 330, vy = rand ? 184 + val * val * 140 : 184, stuk = i === 0 && val > .95, k = i === 2 ? '#4f8f3d' : '#5aa9cf';
  s += stuk ? `<path d="M650 324l20 -26l18 22l14 -30l20 34ZM730 324l10 -18l16 18Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>` : `<g transform="translate(${f(vx)} ${f(vy)}) rotate(${f(rand ? val * 90 : 0)})"><path d="M-22 0Q-34 -40 -12 -58V-76H12V-58Q34 -40 22 0Z" fill="${k}" stroke="${INKT}" stroke-width="4"/></g>`; s += `<g transform="translate(${f(kx)} ${f(ky)})"><path d="M-44 0Q-50 -36 -10 -36H20L22 -58L34 -46H46L58 -58V-30Q56 -16 40 -14V0H30V-10H-28V0Z" fill="#e08a3a" stroke="${INKT}" stroke-width="3"/><path d="M-44 -10Q-76 -20 -66 -50" stroke="#e08a3a" stroke-width="9" fill="none"/></g>`;
  s += kop(450, 40, ['glas op de rand', 'verder van de rand', 'vaas van plastic'][i], 27) + zie(val > .9, kop(790, 200, ['kapot', 'heel', 'heel'][i], 28));
  return { svg: doek(s), tekst: ['Een kat springt op tafel. De glazen vaas staat op de rand en breekt.', 'Zelfde kat, maar de vaas staat verder weg. Dat is minder blootstelling.', 'Zelfde kat en weer op de rand, maar nu van plastic. Dat is minder kwetsbaarheid.'][i] };
}
/* ketting met een zwakke schakel */
function ketting(t) {
  const N = ['kaart', 'alarm', 'oefenen', 'route'], br = deel(t, .5, .62), zak = deel(t, .55, .8) * 70; let s = `<path d="M20 60H120V20H20Z" fill="#8a7466" stroke="${INKT}" stroke-width="4"/>`; N.forEach((n, i) => { const x = 190 + i * 150, y = 90 + i * 14 + (i > 1 ? zak : 0), z = i === 2; s += `<ellipse cx="${x}" cy="${f(y)}" rx="84" ry="30" transform="rotate(${i > 1 ? f(zak / 5) : 6} ${x} ${f(y)})" fill="none" stroke="${z ? '#b3261e' : '#6b7683'}" stroke-width="${z ? 9 : 17}" ${z && br > 0 ? `stroke-dasharray="${f(330 - br * 120)} 400"` : ''}/>` + kop(x, i % 2 ? y - 44 : y + 62, n, 24); });
  const y = 170 + zak * 1.4; s += `<path d="M700 ${f(140 + zak)}L760 ${f(y)}" stroke="#6b7683" stroke-width="9"/><rect x="700" y="${f(y)}" width="140" height="74" rx="8" fill="#d9a583" stroke="${INKT}" stroke-width="4"/>` + kop(770, y + 46, 'dorp', 25);
  return { svg: doek(s), tekst: t < .45 ? 'Drie schakels zijn sterk. Er is een kaart, een alarm en een vluchtroute.' : 'Eén schakel is zwak: niemand heeft geoefend. De hele ketting breekt.' };
}
/* appels met appels */
function appels(t) {
  const A = (x, y, k = '#c4302b') => `<circle cx="${x}" cy="${y}" r="24" fill="${k}" stroke="${INKT}" stroke-width="3"/><path d="M${x} ${y - 22}q2 -14 12 -18" stroke="#6b4a2d" stroke-width="5" fill="none"/>`, G = (x, y) => `<path d="M${x} ${y - 36}Q${x + 14} ${y - 10} ${x + 24} ${y + 6}Q${x + 20} ${y + 26} ${x} ${y + 26}T${x - 24} ${y + 6}Q${x - 14} ${y - 10} ${x} ${y - 36}Z" fill="#a8c43a" stroke="${INKT}" stroke-width="3"/>`, goed = t > .48, h = goed ? 12 * deel(t, .55, .75) : Math.sin(t * 20) * 5; let s = vloer(340) + `<path d="M450 330V80M390 334H510" stroke="#4a5568" stroke-width="12"/><g transform="rotate(${f(-h)} 450 90)"><path d="M210 90H690" stroke="#4a5568" stroke-width="10"/><path d="M210 90V190M690 90V190" stroke="#4a5568" stroke-width="4"/><path d="M120 190H300M600 190H780" stroke="${INKT}" stroke-width="9"/>${A(170, 162) + A(220, 162) + A(268, 162)}${goed ? A(690, 162, '#e08a3a') : G(650, 160) + G(716, 160)}</g>`;
  s += kop(210, 300, 'gebied 1', 24) + kop(700, 300, 'gebied 2', 24) + kop(450, 50, goed ? 'zelfde soort gegeven' : 'appels en peren', 26); return { svg: doek(s), tekst: goed ? 'Zet hetzelfde soort gegeven naast elkaar. Dan pas zie je een echt verschil.' : 'Appels tegen peren wegen zegt niets. Inkomen tegen klimaat vergelijken ook niet.' };
}
export const BEELDSPRAAK = maak('zuid', {
  sleutelgat: [sleutelgat, 9000, 'Kijken door een sleutelgat, en daarna met de deur open'], tapijt: [tapijt, 8000, 'Een tapijt plooit tegen een muur'], spons: [spons, 10000, 'Een natte spons wordt tegen een berg uitgeknepen'], vriesdeur: [vriesdeur, 9000, 'Koude lucht kruipt uit een vriezer over de vloer'],
  badkuip: [badkuip, 11000, 'Een ventilator blaast warm water naar één kant van een bad'], flat: [flat, 10000, 'Een lift langs vijf verdiepingen die steeds kouder zijn'], sproeier: [sproeier, 11000, 'Een sproeier zwaait heen en weer over drie plekken'], vergiet: [vergiet, 9000, 'Water spoelt suiker uit een vergiet, knikkers blijven liggen'],
  pizza: [pizza, 10000, 'Vijf mensen delen een pizza heel ongelijk'], ijs: [ijs, 13000, 'Een ijsverkoper bij zon en regen'], limonade: [limonade, 10000, 'Citroenen verkopen of er eerst limonade van maken'], trui: [trui, 9000, 'Een gat in een trui wordt groter door aan een draadje te trekken'],
  vaas: [vaas, 13000, 'Een kat springt op tafel bij een vaas, in drie situaties'], ketting: [ketting, 9000, 'Een ketting breekt bij de zwakste schakel'], appels: [appels, 9000, 'Een weegschaal met appels en peren, en daarna met alleen appels']
});
