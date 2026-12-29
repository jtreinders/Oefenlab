/* Animaties bij de hulpknoppen van de verdieping van Lassen, plus twee bij de stappen 'boogsoorten' en 'warmtezone' in index.html.
   Alleen het rekenen en tekenen. Getest in bronnen/tests/laslab-verdieping.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, op, schijn, draai, zet, pad, plek, stroom, golf, strooi, vink, kruis } from '../mechanismenlab/animatiedelen.js';

const STAAL = '#b8c4d0', PLAAT = '#9aa9b8', ZAND = '#e3c58f';
const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const bij = (p, t, o = {}) => tekst(180, 200, t[Math.min(t.length - 1, Math.round(p))], { b: 1, ...o });
const kleur = (p, l) => l[Math.min(l.length - 1, Math.round(p))];

export const druppels = maak({
  duur: 18000, hoogte: 210, naam: 'Een lasdraad van dichtbij. Eerst raakt de draad het smeltbad en smelt door. Daarna vliegen kleine druppels los van de draad naar beneden.',
  teksten: ['Kortsluitboog: de draad komt steeds dichter bij het smeltbad.', 'De draad raakt het bad. Er loopt ineens heel veel stroom door.', 'Het dunne stukje wordt gloeiend heet en smelt door. Dat is één knetter.', 'Sproeiboog: de draad raakt het bad niet meer. Er vliegen fijne druppels af. Dat sist.'],
  teken(p, k) {
    const raak = k(1), los = k(2), sp = k(3), punt = 96 + 48 * raak - 58 * los - 6 * sp;
    let s = vlak(20, 146, 320, 34, STAAL) + `<path d="M108 146Q180 ${f1(152)} 252 146Q236 172 180 174Q124 172 108 146Z" fill="${HEET}" stroke="${INKT}" stroke-width="2"/>` + vlak(168, 6, 24, 44, '#c9824f') + vlak(173, 4, 14, Math.max(20, punt - 4), '#d9b27c');
    if (raak > .9 && los < .5) s += `<path d="M172 128Q178 138 164 150H196Q182 138 188 128Z" fill="${TWEE}" stroke="${FOUT}" stroke-width="3"/>`;
    if (raak < .5 || los > .5) s += `<path d="M176 ${f1(punt + 2)}L${f1(160 - 14 * sp)} 146H${f1(200 + 14 * sp)}L184 ${f1(punt + 2)}Z" fill="#fdeabf" stroke="${TWEE}" stroke-width="2"/>`;
    s += schijn(sp, rij(5, i => { const u = ((p * 2.4 + i / 5) % 1 + 1) % 1; return rond(180 + 5 * Math.sin(i * 2), punt + 8 + (140 - punt) * u, 5, HEET); }));
    return s + tekst(286, 36, kleur(p, ['kortsluitboog', 'raak!', 'knetter', 'sproeiboog']), { b: 1, k: kleur(p, [INKT, FOUT, FOUT, GOED]) }) + tekst(180, 203, 'smeltbad', { b: 1 });
  }
});

export const warmtezone = maak({
  duur: 16000, hoogte: 206, naam: 'Een koekenpan met een ei. Het ei stolt in het midden. De pan eromheen wordt ook heet. Daarna de las met een strook ernaast.',
  teksten: ['Je breekt een ei in een koude pan.', 'Het ei verandert. De pan eromheen wordt ook heet, maar smelt niet.', 'Zo is het ook bij een las: het midden is gesmolten geweest.', 'Ernaast ligt een strook die alleen heet werd. Van binnen is die wel veranderd.'],
  teken(p, k) {
    const h = k(1), las = k(2), z = k(3);
    let s = schijn(1 - las, `<ellipse cx="160" cy="96" rx="120" ry="62" fill="#64748b" stroke="${INKT}" stroke-width="4"/>` + vlak(272, 88, 80, 16, '#374151', 6) + schijn(h, `<ellipse cx="160" cy="96" rx="100" ry="50" fill="${HEET}" opacity=".45"/>`) + `<ellipse cx="160" cy="96" rx="${f1(56 + 10 * h)}" ry="30" fill="${h > .5 ? '#fff' : '#eef2f7'}" stroke="${INKT}" stroke-width="2"/>` + rond(160, 92, 15, TWEE));
    s += schijn(las, vlak(20, 60, 320, 84, STAAL) + schijn(z, `<path d="M102 60H258Q236 132 180 140Q124 132 102 60Z" fill="${ZAND}" stroke="${DONKER}" stroke-width="2"/>`) + `<path d="M126 60Q180 44 234 60Q216 116 180 122Q144 116 126 60Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>` + tekst(180, 92, 'las', { b: 1, k: '#fff' }) + (z > .5 ? lijn(262, 110, 230, 100, INKT, 2) + tekst(300, 126, 'alleen heet', { b: 1 }) : ''));
    return s + bij(p, ['koud', 'alles heet, niets smolt', 'gesmolten en gestold', 'warmte-beïnvloede zone']);
  }
});

export const sleutelgat = maak({
  duur: 16000, hoogte: 206, naam: 'Een brede waterstraal maakt een ondiepe kuil in zand. Een smalle, harde straal maakt een diep, smal gat.',
  teksten: ['Spuit met een brede straal op zand. Je krijgt een ondiepe kuil.', 'Maak de straal smal. Hetzelfde water duwt nu op een klein plekje.', 'De straal houdt een diep, smal gat open.', 'Zo houdt damp van het metaal bij een laser een diep gat open. Het licht komt dan veel dieper.'],
  teken(p, k) {
    const smal = k(1), diep = k(2), laser = k(3), b = 46 - 36 * smal, d = 20 + 14 * smal + 54 * diep, w = 74 - 48 * smal;
    let s = vlak(20, 82, 320, 104, laser > .5 ? STAAL : ZAND);
    s += laser > .5 ? `<path d="M${f1(180 - w - 6)} 82Q160 ${f1(90 + d)} 180 ${f1(92 + d)}Q200 ${f1(90 + d)} ${f1(180 + w + 6)} 82Z" fill="${HEET}" stroke="${INKT}" stroke-width="2"/>` : '';
    s += `<path d="M${f1(180 - w * .6)} 82Q${f1(180 - w * .3)} ${f1(82 + d)} 180 ${f1(82 + d)}Q${f1(180 + w * .3)} ${f1(82 + d)} ${f1(180 + w * .6)} 82Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
    s += `<path d="M${f1(180 - b)} 8L${f1(180 - b * .7)} ${f1(80 + d * .8)}H${f1(180 + b * .7)}L${f1(180 + b)} 8Z" fill="${laser > .5 ? '#f4aaa2' : WATER}" opacity=".85"/>` + stroom([[180, 10], [180, 78 + d]], 6, p * 4, laser > .5 ? FOUT : KOUD, 4);
    return s + tekst(286, 40, laser > .5 ? 'laserlicht' : smal > .5 ? 'smalle straal' : 'brede straal', { b: 1 }) + bij(p, ['ondiep', 'meer druk op één plek', 'diep en smal', 'dieplassen'], { k: kleur(p, [INKT, INKT, GOED, GOED]) });
  }
});

export const deeg = maak({
  duur: 16000, hoogte: 206, naam: 'Twee kleuren klei liggen naast elkaar. Een draaiende lepel wrijft ze warm en zacht en roert ze door elkaar. Er blijft één stuk over.',
  teksten: ['Twee stukken stijve klei liggen tegen elkaar.', 'Een lepel draait erin. Door het wrijven wordt de klei warm en zacht.', 'De lepel schuift door. Achter de lepel zijn de kleuren door elkaar geroerd.', 'De klei was nooit vloeibaar, maar de naad is weg. Zo werkt wrijvingsroerlassen ook.'],
  teken(p, k) {
    const in_ = k(1), door = k(2), uit = k(3), x = 70 + 220 * door, hoek = p * 900;
    let s = vlak(30, 40, 300, 60, '#9db8d8') + vlak(30, 100, 300, 60, '#e6b18a') + (door > .02 ? vlak(56, 78, Math.max(4, x - 56), 44, '#c2b4b1', 18, INKT, 1.5) + rij(Math.max(0, Math.floor((x - 82) / 20) + 1), i => `<path d="M${70 + i * 20} 84q12 16 0 32" fill="none" stroke="${i % 2 ? '#7d9cc4' : '#c98a5c'}" stroke-width="4"/>`) : '');
    if (door < .9) s += lijn(x + 26, 100, 330, 100, INKT, 3);
    s += schijn(in_ * (1 - uit), rond(x, 100, 34, '#f4c9a8', HEET, 3) + rond(x, 100, 18, VAK) + draai(hoek, x, 100, lijn(x - 14, 100, x + 14, 100, '#fff', 4)));
    return s + tekst(180, 28, uit > .5 ? 'één stuk' : 'van boven gezien', { b: 1 }) + bij(p, ['twee stukken', 'wrijven maakt warm', 'omroeren', 'niet gesmolten, wel één'], { k: kleur(p, [INKT, FOUT, INKT, GOED]) });
  }
});

export const chocola = maak({
  duur: 16000, hoogte: 206, naam: 'Twee repen chocola. Links smelten de randen samen tot één reep. Rechts zit er een laagje karamel tussen.',
  teksten: ['Je wilt twee repen chocola aan elkaar maken. Dat kan op twee manieren.', 'Links verwarm je de randen. De chocola zelf smelt en vloeit samen. Dat lijkt op lassen.', 'Rechts giet je karamel ertussen. De chocola blijft hard. Dat lijkt op solderen.', 'Verwarm je de karamel weer, dan laten de repen los. Bij de linker reep kan dat niet.'],
  teken(p, k) {
    const l = k(1), r = k(2), los = k(3), C = '#7b4a2d', K = '#e8a33d', gat = 8 * (1 - l);
    let s = zet(0, 0, vlak(20 - gat / 2, 60, 70, 60, C, 4) + vlak(90 + gat / 2, 60, 70, 60, C, 4) + (l > .05 ? `<path d="M${f1(90 - 16 * l)} 62H${f1(90 + 16 * l)}V118H${f1(90 - 16 * l)}Z" fill="${l > .3 && p < 1.7 ? HEET : '#8b5636'}"/>` : ''));
    s += vlak(196 - 14 * los, 60, 66, 60, C, 4) + vlak(276 + 8 * los, 60, 66, 60, C, 4) + (r > .05 ? (los > .4 ? `<path d="M258 122q10 14 20 0q6 18 -10 20q-16 -2 -10 -20Z" fill="${K}" stroke="${INKT}" stroke-width="1.5"/>` : vlak(262, 60, 14, 60 * r, K, 0, INKT, 1.5)) : '');
    s += tekst(90, 44, 'lassen', { b: 1 }) + tekst(270, 44, 'solderen', { b: 1 }) + lijn(180, 34, 180, 160, ZACHT, 2);
    if (los > .5) s += vink(90, 144) + pijl(222, 150, -30, 0, FOUT) + pijl(316, 150, 30, 0, FOUT);
    return s + bij(p, ['', 'de repen smelten', 'alleen de karamel smolt', 'opnieuw verwarmd']);
  }
});

export const huidje = maak({
  duur: 18000, hoogte: 210, naam: 'Links gewoon staal: de verbrande laag wordt vloeibaar en waait weg. Rechts roestvast staal: er blijft een taaie laag liggen die de zuurstof tegenhoudt.',
  teksten: ['Een straal zuurstof blaast op heet metaal. Links gewoon staal, rechts roestvast staal.', 'Op allebei ontstaat een laagje oxide: verbrand metaal.', 'Bij gewoon staal is dat laagje vloeibaar. De straal blaast het weg en er komt weer vers staal vrij.', 'Bij roestvast staal blijft een taaie laag zitten. De zuurstof komt er niet meer bij. Het snijden stopt.'],
  teken(p, k) {
    const ox = k(1), weg = k(2), stop = k(3), diep = 70 * weg; let s = '';
    for (const [x, eigen] of [[95, 1], [265, 0]]) {
      const d = eigen ? diep : 0; s += vlak(x - 65, 92, 130, 76, STAAL) + (d > 2 ? vlak(x - 11, 90, 22, d + 6, '#fff', 0, INKT, 2) : '');
      s += stroom([[x, 26], [x, 84 + d]], 5, p * 5, KOUD, 4.5) + schijn(ox, `<path d="M${x - (eigen ? 11 : 34)} ${f1(92 + d)}q${eigen ? 11 : 34} ${eigen ? 12 : -14} ${eigen ? 22 : 68} 0Z" fill="${eigen ? HEET : DONKER}" stroke="${INKT}" stroke-width="2"/>`);
      if (eigen && weg > .3) s += rij(4, i => { const u = ((p * 3 + i / 4) % 1 + 1) % 1; return schijn(1 - u, rond(x + (i % 2 ? 1 : -1) * 20 * u, 92 + d + 24 * u, 4, HEET, INKT, 1)); });
    }
    s += tekst(95, 18, 'gewoon staal', { b: 1 }) + tekst(265, 18, 'roestvast staal', { b: 1 }); if (stop > .5) s += vink(158, 60) + kruis(328, 60);
    return s + tekst(180, 200, kleur(p, ['zuurstof', 'laagje oxide', 'oxide waait weg', 'oxide houdt tegen']), { b: 1 });
  }
});

export const bellen = maak({
  duur: 16000, hoogte: 206, naam: 'Een glas schuim. Kleine belletjes vloeien samen tot grote. Daarnaast hetzelfde bij korrels in heet staal.',
  teksten: ['Kijk naar vers schuim: heel veel kleine belletjes.', 'Wacht even. Kleine belletjes verdwijnen en de grote groeien.', 'Zo gaat het ook met korrels in heel heet staal. Hoe heter en hoe langer, hoe groter.', 'Tussen grote korrels loopt een scheur makkelijk door. Kleine korrels houden hem steeds tegen.'],
  teken(p, k) {
    const g = k(1), st = k(2), sch = k(3), kl = (x0, r, vul) => rij(200, i => { const n = Math.floor(120 / (r * 2)), rr = Math.floor(118 / (r * 1.74)); const kx = i % n, ry = Math.floor(i / n); return ry >= rr ? '' : rond(x0 + r + kx * 2 * r + (ry % 2 ? r * .5 : 0), 48 + r + ry * r * 1.74, r, vul, INKT, 1.6); });
    let s = tekst(90, 32, st > .5 ? 'net heet genoeg' : 'eerst', { b: 1 }) + tekst(270, 32, st > .5 ? 'veel te heet' : 'later', { b: 1 }) + kl(30, 10, st > .5 ? STAAL : '#eaf6fc') + schijn(Math.max(.04, g), kl(210, 20, st > .5 ? STAAL : '#eaf6fc'));
    s += schijn(sch, pad([[36, 60], [48, 72], [44, 84], [58, 88]], FOUT, 5) + pad([[214, 58], [232, 78], [250, 88], [272, 104], [292, 118], [316, 140]], FOUT, 5));
    return s + bij(p, ['klein', 'groot', 'korrels in staal', 'grove korrels: brosser'], { k: kleur(p, [INKT, INKT, INKT, FOUT]) });
  }
});

export const gevangen = maak({
  duur: 18000, hoogte: 210, naam: 'Een rooster van ijzeratomen met koolstofatomen ertussen. Bij langzaam afkoelen lopen ze weg. Bij snel afkoelen blijven ze vastzitten en rekken ze het rooster op.',
  teksten: ['In heet staal zitten koolstofatomen los tussen de ijzeratomen.', 'Koelt het langzaam af? Dan is er tijd: de koolstof loopt naar een andere plek.', 'Koelt het heel snel af? Dan zit de koolstof vast. Het rooster wordt uitgerekt.', 'Een uitgerekt rooster schuift bijna niet meer. Daarom is dit staal hard, maar ook bros.'],
  teken(p, k) {
    const traag = k(1), snel = k(2), h = k(3); let s = tekst(90, 22, 'langzaam', { b: 1 }) + tekst(270, 22, 'heel snel', { b: 1 }) + lijn(180, 12, 180, 176, ZACHT, 2);
    for (const [x0, kant] of [[30, 0], [210, 1]]) {
      const rek = kant ? 1 + .22 * snel : 1, stap = 30;
      s += rij(20, i => { const kx = i % 5, ky = Math.floor(i / 5); return rond(x0 + kx * stap, 100 + (ky - 1.5) * stap * rek, 9, STAAL); });
      [[0, 0], [1, 2], [2, 1], [3, 0], [3, 2]].forEach(([a, b], i) => { const x = x0 + (a + .5) * stap, y = 100 + (b - 1) * stap * rek, u = kant ? 0 : traag; s += rond(x + (x0 + 134 - x) * u, y + (52 + i * 22 - y) * u, 5.5, INKT); });
      if (kant && h > .2) s += pijl(348, 84, 0, -36, FOUT) + pijl(348, 116, 0, 36, FOUT);
    }
    return s + bij(p, ['zwart = koolstof', 'zachter staal', 'martensiet', 'hard en bros'], { k: kleur(p, [INKT, GOED, FOUT, FOUT]) });
  }
});

/** Temperatuur van de thee na u (0 tot 1) op een ondergrond van w graden. */
export const thee = (u, w) => w + (90 - w) * Math.exp(-2.2 * u * (w > 30 ? .55 : 1));
export const theekop = maak({
  duur: 16000, hoogte: 206, naam: 'Twee koppen thee. De ene staat op een koude stenen plaat en koelt snel af. De andere staat op een warme plaat en blijft langer warm.',
  teksten: ['Twee koppen hete thee. Links op koude steen, rechts op een warme plaat.', 'Links trekt de koude steen de warmte snel weg.', 'Rechts is het verschil kleiner. De warmte gaat langzamer weg.', 'Een voorverwarmde plaat doet hetzelfde met de las: het staal koelt rustiger af en wordt minder hard.'],
  teken(p, k) {
    const u = op([0, .45, .75, 1], k); let s = '';
    for (const [x, w, n] of [[100, 15, 'koude steen'], [260, 55, 'warme plaat']]) {
      const T = thee(u, w), h = 70 * T / 90;
      s += vlak(x - 66, 132, 132, 26, w > 30 ? '#f2b38f' : KOUD) + pad([[x - 34, 62], [x - 28, 130], [x + 20, 130], [x + 26, 62]], INKT, 4, '#fff') + `<path d="M${x + 25} 78q24 2 20 18q-4 14 -22 12" fill="none" stroke="${INKT}" stroke-width="4"/>` + vlak(x - 31, 72, 54, 56, T > 55 ? HEET : T > 35 ? '#eebd9a' : WATER, 0, INKT, 0);
      s += tekst(x - 4, 108, `${Math.round(T)} °C`, { b: 1, k: INKT }) + tekst(x, 176, n) + rij(3, i => pijl(x - 34 + i * 30, 134, 0, w > 30 ? 13 : 24, FOUT, 4)) + (h > 45 ? rij(2, i => golfje(x - 18 + i * 26, 54, p + i)) : '');
    }
    return s + bij(p, ['even heet', 'snel koud', 'langzaam koud', 'voorverwarmen helpt'], { k: kleur(p, [INKT, FOUT, GOED, GOED]) });
  }
});
const golfje = (x, y, f) => `<path d="M${x} ${y}q${f1(6 * Math.sin(f * 6))} -10 0 -18q${f1(-6 * Math.sin(f * 6))} -8 0 -16" fill="none" stroke="${VAK}" stroke-width="3" stroke-linecap="round"/>`;

