// Onder elkaar rekenen met invoer en feedback per stap (#927).
// Per volledige som één uitslag. Geen opslag van tussenantwoorden.
import {rekenreeks} from './rekenreeks.js';

const NAMEN = {optellen:'Optellen', aftrekken:'Aftrekken', vermenigvuldigen:'Vermenigvuldigen', staartdeling:'Staartdeling', 'door elkaar':'Door elkaar'};
const VAARDIGHEID = {optellen:'rk.g.008', aftrekken:'rk.g.009', vermenigvuldigen:'rk.g.012', staartdeling:'rk.g.014'};
const PLEK = ['eenheden', 'tientallen', 'honderdtallen', 'duizendtallen', 'tienduizendtallen', 'honderdduizendtallen'];
let magFocus = false;
const focus = v => { if(magFocus) v?.focus({preventScroll:true}); };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const cijfers = (n, lengte) => String(n).padStart(lengte, ' ').split('');
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));

// ---------- opgaven ----------
function maakOpgave(soort, foutsoort){
 if(soort === 'optellen'){
  const metOverdracht = foutsoort === 'onthouden';
  const a = metOverdracht ? 10 * rnd(100, 899) + rnd(6, 9) : rnd(1000, 8999);
  const b = metOverdracht ? 10 * rnd(10, 99) + rnd(6, 9) : rnd(100, 999);
  return {soort, a, b, uitkomst:a + b};
 }
 if(soort === 'aftrekken'){
  // Vaak met lenen, soms over een nul.
  const overNullen = foutsoort === 'lenen' || Math.random() < .4;
  const a = overNullen ? rnd(1, 9) * 1000 + rnd(0, 9) : rnd(1200, 9999);
  const b = rnd(100, Math.min(a - 1, foutsoort === 'lenen' ? 999 : 999 + (a > 3000 ? 1000 : 0)));
  return {soort, a, b, uitkomst:a - b};
 }
 if(soort === 'vermenigvuldigen'){
  if(foutsoort === 'onthouden' || (foutsoort !== 'plaats' && Math.random() < .5)){
   const a = foutsoort === 'onthouden' ? 10 * rnd(2, 48) + rnd(6, 9) : rnd(23, 489);
   const b = rnd(3, 9);
   return {soort, a, b, uitkomst:a * b};
  }
  const a = rnd(23, 89), b = rnd(12, 48); return {soort, a, b, uitkomst:a * b};
 }
 const d = rnd(3, 9), q = rnd(102, 999), r = rnd(0, d - 1);
 return {soort:'staartdeling', a:q * d + r, b:d, quotient:q, rest:r};
}

// ---------- kolomsommen (optellen, aftrekken, vermenigvuldigen met één cijfer) ----------
function kolomSom(o){
  const n = Math.max(String(o.a).length, String(o.b).length, String(o.uitkomst).length);
 // onthouden[i]: wat naar kolom i (van rechts, 0 = eenheden) wordt meegenomen
 const onthoud = Array(n + 1).fill(0), juist = String(o.uitkomst).padStart(n, ' ').split('').reverse();
 const A = String(o.a).split('').reverse().map(Number), B = String(o.b).split('').reverse().map(Number);
 const uitleg = [];
 if(o.soort === 'optellen'){
  for(let i = 0; i < n; i++){
   const x = A[i] || 0, y = B[i] || 0, s = x + y + onthoud[i];
   onthoud[i + 1] = Math.floor(s / 10);
   uitleg[i] = `${x} + ${y}${onthoud[i] ? ` + ${onthoud[i]} (onthouden)` : ''} = ${s}. Schrijf ${s % 10}${s >= 10 ? ', onthoud 1' : ''}.`;
  }
 } else if(o.soort === 'aftrekken'){
  const a = [...A];
  for(let i = 0; i < n; i++){
   const y = B[i] || 0;
   if(a[i] === undefined) break;
   if(a[i] < y){
    let j = i + 1; while(a[j] === 0) j++;
    const over = j - i > 1;
    a[j]--; for(let k = j - 1; k > i; k--) a[k] = 9; a[i] += 10;
    uitleg[i] = `${a[i] - 10} is kleiner dan ${y}. Leen 1 bij de ${PLEK[j]}${over ? (j - i > 2 ? ' (de nullen ertussen worden 9)' : ' (de nul ertussen wordt 9)') : ''}. ${a[i]} − ${y} = ${a[i] - y}.`;
   } else uitleg[i] = `${a[i]} − ${y} = ${a[i] - y}.`;
  }
 } else {
  for(let i = 0; i < n; i++){
   const x = A[i] || 0, p = x * o.b + onthoud[i];
   onthoud[i + 1] = Math.floor(p / 10);
   if(i < A.length) uitleg[i] = `${x} × ${o.b}${onthoud[i] ? ` + ${onthoud[i]} (onthouden)` : ''} = ${p}. Schrijf ${p % 10}${p >= 10 ? `, onthoud ${Math.floor(p / 10)}` : ''}.`;
   else uitleg[i] = `Schrijf het onthouden cijfer ${onthoud[i]} op.`;
  }
 }
 return {n, onthoud, juist, uitleg};
}

