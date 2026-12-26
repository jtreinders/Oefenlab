import { startLab, toon, vlak, pad, balken, schuif, lijst, koppel, nl, $, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO } from './foto.js';
import { filmvak, film, echt, legenda } from '../beweging.js';
import { akker, gebied, stuwbeeld, maandNu, KL } from './beeld.js';
import { VERLIES, VOORRAAD, grondwater, balans, METHODEN, RIVIER, dam } from './model.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';

const V = { regen: 350, pomp: 80, jaar: 0, regen2: 500, gebruik: 80, hoe: 'voor', spreiden: 0, aftap: 0 };
const BL = '#1f6f8b', BR = '#7a5a12';

/* ---------- 1. Grondwater: twee beelden die precies op elkaar passen (1800 x 1000) ---------- */
const HOOG = [[0, 705], [400, 703], [850, 685], [1300, 650], [1800, 615]]; // stand van het grondwater in het natte beeld
const LAAG = 848, BODEM = 868;
function zetStand(deel, droog) {
  let s = $('#stage svg');
  if (!s) { $('#stage').insertAdjacentHTML('beforeend', `<svg class="op" viewBox="0 0 1800 1000" aria-hidden="true"><defs><clipPath id="c-boven"><rect width="1800" height="440"/></clipPath><clipPath id="c-zand"><rect y="440" width="1800" height="${BODEM - 440}"/></clipPath><clipPath id="c-nat"><polygon/></clipPath></defs>
      <image class="akker" href="foto/grond-droog.webp" width="1800" height="1000" clip-path="url(#c-boven)"/><image href="foto/grond-droog.webp" width="1800" height="1000" clip-path="url(#c-zand)"/><image href="foto/grond-nat.webp" width="1800" height="1000" clip-path="url(#c-nat)"/>
      <polyline points="${HOOG.join(' ')}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="18 14"/></svg>`); s = $('#stage svg'); }
  const lijn = HOOG.map(([x, y]) => [x, LAAG - (LAAG - y) * deel]);
  s.querySelector('polygon').setAttribute('points', [...lijn, [1800, BODEM], [0, BODEM]].join(' '));
  s.querySelector('.akker').classList.toggle('droog', droog);
}
function put(el) {
  el.innerHTML = `<p>Boeren pompen grondwater op voor hun akkers. Kies hoeveel, en schuif daarna door de jaren. Blijft de put werken?</p>
    ${schuif('regen', 'Regen per jaar', 100, 700, 50, V.regen)}${schuif('pomp', 'Oppompen per jaar', 0, 150, 10, V.pomp)}${schuif('jaar', 'Aantal jaren later', 0, 50, 1, V.jaar)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const g = grondwater(V.regen, V.pomp, V.jaar), leeg = g.leeg !== null && V.jaar >= g.leeg;
    $('#o-regen').textContent = `${V.regen} mm`; $('#o-pomp').textContent = `${V.pomp} mm`; $('#o-jaar').textContent = V.jaar;
    $('#uit').innerHTML = balken([['zakt in de grond', g.erbij, `${g.erbij} mm`, BL], ['opgepompt', V.pomp, `${V.pomp} mm`, BR]], 150);
    $('#zin').innerHTML = g.per >= 0 ? `<b>Dit kun je volhouden.</b> Er komt ${g.per ? 'meer' : 'evenveel'} water bij ${g.per ? 'dan' : 'als'} je oppompt.${g.per ? ' Wat over is, stroomt naar de rivier.' : ''}` : leeg ? `<b>De put staat droog.</b> Dat gebeurde in jaar ${g.leeg}. De akkers verdorren.` : `<b>Het grondwater daalt.</b> Elk jaar gaat er ${-g.per} mm meer uit dan erbij komt.${V.jaar < 5 ? ' Schuif verder door de jaren.' : ''}`;
    toon('nat', { kop: leeg ? 'De put is leeg' : V.jaar ? `Na ${V.jaar} jaar` : 'Het begin', onder: `Donker zand is nat. De witte streepjeslijn is de stand aan het begin. Er is nog ${nl(100 * g.voorraad / VOORRAAD)}% van het bereikbare water over.` });
    zetStand(g.voorraad / VOORRAAD, leeg); $('#foto').alt = `${FOTO.nat.zie} Nu is nog ${nl(100 * g.voorraad / VOORRAAD)} procent van het bereikbare water over.${leeg ? ' De put geeft geen water en de akkers zijn geel.' : ''}`; };
  koppel(V, ['regen', 'pomp', 'jaar'], f); f();
}

/* ---------- 2. De balans ---------- */
function weeg(el) {
  el.innerHTML = `<p>Dit is een verzonnen gebied. Maak de balans precies gelijk: er gaat evenveel water uit als erin komt.</p>${schuif('regen2', 'Neerslag', 100, 1000, 20, V.regen2)}${schuif('gebruik', 'Gebruik door mensen', 0, 400, 5, V.gebruik)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const b = balans(V.regen2, V.gebruik), m = Math.max(b.erin, b.eruit), mm = x => `${nl(x)} mm`; $('#o-regen2').textContent = mm(V.regen2); $('#o-gebruik').textContent = mm(V.gebruik);
    $('#uit').innerHTML = `<h3>Erin: ${mm(b.erin)}</h3>${balken([['neerslag', V.regen2, mm(V.regen2), BL], ['rivier erin', b.rivierIn, mm(b.rivierIn), BL]], m)}<h3>Eruit: ${mm(b.eruit)}</h3>${balken([['verdamping', b.damp, mm(b.damp), BR], ['gebruik', V.gebruik, mm(V.gebruik), BR], ['rivier eruit', b.rivierUit, mm(b.rivierUit), BR]], m)}`;
    $('#zin').innerHTML = b.saldo === 0 ? '<b>De balans klopt precies.</b> De voorraad blijft gelijk.' : b.saldo > 0 ? `<b>Er blijft ${mm(b.saldo)} over.</b> De voorraad grondwater groeit.` : `<b>Er is ${mm(-b.saldo)} te weinig.</b> Het tekort komt uit de voorraad grondwater.`;
    toon('', { kop: 'Erin min eruit', onder: 'Meer neerslag geeft ook meer verdamping, want er is dan meer water dat kán verdampen. De witte streepjeslijn is het grondwater aan het begin. De beweging is versneld.', grafiek: `${filmvak(`Doorsnede van een gebied. Erin: neerslag en een rivier. Eruit: verdamping, gebruik en een rivier. Het grondwater ${b.saldo ? b.saldo > 0 ? 'stijgt' : 'daalt' : 'blijft gelijk'}.`, 460)}${echt(FOTO.vloed)}` });
    film((t, dt) => gebied(b, V.regen2, V.gebruik, t, dt)); };
  koppel(V, ['regen2', 'gebruik'], f); f();
}