export const spiegel = maak({
  duur: 16000, hoogte: 206, naam: 'Een zaklamp schijnt op een spiegel. Staat de spiegel recht voor de lamp, dan komt het licht terug. Staat hij schuin, dan gaat het licht een andere kant op.',
  teksten: ['Je schijnt met een zaklamp op een spiegel.', 'Staat de spiegel recht voor je, dan schijnt het licht terug in je gezicht.', 'Draai de spiegel een beetje. Het licht kaatst nu opzij. Jij ziet bijna niets.', 'Geluid doet hetzelfde bij een vlakke lasfout. Kies dus de hoek waarbij het geluid er recht op valt.'],
  teken(p, k) {
    const terug = k(1), sch = k(2) - k(3), h = 28 * sch, L = 210, a = 2 * h * Math.PI / 180, ex = 270 - L * Math.cos(a), ey = 100 - L * Math.sin(a);
    let s = vlak(24, 86, 40, 28, VAK, 4) + pad([[64, 82], [80, 74], [80, 126], [64, 118]], INKT, 2.5, TWEE, true) + lijn(84, 100, 266, 100, TWEE, 5) + stroom([[84, 100], [266, 100]], 4, p * 2.5, DONKER, 4);
    s += schijn(terug, lijn(268, 104, ex, ey + 4, FOUT, 4, ' stroke-dasharray="10 7"') + stroom([[268, 104], [ex, ey + 4]], 4, p * 2.5, FOUT, 4)) + draai(h, 270, 100, vlak(270, 52, 12, 96, k(3) > .5 ? '#374151' : WATER, 2));
    s += tekst(300, 170, k(3) > .5 ? 'lasfout' : 'spiegel', { b: 1 }) + tekst(56, 146, k(3) > .5 ? 'taster' : 'lamp', { b: 1 });
    return s + bij(p, ['', 'recht: sterk terug', 'schuin: niets terug', 'recht erop: sterke echo'], { k: kleur(p, [INKT, GOED, FOUT, GOED]) });
  }
});