function tekenKolom(el, o, klaar){
 const k = kolomSom(o), n = k.n, teken = {optellen:'+', aftrekken:'−', vermenigvuldigen:'×'}[o.soort];
 const metOnthoud = o.soort !== 'aftrekken';
 const rij = (cellen, klasse = '') => `<div class="cf-rij ${klasse}">${cellen}</div>`;
 const vast = (c) => `<span class="cf-cel">${esc(c.trim())}</span>`;
 const kol = i => PLEK[i] || `kolom ${i + 1}`;
 let html = '<div class="cf-som" role="group" aria-label="Som onder elkaar">';
 if(metOnthoud){
  let c = '<span class="cf-cel cf-teken"></span>';
  for(let i = n - 1; i >= 0; i--) c += (i > 0 && k.onthoud[i] !== undefined && i < n) ? `<input class="cf-cel cf-klein" data-onthoud="${i}" inputmode="numeric" maxlength="1" aria-label="Onthouden naar de ${kol(i)}" autocomplete="off">` : '<span class="cf-cel"></span>';
  html += rij(c, 'cf-onthoud');
 }
 html += rij('<span class="cf-cel cf-teken"></span>' + cijfers(o.a, n).map(vast).join(''));
 html += rij(`<span class="cf-cel cf-teken">${teken}</span>` + cijfers(o.b, n).map(vast).join(''), 'cf-streep');
 let u = '<span class="cf-cel cf-teken">=</span>';
 for(let i = n - 1; i >= 0; i--) u += `<input class="cf-cel" data-kolom="${i}" inputmode="numeric" maxlength="1" aria-label="Uitkomst bij de ${kol(i)}" autocomplete="off">`;
 html += rij(u) + '</div>';
 el.innerHTML = html;
 const velden = [...el.querySelectorAll('input')];
 // Rechts beginnen: eerst eenheden, dan onthouden naar tientallen, enzovoort.
 const volgorde = [];
 for(let i = 0; i < n; i++){
  const v = el.querySelector(`[data-kolom="${i}"]`); if(v) volgorde.push(v);
  const t = el.querySelector(`[data-onthoud="${i + 1}"]`); if(t) volgorde.push(t);
 }
 volgorde.forEach((v, i) => v.addEventListener('input', () => { v.value = v.value.replace(/\D/g, '').slice(-1); if(v.value && volgorde[i + 1]) volgorde[i + 1].focus(); }));
 focus(volgorde[0]);
 return {
  controleer(){
   velden.forEach(v => v.classList.remove('cf-fout', 'cf-goed'));
   for(let i = 0; i < n; i++){
    const v = el.querySelector(`[data-kolom="${i}"]`), moet = k.juist[i].trim();
    const t = metOnthoud ? el.querySelector(`[data-onthoud="${i + 1}"]`) : null;
    const moetT = k.onthoud[i + 1] || 0;
    if(!v.value && moet !== ''){ v.classList.add('cf-fout'); return {goed:false, tekst:`Vul eerst de ${kol(i)} in.`, uitleg:'Begin rechts en werk naar links.', veld:v}; }
    if((v.value || '') !== moet){
     if(moet === '' && v.value === '0') continue;
     v.classList.add('cf-fout');
     const x = Number(v.value), ai = Number(String(o.a).split('').reverse()[i] || 0), bi = Number(String(o.b).split('').reverse()[i] || 0);
     const cat = o.soort === 'aftrekken' ? (x === Math.abs(ai - bi) ? 'lenen' : 'aftrekken') : (k.onthoud[i] && x === (Number(moet) - k.onthoud[i] + 10) % 10 ? 'onthouden' : o.soort === 'vermenigvuldigen' ? 'tafels' : 'optellen');
     return {goed:false, cat, tekst:`Kijk bij de ${kol(i)}.`, uitleg:k.uitleg[i] || `Hier hoort ${moet || 'niets'}.`, veld:v};
    }
    v.classList.add('cf-goed');
    if(t && i + 1 < n && String(moetT || '') !== (t.value || '') && !(moetT === 0 && t.value === '0')){
     t.classList.add('cf-fout');
     if(!t.value) return {goed:false, tekst:`Vul eerst het onthouden cijfer naar de ${kol(i + 1)} in.`, uitleg:'Kijk welk cijfer je uit de vorige kolom meeneemt.', veld:t};
     return {goed:false, cat:'onthouden', tekst:`Het onthouden cijfer naar de ${kol(i + 1)} klopt niet.`, uitleg:k.uitleg[i], veld:t};
    }
   }
   return {goed:true, tekst:`${o.a} ${teken} ${o.b} = ${o.uitkomst}.`, uitleg:'Elke kolom klopt.'};
  }
 };
}

