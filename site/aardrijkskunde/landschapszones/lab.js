import { startLab, toon, schuif, seg, lijst, koppel, nl, $, $$ } from '../fotolab.js';
import { filmvak, film, klok, echt, legenda } from '../beweging.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { ZONE, LANDSCHAP, PLEK, landschap, nuttig, verdamping, kan, BOS, oogst, DEK, MAAT, erosie, sahel, oordeel, GROND, WIJZE, akker, dooi, FOTOS } from './model.js';
import { zone, kringloop, helling, weide, zoutakker, permafrost, banden } from './beeld.js';

const V = { plek: 'winterswijk', temp: 10, neer: 850, bos: 'tropisch', jaar: 0, mest: 'nee', helling: 15, regen: 5, dek: 'kaal', maat: 'geen', vee: 20, trek: 'nee', hout: 'nee', wijze: 'geul', grond: 'klei', drain: 'nee', jaren: 0, warmer: 0, bouw: 'grond', nr: 0, kies: '' };
const pas = (id, t) => { $('#o-' + id).textContent = t; }, hoofd = s => s[0].toUpperCase() + s.slice(1), hussel = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), RIJ = hussel(FOTOS);
const zin = (html, soort = 'info') => { $('#zin').className = 'fb ' + soort; $('#zin').innerHTML = html; }, vak = '<div class="fb info" id="zin" aria-live="polite"></div>';
const stilstaand = teken => { if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = teken(klok()); }; // ook bijwerken als de film op pauze staat