/** Voorbeeld met eigen getallen: plaat van 30 mm, 60°, geluidsweg 80 mm. */
export const VOUW = { d: 30, s: 80, cos: .5 };
export const vouwdiepte = ({ d, s, cos }) => { const z = s * cos; return z > d ? 2 * d - z : z; };
export const uitvouwen = maak({
  duur: 18000, hoogte: 226, naam: 'Een geluidsstraal in een plaat van 30 millimeter kaatst op de onderkant. Klap je de plaat eronder open, dan wordt de straal één rechte lijn van 40 millimeter diep.',
  teksten: ['Het geluid gaat schuin omlaag, kaatst en komt bij de fout.', 'Klap in gedachten een tweede plaat naar beneden, als een spiegelbeeld.', 'Nu is de weg één rechte lijn. Die komt op 80 × 0,5 = 40 mm diep.', 'Tel terug vanaf de onderkant van de dubbele plaat: 60 − 40. De echte fout zit op 20 mm diep.'],
  teken(p, k) {
    const open = k(1), recht = k(2), uit = k(3), m = 2.6, y0 = 32, h = VOUW.d * m, ym = y0 + h, X = z => 70 + z * m * 1.55, zf = VOUW.s * VOUW.cos, ze = vouwdiepte(VOUW), f = [X(zf), y0 + ze * m], v = [X(zf), y0 + zf * m];
    let s = vlak(24, y0, 270, h, STAAL) + schijn(open, `<rect x="24" y="${f1(ym)}" width="270" height="${f1(h * open)}" fill="#e6ecf2" stroke="${INKT}" stroke-width="2" stroke-dasharray="7 5"/>`);
    s += vlak(50, y0 - 18, 40, 18, VAK, 3) + lijn(70, y0, X(VOUW.d), ym, KOUD, 5) + schijn(1 - .75 * recht, lijn(X(VOUW.d), ym, f[0], f[1], KOUD, 5)) + schijn(recht, lijn(X(VOUW.d), ym, v[0], v[1], FOUT, 5, ' stroke-dasharray="9 6"') + rond(v[0], v[1], 7, '#fff', FOUT, 3)) + rond(f[0], f[1], 7, FOUT);
    if (recht > .5) s += lijn(304, y0, 304, v[1], FOUT, 3) + tekst(309, y0 + 48, '40 mm', { a: 'start', b: 1, s: 14, k: FOUT }) + lijn(297, y0, 308, y0, INKT, 2) + lijn(v[0] + 8, v[1], 308, v[1], INKT, 1.5);
    if (uit > .5) s += lijn(268, y0, 268, f[1], GOED, 4) + tekst(262, y0 + 24, '20 mm', { a: 'end', b: 1, k: GOED });
    return s + tekst(150, 218, kleur(p, ['plaat van 30 mm', 'dubbele plaat: 60 mm', '80 × 0,5 = 40 mm', '2 × 30 − 40 = 20 mm']), { b: 1 });
  }
});

