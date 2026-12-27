import { startLab, toon, schuif, seg, lijst, koppel, nl, $, $$ } from '../fotolab.js';
import { filmvak, film, klok, echt, legenda } from '../beweging.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { dwars, landschap, nino, warmte, zoneBij, GEWAS, past, MAAND, AFVOER, RIJN, piek, GEBIED, STOF, MIS, regeer, uitslag, LAND5, deel, gini, RAMP, PLAN, BUDGET, kosten, schade, stand } from './model.js';
import { kaart, dwarsbeeld, oceaan, berg, rivieren, doorsnede, platen, regeerbeeld, taart, dorp, bosweg } from './beeld.js';

const V = { breedte: -12, bergen: 'ja', passaat: 100, gewas: 'cacao', hoogte: 2600, maand: 0, rivier: '', stof: 'koper', plek: 'trog', slim: 0, pot: 0, land: 'bra', deelx: 0, weg: 'ja', park: 'nee', toezicht: 'nee' };
const pas = (id, t) => { $('#o-' + id).textContent = t; }, hoofd = s => s[0].toUpperCase() + s.slice(1), stil = () => document.querySelector('.filmknop')?.textContent.includes('Afspelen');
const zin = (html, soort = 'info') => { $('#zin').className = 'fb ' + soort; $('#zin').innerHTML = html; }, vak = '<div class="fb info" id="zin" aria-live="polite"></div>';
const ververs = teken => { const s = document.querySelector('.film svg'); if (s) s.innerHTML = teken(klok()); }; // meteen bijwerken, ook als de film op pauze staat of buiten beeld is