/* ---------- 3. Bevloeien ---------- */
function bevloei(el) {
  el.innerHTML = `<p>De planten op deze akker hebben 100 emmers water nodig. Hoeveel moet de boer geven? Vergelijk de drie manieren.</p>${lijst('hoe', Object.entries(METHODEN).map(([k, m]) => [k, m[0]]), 'Kies een manier', V.hoe)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const [, r] = METHODEN[V.hoe], geef = Math.round(100 / r);
    $('#uit').innerHTML = `<h3>Zoveel emmers moet de boer geven</h3>${balken(Object.entries(METHODEN).map(([k, m]) => [m[0], 100 / m[1], nl(100 / m[1]), k === V.hoe ? BR : '#b9a67c']), 170)}`;
    $('#zin').innerHTML = `<b>De boer geeft ${geef} emmers. Daarvan gaan er ${geef - 100} verloren.</b> ${{ voor: 'Veel water zakt te diep weg of verdampt. Aanleggen is wel goedkoop.', sproei: 'Een deel verdampt in de lucht of waait weg. Sproeien kan op grote akkers.', druppel: 'Bijna al het water komt bij de wortels. Slangen, filters en pompen kosten wel geld.' }[V.hoe]}`;
    const w = VERLIES[V.hoe], diep = Math.round(w.diep / r * 100), damp = geef - 100 - diep;
    toon('', { kop: METHODEN[V.hoe][0], onder: 'Volg de druppels. Dit zijn gemiddelden. Een boer die goed oplet, verspilt minder.', grafiek: `${filmvak(`Doorsnede van een akker. Van ${geef} emmers gaan er 100 naar de planten, ${damp} verdampen en ${diep} zakken te diep weg.`)}${legenda([[KL.plant, 'naar de plant: 100 emmers'], [KL.damp, `verdampt: ${damp}`], [KL.diep, `zakt te diep weg: ${diep}`]])}${echt(FOTO[V.hoe])}` });
    film(t => akker(V.hoe, t)); };
  koppel(V, ['hoe'], f); f();
}

/* ---------- 4. Stuwdam ---------- */
const MND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
function stuw(el) {
  el.innerHTML = `<p>Een land bouwt een dam in de rivier. Jij beslist. Zorg dat het land beneden in augustus en september genoeg water houdt: minstens 20 kubieke meter per seconde.</p>${schuif('spreiden', 'Water bewaren voor droge maanden', 0, 100, 10, V.spreiden)}${schuif('aftap', 'Zelf gebruiken', 0, 80, 5, V.aftap)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const d = dam(V.spreiden, V.aftap), laag = Math.min(d[7], d[8]); $('#o-spreiden').textContent = `${V.spreiden}%`; $('#o-aftap').textContent = `${V.aftap}%`;
    $('#zin').innerHTML = `<b>${laag >= 20 ? 'Genoeg water beneden.' : 'Te weinig water beneden.'}</b> In de droogste maand stroomt er ${nl(Math.min(...d), 0)} kubieke meter per seconde. ${V.aftap ? `Over het hele jaar krijgt het land beneden ${V.aftap}% minder.` : 'Over het hele jaar krijgt het land beneden evenveel als zonder dam.'}`;
    const x = i => L + 14 + (B - L - R - 28) * i / 11, y = v => H - O - (H - O - T) * v / 120;
    toon('', { kop: 'De rivier beneden de dam', onder: 'De getallen zijn kubieke meter per seconde. De rivier is verzonnen. In het voorjaar smelt er sneeuw in de bergen. Verdamping uit het stuwmeer telt hier niet mee.', grafiek: filmvak('Een rivier stroomt in een stuwmeer. Een schuif in de dam bepaalt hoeveel water naar het land beneden gaat.', 430) + vlak(`<line id="nulijn" y1="${T}" y2="${H - O}" stroke="#111" stroke-width="2" stroke-dasharray="4 3"/><line x1="${L}" x2="${B - R}" y1="${y(20)}" y2="${y(20)}" stroke="#b3261e" stroke-width="1.5"/><text x="${B - R - 4}" y="${y(20) - 5}" text-anchor="end">nodig: 20</text><path class="lijn2" d="${pad(RIVIER.map((v, i) => [x(i), y(v)]))}"/><path class="lijn" d="${pad(d.map((v, i) => [x(i), y(v)]))}"/>${[0, 50, 100].map(v => `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${MND.map((m, i) => i % 2 ? '' : `<text x="${x(i)}" y="${H - O + 14}" text-anchor="middle">${m}</text>`).join('')}`, 'maand', 'm³ per seconde', `Afvoer per maand beneden de dam. Laagste waarde ${nl(Math.min(...d))}, hoogste ${nl(Math.max(...d))} kubieke meter per seconde.`) + `<p class="sleutel"><span><i style="border-top:3px solid ${BR}"></i>met dam</span><span><i style="border-top:3px dashed ${BL}"></i>zonder dam</span></p>${echt(FOTO.dam)}` });
    film(t => { const n = $('#nulijn'); if (n) { const m = Math.min(11, maandNu(t)); n.setAttribute('x1', x(m)); n.setAttribute('x2', x(m)); } return stuwbeeld(V.spreiden, V.aftap, t); }); };
  koppel(V, ['spreiden', 'aftap'], f); f();
}

startLab({ app: 'waterbalans', foto: FOTO, begin: 'nat', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['put', 'Hoe lang werkt de put?', put], ['weeg', 'Maak de balans gelijk', weeg], ['bevloei', 'Drie manieren van bevloeien', bevloei], ['stuw', 'Een dam in de rivier', stuw]],
  samen: [['Erin', 'neerslag · rivier die binnenstroomt'], ['Eruit', 'verdamping · gebruik · rivier die wegstroomt']],
  verder: [['../weerlab/index.html', 'Weer en klimaat: de waterkringloop'], ['../voetafdruk/index.html', 'Verborgen water in eten en kleren'], ['../hoogwater/index.html', 'Hoogwater: juist te veel water']] });