export const visnet = maak({
  duur: 16000, hoogte: 206, naam: 'Een visnet met grote mazen. Grote vissen blijven hangen. Kleine vissen zwemmen erdoor.',
  teksten: ['Je wilt weten welke vissen er in het water zitten. Je gebruikt een net.', 'De grote vissen blijven hangen. Die heb je gevonden.', 'De kleine vissen zwemmen door de mazen. Je ziet ze niet in je net.', 'Zeg dus niet: er zijn geen kleine vissen. Zeg: met dít net heb ik ze niet gevonden.'],
  teken(p, k) {
    const a = k(1), b = k(2), vis = (x, y, g, c) => zet(x, y, `<path d="M-22 0Q0 -16 20 0Q0 16 -22 0ZM-20 0L-34 -10V10Z" fill="${c}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>` + rond(10, -3, 2.5, INKT), g);
    let s = vlak(10, 30, 340, 140, '#dff0f8', 6, KOUD); for (let y = 30; y <= 170; y += 28) s += lijn(196, y, 220, y, DONKER, 2.5); s += lijn(196, 30, 196, 170, DONKER, 3) + lijn(220, 30, 220, 170, DONKER, 3) + lijn(208, 30, 208, 170, DONKER, 2);
    s += vis(op([50, 172, 172, 172], k), 66, 1, KOUD) + vis(op([84, 172, 172, 172], k), 128, 1, KOUD) + [0, 1, 2].map(i => vis(40 + 30 * i + 70 * a + 180 * b, 44 + i * 42 + 5 * Math.sin(p * 5 + i), .42, HEET)).join('');
    if (a > .7) s += vink(170, 20); return s + bij(p, ['', 'groot: gevonden', 'klein: erdoorheen', 'niet gevonden is niet: niets aanwezig'], { k: kleur(p, [INKT, GOED, FOUT, INKT]) });
  }
});