/* 1. klimaat maakt landschap */
const FOTOBIJ = { toendra: 'toendra', naaldbos: 'taiga', loofbos: 'loofbos', grassteppe: 'steppe', hardloof: 'olijf', droogsteppe: 'dorp', woestijn: 'woestijn', savanne: 'savanne', regenwoud: 'regenwoud' };
function proefZone(el) {
  el.innerHTML = `<p>Jij bepaalt het klimaat. Welk landschap en welke bodem krijg je? Probeer van bos steppe te maken zonder aan de neerslag te komen.</p>${lijst('plek', Object.entries(PLEK).map(([k, p]) => [k, p[0]]), 'Plek', V.plek)}${schuif('temp', 'Gemiddelde jaartemperatuur', -12, 30, 1, V.temp)}${schuif('neer', 'Neerslag per jaar', 0, 3000, 10, V.neer)}${vak}`;
  const teken = t => zone(landschap(V.temp, V.neer), V.temp, V.neer, t); let vorig = '';
  const f = id => { if (id === 'plek' && PLEK[V.plek].length > 1) { [, V.temp, V.neer] = PLEK[V.plek]; $('#s-temp').value = V.temp; $('#s-neer').value = V.neer; } else if (id && id !== 'plek') { V.plek = 'eigen'; $('#k-plek').value = 'eigen'; }
    const s = landschap(V.temp, V.neer), L = LANDSCHAP[s], n = Math.round(nuttig(V.temp, V.neer) / 10) * 10; pas('temp', `${V.temp} °C`); pas('neer', `${nl(V.neer)} mm`);
    zin(`<b>${hoofd(L.naam)}</b> in de ${ZONE[L.zone]}. ${L.t} Nuttige neerslag: ongeveer ${nl(n)} mm. ${n < 15 && V.neer > 0 ? `Er zou hier ${nl(Math.round(kan(V.temp) / 100) * 100)} mm kunnen verdampen.` : ''}`);
    if (s !== vorig) { vorig = s; toon('', { kop: hoofd(L.naam), onder: 'Het model gebruikt alleen jaartemperatuur en neerslag. In het echt tellen ook seizoenen, reliëf en gesteente mee.', grafiek: filmvak(`${L.naam} met de bodem eronder.`, 430) + echt(FOTO[FOTOBIJ[s]]) }); film(teken); } else stilstaand(teken); };
  koppel(V, ['plek', 'temp', 'neer'], f); f();
}
/* 2. welke zone zie je? */
function proefKijk(el) {
  const o = RIJ[V.nr % RIJ.length]; V.kies = '';
  el.innerHTML = `<p>In welke landschapszone is deze foto gemaakt? Let op de planten. (${V.nr % RIJ.length + 1} van ${RIJ.length})</p>${seg('kies', Object.entries(ZONE).map(([k, n]) => [k, hoofd(n)]), 'Landschapszone', '')}<div class="fb info" id="zin" aria-live="polite">Hoe warm is het er? En is er genoeg water voor bomen?</div><div class="actions"><button type="button" class="btn" id="volg">Volgende foto →</button></div>`;
  toon(o.foto, { vraag: true });
  koppel(V, ['kies'], () => { const ok = V.kies === o.zone; zin(ok ? `<b>Goed: de ${ZONE[o.zone]}.</b> ${o.let}` : `<b>Niet de ${ZONE[V.kies]}.</b> Kijk nog eens: groeien er bomen, en zo ja welke?`, ok ? 'good' : 'bad'); if (ok) toon(o.foto, { kop: FOTO[o.foto].titel, onder: o.let }); });
  $('#volg').onclick = () => { V.nr++; proefKijk(el); $('#volg').focus(); };
}
/* 3. drie bossen */
function proefBos(el) {
  el.innerHTML = `<p>De cirkels laten zien waar de voedingsstoffen zitten. Schuif daarna de jaren na het kappen omhoog. Welk bos verliest zijn vruchtbaarheid het snelst?</p>${seg('bos', Object.entries(BOS).map(([k, b]) => [k, b.naam]), 'Bos', V.bos)}${schuif('jaar', 'Jaren na het kappen', 0, 15, 1, V.jaar)}${seg('mest', [['nee', 'Geen mest'], ['ja', 'Wel mest']], 'Akker', V.mest)}${vak}`;
  const o = () => oogst(V.bos, V.jaar, V.mest === 'ja'), teken = t => kringloop(V.bos, V.jaar, V.mest === 'ja', o(), t);
  const f = () => { const b = BOS[V.bos]; pas('jaar', V.jaar ? `${V.jaar} jaar` : 'bos staat er nog');
    zin(V.jaar === 0 ? `<b>${b.naam}.</b> ${b.t}` : `<b>Oogst: ${o()}</b> (100 = eerste oogst na het regenwoud). ${V.bos === 'tropisch' && V.mest === 'nee' && V.jaar > 2 ? 'De as is op en de regen spoelt de rest weg. Veel boeren trekken nu verder het bos in.' : V.mest === 'ja' ? 'Mest vult aan wat er met de oogst verdwijnt. Dat kost elk jaar geld.' : V.bos === 'naald' ? 'De grond is zuur en de zomer is kort. De oogst was meteen al laag.' : 'De humus in de bodem geeft langzaam voedingsstoffen af.'}`, V.jaar && o() < 40 ? 'bad' : 'info'); stilstaand(teken); };
  toon('', { kop: 'Waar zitten de voedingsstoffen?', onder: 'Een grotere cirkel betekent een grotere voorraad. De verhoudingen en de oogstcijfers zijn een schets.', grafiek: filmvak('Drie cirkels voor planten, strooisel en bodem, met daarnaast het bos of de akker.', 430) + echt(FOTO.kap) }); film(teken);
  koppel(V, ['bos', 'jaar', 'mest'], f); f();
}
/* 4. erosie */
function proefHelling(el) {
  el.innerHTML = `<p>Een boer heeft een vruchtbare laag van 30 centimeter. Zorg dat die laag blijft liggen. Lukt het ook zonder alles in bos te veranderen?</p>${schuif('helling', 'Helling', 2, 32, 1, V.helling)}${schuif('regen', 'Kracht van de buien', 1, 10, 1, V.regen)}${lijst('dek', Object.entries(DEK).map(([k, d]) => [k, d[0]]), 'Begroeiing', V.dek)}${lijst('maat', Object.entries(MAAT).map(([k, d]) => [k, d[0]]), 'Maatregel', V.maat)}${vak}`;
  const E = () => erosie(V), teken = t => helling(V, E(), t);
  const f = () => { const e = E(); pas('helling', `${V.helling} procent`); pas('regen', V.regen < 4 ? 'zacht' : V.regen < 7 ? 'stevig' : 'heftig');
    zin(`<b>${e.ton < 1 ? 'Minder dan 1' : nl(e.ton, 0)} ton grond per hectare per jaar.</b> ${e.jaren === Infinity ? 'Dat is niet meer dan er aan nieuwe bodem bij komt. De laag blijft liggen.' : `Dat is ${nl(e.mm, 1)} mm per jaar. Er komt maar ongeveer 0,1 mm bij. Na ${e.jaren < 10 ? nl(e.jaren, 0) : nl(Math.round(e.jaren / 5) * 5)} jaar is de vruchtbare laag weg.`}`, e.jaren === Infinity ? 'good' : e.jaren < 100 ? 'bad' : 'info'); stilstaand(teken); };
  toon('', { kop: 'Regen op een helling', onder: 'Vereenvoudigde rekenregel voor afspoeling. De uitkomst is een orde van grootte.', grafiek: filmvak('Doorsnede van een helling met regen, begroeiing en wegspoelende grond.', 430) + echt(FOTO.geul) }); film(teken);
  koppel(V, ['helling', 'regen', 'dek', 'maat'], f); f();
}
/* 5. weide in de Sahel */
function proefSahel(el) {
  let begin = klok(), r;
  el.innerHTML = `<p>Je beheert een weidegebied, veertig jaar lang. Kies hoeveel dieren er lopen. Je weet niet wanneer er een droogte komt. Wat is het grootste aantal dat goed gaat?</p>${schuif('vee', 'Dieren', 5, 45, 1, V.vee)}${seg('trek', [['nee', 'Vaste plek'], ['ja', 'Met de regen mee']], 'De herders blijven op een', V.trek)}${seg('hout', [['nee', 'Nee'], ['ja', 'Ja']], 'Bomen kappen voor brandhout?', V.hout)}<div class="actions"><button type="button" class="btn" id="speel">▶ Speel veertig jaar af</button></div>${vak}`;
  let klaar = false; const O = { goed: ['good', '<b>Het land blijft gezond.</b> Ook na de droogte komt het gras terug.'], rand: ['info', '<b>Op het randje.</b> In de droogte werd het bijna kaal. Nog een paar droge jaren en het was misgegaan.'], woestijn: ['bad', '<b>Verwoestijning.</b> In de droogte raakte het land kaal en waaide de bodem weg. Daarna viel er weer regen, maar het gras kwam niet terug.'] };
  const jaar = t => { const j = Math.min(40, (t - begin) * 3.2); if (j >= 40 && !klaar) { klaar = true; const [s, z] = O[oordeel(r)]; zin(z, s); } return j; }, teken = t => weide(r, { vee: V.vee, hout: V.hout === 'ja' }, jaar(t), t);
  const start = () => { r = sahel({ vee: V.vee, trek: V.trek === 'ja', hout: V.hout === 'ja' }); klaar = false; begin = klok(); zin('Kijk naar de groene lijn (gras), de bruine lijn (bodem) en de blauwe staven (regen).'); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) { begin = -99; stilstaand(teken); } };
  r = sahel({ vee: V.vee, trek: false, hout: false }); toon('', { kop: 'Vee, gras en regen', onder: 'Verzonnen gebied en regenreeks. De droogte lijkt op die in de Sahel vanaf ongeveer 1970.', grafiek: filmvak('Weidegebied met dieren en bomen, met daaronder een grafiek van regen, gras en bodem.', 440) + legenda([['#4f8f3d', 'gras'], ['#7a4a2b', 'bodem'], ['#a9d3e6', 'regen']]) + echt(FOTO.geiten) }); film(teken);
  koppel(V, ['vee', 'trek', 'hout'], () => { pas('vee', V.vee); start(); }); pas('vee', V.vee); $('#speel').onclick = start; start();
}
/* 6. zout */
function proefZout(el) {
  el.innerHTML = `<p>Je irrigeert een akker in een droog gebied. Schuif dertig jaar vooruit. Kun je zorgen dat de oogst goed blijft?</p>${seg('wijze', Object.entries(WIJZE).map(([k, w]) => [k, w[0]]), 'Water geven', V.wijze)}${seg('grond', Object.entries(GROND).map(([k, g]) => [k, g[0]]), 'Grondsoort', V.grond)}${seg('drain', [['nee', 'Geen'], ['ja', 'Drainagebuizen']], 'Afvoer', V.drain)}${schuif('jaren', 'Jaren', 0, 30, 1, V.jaren)}${vak}`;
  const o = () => ({ wijze: V.wijze, grond: V.grond, drain: V.drain === 'ja' }), A = () => akker(o(), V.jaren), teken = t => zoutakker(A(), o(), V.jaren, t);
  const f = () => { const a = A(); pas('jaren', `${V.jaren} jaar`); zin(`<b>Oogst: ${a.oogst} procent.</b> Je geeft ${nl(a.gift)} mm water per jaar, terwijl het gewas er 700 nodig heeft. Het grondwater staat op ${nl(a.diep, 1)} meter diepte. ${a.kruipt ? `In ${GROND[V.grond][0].toLowerCase()} kruipt het hoog genoeg op om te verdampen. Het zout blijft achter.` : V.drain === 'ja' ? 'De buizen voeren het teveel aan water en zout af.' : V.wijze === 'druppel' ? 'Er zakt bijna niets weg, dus het grondwater stijgt nauwelijks.' : 'Het teveel aan water zakt weg. Let op het grondwater.'}`, a.oogst < 60 ? 'bad' : V.jaren === 30 ? 'good' : 'info'); stilstaand(teken); };
  toon('', { kop: 'Water en zout onder de akker', onder: 'Vereenvoudigd model. De snelheid hangt in het echt af van het zout in het water, de bodem en het klimaat.', grafiek: filmvak('Doorsnede van een akker met gewas, grond en grondwater.', 440) + echt(FOTO.zout) }); film(teken);
  koppel(V, ['wijze', 'grond', 'drain', 'jaren'], f); f();
}
/* 7. permafrost */
function proefDooi(el) {
  el.innerHTML = `<p>Bouw een flat op bevroren grond en laat het klimaat opwarmen. Hoe houd je de flat overeind?</p>${schuif('warmer', 'Opwarming', 0, 6, .5, V.warmer)}${seg('bouw', [['geen', 'Geen gebouw'], ['grond', 'Op de grond'], ['palen', 'Op palen']], 'De flat staat', V.bouw)}${vak}`;
  const D = () => dooi(V.warmer, V.bouw), teken = t => permafrost(D(), V.warmer, V.bouw, t);
  const f = () => { const d = D(); pas('warmer', `${nl(V.warmer, 1)} °C`); zin(`<b>In de zomer ontdooit ${nl(d.veld, 1)} meter.</b> ${V.bouw === 'geen' ? '' : `Onder de flat is dat ${nl(d.huis, 1)} meter. ${d.zak > .5 ? 'De grond zakt weg en de flat scheurt.' : d.zak > .1 ? 'De grond begint te zakken.' : 'De flat staat stevig.'} ${V.bouw === 'palen' ? 'Koude lucht waait eronderdoor.' : 'Warmte uit de flat verwarmt de grond.'}`} ${V.warmer ? 'Uit de ontdooide grond komen koolstofdioxide en methaan. Dat versterkt de opwarming.' : ''}`, d.zak > .5 && V.bouw !== 'geen' ? 'bad' : 'info'); stilstaand(teken); };
  toon('', { kop: 'Bouwen op bevroren grond', onder: 'Schets. Echte dieptes verschillen sterk per plek. Het gas is in het echt niet te zien.', grafiek: filmvak('Doorsnede van bevroren grond met een ontdooide bovenlaag en een flatgebouw.', 440) + echt(FOTO.permafrost) }); film(teken);
  koppel(V, ['warmer', 'bouw'], f); f();
}

