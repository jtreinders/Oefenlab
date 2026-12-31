/* De tien tijdvakken – beelden: de plaat 'Eén plek, tien tijden', tijdbalken, eeuwen, aardlagen, wereldkaart en bronnen. */
import {tx, lijn, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto, regels, BRUIN, GEEL} from '../labbouw.js';
import land from '../land.js';
import {DING, PLAAT, LAGEN} from './dingen.js';
import {FOTO} from './fotos.js';
import {TV, PERIODES, WERELD, BRON, spanne, jaarTekst, eeuwVan, eeuwTekst, tijdvakVan} from './kern.js';

export const ICOON = ['tent', 'tempel', 'ridder', 'stadspoort', 'drukpers', 'regent', 'ballon', 'stoomtrein', 'dubbeldekker', 'televisie'];
const f1 = x => (+x).toFixed(1);
export const ding = (k, x, y, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})">${DING[k].s}</g>`;
const klikbaar = (id, naam, inhoud, aan) => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}">${inhoud}</g>` : inhoud;
const icoon = (n, x, y, b, h) => { const d = DING[ICOON[n - 1]], m = Math.min(b / d.b, h / d.h); return ding(ICOON[n - 1], x, y, +m.toFixed(2)); };

/* Tijdbalk met tien gelijke vakken in twee rijen. kaal: geen namen; grijs: geen kleur van de periode. */
function balk(B) {
  const vak = t => { const i = t.n - 1, x = 5 + 94.5 * (i % 5), y = 26 + 150 * Math.floor(i / 5), aan = B.kies === t.n, uit = B.licht && !B.licht.includes(t.n), d = t.van === null ? `tot 3000|v.Chr.` : t.tot === null ? `vanaf|${t.van}` : t.van < 0 ? '3000 v.Chr.|tot 500' : `${t.van}|tot ${t.tot}`;
    const [d1, d2] = d.split('|');
    return klikbaar(`t${t.n}`, B.kaal ? `Tijdvak ${t.n}, ${spanne(t)}` : `Tijdvak ${t.n}, ${t.naam}`, `<g opacity="${uit ? .35 : 1}"><rect x="${x}" y="${y}" width="91" height="140" rx="8" fill="${B.grijs ? '#eef1f5' : t.kleur}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 5 : 1.8}"/>` + `<circle cx="${x + 16}" cy="${y + 17}" r="12" fill="#fff" stroke="${INKT}" stroke-width="1.6"/>` + tx(x + 16, y + 22.5, t.n, 'middle', 15)
      + (B.kaal ? tx(x + 45.5, y + 72, d1, 'middle', 15) + tx(x + 45.5, y + 91, d2, 'middle', 15) : icoon(t.n, x + 53, y + 66, 58, 54) + naamRegels(t.naam, x + 45.5, y + 84) + tx(x + 45.5, y + 133, t.van === null ? 'tot 3000 v.Chr.' : t.tot === null ? 'vanaf 1950' : t.van < 0 ? '… tot 500' : `${t.van}–${t.tot}`, 'middle', t.n === 1 ? 11.5 : 12.5, ZACHT)) + '</g>', B.klik); };
  return {vast: tx(240, 17, 'De tien tijdvakken', 'middle', 16), boven: TV.map(vak).join(''),
    label: `Tijdbalk met tien vakken. ${TV.map(t => `${t.n}: ${B.kaal ? '' : t.naam + ', '}${spanne(t)}`).join('; ')}.${B.kies ? ` Vak ${B.kies} is gekozen.` : ''}`,
    legenda: B.grijs ? [] : PERIODES.map(p => [p.kleur, p.naam])};
}
const naamRegels = (naam, x, y) => { const w = naam === 'Wereldoorlogen' ? ['Wereld-', 'oorlogen'] : naam === 'Televisie en computer' ? ['Televisie en', 'computer'] : naam.length > 22 && naam[0] === 'B' ? ['Burgers en', 'stoom-', 'machines'] : naam.split(/ (?=en )/).flatMap(q => q.length > 13 ? q.split(/(?<=en) /) : [q]); return w.map((q, i) => tx(x, y + 16 * i, q, 'middle', 13)).join(''); };