export const ijsbel = maak({
  duur: 16000, hoogte: 206, naam: 'Belletjes stijgen op in frisdrank. Het bevriest van buiten naar binnen. De laatste belletjes zitten vast in het ijs.',
  teksten: ['In frisdrank stijgen belletjes op. Ze ontsnappen aan de bovenkant.', 'Zet het glas in de vriezer. Het bevriest van buiten naar binnen.', 'Het ijs is sneller dan de belletjes. Ze komen niet meer weg.', 'Zo blijven gasbellen zitten in een las die stolt. Dat noem je poreusheid.'],
  teken(p, k) {
    const ijs = k(1) * .55 + k(2) * .45, las = k(3); let s = '';
    const bel = i => { const [u, v] = strooi(i + 1), vast = k(2), y = 148 - ((v + p * .8 * (1 - vast) + .3 * vast * v) % 1) * 104; return rond(180 + (u - .5) * 124 * (1 - las * klem((y - 60) / 110) * .8), y, 4 + 4 * u, '#fff', INKT, 1.8); };
    s += schijn(1 - las, pad([[96, 26], [106, 168], [254, 168], [264, 26]], INKT, 4, '#e8b27a') + (ijs > .02 ? `<path d="M100 40L106 166H254L260 40H${f1(260 - 78 * ijs)}L${f1(254 - 72 * ijs)} ${f1(166 - 110 * ijs)}H${f1(106 + 72 * ijs)}L${f1(100 + 78 * ijs)} 40Z" fill="#d6eef8" stroke="${KOUD}" stroke-width="2"/>` : ''));
    s += schijn(las, vlak(20, 70, 320, 90, STAAL) + `<path d="M84 70Q180 40 276 70Q250 150 180 156Q110 150 84 70Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`) + rij(9, bel);
    return s + bij(p, ['bellen ontsnappen', 'het bevriest', 'bellen zitten vast', 'poreusheid in de las'], { k: kleur(p, [GOED, INKT, FOUT, FOUT]) });
  }
});

