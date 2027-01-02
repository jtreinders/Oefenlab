/* Papieren brug – koppelt kern, beeld en uitleg aan de motor van de onderbouwroutes. */
import {FOTO} from './fotos.js';
import * as K from './kern.js';
import {teken, optie} from './beeld.js';
import {WALK} from './uitleg.js';
import '../../gedeeld/uitleghulp.js';   // vóór de hulpteksten: die melden er hun animaties aan
import {HULP} from './uitleghulp.js';
import {startRoute, esc} from '../onderbouw/route.js';
import {leesGetal} from '../../gedeeld/nakijken.js';
import {komma} from '../onderbouw/vraag.js';

const PROF = K.VOLGORDE.map(id => [id, K.PROFIELEN[id].naam]);
const VELD = {
  probleem: ['Wat moet de brug kunnen, en voor wie?', 'Er moet een … over een gat van … cm.'], eisen: ['Welke eisen kun je meten? Schrijf er minstens drie op. Zet wensen eronder.', 'De brug draagt minstens … gram.\nDe brug overspant … cm.\nWens: …'],
  schetsen: ['Beschrijf in een paar woorden wat er bijzonder is aan elk idee.', 'Idee 1: …\nIdee 2: …\nIdee 3: …'], kiezen: ['Welk idee kies je? Waarom past dat het best bij je eisen?', 'Ik kies idee … omdat …'], maken: ['Hoe maak je de brug? Schrijf de stappen en de maten op.', '1. Vouw …\n2. Plak …'],
  testen: ['Hoe test je eerlijk? Wat houd je gelijk?', 'Ik houd gelijk: …\nIk zet de last steeds …'], verbeteren: ['Waar bezweek de brug? Wat verander je? Haalt hij nu de eisen?', 'De brug bezweek bij …\nIk verander …\nMijn conclusie: …']
};
const getekend = L => (L || []).map(l => `<path d="M${l.map(p => p.join(' ')).join('L')}" fill="none" stroke="#16233b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
const FASE = K.FASEN.map(x => x.id);

/* Tekstveld van een fase; bij schetsen ook drie schetsbladen. */
const werkblad = V => {
  const i = FASE.indexOf(V.fase), [vraag, zet] = VELD[V.fase], n = V.blad;
  return {soort: 'eigen', html: `<h3>${i + 1}. ${K.FASEN[i].t}</h3><p>${K.FASEN[i].d}</p>
    ${V.fase === 'schetsen' ? `<div class="knoprij"><span class="small" id="sbl">Schetsblad</span><span class="seg" role="group" aria-labelledby="sbl">${[0, 1, 2].map(j => `<button type="button" data-blad="${j}" aria-pressed="${n === j}">Idee ${j + 1}</button>`).join('')}</span></div>
      <svg class="schets" viewBox="0 0 400 240" role="img" aria-label="Schetsblad voor idee ${n + 1}. Teken met muis, pen of vinger. Je kunt ook op papier schetsen en je idee hieronder beschrijven.">${getekend(V.schets[n])}</svg><div class="actions"><button type="button" class="btn sec" data-terug>Laatste lijn weg</button><button type="button" class="btn sec" data-wis>Blad leeg</button></div>` : ''}
    <label for="fveld"><b>${vraag}</b></label><textarea id="fveld" class="ftekst" rows="5" maxlength="1500" placeholder="${esc(zet)}">${esc(V.tekst[V.fase] || '')}</textarea>
    <div class="actions"><button type="button" class="btn sec" data-stap="-1" ${i ? '' : 'disabled'}>← Vorige stap</button><button type="button" class="btn" data-stap="1" ${i < 6 ? '' : 'disabled'}>Volgende stap →</button><button type="button" class="btn sec" data-print>Print mijn ontwerp</button><button type="button" class="btn sec" data-alles>Alles wissen</button></div><p class="small" data-zeker aria-live="polite"></p>`,
  koppel: (el, V, bij, hertekenen) => {
    el.querySelector('#fveld').oninput = e => { V.tekst[V.fase] = e.target.value; bij(); };
    el.querySelectorAll('[data-stap]').forEach(b => b.onclick = () => { V.fase = FASE[i + +b.dataset.stap]; hertekenen(); document.querySelector('#fveld')?.focus({preventScroll: true}); });
    el.querySelector('[data-print]').onclick = () => { printblad(V); print(); };
    // wissen kan niet terug: eerst nog een klik vragen
    el.querySelector('[data-alles]').onclick = e => { if (!e.target.dataset.zeker) { e.target.dataset.zeker = 1; e.target.textContent = 'Ja, alles wissen'; el.querySelector('[data-zeker]:not(button)').textContent = 'Je tekst en schetsen van alle zeven stappen verdwijnen. Klik nog een keer als je dat wilt.'; return; } V.tekst = {}; V.schets = [[], [], []]; V.fase = 'probleem'; hertekenen(); document.querySelector('#fveld')?.focus({preventScroll: true}); };
    el.querySelectorAll('[data-blad]').forEach(b => b.onclick = () => { V.blad = +b.dataset.blad; hertekenen(); document.querySelector(`[data-blad="${V.blad}"]`)?.focus(); });
    const s = el.querySelector('.schets'); if (!s) return; let lijn = null; const L = V.schets[n], pos = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [Math.round(p.x), Math.round(p.y)]; };
    s.onpointerdown = e => { e.preventDefault(); lijn = [pos(e)]; L.push(lijn); try { s.setPointerCapture(e.pointerId); } catch (_) { /* oude browser */ } };
    s.onpointermove = e => { if (!lijn) return; const p = pos(e), q = lijn.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 3 && lijn.length < 600) { lijn.push(p); s.innerHTML = getekend(L); } };
    s.onpointerup = s.onpointercancel = () => { if (!lijn) return; if (lijn.length < 2) L.pop(); lijn = null; s.innerHTML = getekend(L); bij(); };
    el.querySelector('[data-terug]').onclick = () => { L.pop(); s.innerHTML = getekend(L); bij(); }; el.querySelector('[data-wis]').onclick = () => { L.length = 0; s.innerHTML = ''; bij(); };
  }};
};
function printblad(V) {
  document.querySelector('#printblad').innerHTML = `<h1>Mijn ontwerp: een papieren brug</h1><p>Naam: ______________________ Klas: __________ Datum: __________</p>${K.FASEN.map((x, i) => `<section><h2>${i + 1}. ${x.t}</h2>${x.id === 'schetsen' ? `<div class="schetsen">${V.schets.map((L, j) => `<figure><svg viewBox="0 0 400 240">${getekend(L)}</svg><figcaption>Idee ${j + 1}</figcaption></figure>`).join('')}</div>` : ''}<p class="ingevuld">${esc(V.tekst[x.id] || '').replace(/\n/g, '<br>') || '&nbsp;<br>&nbsp;'}</p></section>`).join('')}`;
}
/* Invulvakken voor twee keer drie metingen. */
const meetvak = V => ({soort: 'eigen', html: `<div class="tabelvak"><table class="tabel meet"><thead><tr><th scope="col">Ontwerp</th><th scope="col">Test 1</th><th scope="col">Test 2</th><th scope="col">Test 3</th></tr></thead><tbody>${[0, 1].map(d => `<tr><th scope="row">${'AB'[d]}</th>${[0, 1, 2].map(i => `<td><input inputmode="decimal" autocomplete="off" data-m="${d},${i}" aria-label="Ontwerp ${'AB'[d]}, test ${i + 1}, in gram" value="${esc(V.meet[d][i] ?? '')}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small">Vul in hoeveel gram de brug hield vlak voordat hij bezweek.</p>`,
  koppel: (el, V, bij) => el.querySelectorAll('[data-m]').forEach(x => x.oninput = () => { const [d, i] = x.dataset.m.split(',').map(Number); V.meet[d][i] = x.value; bij(); })});
const cijfer = t => { const x = String(t ?? '').trim() === '' ? NaN : leesGetal(String(t)); return Number.isFinite(x) && x >= 0 && x < 1e5 ? x : NaN; };

startRoute({
  app: 'papieren-brug', onderdelen: K.ONDERDELEN, walk: WALK, hulp: HULP, teken,
  maakVraag: (o, r, stand) => K.maakVraag(o, r, stand, optie),
  start: () => ({beeld: {scene: 'bank', id: 'vierkant', vellen: 1, L: 200, gram: 200}, titel: 'Eén vel papier, een gat van 20 cm', tekst: 'Kies een onderdeel.'}),
  foto: B => B.scene === 'vergelijk' || B.id === 'zigzag' ? FOTO.golfkarton : undefined,
  vrij: {
    begin: {scene: 'bank', id: 'plat', vellen: 1, L: 200, last: 0, fase: 'probleem', blad: 0, schets: [[], [], []], tekst: {}, meet: [['', '', ''], ['', '', '']], pa: 'zigzag', pb: 'vierkant', eis: 200},
    scenes: [{id: 'bank', n: 'Testbank', t: 'Kies een vorm en zet er steeds meer gewicht op.'}, {id: 'doos', n: 'Druk en trek bekijken', t: 'Klik in de doorsnede op een deel van de brug.'}, {id: 'bureau', n: 'Ontwerp je eigen brug', t: 'Doorloop de zeven stappen. Wat je invult, blijft bewaard in deze browser.'}, {id: 'metingen', n: 'Mijn metingen', t: 'Vul in wat jij hebt gemeten met je echte bruggen.'}],
    bediening: (V, s) => s.id === 'bank' ? [{soort: 'lijst', k: 'id', label: 'Vorm van het papier', opties: PROF, na: V => { V.last = Math.min(V.last, 1); }}, {soort: 'schuif', k: 'last', label: 'Last in het midden', min: 0, max: K.LASTEN.length - 1, step: 1, toon: i => K.gewicht(K.LASTEN[i])}, {soort: 'schuif', k: 'L', label: 'Breedte van het gat', min: 150, max: 250, step: 10, toon: x => x / 10 + ' cm'}, {soort: 'knoppen', k: 'vellen', label: 'Papier', opties: [[1, '1 vel'], [2, '2 vellen op elkaar']]}]
      : s.id === 'doos' ? [{soort: 'lijst', k: 'id', label: 'Vorm van het papier', opties: PROF}]
      : s.id === 'bureau' ? [{soort: 'lijst', k: 'fase', label: 'Stap van het ontwerp', opties: K.FASEN.map((x, i) => [x.id, `${i + 1}. ${x.t}`])}, werkblad(V)]
      : [{soort: 'lijst', k: 'pa', label: 'Vorm van ontwerp A', opties: PROF}, {soort: 'lijst', k: 'pb', label: 'Vorm van ontwerp B', opties: PROF}, meetvak(V), {soort: 'schuif', k: 'eis', label: 'Jouw eis', min: 0, max: 1000, step: 50, toon: x => x ? 'minstens ' + x + ' gram' : 'geen'}],
    toestand: (V, s) => {
      if (s.id === 'bank') { const g = K.LASTEN[V.last], D = K.draagkracht(V.id, {vellen: V.vellen, L: V.L}), stuk = g > D.gram, slap = D.reden === 'slap';
        return {beeld: {scene: 'bank', id: V.id, vellen: V.vellen, L: V.L, gram: g, herstart: stuk}, titel: stuk ? 'De brug bezwijkt' : slap ? 'Het vel zakt al door' : g ? 'De brug houdt het' : 'Nog geen last', tekst: 'Het doorbuigen is overdreven getekend.', soort: stuk ? 'bad' : 'info', rijen: [['last', K.gewicht(g)], ['papier', `${V.vellen === 1 ? '1 vel' : '2 vellen'} A4, ${V.vellen * 5} gram`], ...(stuk && !slap ? [['hield het tot ongeveer', K.gewicht(K.ruw(D.gram))]] : [])],
          uit: stuk || slap ? `<b>${stuk ? 'Bezweken.' : 'Slap.'}</b> ${K.REDEN[D.reden]}${slap ? ' Kies een vorm met hoogte.' : ''}` : g ? 'Zet er steeds een beetje bij. Waar ligt de grens? Vergelijk daarna een andere vorm.' : 'Zet er een last op.'}; }
      if (s.id === 'doos') return {beeld: {scene: 'doos', id: V.id, vellen: 1, L: 200, gram: 0}, titel: K.PROFIELEN[V.id].naam, tekst: V.id === 'plat' ? 'Een plat vel heeft bijna geen boven- en onderkant.' : 'Klik op de bovenkant, de onderkant, een wand of de neutrale lijn.', uit: {plat: 'Zonder hoogte kan het papier de last niet dragen.', goot: 'De randen steken los omhoog. Precies daar is druk. Een losse rand knikt snel.', zigzag: 'Elke vouw is een klein balkje. De wanden zijn smal en knikken dus niet snel.', driehoek: 'Onder zit een breed vlak, boven alleen een punt. Alle wanden houden elkaar vast.', vierkant: 'Boven en onder zit veel papier, ver van de neutrale lijn. Dat maakt de koker stijf.', buis: 'Een ronde wand heeft geen vlakke stukken. Daardoor knikt hij het minst snel.'}[V.id]};
      if (s.id === 'bureau') { const n = FASE.filter(x => (V.tekst[x] || '').trim() || (x === 'schetsen' && V.schets.some(q => q.length))).length; return {beeld: {scene: 'cyclus', aan: FASE.indexOf(V.fase)}, titel: K.FASEN[FASE.indexOf(V.fase)].t, tekst: K.FASEN[FASE.indexOf(V.fase)].d, rijen: [['ingevuld', `${n} van 7 stappen`]], uit: 'Alles blijft op dit apparaat staan. Print je ontwerp als je het wilt inleveren.'}; }
      const M = V.meet.map(m => m.map(cijfer)), R = M.map(K.meetreeks), ids = [V.pa, V.pb], fout = V.meet.flat().some(x => String(x ?? '').trim() && Number.isNaN(cijfer(x)));
      let u = 'Vul bij elk ontwerp drie metingen in.'; const [a, b] = R;
      if (a?.n === 3 && b?.n === 3) { const w = a.gem > b.gem ? 0 : 1, over = Math.max(a.min, b.min) <= Math.min(a.max, b.max); u = over ? 'De metingen van A en B <b>overlappen</b>. Je kunt nog niet zeker zeggen welk ontwerp beter is. Test vaker, of kijk wat er per test anders ging.' : `<b>Ontwerp ${'AB'[w]} houdt meer.</b> Zelfs de laagste meting van ${'AB'[w]} is hoger dan de hoogste van ${'AB'[1 - w]}.`; }
      if (a && b) u += ' Het rekenmodel schat ' + ids.map((id, i) => `${K.ruw(K.draagkracht(id).gram) || 0} gram voor ${'AB'[i]}`).join(' en ') + ' (gat van 20 cm). Wijkt dat af? Dan telt jouw meting. Bedenk waardoor het verschil komt.';
      return {beeld: {scene: 'twee', reeks: M, ids, eis: V.eis}, titel: 'Jouw metingen', tekst: 'De groene lijn is het gemiddelde.', rijen: R.map((q, i) => [`gemiddelde ${'AB'[i]}`, q ? `${komma(q.gem, 0)} gram${V.eis ? q.gem >= V.eis ? ' – haalt de eis' : ' – haalt de eis niet' : ''}` : '–']), uit: (fout ? '<b>!</b> Vul alleen getallen in. ' : '') + u};
    }
  }
});