// ---------- vermenigvuldigen met twee cijfers: deelproducten ----------
function tekenDeelproducten(el, o){
 const e = o.b % 10, t = Math.floor(o.b / 10) * 10;
 const regels = [
  {id:'p1', vraag:`${o.a} × ${e} =`, juist:o.a * e, uitleg:`Eerst met de eenheden: ${o.a} × ${e} = ${o.a * e}.`},
  {id:'p2', vraag:`${o.a} × ${t} =`, juist:o.a * t, uitleg:`Dan met de tientallen: ${o.a} × ${t} = ${o.a * t}. Let op de nul: je rekent met ${t}, niet met ${t / 10}.`, fout:[o.a * (t / 10)]},
  {id:'tot', vraag:'Tel de twee deelproducten op =', juist:o.uitkomst, uitleg:`Tel de deelproducten op: ${o.a * e} + ${o.a * t} = ${o.uitkomst}.`}
 ];
 el.innerHTML = `<p class="cf-opgave"><strong>${o.a} × ${o.b}</strong>. Splits ${o.b} in ${t} en ${e}.</p>` + regels.map((r, i) =>
  `<p class="ol-row cf-stap"><label for="cf-${r.id}">${esc(r.vraag)}</label> <input class="ol-input cf-breed" id="cf-${r.id}" inputmode="numeric" autocomplete="off"></p>`).join('');
 focus(el.querySelector('input'));
 return {
  controleer(){
   for(const r of regels){
    const v = el.querySelector('#cf-' + r.id), x = Number(v.value.replace(/\s/g, ''));
    v.classList.remove('cf-fout', 'cf-goed');
    if(v.value.trim() === ''){ v.classList.add('cf-fout'); return {goed:false, tekst:'Vul deze stap eerst in.', uitleg:'', veld:v}; }
    if(x !== r.juist){
     v.classList.add('cf-fout');
     if(r.fout && x === r.fout[0]) return {goed:false, cat:'plaats', tekst:'Let op de plaats.', uitleg:`Je vergat de nul: ${o.a} × ${t} = ${r.juist}, niet ${x}.`, veld:v};
     return {goed:false, cat:r.id === 'tot' ? 'optellen' : 'tafels', tekst:'Deze stap klopt nog niet.', uitleg:r.uitleg, veld:v};
    }
    v.classList.add('cf-goed');
   }
   return {goed:true, tekst:`${o.a} × ${o.b} = ${o.uitkomst}.`, uitleg:'Alle deelproducten en het totaal kloppen.'};
  }
 };
}