const ROND = [[-10, 130], [-9, 240], [10, 850], [10, 380], [19, 540], [22, 20], [27, 1400], [27, 2300]], HE = { helling: 22, regen: 8, dek: 'kaal', maat: 'geen' }, SA = sahel({ vee: 32, trek: false, hout: true }), ZO = { wijze: 'geul', grond: 'klei', drain: false };
const FILMS = {
  kring: ['Voedingsstoffen gaan rond in drie soorten bos', 430, t => { const k = ['tropisch', 'loof', 'naald'][Math.floor(t / 4) % 3]; return kringloop(k, 0, false, 100, t); }], zones: ['Verschillende klimaten geven andere planten en bodems', 430, t => { const [T, P] = ROND[Math.floor(t / 3.5) % 8]; return zone(landschap(T, P), T, P, t); }],
  banden: ['Zes landschapszones van pool naar evenaar', 430, banden], helling: ['Regen spoelt grond van een kale helling. Daarna met gras.', 430, t => { const o = t % 14 < 8 ? HE : { ...HE, dek: 'gras' }; return helling(o, erosie(o), t); }],
  zout: ['Het grondwater stijgt en er komt zout op de akker', 440, t => { const j = Math.min(24, Math.floor((t % 15) * 2.2)); return zoutakker(akker(ZO, j), ZO, j, t); }], sahel: ['Een weidegebied raakt kaal tijdens een droogte', 440, t => weide(SA, { vee: 32, hout: true }, Math.min(40, (t % 17) * 2.9), t)]
};
for (const u of UITLEG) if (u.film) { const [naam, h, teken] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'landschapszones', foto: FOTO, begin: 'toendra', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['zone', 'Maak een landschap', proefZone], ['kijk', 'Welke zone zie je?', proefKijk], ['bos', 'Drie bossen', proefBos], ['helling', 'Houd de bodem vast', proefHelling], ['sahel', 'Hoeveel vee kan dit land aan?', proefSahel], ['zout', 'Zout op de akker', proefZout], ['dooi', 'Een flat op bevroren grond', proefDooi]],
  samen: [['Bouwt op', 'planten, humus, wortels, voedselkringloop · duizenden jaren'], ['Breekt af', 'kaal land, te veel vee, te veel water, opwarming · soms een paar jaar']],
  verder: [['../waterbalans/index.html', 'Waterbalans en watertekort'], ['../boerenlab-sahel.html', 'Boer in de Sahel'], ['../van-berg-tot-zandkorrel/index.html', 'Van berg tot zandkorrel']] });
