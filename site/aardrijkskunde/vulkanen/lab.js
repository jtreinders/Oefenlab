import { startLab, toon, balken, schuif, seg, lijst, koppel, nl, $ } from '../fotolab.js';
import { filmvak, film, klok, echt, legenda } from '../beweging.js';
import { plates, land, boundaries } from '../platentektonieklab/kaartdata.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN, VULKANEN, SOORT } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { uitbarsting, soortMagma, lijktOp, logVisc, HAWAII, cmPerJaar, GEVAAR, aankomst } from './model.js';
import { berg, opbouw, schaal, caldera, CALDERAFASE, hotspot, gevaar, smeltlijn } from './beeld.js';

const V = { si: 50, gas: 1, soort: 'dun', fase: 0, v: 9, eiland: 'kauai', vulkaan: 'fuji', oorzaak: '', g: 'pyro', km: 12 };
const pas = (id, t) => { $('#o-' + id).textContent = t; };
const TYPE = {
  rustig: ['Rustige uitbarsting', 'Effusief. Het gas ontsnapt en dunne lava stroomt ver weg. Hierbij hoort een schildvulkaan.', 'touwlava'],
  fontein: ['Lavafontein', 'Vooral effusief. Er zit veel gas in, maar het kan snel weg uit het dunne magma. Het spuit lava omhoog.', 'fontein'],
  dik: ['Dikke lavastroom', 'Er is weinig gas. De taaie lava komt niet ver en stapelt zich op. De helling wordt steiler.', 'strato'],
  dom: ['Lavadom', 'Er is bijna geen gas. Het magma is zo taai dat het als een prop uit de krater wordt geduwd. Loopt de druk later toch op, dan kan zo’n dom exploderen.', 'obsidiaan'],
  explosief: ['Explosieve uitbarsting', 'Het gas zit gevangen. De druk loopt op tot het magma in stukken vliegt. Hierbij hoort een stratovulkaan.', 'plinisch']
};