/* Eén plek, tien tijden. ruil: [nummer van het ding, ander ding]; kies: naam van het gekozen ding. */
const LUCHT = ['#d8ecf7', '#d8ecf7', '#dfe9f2', '#d8ecf7', '#d8ecf7', '#d8ecf7', '#d8ecf7', '#e3e2df', '#dcdfe2', '#d3eafa'], GRAS = ['#b7cf98', '#bdd39b', '#b2cc93', '#bdd39b', '#bdd39b', '#bdd39b', '#bdd39b', '#b9c79e', '#b4bf9d', '#bdd9a0'];
function plek(B) {
  const i = B.n - 1, rij = PLAAT[i].map((q, j) => B.ruil?.[0] === j ? [B.ruil[1], q[1], q[2]] : q), t = TV[i];
  const achter = `<rect width="480" height="330" fill="${LUCHT[i]}"/><path d="M0 128Q90 96 190 124T480 112V330H0Z" fill="${GRAS[i]}"/><path d="M0 128Q90 96 190 124T480 112" fill="none" stroke="#7f9a66" stroke-width="1.5"/>`
    + `<path d="M0 196Q120 176 240 194T480 184V240Q360 252 240 240T0 244Z" fill="#a8cfe6" stroke="#5f93b5" stroke-width="1.6"/><path d="M30 214h26M130 206h22M350 206h26M420 224h22M60 232h20" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`
    + [[150, 126], [308, 128], [462, 130]].map(([x, y]) => `<path d="M${x} ${y + 22}V${y + 6}" stroke="#7a5a35" stroke-width="4"/><circle cx="${x}" cy="${y}" r="12" fill="#7ba463" stroke="#4f7440" stroke-width="1.4"/>`).join('');
  const D = rij.map(([k, x, y]) => { const d = DING[k], aan = B.kies === k; return klikbaar(k, d.naam, `<rect x="${f1(x - d.b / 2 - 3)}" y="${y - d.h - 3}" width="${d.b + 6}" height="${d.h + 6}" rx="8" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .55 : 0}" stroke="${aan ? BRUIN : 'none'}" stroke-width="3"/>` + ding(k, x, y), B.klik); }).join('');
  return {vast: achter, boven: D + `<g pointer-events="none"><rect x="6" y="6" width="${B.kort ? 34 : 232}" height="${B.kort ? 30 : 46}" rx="8" fill="#fff" stroke="${INKT}" stroke-width="1.8"/>` + (B.kort ? tx(23, 27, t.n, 'middle', 17) : tx(16, 25, `${t.n}. ${t.naam}`, 'start', 15) + tx(16, 44, spanne(t), 'start', 13, ZACHT)) + '</g>',
    label: `Een plek bij een rivier in de tijd van ${t.naam}. Je ziet: ${rij.map(([k]) => DING[k].naam).join(', ')}.${B.kies ? ` Gekozen: ${DING[B.kies].naam}.` : ''}`};
}

/* Honderd jaar per blok: hoeveel hele eeuwen zijn er voorbij? Vóór Christus tel je van rechts naar links. */
function eeuw(B) {
  const j = B.jaar, voor = j < 0, e = B.eeuw || Math.abs(eeuwVan(j)), N = voor && e > 21 ? 28 : 21, rest = B.eeuw ? 1 : (Math.abs(j) - 1) % 100 / 100 + .01;
  const blok = i => { const k = i % 7, x = 10 + 66 * (voor ? 6 - k : k), y = 74 + 58 * Math.floor(i / 7), vol = i < e - 1 ? 1 : i === e - 1 ? rest : 0, b = 60 * vol, laat = !B.geheim;
    return `<rect x="${x}" y="${y}" width="60" height="44" rx="5" fill="#fff" stroke="${INKT}" stroke-width="1.6"/>` + (B.eeuw && B.geheim ? '' : `<rect x="${f1(voor ? x + 60 - b : x)}" y="${y}" width="${f1(b)}" height="44" rx="5" fill="${i === e - 1 ? '#e3b697' : '#d9dee6'}" stroke="${INKT}" stroke-width="1.6"/>`) + (i === e - 1 && laat ? `<rect x="${x}" y="${y}" width="60" height="44" rx="5" fill="none" stroke="${BRUIN}" stroke-width="4"/>` : '') + (laat || i === 0 ? tx(x + 30, y + 27, `${i + 1}e`, 'middle', 15) : ''); };
  return {vast: tx(240, 30, B.eeuw ? `${e}e eeuw` : jaarTekst(j), 'middle', 24) + tx(240, 56, voor ? 'Elk blok is honderd jaar. Tel van rechts naar links.' : 'Elk blok is honderd jaar. Tel van links naar rechts.', 'middle', 14, ZACHT) + Array.from({length: N}, (_, i) => blok(i)).join('') + (N === 21 ? regels(240, 282, B.geheim ? (B.eeuw ? '?' : 'Hoeveel blokken zijn vol? In welk blok zit je nu?') : B.eeuw ? `Van ${(e - 1) * 100 + 1} tot en met ${e * 100}` : `${e - 1} hele eeuwen voorbij, je zit in de ${eeuwTekst(j)}`, 50, 'middle', 16) : ''),
    label: `Blokken van honderd jaar. ${B.geheim ? 'De vraag is in welk blok je zit.' : B.eeuw ? `De ${e}e eeuw is het ${e}e blok.` : `Bij ${jaarTekst(j)} zijn er ${e - 1} blokken vol. Je zit in blok ${e}: de ${eeuwTekst(j)}.`}`};
}