export const krimp = maak({
  duur: 16000, hoogte: 206, naam: 'Een las met de vorm van een V. De brede bovenkant krimpt meer dan de smalle onderkant. De platen trekken daardoor omhoog.',
  teksten: ['Een V-las is boven breed en onder smal. Het metaal is nog heet.', 'Het koelt af en krimpt. Een breed stuk krimpt meer dan een smal stuk.', 'De bovenkant trekt dus harder. De platen gaan scheef omhoog.', 'Zet je de platen vooraf iets de andere kant op, dan komen ze na het krimpen recht te liggen.'],
  teken(p, k) {
    const kr = k(1), op_ = k(2), voor = k(3), h = 7 * op_ - 7 * voor, koud = kr > .5;
    const plaat = kant => draai(kant * h, 180, 146, pad(kant > 0 ? [[24, 96], [134 + 6 * kr, 96], [174, 146], [24, 146]] : [[336, 96], [226 - 6 * kr, 96], [186, 146], [336, 146]], INKT, 2.5, STAAL, true));
    let s = plaat(1) + plaat(-1) + `<path d="M${f1(136 + 6 * kr + 5 * op_ - 5 * voor)} ${f1(96 - 5 * (h / 7))}Q180 82 ${f1(224 - 6 * kr - 5 * op_ + 5 * voor)} ${f1(96 - 5 * (h / 7))}L188 148H172Z" fill="${koud ? VAK : HEET}" stroke="${INKT}" stroke-width="2.5"/>`;
    s += schijn(kr * (1 - voor), pijl(120, 66, 44, 0, FOUT, 5) + pijl(240, 66, -44, 0, FOUT, 5) + pijl(156, 172, 14, 0, FOUT, 4) + pijl(204, 172, -14, 0, FOUT, 4)); if (voor > .6) s += lijn(24, 158, 336, 158, GOED, 3) + vink(180, 60);
    return s + bij(p, ['heet', 'boven krimpt meer', 'de platen trekken omhoog', 'recht na het krimpen'], { k: kleur(p, [INKT, INKT, FOUT, GOED]) });
  }
});