// ---------- staartdeling ----------
function staartStappen(o){
 const s = String(o.a), stappen = [];
 let deel = 0, i = 0;
 // Begin met zoveel cijfers dat de deler erin past.
 while(i < s.length && deel * 10 + Number(s[i]) < o.b && i < s.length - 1){ deel = deel * 10 + Number(s[i]); i++; }
 for(; i < s.length; i++){
  deel = deel * 10 + Number(s[i]);
  const q = Math.floor(deel / o.b);
  stappen.push({deel, q, product:q * o.b, rest:deel - q * o.b, volgende:s[i + 1]});
  deel = deel - q * o.b;
 }
 return stappen;
}

function tekenStaart(el, o){
 const stappen = staartStappen(o);
 let stap = 0, deelstap = 0;
 const lijst = document.createElement('ol'); lijst.className = 'cf-staart';
 el.innerHTML = `<p class="cf-opgave"><strong>${o.a} : ${o.b}</strong>. Werk van links naar rechts. Vul elke stap in en druk op Controleer.</p>`;
 el.append(lijst);
 const antwoordRij = document.createElement('p'); antwoordRij.className = 'cf-antwoord'; el.append(antwoordRij);
 const quotient = () => stappen.slice(0, stap).map(s => s.q).join('').replace(/^0+(?=\d)/, '');
 function toon(){
  lijst.innerHTML = '';
  stappen.forEach((s, k) => {
   if(k > stap) return;
   const li = document.createElement('li');
   const af = k < stap;
   const veld = (id, n) => af || n < deelstap || k < stap ? `<strong>${{q:s.q, p:s.product, r:s.rest}[id]}</strong>` : n === deelstap ? `<input class="ol-input cf-breed" data-stap="${id}" inputmode="numeric" autocomplete="off" aria-label="${{q:'Hoe vaak past het', p:'Product', r:'Rest'}[id]}">` : '…';
   li.innerHTML = `Hoe vaak past ${o.b} in <strong>${s.deel}</strong>? ${veld('q', 0)} keer. &nbsp; ${o.b} × ${af || deelstap > 0 ? s.q : '…'} = ${veld('p', 1)}. &nbsp; ${s.deel} − ${af || deelstap > 1 ? s.product : '…'} = ${veld('r', 2)}.` +
    (af && s.volgende !== undefined ? ` <span class="ol-muted">Haal de ${s.volgende} erbij.</span>` : '');
   lijst.append(li);
  });
  antwoordRij.innerHTML = stap ? `Uitkomst tot nu toe: <strong>${quotient()}</strong>` : '';
  focus(lijst.querySelector('input'));
 }
 toon();
 return {
  controleer(){
   if(stap >= stappen.length) return {goed:true, tekst:`${o.a} : ${o.b} = ${o.quotient}${o.rest ? ` rest ${o.rest}` : ''}.`, uitleg:`Controle: ${o.quotient} × ${o.b}${o.rest ? ` + ${o.rest}` : ''} = ${o.a}.`};
   const s = stappen[stap], v = lijst.querySelector('input'), x = Number((v?.value || '').trim());
   const id = ['q', 'p', 'r'][deelstap], moet = {q:s.q, p:s.product, r:s.rest}[id];
   if(v && v.value.trim() === ''){ v.classList.add('cf-fout'); return {goed:false, tekst:'Vul deze stap eerst in.', uitleg:'', veld:v}; }
   if(!v || x !== moet){
    v?.classList.add('cf-fout');
    const uitleg = id === 'q' ? (x * o.b > s.deel ? `${x} × ${o.b} = ${x * o.b}. Dat is meer dan ${s.deel}. Kies een kleiner getal.` : `${o.b} past ${moet} keer in ${s.deel}, want ${moet} × ${o.b} = ${moet * o.b} en ${moet + 1} × ${o.b} = ${(moet + 1) * o.b} is te veel.${moet === 0 ? ' Schrijf dan een 0 in de uitkomst.' : ''}`)
     : id === 'p' ? `Reken ${o.b} × ${s.q} uit.` : `Trek af: ${s.deel} − ${s.product}.`;
    return {goed:false, cat:id === 'q' ? 'past' : id === 'p' ? 'tafels' : 'aftrekken', tekst:'Deze stap klopt nog niet.', uitleg, veld:v};
   }
   deelstap++;
   if(deelstap > 2){ deelstap = 0; stap++; }
   toon();
   if(stap >= stappen.length) return {goed:true, tekst:`${o.a} : ${o.b} = ${o.quotient}${o.rest ? ` rest ${o.rest}` : ''}.`, uitleg:`Controle: ${o.quotient} × ${o.b}${o.rest ? ` + ${o.rest}` : ''} = ${o.a}.`};
   return {goed:null};
  }
 };
}