/* Boven tien gelijke vakken, onder dezelfde tijdvakken op schaal, met een aanwijzer. */
const S0 = -3500, S1 = 2030; export const SX = j => 14 + 452 * (Math.max(S0, Math.min(S1, j)) - S0) / (S1 - S0); export const SJ = x => { const j = Math.round(S0 + (S1 - S0) * (x - 14) / 452); return Math.max(S0, Math.min(2027, j)) || 1; };
function schaal(B) {
  const j = B.jaar, nu = tijdvakVan(j), x = SX(j), W = 45.2;
  const vak = TV.map((t, i) => { const a = SX(t.van ?? S0), b = SX(t.tot ?? S1), q = 14 + W * i, aan = t === nu; return `<path d="M${q} 92L${f1(a)} 176H${f1(b)}L${q + W} 92Z" fill="${t.kleur}" opacity="${aan ? .9 : .3}" stroke="${ZACHT}" stroke-width=".8"/><rect x="${q}" y="40" width="${W}" height="52" fill="${t.kleur}" stroke="${INKT}" stroke-width="${aan ? 3 : 1.4}"/>` + tx(q + W / 2, 57, t.n, 'middle', 14) + icoon(t.n, q + W / 2, 88, 36, 26) + `<rect x="${f1(a)}" y="176" width="${f1(b - a)}" height="44" fill="${t.kleur}" stroke="${INKT}" stroke-width="1.4"/>`; }).join('');
  const as = [-3000, -2000, -1000, 1, 1000, 2000].map(q => lijn([[SX(q), 220], [SX(q), 229]], INKT, 1.6) + tx(SX(q), 246, q < 0 ? `${-q / 1000}000` : q, 'middle', 13)).join('') + tx(SX(-1900), 266, 'vóór Christus', 'middle', 13, ZACHT) + tx(SX(1000), 266, 'na Christus', 'middle', 13, ZACHT);
  return {vast: tx(240, 24, 'Even brede vakken', 'middle', 14) + vak + as + tx(8, 203, '←', 'start', 16) + tx(240, 292, 'De echte lengte', 'middle', 14),
    boven: `<g ${B.sleep ? 'data-sleep="jaar"' : ''}><rect x="${f1(x - 24)}" y="150" width="48" height="108" fill="#fff" fill-opacity="0"/><path d="M${f1(x)} 166V230" stroke="${BRUIN}" stroke-width="4"/><circle cx="${f1(x)}" cy="${166}" r="11" fill="${BRUIN}" stroke="#fff" stroke-width="2.5"/></g>` + `<g pointer-events="none">${tx(Math.max(60, Math.min(420, x)), 318, B.geheim ? '' : `${jaarTekst(j)}: ${eeuwTekst(j)}`, 'middle', 17, BRUIN)}</g>`,
    label: `Tijdbalk op schaal van 3500 voor Christus tot nu. De aanwijzer staat op ${jaarTekst(j)}, in tijdvak ${nu.n}: ${nu.naam}. De eerste twee tijdvakken zijn het langst, de laatste twee het kortst.`, legenda: PERIODES.map(p => [p.kleur, p.naam])};
}

