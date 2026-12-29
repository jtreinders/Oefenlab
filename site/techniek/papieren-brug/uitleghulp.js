/* Papieren brug – teksten en animaties bij de hulpknoppen in Uitleg (LABSTIJL.md §7a). */
import {INKT, ROOD, GOED, FOUT, tekst, lijn, vlak, rond, pad, pijl, maak, schijn, f} from '../onderbouw/teken.js';
import {DRUK, TREK, PAP} from './beeld.js';
/* een balkje dat doorbuigt: u = hoeveel, met streepjes die boven naar elkaar toe gaan en onder uit elkaar */
function gum(x, y, b, h, u, n = 9) {
  const P = (q, v) => { const a = (q - .5) * 1.1 * u, R = u > .01 ? b / (1.1 * u) : 1e6, r = R - (v - .5) * -h; return u > .01 ? [x + b / 2 + (r) * Math.sin(a), y + h / 2 + R * 0 + (r * Math.cos(a) - R)] : [x + q * b, y + v * h]; };
  const rand = [...Array.from({length: 21}, (_, i) => P(i / 20, 0)), ...Array.from({length: 21}, (_, i) => P(1 - i / 20, 1))];
  return pad(rand, INKT, 2.5, '#f2b8c6', true) + Array.from({length: n}, (_, i) => { const a = P((i + .5) / n, 0), c = P((i + .5) / n, 1); return lijn(...a, ...c, '#7a2f45', 2.5); }).join('');
}
export const ANIMATIES = {
  'pb-taart': maak('Iemand bakt een taart, proeft, past het recept aan en bakt opnieuw.', 9000, ['Je bakt een taart volgens een plan.', 'Je proeft. Hij is te droog.', 'Je verandert één ding: meer melk.', 'Je bakt opnieuw en proeft weer. Beter!'], k => {
    const goed = k(3), kl = goed > .5 ? '#f7d9ea' : '#e7cfa5'; let s = `<path d="M100 96V140A80 22 0 0 0 260 140V96" fill="${kl}" stroke="${INKT}" stroke-width="3"/><ellipse cx="180" cy="96" rx="80" ry="22" fill="${goed > .5 ? '#fff' : '#f1e2c4'}" stroke="${INKT}" stroke-width="3"/>`;
    s += schijn(k(1) * (1 - goed), pad([[140, 116], [150, 130], [144, 142]], '#8a6a3c', 2.5) + pad([[210, 116], [202, 128], [212, 140]], '#8a6a3c', 2.5) + tekst(180, 190, 'te droog', {b: 1, k: FOUT, s: 17}));
    s += schijn(k(2) * (1 - goed), `<path d="M276 30h34v12l6 10v44h-46V52l6 -10z" fill="#eaf3fb" stroke="${INKT}" stroke-width="2.5"/>` + tekst(293, 78, 'melk', {s: 14}));
    return s + schijn(goed, tekst(180, 190, '✓ beter', {b: 1, k: GOED, s: 17})); }),
  'pb-lat': maak('Een lat ligt op een hoogte. Je ziet meteen of een sprong gelukt is.', 9000, ['“Spring hoog!” Wanneer is dat gelukt?', 'Leg een lat neer op 80 centimeter.', 'Nu kan iedereen het controleren.', 'Zo werkt een eis met een getal ook.'], (k) => {
    const y = 104, hop = k(2), bx = 80 + 200 * hop, by = 158 - Math.sin(hop * Math.PI) * 100; let s = lijn(20, 176, 340, 176, INKT, 3) + schijn(1 - k(1), tekst(180, 60, 'hoog?', {b: 1, s: 24, k: FOUT}));
    s += schijn(k(1), lijn(145, 176, 145, 60, INKT, 4) + lijn(215, 176, 215, 60, INKT, 4) + lijn(141, y, 219, y, FOUT, 6) + tekst(230, y + 5, '80 cm', {a: 'start', b: 1}));
    return s + rond(bx, by, 15, '#f4b03c', 2.5) + schijn(k(3), tekst(180, 40, '✓ gelukt', {b: 1, k: GOED, s: 18})); }),
  'pb-gum': maak('Een gum met streepjes wordt gebogen. Boven komen de streepjes dichter bij elkaar, onder verder uit elkaar.', 9000, ['Zet streepjes op een gum.', 'Buig de gum door.', 'Boven kruipen de streepjes naar elkaar toe: druk.', 'Onder gaan ze uit elkaar: trek.'], k => gum(90, 70, 180, 56, k(1))
    + schijn(k(2), pijl(60, 38, 112, 38, DRUK, 6) + pijl(300, 38, 248, 38, DRUK, 6) + tekst(180, 44, 'druk', {b: 1, k: '#9c3f24', s: 17})) + schijn(k(3), pijl(150, 182, 98, 182, TREK, 6) + pijl(210, 182, 262, 182, TREK, 6) + tekst(180, 188, 'trek', {b: 1, k: '#23567f', s: 17}))),
  'pb-strook': maak('Duw een strook papier in de lengte in elkaar: hij klapt opzij. Trek je eraan, dan blijft hij recht.', 9000, ['Zet een strook papier rechtop.', 'Duw er zacht op. Hij klapt meteen opzij: knikken.', 'Maak de strook korter. Nu knikt hij minder snel.', 'Trek aan een strook: die blijft gewoon recht.'], k => {
    const st = (x, h, u, kl = INKT) => pad(Array.from({length: 17}, (_, i) => [x + Math.sin(i / 16 * Math.PI) * u * 34, 170 - (h - u * 16) * i / 16]), kl, 6); const u = k(1);
    let s = lijn(30, 173, 330, 173, INKT, 3) + st(80, 110, u) + schijn(u, pijl(80, 30, 80, 66, DRUK, 6) + tekst(80, 196, 'lang', {s: 14}));
    s += schijn(k(2), st(180, 50, .12) + pijl(180, 72, 180, 112, DRUK, 6) + tekst(180, 196, 'kort', {s: 14}));
    return s + schijn(k(3), pad([[285, 150], [285, 62]], INKT, 6) + pijl(285, 58, 285, 22, TREK, 6) + tekst(285, 196, 'trekken', {s: 14})); }),
  'pb-liniaal': maak('Een liniaal die plat ligt buigt ver door. Op zijn kant buigt dezelfde liniaal bijna niet.', 9000, ['Leg een liniaal plat over twee boeken.', 'Druk in het midden. Hij buigt ver door.', 'Zet dezelfde liniaal op zijn kant.', 'Druk weer. Nu buigt hij bijna niet: hij is hoger.'], k => {
    const o = k(2), h = 7 + 27 * o, u = k(1) * (1 - o) * 40 + k(3) * 2; const Y = q => 110 + (1 - q * q) * u, Q = Array.from({length: 17}, (_, i) => -1 + i / 8);
    const s = vlak(28, 111, 52, 66, '#cbb893') + vlak(280, 111, 52, 66, '#cbb893') + lijn(16, 178, 344, 178, INKT, 3) + pad([...Q.map(q => [180 + q * 112, Y(q) - h]), ...Q.map(q => [180 - q * 112, Y(-q)])], INKT, 2.5, '#f4d68a', true) + Array.from({length: 13}, (_, i) => { const q = -.9 + i * .15; return lijn(180 + q * 112, Y(q) - h, 180 + q * 112, Y(q) - h + 5, INKT, 1.5); }).join('');
    const druk = Math.max(k(1) * (1 - o), k(3)); return s + schijn(druk, pijl(180, 110 + u - h - 48, 180, 110 + u - h - 4, DRUK, 7)) + tekst(180, 202, o > .5 ? 'op zijn kant' : 'plat', {b: 1}); }),
  'pb-race': maak('Twee hardlopers. De ene rent met een zware rugzak. Zo weet je niet wie het snelst is.', 9000, ['Wie rent er sneller?', 'De ene loopt met een zware rugzak.', 'Dat is niet eerlijk. Je weet nog niets.', 'Geef beide dezelfde rugzak. Nu kun je vergelijken.'], (k, p) => {
    const pop = (x, y, kl, zak) => rond(x, y - 52, 11, '#f3cfb0', 2.5) + lijn(x, y - 41, x, y - 18, kl, 9) + lijn(x, y - 18, x - 11, y, INKT, 4) + lijn(x, y - 18, x + 12, y - 2, INKT, 4) + schijn(zak, vlak(x - 26, y - 44, 19, 26, '#8a5a00', 2)); const a = p / 3;
    return lijn(20, 92, 340, 92, '#c9d3e0', 3) + lijn(20, 182, 340, 182, '#c9d3e0', 3) + lijn(312, 24, 312, 182, INKT, 3, ' stroke-dasharray="7 6"') + pop(60 + 200 * a, 90, '#3f7fb8', k(3)) + pop(60 + (110 + 90 * k(3)) * a, 180, '#d9694a', k(1)) + tekst(180, 205, k(3) > .5 ? 'eerlijk' : k(2) > .5 ? 'niet eerlijk' : '', {b: 1, k: k(3) > .5 ? GOED : FOUT}); }),
  'pb-ketting': maak('Je trekt aan een ketting. De dunne schakel breekt. Alleen een nieuwe schakel op die plek helpt.', 9000, ['Trek aan een ketting met één dunne schakel.', 'De dunne schakel breekt het eerst.', 'Een dikkere schakel op een andere plek helpt niet.', 'Vervang de zwakke schakel. Nu houdt hij meer.'], k => {
    const r = k(1) * (1 - k(3)) * 16, S = (x, i) => { const zw = i === 3, d = zw ? 3 + 5 * k(3) : i === 1 ? 8 + 5 * k(2) : 8; return `<rect x="${f(x - 27)}" y="${i % 2 ? 88 : 82}" width="54" height="${i % 2 ? 22 : 34}" rx="${i % 2 ? 11 : 17}" fill="none" stroke="${zw ? (k(3) > .5 ? GOED : FOUT) : '#64748b'}" stroke-width="${f(d)}"${zw && r > 4 ? ' stroke-dasharray="34 14"' : ''}/>`; };
    return Array.from({length: 7}, (_, i) => S(54 + i * 42 + (i < 3 ? -r : i > 3 ? r : 0), i)).join('') + pijl(24 - r * .5 + 4, 150, 4, 150, TREK, 5) + pijl(330, 150, 356, 150, TREK, 5) + tekst(180, 156, 'trekken', {s: 14}) + tekst(180, 50, k(3) > .5 ? 'zwakke plek vervangen' : k(1) > .5 ? 'hier gaat het mis' : 'zwakke schakel', {b: 1, k: k(3) > .5 ? GOED : FOUT}); })
};
if (typeof window !== 'undefined' && window.UitlegHulp) Object.assign(window.UitlegHulp.animaties, ANIMATIES);
const A = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  cyclus: {snap: `<p>Je kent dit van koken. Je maakt iets, proeft het, verandert iets en probeert het <b>opnieuw</b>.</p>${A('pb-taart')}<p>Een eerste brug die bezwijkt is dus niet mislukt. Je weet nu wat er beter moet.</p>`},
  eisen: {snap: `<p>Zeg niet “spring hoog”. Leg een <b>lat</b> neer. Dan ziet iedereen of het gelukt is. Spreek vooraf af welke afstand de brug moet overspannen en hoeveel gewicht ze moet dragen.</p>${A('pb-lat')}<p>Een getal in een eis is zo’n lat.</p>`},
  krachten: {snap: `<p>Pak een <b>gum</b> en zet er streepjes op. Buig hem door en kijk naar de streepjes. Aan de buitenbocht gaan ze uit elkaar en aan de binnenbocht komen ze dichter bij elkaar.</p>${A('pb-gum')}`, meer: `<p>Waarom gaat het bij papier altijd boven mis? Een dunne strook kan goed tegen <b>trekken</b>. Duw je hem in elkaar, dan klapt hij opzij. Een korte of ronde wand klapt minder snel.</p>${A('pb-strook')}`},
  profiel: { voorkennis: [{ naar: '../technisch-tekenen/index.html', tekst: 'Technisch tekenen', waarom: 'Daar zie je hoe je een doorsnede tekent.' }],snap: `<p>Leg een <b>liniaal</b> plat over twee boeken en druk erop. Zet hem daarna op zijn kant.</p>${A('pb-liniaal')}<p>Het is dezelfde liniaal. Alleen de hoogte is anders.</p>`, voorkennis: [{stap: 'krachten', tekst: 'Boven druk, onder trek', waarom: 'Daar zie je waarom de bovenkant wegknikt.'}]},
  testen: { voorkennis: [{ naar: '../../natuurkunde/onderzoeken/index.html', tekst: 'Onderzoeken', waarom: 'Daar oefen je met eerlijk vergelijken.' }],snap: `<p>Denk aan een <b>hardloopwedstrijd</b>. Draagt één loper een zware rugzak, dan weet je niet wie het snelst is. Houd bij beide bruggen de afstand tussen de steunpunten en de plaats van de last gelijk.</p>${A('pb-race')}`, meer: '<p>Kijk ook hoe ver je drie metingen uit elkaar liggen. Is brug A gemiddeld 190 en brug B gemiddeld 200 gram, maar schommelen ze allebei 30 gram? Dan kun je nog niet zeggen dat B beter is. Je hebt dan meer metingen nodig.</p>'},
  verbeteren: {snap: `<p>Een ketting breekt bij de <b>zwakste schakel</b>. De andere schakels dikker maken helpt niet. Bekijk waar je brug het eerst vervormt en verander bij de volgende proef alleen dat deel.</p>${A('pb-ketting')}`},
  vervolg: [
    { naar: 'practicum.html', tekst: 'Practicumblad: bouw je eigen brug', waarom: 'Daarmee werk je op papier en test je echt.' },
    { naar: '../../natuurkunde/constructielab/index.html', tekst: 'Bruggen en constructies', waarom: 'Daar zie je de krachten in een echte brug. Dit gaat verder dan de onderbouw.' }
  ]
};