function beoordeelSchatting(opgave, invoer){
 const los = invoer.trim().replace(/\s/g, '');
 const tekst = /^\d{1,3}(?:\.\d{3})+$/.test(los) ? los.replace(/\./g, '') : los.replace(',', '.');
 const waarde = /^\d+(?:\.\d+)?$/.test(tekst) ? Number(tekst) : NaN;
 const {a, b, soort, uitkomst} = opgave;
 const bewerking = soort === 'optellen' ? (x, y) => x + y
  : soort === 'aftrekken' ? (x, y) => x - y : (x, y) => x * y;
 const stappen = soort === 'vermenigvuldigen' ? [10] : [10, 100];
 const dichtbij = Math.abs(waarde - uitkomst) <= Math.max(0.2 * uitkomst, 10);
 const rond = (n, stap) => Math.round(n / stap) * stap;
 const afgerond = stappen.some(stap => bewerking(rond(a, stap), b < 10 ? b : rond(b, stap)) === waarde);
 return {waarde, dichtbij, passend: dichtbij || afgerond};
}

// ---------- blok ----------
export function startCijferen(root, soorten, routeId, motor = null){
 const kaart = document.createElement('section');
 kaart.className = 'ol-card cf';
 kaart.setAttribute('aria-labelledby', 'cf-kop');
 kaart.innerHTML = `<h2 id="cf-kop">Onder elkaar oefenen</h2>
  <p class="ol-muted">Reken stap voor stap. Je krijgt bij elke stap uitleg.${routeId ? ' Alleen een helemaal afgeronde som telt mee. Een verbeterde fout telt niet als in één keer goed.' : ' Deze sommen tellen niet mee voor munten.'}</p>
  ${soorten.length > 1 ? `<div class="ol-seg" role="group" aria-label="Soort som">${soorten.map((s, i) => `<button type="button" data-soort="${s}" aria-pressed="${i === 0}">${NAMEN[s]}</button>`).join('')}</div>` : ''}
  <p class="ol-muted cf-diagnose" aria-live="polite"></p>
  ${soorten.some(x => x !== 'staartdeling') ? '<p><button type="button" class="ol-btn-ghost" data-actie="schatten" aria-pressed="true">Eerst schatten: aan</button></p>' : ''}
  <div class="cf-schat"></div>
  <div class="cf-werk"></div>
  <div class="cf-knoppen"><button type="button" class="ol-btn" data-actie="controleer">Controleer</button> <button type="button" class="ol-btn-ghost" data-actie="nieuw">Nieuwe som</button></div>
  <div class="cf-fb" aria-live="polite"></div>`;
 root.append(kaart);
 const reeks = routeId ? rekenreeks(kaart, routeId) : null;
 const werk = kaart.querySelector('.cf-werk'), fb = kaart.querySelector('.cf-fb'), schatVak = kaart.querySelector('.cf-schat');
 let soort = soorten[0], som, schat = null, schatten = soorten.some(x => x !== 'staartdeling');
 let actief, huidig, foutGemaakt = false, afgerond = false, gericht;
 const foutenInSom = new Set();
 const fouten = new Map();
 const CAT = {onthouden:'het onthouden', lenen:'het lenen', aftrekken:'aftrekken', optellen:'optellen per kolom', tafels:'de tafels', plaats:'de nul bij de tientallen', past:'hoe vaak het past'};
 const openFouten = () => [...fouten.values()].sort((a, b) => b.aantal - a.aantal);
 function kiesSoort(){
  gericht = null;
  if(soort !== 'door elkaar') return soort;
  const echte = soorten.filter(x => x !== 'door elkaar');
  const top = openFouten()[0];
  if(top && Math.random() < .5 && echte.includes(top.soort)){
   gericht = top;
   return top.soort;
  }
  return echte[Math.floor(Math.random() * echte.length)];
 }
 function toonDiagnose(){
  const d = kaart.querySelector('.cf-diagnose'), lijst = openFouten();
  d.textContent = lijst.length ? `Extra oefenen met ${lijst.slice(0, 2).map(({soort: bewerking, cat, aantal}) => `${CAT[cat]} bij ${NAMEN[bewerking].toLowerCase()} (${aantal} ${aantal === 1 ? 'som' : 'sommen'})`).join(' en ')}.` : '';
 }
 function nieuw(){
  const volgende = kiesSoort();
  const o = maakOpgave(volgende, gericht?.cat); fb.innerHTML = '';
  actief = o.soort; huidig = o; foutGemaakt = false; afgerond = false;
  foutenInSom.clear();
  som = o.soort === 'staartdeling' ? tekenStaart(werk, o) : o.soort === 'vermenigvuldigen' && o.b >= 10 ? tekenDeelproducten(werk, o) : tekenKolom(werk, o);
  schat = null; schatVak.innerHTML = '';
  if(schatten && o.soort !== 'staartdeling'){
   const teken = {optellen:'+', aftrekken:'−', vermenigvuldigen:'×'}[o.soort];
   schat = {ok:false, tekst:`${o.a} ${teken} ${o.b}`};
   schatVak.innerHTML = `<p class="ol-row"><label for="cf-schat">Schat eerst ${schat.tekst}. Rond de getallen af en reken uit: ongeveer</label> <input class="ol-input cf-breed" id="cf-schat" inputmode="numeric" autocomplete="off"></p>`;
   werk.hidden = true; focus(schatVak.querySelector('input'));
  } else werk.hidden = false;
 }
 function controleerAlles(){
  if(schat && !schat.ok){
   const v = schatVak.querySelector('input');
   const {waarde: x, passend, dichtbij} = beoordeelSchatting(huidig, v.value);
   v.classList.remove('cf-fout', 'cf-goed');
   if(!v.value.trim()){ v.classList.add('cf-fout'); return {goed:false, tekst:'Schat eerst.', uitleg:'Rond elk getal af op een handig rond getal.', veld:v}; }
   if(!passend){
    v.classList.add('cf-fout');
    return {goed:false, fout:Number.isFinite(x), tekst:Number.isFinite(x) ? `${x} ligt te ver van de verwachte grootte.` : 'Vul een getal in.',
     uitleg:huidig.soort === 'vermenigvuldigen' ? 'Rond de getallen van twee of drie cijfers af op tientallen. Laat één los cijfer staan.' : 'Rond beide getallen af op tientallen of honderdtallen en reken dan uit.', veld:v};
   }
   schat.ok = true; schat.waarde = x; schat.dichtbij = dichtbij; v.classList.add('cf-goed'); v.readOnly = true; werk.hidden = false; magFocus = true;
   focus(werk.querySelector('input'));
   return {goed:null, info:`Je schatting is ongeveer ${x}. Reken de som nu precies uit, onder elkaar.`};
  }
  const r = som.controleer();
  if(r.goed && schat) r.uitleg += schat.dichtbij
   ? ` Je schatting was ${schat.waarde}. Die ligt dicht bij de uitkomst.`
   : ` Je schatting was ${schat.waarde}. De afgeronde getallen gaven hier een grove schatting. Vergelijk met de exacte uitkomst.`;
  return r;
 }
 function melding(r){
  if(r.cat && !foutenInSom.has(r.cat)){
   foutenInSom.add(r.cat);
   const sleutel = actief + ':' + r.cat;
   const eerdere = fouten.get(sleutel);
   fouten.set(sleutel, {sleutel, soort: actief, cat: r.cat, aantal: (eerdere?.aantal ?? 0) + 1});
   toonDiagnose();
  }
  if(r.goed === null){ fb.innerHTML = r.info ? `<div class="ol-feedback is-info"><span class="ol-fb-icon" aria-hidden="true">!</span><p>${esc(r.info)}</p></div>` : ''; return; }
  fb.innerHTML = `<div class="ol-feedback ${r.goed ? 'is-goed' : 'is-fout'}"><span class="ol-fb-icon" aria-hidden="true">${r.goed ? '✓' : '✗'}</span><p><strong>${r.goed ? 'Goed.' : 'Nog niet.'}</strong> ${esc(r.tekst)} ${esc(r.uitleg)}${r.goed ? ' Kies Nieuwe som om verder te oefenen.' : ' Verbeter en controleer opnieuw.'}</p></div>`;
  r.veld?.focus();
 }
 // De Rekenlab-motor rekent zelf na en bepaalt of de som als bewijs telt (#927).
 function bewijs(o, eersteKeerGoed){
  if(!motor?.extern) return;
  const antwoord = o.soort === 'staartdeling' ? o.quotient : o.uitkomst;
  const a = o.soort === 'staartdeling' && o.rest ? null : o.a;
  if(a === null) return;
  const opgaveId = `cf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  motor.extern({skillId:VAARDIGHEID[o.soort], a, b:o.b, antwoord, eersteKeerGoed, opgaveId, deelproducten:o.soort === 'vermenigvuldigen' && o.b >= 10})
   .then(r => { if(r?.counted && huidig === o) fb.querySelector('p')?.append(eersteKeerGoed ? ' Deze som telt mee voor je voortgang.' : ' Deze som telt mee als oefening; in één keer goed telt als bewijs.'); })
   .catch(() => {});
 }
 function nakijken(){
  if(afgerond) return;
  const resultaat = controleerAlles();
  // Een ontbrekende invoer vraagt om aanvulling, niet om een foutscore.
  if(resultaat.fout || resultaat.cat) foutGemaakt = true;
  melding(resultaat);
  if(resultaat.goed === true){
   afgerond = true;
   if(gericht && !foutGemaakt){
    const open = fouten.get(gericht.sleutel);
    if(open.aantal === 1) fouten.delete(gericht.sleutel);
    else open.aantal--;
    toonDiagnose();
   }
   reeks?.voltooid(VAARDIGHEID[actief], !foutGemaakt);
   bewijs(huidig, !foutGemaakt);
  }
 }
 kaart.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  magFocus = true;
  if(b.dataset.soort){ soort = b.dataset.soort; kaart.querySelectorAll('[data-soort]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); toonDiagnose(); nieuw(); }
  else if(b.dataset.actie === 'nieuw') nieuw();
  else if(b.dataset.actie === 'schatten'){ schatten = !schatten; b.setAttribute('aria-pressed', String(schatten)); b.textContent = `Eerst schatten: ${schatten ? 'aan' : 'uit'}`; nieuw(); }
  else if(b.dataset.actie === 'controleer') nakijken();
 });
 kaart.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.matches('input')){ e.preventDefault(); magFocus = true; nakijken(); } });
 nieuw();
 return kaart;
}

// Voor tests.
export const _test = {maakOpgave, kolomSom, staartStappen, beoordeelSchatting};