/* 1. wind tegen de Andes */
function proefDwars(el) {
  el.innerHTML = `<p>Je snijdt het continent door van west naar oost. Schuif van de evenaar naar het zuiden. Op welke breedte wisselen de natte en de droge kant om? Haal daarna de bergen weg.</p>${schuif('breedte', 'Breedte', -52, 4, 1, V.breedte)}${seg('bergen', [['ja', 'Met Andes'], ['nee', 'Zonder Andes']], 'Gebergte', V.bergen)}${vak}`;
  const D = () => dwars(V.breedte, V.bergen === 'ja'), teken = t => dwarsbeeld(D(), V.breedte, V.bergen === 'ja', t);
  const f = () => { const d = D(), b = V.breedte, nat = d.mm[0] > d.mm[2] ? 'westkant' : 'oostkant'; pas('breedte', b === 0 ? 'evenaar' : `${Math.abs(b)}° ${b > 0 ? 'noorderbreedte' : 'zuiderbreedte'}`);
    zin(V.bergen === 'nee' ? '<b>Een denkproef.</b> Zonder muur neemt de regen geleidelijk af met de afstand tot de zee waar de wind vandaan komt. De scherpe grens verdwijnt.' : d.wind === 'zwak' ? `<b>De wisselzone.</b> Hier daalt de lucht en is de wind zwak. Aan de westkust is het ${landschap(d.mm[0], 0, b)}.` : `<b>De ${nat} is nat.</b> ${d.wind === 'oost' ? 'De passaat waait uit het oosten.' : d.wind === 'west' ? 'De wind waait hier uit het westen.' : 'Aan beide kanten waait vochtige zeelucht het land op.'} Westkust: ${landschap(d.mm[0], 0, b)}. Voet aan de oostkant: ${landschap(d.mm[2], 2, b)}.`); ververs(teken); };
  toon('', { kop: 'Van de Grote Oceaan naar de Atlantische Oceaan', onder: 'Neerslag per jaar, afgerond, van plaatsen op ongeveer deze breedte. Hoogte en afstand zijn niet op schaal.', grafiek: filmvak('Doorsnede van Zuid-Amerika met wind, regen, gebergte en begroeiing.', 430) + echt(FOTO.atacama) }); film(teken);
  koppel(V, ['breedte', 'bergen'], f); f();
}
/* 2. El Niño */
function proefNino(el) {
  el.innerHTML = `<p>Jij bedient de passaat. Voorspel eerst: wat gebeurt er met de vis en met de regen in Peru als de wind wegvalt?</p>${schuif('passaat', 'Kracht van de passaat', 0, 130, 5, V.passaat)}${vak}`;
  const teken = t => oceaan(nino(V.passaat), t), W = { 'El Niño': 'De warme laag is dik en het koude water komt niet meer boven. Vissers in Peru vangen weinig en in de woestijn valt zware regen. In Indonesië is het juist droog.', tussenin: 'Er komt minder koud water boven. De vis wordt al schaarser.', normaal: 'Warm water ligt bij Indonesië. Bij Peru komt koud water met veel voedsel omhoog.', 'La Niña': 'De passaat is extra sterk. Bij Peru is het zeewater kouder dan normaal en in Indonesië valt extra veel regen.' };
  const f = () => { const n = nino(V.passaat); pas('passaat', `${V.passaat} procent`); zin(`<b>${hoofd(n.naam)}.</b> ${W[n.naam]} Zeewater bij Peru: ongeveer ${nl(n.temp, 0)} °C.`, n.naam === 'El Niño' ? 'bad' : 'info'); ververs(teken); };
  toon('', { kop: 'Dwars door de Grote Oceaan', onder: 'Schema bij de evenaar. De dikte van de warme laag is sterk vergroot. In het echt duurt zo’n omslag maanden.', grafiek: filmvak('Doorsnede van de oceaan met wind, warm en koud water, vis en regenwolken.', 430) + echt(FOTO.kust) }); film(teken);
  koppel(V, ['passaat'], f); f();
}
/* 3. boer op de helling */
function proefHoogte(el) {
  el.innerHTML = `<p>Je bent boer in de tropische Andes. Zoek voor elk gewas een goede hoogte. Kun je één akker vinden waar twee gewassen passen?</p>${lijst('gewas', Object.entries(GEWAS).map(([k, g]) => [k, g[0]]), 'Gewas of vee', V.gewas)}${schuif('hoogte', 'Hoogte', 0, 5400, 100, V.hoogte)}${vak}`;
  const teken = t => berg(V.hoogte, V.gewas, past(V.gewas, V.hoogte), t);
  const f = () => { const p = past(V.gewas, V.hoogte), g = GEWAS[V.gewas], z = zoneBij(V.hoogte); pas('hoogte', `${nl(V.hoogte)} m`); const ook = Object.keys(GEWAS).filter(k => k !== V.gewas && past(k, V.hoogte) === 'goed').map(k => GEWAS[k][0].toLowerCase());
    zin(`<b>${p === 'goed' ? 'Dat groeit goed.' : p === 'warm' ? 'Te warm.' : 'Te koud.'}</b> ${g[3]} Je zit in het ${z[1].toLowerCase()} (${z[2]}), met gemiddeld ${nl(warmte(V.hoogte), 0)} °C. ${p === 'goed' && ook.length ? `Hier past ook ${ook.join(' en ')}.` : ''}`, p === 'goed' ? 'good' : 'bad'); ververs(teken); };
  toon('', { kop: 'Klimaten boven elkaar', onder: 'Voor een berg vlak bij de evenaar. De grenzen verschillen per streek en liggen verder van de evenaar lager.', grafiek: filmvak('Een berghelling met vijf hoogtezones en een thermometer.', 430) + echt(FOTO.terras) }); film(teken);
  koppel(V, ['gewas', 'hoogte'], f); f();
}
/* 4. drie rivieren */
function proefRivier(el) {
  el.innerHTML = `<p>Loop het jaar door. De donkere band is de zwaarste regen. Welke rivier piekt wanneer, en waarom?</p>${schuif('maand', 'Maand', 0, 11, 1, V.maand)}${seg('rivier', [['', 'Alle drie'], ...Object.entries(AFVOER).map(([k, a]) => [k, a[0]])], 'Laat zien', V.rivier)}${vak}`;
  const teken = t => rivieren(V.maand, V.rivier, t);
  const f = () => { const m = V.maand, r = V.rivier; pas('maand', MAAND[m]); if (r) { const [n, v] = AFVOER[r], p = piek(r); zin(`<b>${n}: ${nl(v[m])}\u202f000 m³ per seconde.</b> Dat is ${nl(Math.round(v[m] / RIJN))} keer de Rijn. ${m === p ? 'Dit is de piek van het jaar.' : `De piek valt in ${MAAND[p]}.`} De hoogste maand is ${nl(Math.max(...v) / Math.min(...v), 1)} keer de laagste.`, m === p ? 'good' : 'info'); }
    else zin(m >= 5 && m <= 8 ? '<b>De regengordel ligt in het noorden.</b> De Orinoco zwelt op en de Paraná is laag.' : m <= 2 || m === 11 ? '<b>De regengordel ligt in het zuiden.</b> De Paraná is hoog en de Orinoco is bijna leeg.' : '<b>De regengordel trekt over de evenaar.</b> De rivieren reageren pas later: water heeft weken nodig om de monding te bereiken.'); ververs(teken); };
  toon('', { kop: 'Regen en afvoer door het jaar', onder: 'Afgeronde benadering van lange meetreeksen. De regengordel is vereenvoudigd tot een rechte band.', grafiek: filmvak('Kaart van Zuid-Amerika met een schuivende regenband en drie rivieren, met staafdiagrammen van de afvoer.', 500) + echt(FOTO.rivier) }); film(teken);
  koppel(V, ['maand', 'rivier'], f); f();
}
/* 5. waar ga je boren? */
function proefStof(el) {
  el.innerHTML = `<p>Je zoekt een grondstof. Kies een plek in de doorsnede. Bedenk eerst hoe de grondstof ontstaat. Eén grondstof kun je op twee plekken vinden.</p>${seg('stof', Object.entries(STOF).map(([k, s]) => [k, s[0]]), 'Ik zoek', V.stof)}${lijst('plek', Object.entries(GEBIED), 'Ik boor hier', V.plek)}${vak}`;
  const goed = () => STOF[V.stof][1].includes(V.plek), teken = t => doorsnede(V.stof, V.plek, goed(), t);
  const f = id => { zin(goed() ? `<b>Raak.</b> ${STOF[V.stof][2]}` : `<b>Hier vind je geen ${STOF[V.stof][0].toLowerCase()} die de moeite waard is.</b> ${MIS[V.plek]}`, goed() ? 'good' : id ? 'bad' : 'info'); ververs(teken); };
  toon('', { kop: 'De ondergrond van west naar oost', onder: 'Schema. In het echt liggen er ook ertsen buiten deze gebieden, maar dit is het grote patroon.', grafiek: filmvak('Doorsnede met trog, Andes, zoutmeer, bekken, oud schild en zeebodem. Een boor gaat de grond in.', 430) + echt(FOTO.salar) }); film(teken);
  koppel(V, ['stof', 'plek'], f); f();
}
/* 6. regeer een koperland */
function proefRegeer(el) {
  let begin = -99, r, klaar = true;
  el.innerHTML = `<p>Je regeert twintig jaar een land dat koper verkoopt. De prijs ken je niet van tevoren. Hoeveel van de opbrengst zet je opzij? De rest gaat naar zorg, school en lonen. Voorkom een crisis én zorg dat het land straks minder van koper leeft.</p>${schuif('slim', 'Investeren in onderwijs en bedrijven', 0, 40, 5, V.slim)}${schuif('pot', 'In de spaarpot', 0, 40, 5, V.pot)}<div class="actions"><button type="button" class="btn" id="speel">▶ Speel twintig jaar af</button></div>${vak}`;
  const teken = t => { const j = Math.min(19.99, (t - begin) * 2); if (j > 19.9 && !klaar) { klaar = true; einde(); } return regeerbeeld(r, begin < -9 ? 0 : j, t); };
  const einde = () => { const u = uitslag(r), c = u.crisis; zin(`<b>${c ? `${c} ${c === 1 ? 'crisisjaar' : 'crisisjaren'}` : 'Geen enkel crisisjaar'}.</b> ${u.ander} procent van het inkomen komt nu uit iets anders dan koper. ${c && V.pot < 10 ? 'Toen de prijs zakte, was er geen spaarpot.' : ''} ${r[0].crisis ? 'In het begin legde je zoveel opzij, dat scholen en ziekenhuizen te weinig kregen.' : ''} ${!c && u.ander < 30 ? 'Je kwam de dip door, maar het land hangt nog aan de koperprijs.' : ''} ${!c && u.ander >= 45 ? 'Knap: je hebt gespaard én het land veranderd.' : ''}`, c > 1 ? 'bad' : u.ander >= 45 ? 'good' : 'info'); };
  const zet = () => { r = regeer({ slim: V.slim, pot: V.pot }); }, f = () => { pas('slim', `${V.slim} procent`); pas('pot', `${V.pot} procent`); zet(); begin = -99; klaar = true; zin('De bruine staaf is koper, de groene is al het andere. De blauwe lijn is wat je uitgeeft, de stippellijn wat er nodig is.'); ververs(teken); };
  zet(); toon('', { kop: 'Inkomen van een koperland', onder: 'Verzonnen land en prijzen. De op en neer gaande prijs lijkt op echte grondstofprijzen. Een rood driehoekje is een crisisjaar.', grafiek: filmvak('Staven per jaar met inkomen uit koper en ander inkomen, met een lijn voor de uitgaven.', 440) + legenda([['#c4713a', 'koper'], ['#4f8f3d', 'ander inkomen'], ['#1f5f8a', 'uitgaven']]) + echt(FOTO.koper) }); film(teken);
  koppel(V, ['slim', 'pot'], f); $('#speel').onclick = () => { zet(); if (stil()) { begin = klok() - 20; klaar = true; einde(); ververs(teken); } else { begin = klok(); klaar = false; zin('De jaren lopen. Kijk wat er gebeurt als de prijs zakt.'); } }; f();
}
/* 7. verdeel het inkomen */
function proefDeel(el) {
  el.innerHTML = `<p>Kijk hoe elke 100 munten zijn verdeeld over vijf groepen, van arm naar rijk. Voer daarna een belasting in: iedereen levert een deel in en dat wordt gelijk verdeeld. Hoeveel is er nodig om op Nederland te lijken?</p>${lijst('land', Object.entries(LAND5).map(([k, l]) => [k, l[0]]), 'Land', V.land)}${schuif('deelx', 'Inleveren en gelijk verdelen', 0, 60, 5, V.deelx)}${vak}`;
  let t0 = klok(); const teken = t => taart(LAND5[V.land][2], V.deelx, t - t0);
  const f = id => { const [n, j, v, g] = LAND5[V.land], w = deel(v, V.deelx), x = gini(w); pas('deelx', `${V.deelx} procent`); if (id === 'land' && !stil()) t0 = klok(); else t0 = klok() - 5; zin(V.deelx ? `<b>Gini met vijf groepen: ${nl(x, 2)}.</b> Dat was ${nl(gini(v), 2)}. De armste groep krijgt nu ${nl(w[0], 0)} van de 100 munten. ${x <= gini(LAND5.nld[2]) + .005 && V.land !== 'nld' ? 'Je zit op het niveau van Nederland.' : ''}` : `<b>${n} (${j}): Gini ${nl(g / 100, 2)}.</b> De rijkste groep krijgt ${nl(v[4] / v[0], 0)} keer zoveel als de armste. Met alleen vijf groepen kom je uit op ${nl(gini(v), 2)}, iets te laag.`); ververs(teken); };
  toon('', { kop: 'Van munten naar Lorenzcurve', onder: 'Cijfers: Wereldbank. Bij Nederland gaat het om besteedbaar inkomen, dus na belastingen en uitkeringen. Dat maakt de landen niet helemaal vergelijkbaar.', grafiek: filmvak('Vijf mensen met stapels munten en daarnaast de Lorenzcurve.', 440) + echt(FOTO.contrast) }); film(teken);
  koppel(V, ['land', 'deelx'], f); f();
}
/* 8. bescherm het dorp */
const RIJ = ['lahar', 'bui', 'beving']; let beurt = 0;
function proefRamp(el) {
  let keuze = [], ramp = null, begin = 0, klaar = true;
  el.innerHTML = `<p>Je bent burgemeester van een dorp onder een vulkaan. Je hebt vier munten. Je weet niet welke ramp er komt. Wat koop je?</p><div class="keuze"><span class="small" id="l-plan">Maatregelen (prijs in munten)</span><span class="seg" role="group" aria-labelledby="l-plan">${Object.entries(PLAN).map(([k, p]) => `<button type="button" data-plan="${k}" aria-pressed="false">${p[0]} · ${p[1]}</button>`).join('')}</span></div><div class="actions"><button type="button" class="btn" id="speel">Laat de tijd lopen</button><button type="button" class="btn sec" id="weer">Opnieuw kiezen</button></div>${vak}`;
  const u = t => ramp ? Math.min(1, (t - begin) / 5) : null, teken = t => { if (ramp && !klaar && u(t) >= 1) { klaar = true; einde(); } return dorp(keuze, ramp, u(t), t); }, over = () => BUDGET - kosten(keuze);
  const einde = () => { const s = schade(ramp, keuze), n = Math.round(s.risico * 100), h = p => keuze.includes(p); const tip = ramp === 'lahar' ? (h('sirene') && !h('kaart') && !h('oefen') ? 'Het alarm ging af, maar niemand wist waar het veilig was.' : h('kaart') && !h('sirene') && !h('wijk') ? 'Het gevaar stond op de kaart, maar niemand werd gewaarschuwd.' : '') : ramp === 'beving' ? (h('bouw') ? 'Sterke huizen bleven staan.' : 'Een aardbeving kun je niet voorspellen. Alleen sterk bouwen en oefenen helpen dan.') : h('bos') ? 'Het bos hield een deel van de helling vast.' : 'De kale helling gleed naar beneden.';
    zin(`<b>${RAMP[ramp][0]}: ${n < 1 ? 'bijna geen' : n} van elke 100 bewoners getroffen.</b> Aard ${nl(s.aard, 1)} × blootstelling ${nl(s.bloot, 2)} × kwetsbaarheid ${nl(s.kwets, 2)}. ${tip} Probeer het nog eens: er kan een andere ramp komen.`, n > 50 ? 'bad' : n < 25 ? 'good' : 'info'); };
  const f = () => { $$('#proef [data-plan]').forEach(b => { const k = b.dataset.plan, aan = keuze.includes(k); b.setAttribute('aria-pressed', String(aan)); b.disabled = !!ramp || !aan && PLAN[k][1] > over(); }); $('#speel').disabled = !!ramp; if (!ramp) zin(`<b>Nog ${over()} ${over() === 1 ? 'munt' : 'munten'}.</b> Denk aan de drie factoren: aard, blootstelling en kwetsbaarheid.`); ververs(teken); };
  $$('#proef [data-plan]').forEach(b => b.onclick = () => { const k = b.dataset.plan; keuze = keuze.includes(k) ? keuze.filter(x => x !== k) : [...keuze, k]; f(); });
  $('#speel').onclick = () => { ramp = RIJ[beurt++ % 3]; klaar = false; begin = klok(); zin('Er gebeurt iets. Kijk naar de berg, de helling en de huizen.'); f(); if (stil()) { begin = klok() - 5; ververs(teken); } }; $('#weer').onclick = () => { ramp = null; keuze = []; klaar = true; f(); };
  toon('', { kop: 'Een dorp in de Andes', onder: 'Verzonnen dorp. De getallen laten zien hoe de factoren samenwerken; het zijn geen voorspellingen.', grafiek: filmvak('Een dorp aan een rivier onder een vulkaan, met een wijk op een steile helling.', 430) + echt(FOTO.quito) }); film(teken); f();
}
/* 9. een weg door het bos */
function proefBos(el) {
  let begin = -99, klaar = true; const o = () => ({ weg: V.weg, park: V.park, toezicht: V.toezicht });
  el.innerHTML = `<p>Er komt een plan voor een weg door het regenwoud. Voorspel welk deel van het bos er na veertig jaar nog staat. Zoek daarna een keuze die minstens 80 procent spaart, mét weg.</p>${seg('weg', [['ja', 'Aanleggen'], ['nee', 'Niet aanleggen']], 'Weg', V.weg)}${seg('park', [['nee', 'Nee'], ['ja', 'Ja']], 'Beschermd gebied', V.park)}${seg('toezicht', [['nee', 'Weinig'], ['ja', 'Streng']], 'Controle op illegale kap', V.toezicht)}<div class="actions"><button type="button" class="btn" id="speel">▶ Speel veertig jaar af</button></div>${vak}`;
  const jaar = t => begin < -9 ? 0 : Math.min(40, (t - begin) * 4), teken = t => { const j = jaar(t); if (j >= 40 && !klaar) { klaar = true; einde(); } return bosweg(o(), Math.floor(j), t); };
  const einde = () => { const s = stand(o(), 40); zin(`<b>Na veertig jaar staat er nog ${s.bos} procent bos.</b> Akkers ${s.akker}, weiden ${s.vee} en soja ${s.soja} procent. ${V.weg === 'nee' ? 'Zonder weg wordt er alleen langs de rivier gekapt. Bewoners missen dan wel vervoer naar een ziekenhuis en markt.' : V.toezicht === 'ja' ? 'Controle maakt het verschil: een deel van de kap gaat niet door.' : V.park === 'ja' ? 'Binnen de stippellijn blijft het meeste staan. Daarbuiten gaat de kap gewoon door.' : 'Kijk naar de zijwegen: daar begon het.'}`, s.bos >= 80 ? 'good' : s.bos < 55 ? 'bad' : 'info'); };
  const f = () => { begin = -99; klaar = true; zin('Donkergroen is bos, geel een akker, lichtgroen een weide en lichtgeel soja.'); ververs(teken); };
  toon('', { kop: 'Boven het Amazonegebied', onder: 'Verzonnen gebied van bovenaf. De volgorde akker, weide, soja komt in het echt vaak voor, maar niet overal.', grafiek: filmvak('Bovenaanzicht van regenwoud met een rivier en een weg. Vakjes veranderen in akker, weide en soja.', 430) + legenda([['#2f7a3a', 'bos'], ['#c9b04a', 'akker'], ['#a8c46a', 'weide'], ['#e0d27a', 'soja']]) + echt(FOTO.rondonia) }); film(teken);
  koppel(V, ['weg', 'park', 'toezicht'], f); $('#speel').onclick = () => { if (stil()) { begin = klok() - 10; klaar = true; einde(); ververs(teken); } else { begin = klok(); klaar = false; zin('Let op de zijwegen.'); } }; f();
}