/* ---------- 1 ---------- */
function proefMagma(el) {
  el.innerHTML = `<p>Je mengt zelf magma. Voorspel eerst: wordt de uitbarsting rustig of explosief? Probeer daarna alle vijf de soorten te vinden.</p>
    ${schuif('si', 'Silica in het magma', 48, 74, 1, V.si)}${schuif('gas', 'Gas in het magma', .5, 6, .5, V.gas)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const r = uitbarsting(V.si, V.gas), [kop, t, foto] = TYPE[r.type], m = soortMagma(V.si); pas('si', `${V.si}% (${m})`); pas('gas', `${nl(V.gas, 1)}%`);
    $('#uit').innerHTML = balken([['taaiheid', logVisc(V.si), lijktOp(r.v), '#c8452b'], ['explosieve kracht', r.kracht * 8.4, r.kracht < .1 ? 'klein' : r.kracht < .22 ? 'matig' : r.kracht < .5 ? 'groot' : 'zeer groot', '#6f6a68']], 8.4);
    $('#zin').innerHTML = `<b>${kop}.</b> ${t}`;
    toon('', { kop, onder: 'Rechts zie je een druppel magma door een vergrootglas. Vorm en tempo zijn schematisch.', grafiek: filmvak(`${kop}. ${t}`, 440) + legenda([['#ffffff', 'gasbel'], ['#e8552b', 'lava'], ['#6f6a68', 'as']]) + echt(FOTO[foto]) }); film(q => berg(V.si, V.gas, q)); };
  koppel(V, ['si', 'gas'], f); f();
}
/* ---------- 2 ---------- */
function proefOpbouw(el) {
  let n = 0, start = -9;
  el.innerHTML = `<p>Kies een soort magma. Laat de vulkaan daarna een aantal keer uitbarsten. Hoe verandert de vorm?</p>
    ${seg('soort', [['dun', 'Dun magma'], ['taai', 'Taai magma']], 'Magma', V.soort)}<div class="actions"><button type="button" class="btn" id="barst">Laat uitbarsten</button><button type="button" class="btn sec" id="leeg">Opnieuw</button></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const dun = V.soort === 'dun'; $('#barst').disabled = n >= 12;
    $('#zin').innerHTML = !n ? 'Er is nog geen vulkaan. Druk op <b>Laat uitbarsten</b>.' : dun ? `<b>Schildvulkaan.</b> De lava stroomt ver weg. De berg wordt vooral breder.${n >= 6 ? ' Na zes keer is hij nog steeds bijna plat.' : ''}` : `<b>Stratovulkaan.</b> ${n % 2 ? 'Taaie lava blijft dicht bij de krater liggen.' : 'Er valt een laag as en puin rond de krater.'} De berg wordt steil.`;
    toon('', { kop: dun ? 'Dunne lava bouwt breed' : 'As en taaie lava bouwen steil', onder: 'De doorsnede is schematisch. Onderaan staan twee echte vulkanen met hoogte en breedte op dezelfde schaal.', grafiek: filmvak(`Doorsnede van een vulkaan na ${n} uitbarstingen met ${dun ? 'dun' : 'taai'} magma.`, 430) + legenda(dun ? [['#5b5552', 'gestolde basaltlava'], ['#e8552b', 'nieuwe lava']] : [['#7a4a3a', 'taaie lava'], ['#cfc6bb', 'as en puin']]) + schaal() + echt(FOTO[dun ? 'maunaloa' : 'strato']) }); film(t => opbouw(V.soort, n, t - start, t)); };
  koppel(V, ['soort'], () => { n = 0; start = -9; f(); }); f();
  $('#barst').onclick = () => { n++; start = klok(); f(); }; $('#leeg').onclick = () => { n = 0; f(); };
}
/* ---------- 3 ---------- */
function proefCaldera(el) {
  el.innerHTML = `<p>Schuif door de tijd en volg de magmakamer onder de vulkaan. Wat draagt het gewicht van de berg?</p>${schuif('fase', 'Tijd', 0, 100, 1, V.fase)}<div class="actions"><button type="button" class="btn sec" id="speel">▶ Speel af</button></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  let loop = 0; const stop = () => { clearInterval(loop); loop = 0; if ($('#speel')) $('#speel').textContent = '▶ Speel af'; };
  const zin = () => { const [a, b] = CALDERAFASE(V.fase / 100), h = `<b>${a}.</b> ${b}`; pas('fase', a.toLowerCase()); if ($('#zin').innerHTML !== h) $('#zin').innerHTML = h; };
  toon('', { kop: 'Van vulkaan naar caldera', onder: 'De uitbarsting duurt uren tot dagen. Het vollopen en de groei van een nieuwe vulkaan duren jaren tot duizenden jaren.', grafiek: filmvak('Doorsnede van een vulkaan met een magmakamer die leegloopt, waarna het dak instort.', 440) + legenda([['#c8452b', 'magma'], ['#3a3432', 'lege ruimte'], ['#5aa9cf', 'water']]) + echt(FOTO.craterlake) + echt(FOTO.santorini) }); film(t => caldera(V.fase / 100, t));
  koppel(V, ['fase'], () => { stop(); zin(); teken(); }); zin();
  const teken = () => { if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = caldera(V.fase / 100, 3); };
  $('#speel').onclick = () => { if (loop) return stop(); if (V.fase >= 100) V.fase = 0; $('#speel').textContent = 'Stop'; loop = setInterval(() => { const s = $('#s-fase'); if (!s || V.fase >= 100) return stop(); s.value = ++V.fase; zin(); teken(); }, 130); };
}
/* ---------- 4 ---------- */
function proefHotspot(el) {
  const keus = HAWAII.filter(h => h.km);
  el.innerHTML = `<p>De hotspot blijft op zijn plaats, de plaat schuift eroverheen. Verander de snelheid. Wat gebeurt er met de afstand tussen de eilanden?</p>${schuif('v', 'Snelheid van de plaat', 3, 14, 1, V.v)}<div class="fb info" id="zin" aria-live="polite"></div>
    <h3>Reken aan de echte rij van Hawaï</h3>${lijst('eiland', keus.map(h => [h.id, h.naam]), 'Kies een vulkaan', V.eiland)}<div id="uit"></div>`;
  const f = () => { pas('v', `${V.v} cm per jaar`); $('#zin').innerHTML = `In 1 miljoen jaar schuift deze plaat <b>${V.v * 10} km</b> op. ${V.v <= 5 ? 'De vulkanen staan dicht op elkaar en groeien in elkaar over.' : V.v >= 11 ? 'De vulkanen staan ver uit elkaar.' : 'Er ontstaat een rij losse eilanden.'}`; };
  const g = () => { const h = HAWAII.find(x => x.id === V.eiland), r = h.km / h.mln; $('#uit').innerHTML = `<p>${h.naam} ligt <b>${nl(h.km)} km</b> van de actieve Kilauea en is ongeveer <b>${nl(h.mln, 2)} miljoen jaar</b> oud.</p><details class="stappen"><summary>Bekijk de berekening</summary><p>${nl(h.km)} km : ${nl(h.mln, 2)} miljoen jaar = ${nl(r, 0)} km per miljoen jaar. Dat is <b>${nl(cmPerJaar(h.km, h.mln), 0)} cm per jaar</b>.</p>${h.mln < 2.5 ? '<p>Bij jonge vulkanen is dit getal onzeker. Een vulkaan is lang actief, dus de ouderdom ligt niet precies vast.</p>' : ''}</details>`; };
  toon('', { kop: 'Een rij eilanden', onder: 'Afstand en ouderdom kloppen met elkaar. De hoogte van de vulkanen en de dikte van de plaat zijn uitvergroot. Oude eilanden slijten af en zakken onder water.', grafiek: filmvak('Een plaat schuift over een hotspot. Er ontstaat een rij vulkanen die steeds ouder wordt.', 440) + legenda([['#5b5552', 'actieve vulkaan'], ['#6f8f4a', 'uitgedoofd eiland'], ['#7d8f96', 'onder water']]) + echt(FOTO.hawaii) }); film(t => hotspot(V.v, t));
  koppel(V, ['v'], f); koppel(V, ['eiland'], g); f(); g();
}
/* ---------- 5 ---------- */
const kaart = (id, aan) => `<svg viewBox="0 20 720 280" role="img" aria-label="Wereldkaart met plaatgrenzen en elf vulkanen"><g opacity=".5">${plates}</g><path d="${land}" fill="#f3f1df" fill-opacity=".8" stroke="#688586" stroke-width=".75"/><path d="${boundaries}" fill="none" stroke="#1d3a4d" stroke-width="2.4"/>${VULKANEN.map(v => { const x = (v.lon + 180) * 2, y = (90 - v.lat) * 2, on = v.id === id; return `<path class="vp" data-vp="${v.id}" d="M${x} ${y - (on ? 13 : 8)}l${on ? 12 : 7} ${on ? 20 : 12}h${on ? -24 : -14}Z" fill="${on ? '#b3261e' : '#fff'}" stroke="#1d211c" stroke-width="2"><title>${v.naam}</title></path>`; }).join('')}</svg>`;
function proefKaart(el) {
  el.innerHTML = `<p>Kies een vulkaan en kijk waar hij ligt. Waardoor is hij ontstaan? Kies eerst zelf.</p>${lijst('vulkaan', VULKANEN.map(v => [v.id, `${v.naam} (${v.land})`]), 'Vulkaan', V.vulkaan)}<div id="gok"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const nieuw = () => { const v = VULKANEN.find(x => x.id === V.vulkaan); V.oorzaak = ''; $('#gok').innerHTML = seg('oorzaak', Object.entries(SOORT), 'Oorzaak', ''); $('#zin').textContent = 'Ligt de vulkaan bij een plaatgrens? En is daar een trog, of gaan de platen uit elkaar?';
    toon('', { kop: v.naam, onder: 'De donkere lijnen zijn plaatgrenzen. Je kunt een vulkaan ook op de kaart aantikken.', grafiek: kaart(v.id) }); document.querySelectorAll('[data-vp]').forEach(p => { p.style.cursor = 'pointer'; p.onclick = () => { V.vulkaan = $('#k-vulkaan').value = p.dataset.vp; nieuw(); }; });
    koppel(V, ['oorzaak'], () => { const goed = V.oorzaak === v.soort; $('#zin').innerHTML = `<b>${goed ? 'Goed.' : `Nee. Het juiste antwoord is: ${SOORT[v.soort].toLowerCase()}.`}</b> ${v.t}`; }); };
  koppel(V, ['vulkaan'], nieuw); nieuw();
}
/* ---------- 6 ---------- */
function proefGevaar(el) {
  let begin = klok(); el.innerHTML = `<p>Jij adviseert de burgemeester. Hoe ver ligt het dorp, en hoeveel tijd hebben de bewoners nog als het gevaar op weg is?</p>${seg('g', Object.entries(GEVAAR).map(([k, g]) => [k, g.naam]), 'Gevaar', V.g)}${schuif('km', 'Afstand van krater tot dorp', 2, 100, 2, V.km)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const G = GEVAAR[V.g], m = aankomst(V.g, V.km), tijd = m === null ? '' : m < 90 ? `${nl(m, 0)} minuten` : `${nl(m / 60, 1)} uur`; pas('km', `${V.km} km`); begin = klok();
    $('#zin').innerHTML = m === null ? `<b>Het dorp wordt in dit model niet geraakt.</b> Een ${G.naam.toLowerCase()} komt meestal niet verder dan ongeveer ${G.bereik} km. Bij een heel zware uitbarsting kan dat wel.` : `<b>Na ongeveer ${tijd} is het dorp bereikt.</b> ${G.t}`;
    toon('', { kop: G.naam, onder: `Gerekend met ongeveer ${G.v} km per uur. In het echt verschilt de snelheid sterk per helling en per uitbarsting. Het dorp ligt in een rivierdal.`, grafiek: filmvak(`${G.naam} op weg naar een dorp op ${V.km} kilometer.`, 430) + echt(FOTO[{ lava: 'spleet', pyro: 'gloedwolk', lahar: 'lahar', as: 'plinisch' }[V.g]]) }); film(t => gevaar(V.g, V.km, t, begin)); };
  koppel(V, ['g', 'km'], f); f();
}

/* films in de uitleg gebruiken dezelfde tekeningen als de proeven */
const slinger = (def, t) => { const c = (t % 14) / 10, r = def.teken(Math.min(1, c)); return r.svg.replace(/^<svg[^>]*>|<\/svg>$/g, ''); };
const FILMS = {
  druk: ['Heet gesteente stijgt op en smelt', 320, t => `<g transform="translate(230 0)">${slinger(DRUK, t)}</g>`], water: ['Water verlaagt de smelttemperatuur', 320, t => `<g transform="translate(230 0)">${slinger(NAT, t)}</g>`],
  rustig: ['Rustige uitbarsting van dun magma', 440, t => berg(50, 1, t)], explosief: ['Explosieve uitbarsting van taai magma', 440, t => berg(63, 5, t)],
  hotspot: ['Een plaat schuift over een hotspot', 440, t => hotspot(9, t)], caldera: ['Een magmakamer loopt leeg en het dak stort in', 440, t => caldera((t % 20) / 18 > 1 ? 1 : (t % 20) / 18, t)]
};
const DRUK = smeltlijn('druk'), NAT = smeltlijn('water');
const ONDER = { druk: 'De rode lijn is de smelttemperatuur op elke diepte. Rechts van de lijn smelt een deel van het gesteente.', water: 'Met water verschuift de smeltlijn naar links. Het gesteente zelf wordt niet heter.' };
for (const u of UITLEG) if (u.film) { const [naam, h, teken] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = ONDER[u.film] || 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'vulkanen', foto: FOTO, begin: 'fontein', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['magma', 'Meng je eigen magma', proefMagma], ['opbouw', 'Bouw een vulkaan', proefOpbouw], ['caldera', 'Het dak stort in', proefCaldera], ['hotspot', 'Een plaat over een hotspot', proefHotspot], ['kaart', 'Waarom ligt hij daar?', proefKaart], ['gevaar', 'Hoeveel tijd is er nog?', proefGevaar]],
  samen: [['Schildvulkaan', 'dun magma, weinig silica · effusief · breed en flauw · uit elkaar gaande platen en hotspots'], ['Stratovulkaan', 'taai magma, veel gas · explosief · hoog en steil · vooral bij subductie']],
  verder: [['../platentektonieklab/index.html', 'Platentektoniek en aardbevingen'], ['../van-berg-tot-zandkorrel/index.html', 'Van berg tot zandkorrel'], ['../zeestromen/index.html', 'Zeestromen']] });