export const echo = maak({
  duur: 16000, hoogte: 206, naam: 'Iemand roept naar een rotswand. Het geluid gaat heen en komt terug. De echo komt na twee seconden. De wand is dus één seconde ver.',
  teksten: ['Je roept naar een rotswand en start een stopwatch.', 'Na 1 seconde is het geluid bij de wand. Jij hoort nog niets.', 'Na 2 seconden hoor je de echo. Het geluid is dan heen én terug geweest.', 'De wand staat dus op 1 seconde afstand: 340 meter. Niet op 680 meter. Neem altijd de helft.'],
  teken(p, k) {
    const u = op([0, 1, 2, 2], k), x = u <= 1 ? 74 + 206 * u : 280 - 206 * (u - 1); let s = pad([[284, 158], [290, 40], [318, 26], [350, 34], [350, 158]], INKT, 3, PLAAT, true) + lijn(10, 158, 350, 158, INKT, 3);
    s += zet(48, 158, lijn(-6, 0, 0, -34, INKT, 7) + lijn(6, 0, 0, -34, INKT, 7) + vlak(-12, -76, 24, 46, VAK, 10) + rond(0, -90, 13, '#e0ac85')) + rij(3, i => `<path d="M${f1(x - i * 9 * (u <= 1 ? 1 : -1))} ${80 - 22 + i * 4}q${u <= 1 ? 14 : -14} ${22 - i * 4} 0 ${44 - i * 8}" fill="none" stroke="${u <= 1 ? KOUD : FOUT}" stroke-width="4" stroke-linecap="round"/>`);
    s += tekst(180, 30, `${u.toFixed(1).replace('.', ',')} seconde`, { b: 1, s: 18 }); if (k(3) > .5) s += maat(62, 284, 146, '340 m', false, GOED);
    return s + bij(p, ['', 'heen', 'heen en terug', 'afstand = de helft'], { k: kleur(p, [INKT, INKT, INKT, GOED]) });
  }
});

export const omleiding = maak({
  duur: 16000, hoogte: 206, naam: 'Auto’s rijden over een weg. Een kuil dwars op de weg dwingt ze eromheen, over de berm. Een kuil in de lengte hindert bijna niet.',
  teksten: ['Auto’s rijden over de weg, zoals veldlijnen door het staal lopen.', 'Er zit een kuil dwars over de weg. De auto’s moeten door de berm.', 'Zo komen veldlijnen bij een dwarse scheur buiten het staal. Daar blijven de deeltjes plakken.', 'Ligt de kuil in de rijrichting? Dan rijdt iedereen er gewoon langs. Zo’n scheur mis je dus.'],
  teken(p, k) {
    const kuil = k(1), langs = k(3), dwars = kuil * (1 - langs); let s = vlak(0, 20, 360, 52, '#cfe3bd', 0, '#cfe3bd', 0) + vlak(0, 72, 360, 86, k(2) > .5 && langs < .5 ? PLAAT : '#cbd5e1', 0, INKT, 2);
    s += schijn(dwars, `<ellipse cx="180" cy="98" rx="13" ry="34" fill="${INKT}"/>`) + schijn(langs, `<ellipse cx="180" cy="115" rx="62" ry="7" fill="${INKT}"/>`);
    for (const [i, y] of [88, 104, 134, 148].entries()) { const bocht = i < 2 ? -(y - 44 + i * -12) * dwars : 0, pt = []; for (let x = -20; x <= 380; x += 10) pt.push([x, y + bocht * Math.exp(-(((x - 180) / 42) ** 2)) + (i === 2 ? 0 : 0)]); s += pad(pt, KOUD, 2) + Array.from({ length: 4 }, (_, n) => { const [x, yy] = plek(pt, ((n / 4 + p * .7 + i * .13) % 1 + 1) % 1); return vlak(x - 9, yy - 5, 18, 10, TWEE, 3, INKT, 1.8); }).join(''); }
    s += schijn(k(2) * (1 - langs), rij(12, i => rond(150 + i * 5.4, 66 - 5 * Math.sin(i * 1.9) - 4, 4, FOUT, FOUT, 0)));
    return s + bij(p, ['', 'dwars: eromheen', 'deeltjes bij de scheur', 'in de lengte: niets te zien'], { k: kleur(p, [INKT, INKT, GOED, FOUT]) });
  }
});