/* Afstand tussen twee jaren, met een breuklijn bij het begin van de jaartelling. */
function afstand(B) {
  const m = Math.max(600, -B.a + 100), X = j => 30 + 420 * (j + m) / (m + 600), a = X(B.a), b = X(B.b);
  return {vast: lijn([[20, 180], [460, 180]], INKT, 3) + lijn([[X(0), 140], [X(0), 212]], BRUIN, 2.5, 'stroke-dasharray="6 5"') + tx(X(0), 232, 'begin jaartelling', 'middle', 13, ZACHT) + tx((20 + X(0)) / 2, 262, 'vóór Christus', 'middle', 14, ZACHT) + tx((460 + X(0)) / 2, 262, 'na Christus', 'middle', 14, ZACHT)
      + [[a, B.a, 92], [b, B.b, 122]].map(([x, j, y]) => lijn([[x, y + 6], [x, 180]], INKT, 1.8) + `<circle cx="${f1(x)}" cy="180" r="7" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(Math.max(60, Math.min(420, x)), y, jaarTekst(j), 'middle', 17)).join('') + `<path d="M${f1(a)} 194V202H${f1(b)}V194" fill="none" stroke="${BRUIN}" stroke-width="3"/>` + tx(240, 306, B.geheim ? 'Hoeveel jaar is dit?' : B.b > 0 ? 'Tel de twee stukken op en trek er 1 af: er was geen jaar 0.' : 'Trek de twee getallen van elkaar af.', 'middle', 15),
    label: `Tijdlijn met ${jaarTekst(B.a)} en ${jaarTekst(B.b)}. ${B.b > 0 ? 'Het begin van de jaartelling ligt ertussen.' : 'Allebei liggen ze vóór het begin van de jaartelling.'}`};
}

/* Graven: n lagen zijn open. */
const GROND = ['#8a6a48', '#9c7a55', '#7d5f44', '#a98a63', '#8f7355', '#b89b74'];
export const LY = i => 62 + 44 * i;
function graaf(B) {
  const n = B.n ?? 0, D = LAGEN.map(([tv, naam, , s], i) => { const y = LY(i), open = i < n, x = [150, 320, 190, 350, 140, 300][i];
    return klikbaar(`laag${i}`, open ? naam : `laag ${i + 1}, nog dicht`, `<rect x="0" y="${y}" width="480" height="44" fill="${GROND[i]}" stroke="#5a432c" stroke-width="1.4"/>` + (open ? `<rect x="60" y="${y + 1}" width="370" height="42" fill="#f3e7d2"/>` + (B.kies === i ? `<rect x="${x - 34}" y="${y + 2}" width="68" height="40" rx="7" fill="${GEEL}" stroke="${BRUIN}" stroke-width="2.5"/>` : '') + `<g transform="translate(${x} ${y + 38})">${s}</g>` : rijStip(i, y)) + tx(28, y + 29, i + 1, 'middle', 15), B.klik); }).join('');
  return {vast: `<rect width="480" height="62" fill="#d8ecf7"/><path d="M0 62V52H480V62Z" fill="#8fb56c"/>`, boven: D + `<g pointer-events="none"><path d="M430 14L446 44M424 17l12 -6" stroke="#a8733f" stroke-width="4" stroke-linecap="round"/><path d="M440 40l12 -7q8 12 4 22q-12 -2 -16 -15z" fill="#8b95a5" stroke="#16233b" stroke-width="1.8"/>` + tx(20, 30, n ? `${n} van de 6 lagen open` : 'Alle lagen zijn nog dicht', 'start', 15) + '</g>',
    label: `Zes lagen grond onder elkaar. ${n ? `Open zijn: ${LAGEN.slice(0, n).map((l, i) => `laag ${i + 1} met ${l[1]}`).join(', ')}.` : 'Alle lagen zijn nog dicht.'} De onderste laag is het oudst.`};
}
const rijStip = (i, y) => Array.from({length: 9}, (_, k) => `<circle cx="${70 + 44 * k + 9 * (i % 3)}" cy="${y + 14 + 15 * ((k + i) % 2)}" r="2.6" fill="#5a432c" opacity=".55"/>`).join('');

/* Wereldkaart met wat er tegelijk ergens anders gebeurde. */
const WX = l => 8 + 464 * (l + 170) / 355, WY = b => 292 - 236 * (b + 52) / 128;
const KAART = land.flat().filter(q => q.some(p => p[1] > -52)).map(q => 'M' + q.map(([l, b]) => `${f1(WX(l))} ${f1(WY(Math.max(-58, Math.min(80, b))))}`).join('L') + 'Z').join('');
function wereld(B) {
  const P = WERELD.map((w, i) => [w, i]).filter(([w]) => w[0] === B.n), t = TV[B.n - 1];
  return {vast: `<rect width="480" height="330" fill="#dcebf0"/><svg x="0" y="44" width="480" height="286" viewBox="0 44 480 286"><path d="${KAART}" fill="#f6f1e5" stroke="#a9987d" stroke-width=".8"/></svg><rect width="480" height="42" fill="#fff"/>` + tx(240, 28, `${t.n}. ${t.naam}`, 'middle', 17) + `<circle cx="${f1(WX(5))}" cy="${f1(WY(52))}" r="5" fill="#2f6db0" stroke="#fff" stroke-width="1.5"/>` + tx(WX(5), WY(52) - 11, 'hier', 'middle', 13, '#2f6db0'),
    boven: P.map(([w, i]) => { const x = WX(w[2]), y = WY(w[3]), aan = B.kies === i; return klikbaar(`w${i}`, `${w[1]}, ${w[4]}`, `<circle cx="${f1(x)}" cy="${f1(y)}" r="26" fill="#fff" fill-opacity="0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${aan ? 13 : 10}" fill="${aan ? BRUIN : GEEL}" stroke="${INKT}" stroke-width="2.2"/>` + tx(Math.max(56, Math.min(424, x)), y + 30, w[1], 'middle', 14), B.klik); }).join(''),
    label: `Wereldkaart bij het tijdvak ${t.naam}, met punten bij ${P.map(([w]) => `${w[1]} (${w[4]})`).join(' en ')}.`};
}

/* Zelf de tijdbalk bouwen: tien plekken boven, tien kaartjes onder. leg: per plek het tijdvak of 0; stapel: volgorde van de kaartjes. */
export const SLOT = i => [5 + 94.5 * (i % 5), 24 + 72 * Math.floor(i / 5)], KAARTJE = i => [5 + 94.5 * (i % 5), 186 + 72 * Math.floor(i / 5)];
function bouw(B) {
  const kaart = (t, x, y, aan, los) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect width="91" height="66" rx="8" fill="${los ? '#fff' : t.kleur}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 4.5 : 1.8}"/>${icoon(t.n, 45, 31, 50, 26)}${(q => q.map((w, i) => tx(45.5, 45 + 15 * i, w, 'middle', 12.5)).join(''))(kort(t.naam))}</g>`;
  const slots = B.leg.map((n, i) => { const [x, y] = SLOT(i); return n ? kaart(TV[n - 1], x, y, false, false) : klikbaar(`plek${i + 1}`, `Plek ${i + 1}, leeg`, `<rect x="${x}" y="${y}" width="91" height="66" rx="8" fill="#eef1f5" stroke="${ZACHT}" stroke-width="1.8" stroke-dasharray="6 5"/>` + tx(x + 45.5, y + 41, i + 1, 'middle', 20, ZACHT), true); }).join('');
  const los = B.stapel.map((n, i) => { if (B.leg[n - 1]) return ''; const [x, y] = B.sleep?.n === n ? [B.sleep.x - 45, B.sleep.y - 33] : KAARTJE(i); return [B.sleep?.n === n, `<g data-sleep="k${n}" data-klik="k${n}" role="button" tabindex="0" aria-pressed="${B.kies === n}" aria-label="${TV[n - 1].naam}">${kaart(TV[n - 1], x, y, B.kies === n, true)}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  const klaar = B.leg.every(Boolean);
  return {vast: tx(8, 17, 'vroeger', 'start', 13, ZACHT) + tx(472, 17, 'later', 'end', 13, ZACHT) + (klaar ? tx(240, 230, '✓ De tijdbalk is klaar!', 'middle', 22, '#17703f') : tx(240, 179, 'Leg de kaartjes op hun plek', 'middle', 14, ZACHT)), boven: slots + los,
    label: `Tien genummerde plekken. ${klaar ? 'Alle tijdvakken liggen goed.' : `Er liggen ${B.leg.filter(Boolean).length} kaartjes goed.`}`};
}
const kort = naam => naam === 'Wereldoorlogen' ? ['Wereld-', 'oorlogen'] : naam === 'Televisie en computer' ? ['Televisie', 'en computer'] : naam.length > 22 && naam[0] === 'B' ? ['Burgers en', 'stoommachines'] : [naam.split(' ')[0], naam.split(' ').slice(1).join(' ')];

function bron(B) { const F = FOTO[B.f], n = BRON.find(b => b[0] === B.f)?.[1]; return foto(B.geheim ? {...F, bron: 'Uit welke tijd komt dit?'} : {...F, bron: n && B.tv ? `Tijdvak ${n}. ${F.bron}` : F.bron}); }

const SCENE = {balk, plek, eeuw, schaal, afstand, graaf, wereld, bouw, foto: bron};
export const teken = (B, niv) => SCENE[B.scene](B, niv);
