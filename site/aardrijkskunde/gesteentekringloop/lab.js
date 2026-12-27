import { startLab, toon, schuif, seg, lijst, koppel, nl, $, $$ } from '../fotolab.js';
import { filmvak, film, klok, echt, legenda } from '../beweging.js';
import { FOTO } from './foto.js';
import { UITLEG, ONDERDELEN, STENEN, GROEP, PLEKKEN, ONTSTAAN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { STAAT, PROCES, OPDRACHT, stap, route, KOEL, PLEK, tempOp, drukOp, omvorm, daling, hoogteNa, wortel, mlnJaar } from './model.js';
import { landschap, stolling, pers, veer, KLEUR } from './beeld.js';

const V = { staat: 'magma', opdracht: 'vrij', koel: 3, soort: 'zuur', porfier: 'nee', start: 'klei', plek: 'gewoon', km: 4, weg: 0, tempo: 5, steen: 0, groep: '', naam: '', spoor: 0, klik: '' };
const pas = (id, t) => { $('#o-' + id).textContent = t; };
const hussel = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const STENENRIJ = hussel(STENEN), SPOREN = hussel(ONTSTAAN);
const VOORBEELD = { magma: '', stolling: 'graniet', los: '', sediment: 'zandsteen', metamorf: 'gneis' };

/* ---------- 1. reis door de kringloop ---------- */
function proefKring(el) {
  let vorige = null, begin = -9, reis = [];
  el.innerHTML = `<p>Jij stuurt een stuk gesteente door de kringloop. Kies een opdracht of reis vrij rond.</p>${lijst('opdracht', [['vrij', 'Vrij rondreizen'], ...OPDRACHT.map(o => [o.id, o.t])], 'Opdracht', V.opdracht)}
    <p>Je bent nu: <b id="nu"></b></p><div class="kringknoppen" role="group" aria-label="Kies een proces">${Object.entries(PROCES).map(([k, p]) => `<button type="button" class="btn sec" data-proces="${k}">${p.naam}</button>`).join('')}</div>
    <div class="fb info" id="zin" aria-live="polite"></div><p class="small" id="reis"></p><div class="actions"><button type="button" class="btn sec" id="opnieuw">Opnieuw</button></div>`;
  const opd = () => OPDRACHT.find(o => o.id === V.opdracht), klaar = o => V.staat === o.doel || STAAT[V.staat].groep === o.doel;
  const beeld = () => { const s = STAAT[V.staat]; $('#nu').textContent = s.naam; $('#reis').innerHTML = reis.length ? `Je reis: ${reis.map(p => PROCES[p].naam.toLowerCase()).join(' → ')}` : '';
    toon('', { kop: s.naam[0].toUpperCase() + s.naam.slice(1), onder: 'Schematische doorsnede. Hoogtes en dieptes zijn niet op schaal.', grafiek: filmvak(`Doorsnede met zee, gebergte, vulkaan en duikende plaat. Het gesteente is nu ${s.naam}.`, 450) + legenda([[KLEUR.magma, 'magma'], [KLEUR.stolling, 'stolling'], [KLEUR.los, 'los'], [KLEUR.sediment, 'sediment'], [KLEUR.metamorf, 'metamorf']]) + (VOORBEELD[s.groep] ? echt(FOTO[V.staat.startsWith('basalt') ? 'basalt' : VOORBEELD[s.groep]]) : '') }); film(t => landschap(t, { van: vorige, naar: V.staat, sinds: t - begin })); };
  const nieuw = () => { const o = opd(); V.staat = o ? o.van : 'magma'; vorige = null; reis = []; $('#zin').innerHTML = o ? `<b>Opdracht:</b> ${o.t} Hoeveel stappen heb je nodig?` : 'Kies een proces. Niet elk proces kan op elke plek.'; $('#zin').className = 'fb info'; beeld(); };
  $$('[data-proces]').forEach(b => b.onclick = () => { const p = PROCES[b.dataset.proces], n = stap(V.staat, b.dataset.proces), z = $('#zin'), o = opd(); 
    if (!n) { z.className = 'fb bad'; z.innerHTML = `<b>Dat kan hier niet.</b> ${p.nee}`; return; }
    vorige = V.staat; V.staat = n; begin = klok(); reis.push(b.dataset.proces); z.className = 'fb info'; z.innerHTML = `<b>${p.naam}</b> (${p.kracht}, ${p.duur}). ${p.t}`;
    if (o && klaar(o)) { const k = route(o.van, o.doel).length; z.className = 'fb good'; z.innerHTML += ` <b>Opdracht gelukt in ${reis.length} ${reis.length === 1 ? 'stap' : 'stappen'}.</b> ${reis.length > k ? `Het kan ook in ${k}.` : 'Korter kan niet.'}`; } beeld(); });
  $('#opnieuw').onclick = nieuw; koppel(V, ['opdracht'], nieuw); nieuw();
}
/* ---------- 2. stollen ---------- */
function proefStol(el) {
  let begin = klok();
  el.innerHTML = `<p>Laat magma stollen. Voorspel eerst hoe groot de kristallen worden.</p>${seg('soort', [['zuur', 'Veel silica'], ['basisch', 'Weinig silica']], 'Magma', V.soort)}${schuif('koel', 'Afkoelen duurt', 0, 3, 1, V.koel)}${seg('porfier', [['nee', 'In één keer'], ['ja', 'Eerst langzaam, dan snel']], 'Verloop', V.porfier)}<div class="actions"><button type="button" class="btn sec" id="weer">Opnieuw laten stollen</button></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = id => { if (V.porfier === 'ja' && V.koel !== 1) { if (id === 'koel') { V.porfier = 'nee'; $$('[data-porfier]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.porfier === 'nee'))); } else { V.koel = 1; $('#s-koel').value = 1; } }
    const k = KOEL[V.koel], p = V.porfier === 'ja', naam = p ? 'porfier' : k[V.soort]; begin = klok(); pas('koel', k.tijd);
    $('#zin').innerHTML = p ? '<b>Porfier.</b> In de magmakamer groeiden enkele grote kristallen. Daarna stroomde het magma uit en stolde de rest snel.' : `<b>${naam[0].toUpperCase() + naam.slice(1)}.</b> Dit past bij ${k.waar}. Kristallen: ${k.maat}. ${V.koel === 0 ? 'De deeltjes kregen geen tijd om zich te ordenen.' : V.koel === 3 ? 'Er was tijd genoeg om te groeien.' : ''}`;
    toon('', { kop: naam[0].toUpperCase() + naam.slice(1), onder: 'Links een vergrootglas, rechts de plek waar het magma afkoelt en hoelang dat duurt. De tijd is sterk versneld. De tijden zijn ordes van grootte.', grafiek: filmvak(`Magma stolt tot ${naam}. Kristallen: ${k.maat}.`, 430) + (!p && FOTO[naam] ? echt(FOTO[naam]) : '') }); film(t => stolling(k, V.soort, p, t, begin)); };
  koppel(V, ['soort', 'koel', 'porfier'], f); $('#weer').onclick = () => f(); f();
}
/* ---------- 3. druk en temperatuur ---------- */
function proefDruk(el) {
  el.innerHTML = `<p>Begraaf een gesteente steeds dieper. Waar in het schema kom je terecht? Vergelijk een rustige korst met een duikende plaat.</p>${seg('start', [['klei', 'Klei'], ['kalk', 'Schelpkalk'], ['zand', 'Zand']], 'Begin met', V.start)}${seg('plek', Object.entries(PLEK).map(([k, p]) => [k, p.naam]), 'Plek', V.plek)}${schuif('km', 'Diepte', 0, 40, 1, V.km)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const foto = { schalie: 'schalie', leisteen: 'leisteen', schist: 'schist', gneis: 'gneis', kalksteen: 'kalksteen', marmer: 'marmer', zandsteen: 'zandsteen', kwartsiet: 'kwartsiet' };
  const f = () => { const T = tempOp(V.plek, V.km), r = omvorm(V.start, V.km, T); pas('km', `${V.km} km`);
    const blauw = V.plek === 'subductie' && V.km >= 25 && V.start === 'klei';
    $('#zin').innerHTML = `<b>${r.naam[0].toUpperCase() + r.naam.slice(1)}.</b> Ongeveer ${nl(T)} °C en een druk van ongeveer ${nl(Math.round(drukOp(V.km) * 10) * 100)} keer de luchtdruk. ${r.groep === 'magma' ? 'Het gesteente smelt. Dit is geen omvormen meer.' : r.groep === 'metamorf' ? 'Er groeien nieuwe mineralen, maar het blijft vast.' : r.groep === 'los' ? 'Er is nog te weinig druk om er steen van te maken.' : 'Samengeperst en gekit: sedimentgesteente.'}${V.plek === 'subductie' && V.km >= 15 ? ' In een duikende plaat blijft het lang koel, ook al is de druk hoog.' : ''}${blauw ? ' Uit sommige gesteenten ontstaat hier blauwschist.' : ''}`;
    toon('', { kop: r.naam[0].toUpperCase() + r.naam.slice(1), onder: 'Links het schema, rechts het gesteente onder een vergrootglas. De grenzen lopen in het echt geleidelijk en hangen ook af van druk en water.', grafiek: filmvak(`${r.naam} op ${V.km} kilometer diepte bij ${T} graden.`, 430) + (foto[r.naam] ? echt(FOTO[foto[r.naam]]) : '') }); film(t => pers(V.start, r, V.km, T, t)); };
  koppel(V, ['start', 'plek', 'km'], f); f();
}
/* ---------- 4. herken het gesteente ---------- */
function proefHerken(el) {
  const st = STENENRIJ[V.steen % STENENRIJ.length], namen = hussel([st.naam, ...st.fout]); V.groep = V.naam = '';
  el.innerHTML = `<p>Kijk goed naar het gesteente. Bepaal eerst de groep en daarna de naam. (${V.steen % STENENRIJ.length + 1} van ${STENENRIJ.length})</p>
    <details class="info2"><summary>Waar let je op?</summary><ul><li>Grijpen de korrels in elkaar en liggen ze kriskras? Dan is het <b>gestold</b>.</li><li>Zie je losse korrels, kiezels of schelpen die vastgekit zijn? Dan is het <b>sediment</b>.</li><li>Zie je banden, glans in één richting of suikerachtige kristallen? Dan is het <b>omgevormd</b>.</li></ul></details>
    ${seg('groep', Object.entries(GROEP), 'Welke groep?', '')}<div id="uitg" class="fb" aria-live="polite"></div>${seg('naam', namen.map(n => [n, n]), 'Welk gesteente?', '')}<div id="uitn" class="fb" aria-live="polite"></div><div class="actions"><button type="button" class="btn" id="volg">Volgend gesteente →</button></div>`;
  toon(st.id, { vraag: true });
  koppel(V, ['groep'], () => { const ok = V.groep === st.groep; $('#uitg').className = 'fb ' + (ok ? 'good' : 'bad'); $('#uitg').innerHTML = ok ? '<b>Goed.</b> Welk gesteente is het precies?' : '<b>Nee.</b> Kijk nog eens naar de korrels: hoe zitten ze aan elkaar?'; });
  koppel(V, ['naam'], () => { const ok = V.naam === st.naam; $('#uitn').className = 'fb ' + (ok ? 'good' : 'bad'); $('#uitn').innerHTML = ok ? `<b>Goed, dit is ${st.naam}.</b> ${st.t}` : `<b>Dit is geen ${V.naam}.</b> Vergelijk de kenmerken nog eens.`; if (ok) toon(st.id, { kop: FOTO[st.id].titel, onder: st.t }); });
  $('#volg').onclick = () => { V.steen++; proefHerken(el); $('#volg').focus(); };
}
/* ---------- 5. waar is het ontstaan? ---------- */
function proefWaar(el) {
  const o = SPOREN[V.spoor % SPOREN.length], f = FOTO[o.foto]; V.klik = ''; let goed = null;
  el.innerHTML = `<p>Je vindt dit stuk ${STENEN.find(s => s.id === o.foto).naam}. Op welke plek in de doorsnede is het ontstaan?</p><figure class="vondst"><img src="foto/${f.f}" alt="${f.zie}" width="480" height="320"><figcaption class="small">Foto: <a href="${f.url}">${f.maker}</a> · ${f.lic}</figcaption></figure>
    ${seg('klik', Object.keys(PLEKKEN).map(k => [k, k]), 'Plek in de doorsnede', '')}<div class="fb info" id="zin" aria-live="polite">Kies een nummer, of tik in de tekening.</div><div class="actions"><button type="button" class="btn" id="volg">Volgende vondst →</button></div>`;
  const kies = () => { goed = V.klik === o.plek ? o.plek : null; $('#zin').className = 'fb ' + (goed ? 'good' : 'bad'); $('#zin').innerHTML = goed ? `<b>Goed.</b> ${o.t}` : '<b>Hier niet.</b> Hoe snel koelt het daar af? Hoe hoog zijn druk en temperatuur? Of zakt er sediment?'; };
  toon('', { kop: 'Waar komt het vandaan?', onder: 'Zoek de zee, de riviermonding, het gebergte, de vulkaan en de intrusie.', grafiek: filmvak('Doorsnede met zes genummerde plekken: 1 zeebodem, 2 riviermonding, 3 diep onder het gebergte, 4 helling van de vulkaan, 5 intrusie, 6 naast de magmakamer.', 450) }); film(t => landschap(t, { plekken: PLEKKEN, gekozen: V.klik, goed }));
  koppel(V, ['klik'], kies); document.querySelector('.film svg').onclick = e => { const p = e.target.closest('[data-plek]'); if (p) $(`#proef [data-klik="${p.dataset.plek}"]`).click(); };
  $('#volg').onclick = () => { V.spoor++; proefWaar(el); $('#volg').focus(); };
}
/* ---------- 6. opveren ---------- */
function proefVeer(el) {
  el.innerHTML = `<p>Een gebergte van gemiddeld 5 kilometer hoog slijt af. Hoeveel gesteente moet er weg voordat het bijna vlak is? Schat eerst.</p>${schuif('weg', 'Weggesleten', 0, 32, 1, V.weg)}${schuif('tempo', 'Snelheid van slijten', 1, 10, 1, V.tempo)}<div class="fb info" id="zin" aria-live="polite"></div><details class="stappen"><summary>Bekijk de berekening</summary><div id="som"></div></details>`;
  const zin = () => { const h = hoogteNa(V.weg), v = V.tempo / 10; pas('weg', `${V.weg} km`); pas('tempo', `${nl(v, 1)} mm per jaar`);
    $('#zin').innerHTML = V.weg ? `<b>De berg is nog ${nl(h, 1)} km hoog.</b> Er is ${V.weg} km gesteente weg, maar hij werd maar ${nl(daling(V.weg), 1)} km lager. Dat duurde ongeveer ${nl(mlnJaar(V.weg, v), 0)} miljoen jaar. ${V.weg >= 22 ? 'Graniet dat diep stolde, ligt nu aan de oppervlakte.' : ''}` : 'Schuif aan de bovenste regelaar. Let op de onderkant van de korst en op het graniet.';
    $('#som').innerHTML = `<p>De korst (2,8 g/cm³) drijft op de mantel (3,3 g/cm³). Van elke kilometer die verdwijnt, veert 2,8 : 3,3 = 0,85 km terug.</p><p>${V.weg} × (1 − 0,85) = ${nl(daling(V.weg), 1)} km lager</p><p>De wortel is nu nog ${nl(wortel(h), 0)} km dik. Tijd: ${nl(V.weg * 1e6)} mm : ${nl(v, 1)} mm per jaar.</p>`; };
  toon('', { kop: 'Een gebergte drijft', onder: 'De hoogte boven zee is drie keer uitvergroot ten opzichte van de diepte. In het echt gaat het slijten steeds langzamer als een berg lager wordt.', grafiek: filmvak('Doorsnede van een gebergte met een diepe wortel. Als het afslijt, veert de korst op.', 440) + legenda([['#e2c27a', 'afgevoerd puin'], ['#dfa79b', 'graniet']]) + echt(FOTO.koepel) }); film(t => veer(V.weg, t));
  koppel(V, ['weg', 'tempo'], () => { zin(); if (document.querySelector('.filmknop')?.textContent.includes('Afspelen')) document.querySelector('.film svg').innerHTML = veer(V.weg, 3); }); zin();
}

/* films in de uitleg gebruiken dezelfde tekeningen als de proeven */
const RONDE = ['magma', 'graniet_d', 'graniet_b', 'los_b', 'sed_d', 'meta_d', 'magma'];
const FILMS = {
  grof: ['Magma stolt langzaam in een intrusie en vormt grote kristallen', 430, t => stolling(KOEL[3], 'zuur', false, t % 11)], fijn: ['Lava stolt snel en vormt kleine kristallen', 430, t => stolling(KOEL[1], 'basisch', false, t % 11)],
  druk: ['Klei zakt weg en verandert in schalie, leisteen, schist en gneis', 430, t => { const km = Math.min(27, (t % 16) * 2), T = tempOp('gewoon', km); return pers('klei', omvorm('klei', km, T), km, T, t); }],
  veer: ['Een gebergte slijt af en veert op', 440, t => veer(Math.min(30, (t % 18) * 2), t)],
  kring: ['Gesteente reist door de kringloop', 450, t => { const i = Math.floor(t / 3) % 6; return landschap(t, { van: RONDE[i], naar: RONDE[i + 1], sinds: t % 3 }); }]
};
for (const u of UITLEG) if (u.film) { const [naam, h, teken] = FILMS[u.film]; u.grafiek = () => filmvak(naam, h); u.na = () => film(teken); u.onder = 'Schematische tekening. Bij Vrij proberen kun je hem zelf bedienen.'; }

startLab({ app: 'gesteentekringloop', foto: FOTO, begin: 'graniet', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['kring', 'Reis door de kringloop', proefKring], ['stol', 'Laat magma stollen', proefStol], ['druk', 'Steeds dieper en heter', proefDruk], ['herken', 'Herken het gesteente', proefHerken], ['waar', 'Waar is het ontstaan?', proefWaar], ['veer', 'Een berg die opveert', proefVeer]],
  samen: [['Endogeen (van binnenuit)', 'stollen, uitbarsten, plooien, opheffen, omvormen, smelten · energie uit de aarde'], ['Exogeen (van buitenaf)', 'verweren, slijten, vervoeren, afzetten · energie van de zon']],
  verder: [['../vulkanen/index.html', 'Vulkanen'], ['../van-berg-tot-zandkorrel/index.html', 'Van berg tot zandkorrel'], ['../platentektonieklab/index.html', 'Platentektoniek en aardbevingen']] });