export const keukenpapier = maak({
  duur: 16000, hoogte: 206, naam: 'Een strook keukenpapier hangt met de punt in gekleurd water. Het water kruipt vanzelf omhoog in de smalle ruimtes.',
  teksten: ['Houd de punt van een stuk keukenpapier in gekleurd water.', 'Het water kruipt vanzelf omhoog. Dat gebeurt in heel smalle ruimtes.', 'Een fijne scheur is ook zo’n smalle ruimte. Penetrant kruipt er vanzelf in.', 'Leg er papier op, en het kruipt er weer uit. Zo werkt de ontwikkelaar: een smalle scheur geeft een brede vlek.'],
  teken(p, k) {
    const om = k(1), sch = k(2), uit = k(3); let s = schijn(1 - sch, vlak(150, 14, 60, 142, '#fff') + (om > .02 ? `<path d="M150 ${f1(140 - 96 * om)}q15 -10 30 0t30 0V156H150Z" fill="${FOUT}" opacity=".75"/>` : '') + vlak(100, 138, 160, 34, FOUT, 4) + vlak(100, 118, 160, 20, '#fff', 0, '#fff', 0).replace('fill="#fff"', 'fill="none"'));
    s += schijn(sch, vlak(30, 78, 300, 94, STAAL) + `<path d="M172 78L180 150L188 78Z" fill="${FOUT}" stroke="${INKT}" stroke-width="2"/>` + (uit > .05 ? vlak(60, 58, 240, 20, '#fff') + `<path d="M${f1(180 - 44 * uit)} 58H${f1(180 + 44 * uit)}L${f1(180 + 8 + 14 * uit)} 78H${f1(180 - 8 - 14 * uit)}Z" fill="${FOUT}"/>` : `<ellipse cx="180" cy="76" rx="70" ry="8" fill="${FOUT}"/>` + pijl(180, 92, 0, 40, '#fff', 4)) + (uit > .6 ? maat(136, 224, 44, 'brede vlek') : ''));
    return s + bij(p, ['', 'kruipt omhoog', 'kruipt in de scheur', 'kruipt er weer uit'], { k: kleur(p, [INKT, INKT, INKT, GOED]) });
  }
});

export const zonnen = maak({
  duur: 16000, hoogte: 206, naam: 'Zon schijnt op een arm met een pleister. Waar veel zon komt wordt de huid donker. Onder de pleister blijft hij licht. Bij een röntgenfilm gaat het net zo.',
  teksten: ['De zon schijnt op je arm. Er zit een pleister op.', 'Waar veel zon komt, wordt de huid donker. Onder de pleister blijft hij licht.', 'Röntgenfilm werkt net zo: veel straling maakt donker. Een holte laat meer straling door.', 'Een stukje zwaar metaal werkt als de pleister. Dat houdt straling tegen en geeft een lichte plek.'],
  teken(p, k) {
    const br = k(1), film = k(2), zw = k(3); let s = rij(9, i => stroom([[34 + i * 36, 8], [34 + i * 36, film > .5 ? (i === 4 && zw > .5 ? 62 : 128) : i === 4 ? 78 : 96]], 3, p * 2.5 + i * .13, TWEE, 4));
    s += schijn(1 - film, vlak(16, 100, 328, 46, br > .5 ? '#b77b4e' : '#edc6a3', 20) + schijn(br, vlak(160, 101, 40, 44, '#edc6a3', 0, '#edc6a3', 0)) + schijn(1 - br * .99, vlak(152, 90, 56, 12, '#f5dcc4', 5)) + schijn(br, vlak(218, 66, 56, 12, '#f5dcc4', 5)));
    s += schijn(film, vlak(16, 40, 328, 70, STAAL).replace(/fill="[^"]*"/, 'fill="#b8c4d0" fill-opacity=".75"') + (zw > .5 ? rond(178, 74, 17, INKT) : rond(178, 74, 17, '#fff')) + vlak(16, 134, 328, 26, '#64748b') + `<ellipse cx="178" cy="147" rx="24" ry="11" fill="${zw > .5 ? '#eef2f7' : '#0f172a'}"/>` + tekst(60, 127, 'film', { b: 1 }));
    return s + bij(p, ['', 'veel zon = donker', 'holte = donkere plek', 'zwaar metaal = lichte plek']);
  }
});

registreer({
  'las-druppels': druppels, 'las-warmtezone': warmtezone, 'las-sleutelgat': sleutelgat, 'las-deeg': deeg, 'las-chocola': chocola, 'las-huidje': huidje,
  'las-schuim': bellen, 'las-koolstof': gevangen, 'las-theekop': theekop, 'las-spiegel': spiegel, 'las-uitvouwen': uitvouwen, 'las-visnet': visnet,
  'las-ijsbel': ijsbel, 'las-krimp': krimp, 'las-echo': echo, 'las-omleiding': omleiding, 'las-keukenpapier': keukenpapier, 'las-zonnen': zonnen
});