const HH = [[500, 'cacao'], [1500, 'koffie'], [2600, 'mais'], [3500, 'aardappel'], [4300, 'lama']], BB = [-3, -12, -23, -33, -45], SS = [['koper', 'andes'], ['ijzer', 'schild'], ['olie', 'bekken'], ['olie', 'plat'], ['lithium', 'zout']], R0 = regeer({ slim: 0, pot: 0 }), R1 = regeer({ slim: 20, pot: 10 }), W1 = { weg: 'ja', park: 'ja', toezicht: 'nee' };
const FILMS = {
  kaart: ['Kaart met de vier grote delen van Zuid-Amerika', 520, kaart], platen: ['Steile subductie met vulkanen, daarna vlakke subductie zonder vulkanen', 430, t => platen(t % 16 >= 8, t)], dwars: ['Dwarsdoorsneden op vijf breedtes, van de evenaar naar het zuiden', 430, t => { const b = BB[Math.floor(t / 4.5) % 5]; return dwarsbeeld(dwars(b), b, true, t); }],
  nino: ['De passaat wordt zwakker en sterker. Het warme water schuift mee.', 430, t => oceaan(nino(Math.round(55 + 50 * Math.cos(t / 3.2))), t)], hoogte: ['Vijf gewassen op vijf hoogtes', 430, t => { const [h, g] = HH[Math.floor(t / 3.2) % 5]; return berg(h, g, 'goed', t); }],
  rivier: ['De regengordel schuift door het jaar en de rivieren volgen', 500, t => rivieren(Math.floor(t / 1.4) % 12, '', t)], stof: ['Boren naar vijf grondstoffen in verschillende ondergrond', 430, t => { const [s, g] = SS[Math.floor(t / 7) % 5]; return doorsnede(s, g, true, t); }],
  lorenz: ['Inkomensverdeling in Brazilië, Uruguay en Nederland', 440, t => { const k = ['bra', 'ury', 'nld'][Math.floor(t / 8) % 3]; return taart(LAND5[k][2], 0, t % 8); }], regeer: ['Twintig jaar inkomen: eerst zonder en dan met sparen en investeren', 440, t => regeerbeeld(t % 26 < 13 ? R0 : R1, Math.min(19.9, (t % 13) * 1.9), t)], weg: ['Ontbossing langs een weg in veertig jaar', 430, t => bosweg(W1, Math.min(40, Math.floor((t % 16) * 3.2)), t)]
};
for (const u of UITLEG) if (u.film) { const [naam, h, teken] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = u.id === 'platen' || u.id === 'delen' ? 'Schematische tekening.' : 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'zuidamerika', foto: FOTO, begin: 'amazone', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['dwars', 'Wind tegen de Andes', proefDwars], ['nino', 'Zet El Niño aan', proefNino], ['hoogte', 'Boer op de helling', proefHoogte], ['rivier', 'Drie rivieren', proefRivier], ['stof', 'Waar ga je boren?', proefStof], ['regeer', 'Regeer een koperland', proefRegeer], ['deel', 'Verdeel het inkomen', proefDeel], ['bos', 'Een weg door het bos', proefBos], ['ramp', 'Bescherm het dorp', proefRamp]],
  samen: [['Natuur', 'platen maken bergen en erts · wind en Andes verdelen de regen · de zon verschuift de regengordel'], ['Mens', 'grond en winst bij weinig mensen · afhankelijk van één prijs · kiezen: sparen, bewerken, beschermen']],
  verder: [['../globalisering/index.html', 'Globalisering'], ['../vulkanen/index.html', 'Vulkanen'], ['../landschapszones/index.html', 'Landschapszones']] });
