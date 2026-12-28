/* Lab Radioactief verval: soorten straling, vervalvergelijkingen, halveringstijd, afscherming, dosis en energie. */
import { maakKernbeeld } from '../../gedeeld/kernbeeld.js';
import { BIJ_Z, BIJ_SYM, NUCLIDEN, VERVAL, atoomVoor, vervalInfo, hoofdVerval, naamVan, vergelijking, tijd, getal, macht } from '../../gedeeld/kernhulp.js';
import * as P from './platen.js';
import { STAPPEN, LEVELS, VOLGORDE, MEV_PER_U, ME, tijdIn } from './inhoud.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const APP = 'radioactief-verval';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const later = (fn, ms) => (window.OefenlabAnimatie ? window.OefenlabAnimatie.timeout(fn, ms) : setTimeout(fn, ms));
const stopLater = id => { if (id == null) return; if (window.OefenlabAnimatie) window.OefenlabAnimatie.clear(id); else clearTimeout(id); };
const hoofd = t => t.charAt(0).toUpperCase() + t.slice(1);
const komma = x => String(x).replace('.', ',');

/* ---------- niveau ---------- */
const { Niveau } = window;
const NIVEAUS = [{ id: 'vmbo', naam: 'vmbo' }, { id: 'havo', naam: 'havo', extra: 'vervalvergelijkingen, halveringsdikte en rekenen met dosis' }, { id: 'vwo', naam: 'vwo', extra: 'vervalvergelijkingen, halveringsdikte en rekenen met dosis; alleen vwo: bèta-plusverval, de vervalconstante en energie uit massa' }];
let NIVEAU = Niveau.start(NIVEAUS, lees('niveau', null));
const vwo = () => NIVEAU === 'vwo';
function zetNiveau(n) { NIVEAU = n; bewaar('niveau', n); Niveau.bewaar(NIVEAUS, n); Niveau.regel(NIVEAUS, n); document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === n))); R = null; Q = null; U = 0; render(); }
document.querySelectorAll('[data-niveau]').forEach(b => b.onclick = () => zetNiveau(b.dataset.niveau));

/* ---------- het beeld ---------- */
const beeld = maakKernbeeld($('#kernbeeld'), { element: atoomVoor(92, 238) });
let HUIDIG = 'U-238', verberg = false, naVerval = null;
function toonKern(naam, { verval } = {}) {
  HUIDIG = naam;
  $('#plaat').hidden = true; $('#vbar').hidden = false;
  const x = NUCLIDEN[naam], a = { ...atoomVoor(x.Z, x.A, { info: vervalInfo(naam) }), verberg };
  beeld.zet(a);
  vervalKnop();
  if (verval) later(() => { if (HUIDIG === naam && $('#plaat').hidden) doeVerval(); }, 900);
}
/* Bewegende deeltjes op een plaat: ververst alleen de laag met data-leeft, tot er een ander beeld komt. */
let LEVEND = null, KLOK = 6.1;
function laatLeven(teken) {
  stopLater(LEVEND); LEVEND = null; const A = window.OefenlabAnimatie, g = $('#plaat [data-leeft]');
  if (!teken || !g || !A || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let vorig = null;
  const stap = nu => { if (!g.isConnected || $('#plaat').hidden) { LEVEND = null; return; } if (vorig !== null) { KLOK += Math.min(.1, (nu - vorig) / 1000); g.innerHTML = teken(KLOK); } vorig = nu; LEVEND = A.frame(stap); };
  LEVEND = A.frame(stap);
}
function toonPlaat(spec) {
  const { plaat, ...o } = spec;
  $('#plaat').innerHTML = P[plaat](o);
  $('#plaat').hidden = false; $('#vbar').hidden = true;
  laatLeven(P.leeft(plaat, o));
}
function toonBeeld(b) { if (!b) return; if (b.plaat) toonPlaat(b); else toonKern(b.kern, b); }
function caption(f, t = '') { $('#caption').innerHTML = `<div class="f">${f}</div>${t ? `<div class="hand">${t}</div>` : ''}`; }
document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { beeld.weergave(b.dataset.w); document.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
$('#lijnen').onchange = e => beeld.banen(e.target.checked);
function vervalKnop() {
  const v = hoofdVerval(HUIDIG), k = $('#verval');
  k.disabled = !v || verberg;
  k.textContent = v ? `Laat vervallen (${VERVAL[v[0]].kort})` : 'Stabiel: vervalt niet';
}
/* energie bij verval uit atoommassa's (alleen vwo laten zien) */
function qWaarde(van, w, naar) {
  const a = NUCLIDEN[van], b = NUCLIDEN[naar];
  if (!a || !b || !a.m || !b.m) return null;
  let dm = a.m - b.m;
  if (w === 'a') dm -= NUCLIDEN['He-4'].m;
  if (w === 'b+') dm -= 2 * ME;
  if (w === 'it') return null;
  return dm * MEV_PER_U;
}
function doeVerval() {
  const v = hoofdVerval(HUIDIG);
  if (!v || beeld.bezig()) return;
  const van = HUIDIG;
  $('#verval').disabled = true;
  caption(`${hoofd(naamVan(van))}: ${VERVAL[v[0]].naam}`, 'Kijk naar de grote kern rechts.');
  beeld.verval(v[0], () => {
    const q = qWaarde(van, v[0], v[1]);
    if (v[1] !== 'SF' && NUCLIDEN[v[1]]) toonKern(v[1]); else vervalKnop();
    caption(vergelijking(van, v[0], v[1]), `${hoofd(VERVAL[v[0]].straling)}. ${v[1] !== 'SF' ? 'Nieuwe kern: ' + naamVan(v[1]) + ' (' + vervalInfo(v[1]) + ').' : ''}${vwo() && q ? ` Vrijgekomen energie ≈ ${komma(q.toFixed(2))} MeV.` : ''}`);
    if (naVerval) naVerval(van, v, q);
  });
}
$('#verval').onclick = doeVerval;

/* ---------- tabbladen ---------- */
let TAB = 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => {
  TAB = b.dataset.tab; stopLater(speel); stopSim();
  document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  render();
});
document.querySelector('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const k = [...document.querySelectorAll('nav.tabs button')], i = k.indexOf(document.activeElement);
  if (i < 0) return;
  const n = k[(i + (e.key === 'ArrowRight' ? 1 : k.length - 1)) % k.length]; n.focus(); n.click();
});
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  if (TAB !== 'oefen') verberg = false;
  naVerval = null;
  ({ vrij: renderVrij, uitleg: renderUitleg, oefen: renderOefen })[TAB]();
}

/* =================== Vrij proberen =================== */
const KEUZE_KERNEN = ['U-238', 'U-235', 'Th-232', 'Ra-226', 'Rn-222', 'Po-210', 'Pu-239', 'Am-241', 'H-3', 'C-14', 'K-40', 'Co-60', 'Sr-90', 'I-131', 'Cs-137', 'Tc-99m', 'F-18', 'Na-22', 'Fe-55', 'Bi-212'];
const V = Object.assign({ modus: 'verval', kern: 'U-238', simKern: 'I-131', straling: 'γ', d: 2, dh: 1 }, lees('vrij', {}));
let log = [];
const bewaarV = () => bewaar('vrij', { modus: V.modus, kern: V.kern, simKern: V.simKern, straling: V.straling, d: V.d, dh: V.dh });
function renderVrij() {
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Laat een kern vervallen en volg de reeks. Of kijk hoe een grote groep kernen vervalt, of hoe een scherm straling tegenhoudt.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score.</p>
    <div class="pick"><div class="picklabel">Wat wil je doen?</div><div class="pickrow"><select id="vmodus" aria-label="Wat wil je doen?">
      <option value="verval">Laat een kern vervallen</option><option value="sim">Halveringstijd: veel kernen tegelijk</option><option value="scherm">Afschermen: straling tegenhouden</option><option value="gm">Meten met een GM-teller</option></select></div></div>
    <div id="vinhoud"></div></section>`;
  $('#vmodus').value = V.modus;
  $('#vmodus').onchange = e => { stopSim(); V.modus = e.target.value; bewaarV(); renderVrij(); };
  ({ verval: vrijVerval, sim: vrijSim, scherm: vrijScherm, gm: vrijGM })[V.modus] ? ({ verval: vrijVerval, sim: vrijSim, scherm: vrijScherm, gm: vrijGM })[V.modus]() : (V.modus = 'verval', vrijVerval());
}
function vrijVerval() {
  $('#vinhoud').innerHTML = `<label class="small" for="vkern">Kies een kern</label>
    <select id="vkern">${KEUZE_KERNEN.filter(k => vwo() || !['F-18', 'Na-22', 'Fe-55'].includes(k)).map(k => `<option value="${k}">${esc(hoofd(naamVan(k)))} · ${esc(vervalInfo(k))}</option>`).join('')}</select>
    <div class="actions"><button type="button" class="btn sec" id="dverval">Laat vervallen</button><button type="button" class="btn sec" id="dreeks">Speel de hele reeks af</button><button type="button" class="btn sec" id="dkaart">Toon de reeks op de kaart</button></div>
    <div id="vlog"></div>`;
  $('#vkern').value = KEUZE_KERNEN.includes(V.kern) ? V.kern : 'U-238';
  const kies = k => { V.kern = k; log = []; bewaarV(); toonKern(k); caption(hoofd(naamVan(k)), vervalInfo(k)); toonLog(); };
  $('#vkern').onchange = e => kies(e.target.value);
  $('#dverval').onclick = () => { if (!$('#plaat').hidden) toonKern(HUIDIG); doeVerval(); };
  $('#dreeks').onclick = () => { if (!$('#plaat').hidden) toonKern(HUIDIG); const door = () => { if (TAB !== 'vrij' || V.modus !== 'verval' || !hoofdVerval(HUIDIG)) return; doeVerval(); later(door, 3600); }; door(); };
  $('#dkaart').onclick = () => toonPlaat({ plaat: 'reeksKaart', start: $('#vkern').value });
  naVerval = (van, v, q) => { log.push({ van, v, q }); toonLog(); };
  kies($('#vkern').value);
}
function toonLog() {
  $('#vlog').innerHTML = log.length ? `<h3>Vervalreeks tot nu toe</h3><ol class="reeks">${log.map(({ van, v, q }) => `<li>${vergelijking(van, v[0], v[1])}<span class="small">${VERVAL[v[0]].kort} · t½ ${tijd(NUCLIDEN[van].t)}${vwo() && q ? ` · ${komma(q.toFixed(2))} MeV` : ''}</span></li>`).join('')}</ol>${!hoofdVerval(HUIDIG) ? `<p class="fb good"><b>✓ Eindpunt:</b> ${esc(naamVan(HUIDIG))} is stabiel.</p>` : ''}` : '';
}

/* --- simulatie halveringstijd --- */
let SIM = null;
function stopSim() { if (SIM && SIM.id != null) stopLater(SIM.id); if (SIM) SIM.id = null; }
function vrijSim() {
  const opties = ['Tc-99m', 'I-131', 'Rn-222', 'Co-60', 'Cs-137', 'C-14'];
  $('#vinhoud').innerHTML = `<label class="small" for="skern">Kies een stof</label>
    <select id="skern">${opties.map(k => { const [t, e] = tijdIn(k); return `<option value="${k}">${esc(hoofd(naamVan(k)))} · t½ = ${komma(t)} ${e}</option>`; }).join('')}</select>
    <p class="small">400 kernen. Elke stap gaat er een tiende halveringstijd voorbij. Elke kern heeft per stap dezelfde kans om te vervallen.</p>
    <div class="actions"><button type="button" class="btn" id="sstart">▶ Start</button><button type="button" class="btn sec" id="sstap">Eén stap</button><button type="button" class="btn sec" id="sreset">Opnieuw</button><button type="button" class="btn sec" id="sgraf">Toon de grafiek</button></div>
    <table class="telling"><thead><tr><th>Tijd</th><th>Over (geteld)</th><th>Verwacht: N₀ · (½)ⁿ</th></tr></thead><tbody id="stab"></tbody></table>`;
  $('#skern').value = V.simKern;
  const nieuw = () => { stopSim(); const [th, e] = tijdIn(V.simKern); SIM = { th, e, t: 0, staat: Array(400).fill(1), punten: [[0, 400]], rijen: [], id: null, graf: false }; tekenSim(); };
  $('#skern').onchange = e => { V.simKern = e.target.value; bewaarV(); nieuw(); };
  $('#sstap').onclick = () => simStap();
  $('#sreset').onclick = nieuw;
  $('#sgraf').onclick = () => { SIM.graf = !SIM.graf; $('#sgraf').textContent = SIM.graf ? 'Toon de kernen' : 'Toon de grafiek'; tekenSim(); };
  $('#sstart').onclick = () => {
    if (SIM.id != null) { stopSim(); $('#sstart').textContent = '▶ Verder'; return; }
    $('#sstart').textContent = '⏸ Stop';
    const lus = () => { if (TAB !== 'vrij' || V.modus !== 'sim') return; if (simStap()) SIM.id = later(lus, 420); else { SIM.id = null; $('#sstart').textContent = '▶ Start'; } };
    lus();
  };
  nieuw();
}
function simStap() {
  if (SIM.t >= 6 * SIM.th - 1e-9) return false;
  const p = 1 - 0.5 ** 0.1;
  SIM.staat = SIM.staat.map(v => (v === 2 ? 0 : v === 1 && Math.random() < p ? 2 : v));
  SIM.t = Math.round((SIM.t + SIM.th / 10) * 1e6) / 1e6;
  const over = SIM.staat.filter(v => v > 0).length - SIM.staat.filter(v => v === 2).length;
  SIM.punten.push([SIM.t, over]);
  if (Math.abs(SIM.t / SIM.th - Math.round(SIM.t / SIM.th)) < 1e-6) SIM.rijen.push([SIM.t, over, 400 * 0.5 ** Math.round(SIM.t / SIM.th)]);
  tekenSim();
  return SIM.t < 6 * SIM.th - 1e-9;
}
function tekenSim() {
  const over = SIM.staat.filter(v => v === 1).length;
  const n = SIM.t / SIM.th;
  if (SIM.graf) toonPlaat({ plaat: 'grafiek', th: SIM.th, eenheid: SIM.e, N0: 400, halveringen: 6, punten: SIM.punten });
  else toonPlaat({ plaat: 'stippen', staat: SIM.staat, tekst: `t = ${komma(getal(SIM.t, 3))} ${SIM.e} (${komma(n.toFixed(1))} × t½) · nog ${over} van de 400` });
  $('#stab').innerHTML = `<tr><td>0</td><td>400</td><td>400</td></tr>` + SIM.rijen.map(([t, o, v]) => `<tr><td>${komma(getal(t, 3))} ${SIM.e}</td><td>${o}</td><td>${komma(getal(v, 3))}</td></tr>`).join('');
  caption(hoofd(naamVan(V.simKern)), `Nog ${over} van de 400 kernen over na ${komma(n.toFixed(1))} halveringstijd.`);
}

/* --- afscherming --- */
function vrijScherm() {
  $('#vinhoud').innerHTML = `<p class="small">Gammastraling gaat door lood, maar wordt zwakker. Kies de halveringsdikte en de dikte van het scherm.</p>
    <label class="small" for="sdh">Halveringsdikte d½: <b id="sdhw"></b></label><input type="range" id="sdh" min="0.2" max="3" step="0.1">
    <label class="small" for="sd">Dikte van het scherm d: <b id="sdw"></b></label><input type="range" id="sd" min="0" max="10" step="0.1">
    <div class="status" id="sstatus" aria-live="polite"></div>
    <div class="actions"><button type="button" class="btn sec" id="ssoort">Bekijk α, β en γ</button></div>`;
  $('#sdh').value = V.dh; $('#sd').value = V.d;
  const upd = () => {
    V.dh = +$('#sdh').value; V.d = +$('#sd').value; bewaarV();
    const n = V.d / V.dh, f = 0.5 ** n;
    $('#sdhw').textContent = komma(V.dh.toFixed(1)) + ' cm'; $('#sdw').textContent = komma(V.d.toFixed(1)) + ' cm';
    $('#sstatus').innerHTML = `n = d / d½ = ${komma(V.d.toFixed(1))} / ${komma(V.dh.toFixed(1))} = ${komma(getal(n, 3))}<br><b>Er komt ${komma(getal(f * 100, 3))} % door.</b>`;
    toonPlaat({ plaat: 'afscherming', d: V.d, dh: V.dh });
    caption('Halveringsdikte', `I = I₀ · (½)ⁿ: ${komma(getal(f * 100, 3))} % komt door.`);
  };
  $('#sdh').oninput = upd; $('#sd').oninput = upd;
  $('#ssoort').onclick = () => toonPlaat({ plaat: 'doordringend' });
  upd();
}

/* --- GM-teller: barium-137m (t½ ≈ 2,6 min), achtergrond ≈ 0,4 tik per seconde --- */
const GM_TH = 153.1, GM_ACHTER = 0.4, GM_START = 25;   // tikken per seconde van de bron bij t = 0
function poisson(l) {
  if (l > 40) { let u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.max(0, Math.round(l + Math.sqrt(l) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v))); }
  let L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1;
}
let GM = null;
function vrijGM() {
  if (!GM) GM = { t: 0, bron: false, start: null, rijen: [] };
  $('#vinhoud').innerHTML = `<p class="small">Een school-GM-teller en een bron met barium-137m. Meet eerst zonder bron (achtergrond). Zet dan de bron neer en meet steeds 10 seconden.</p>
    <div class="actions"><button type="button" class="btn sec" id="gbron">${GM.bron ? 'Haal de bron weg' : 'Zet de bron neer'}</button><button type="button" class="btn" id="gmeet">Meet 10 s</button><button type="button" class="btn sec" id="gwacht">Wacht 1 minuut</button><button type="button" class="btn sec" id="greset">Opnieuw</button></div>
    <table class="telling"><thead><tr><th>Tijd (s)</th><th>Bron?</th><th>Tikken in 10 s</th></tr></thead><tbody id="gtab"></tbody></table>
    <form class="inrow" id="gschat"><label class="small" for="gth" style="width:100%">Jouw schatting van de halveringstijd (s)</label><input id="gth" inputmode="decimal" autocomplete="off"><button class="btn">Controleer</button></form>
    <div class="fb" id="gfb" aria-live="polite"></div>`;
  const teken = () => {
    $('#gtab').innerHTML = GM.rijen.map(([t, b, n]) => `<tr><td>${t}</td><td>${b ? 'ja' : 'nee'}</td><td>${n}</td></tr>`).join('') || '<tr><td colspan="3">Nog geen metingen.</td></tr>';
    const achter = GM.rijen.filter(r => !r[1]);
    toonPlaat({ plaat: 'gmMeting', punten: GM.rijen.map(([t, b, n]) => [t, n, b]), achter: achter.length ? achter.reduce((s, r) => s + r[2], 0) / achter.length : 0, buis: GM.bron ? 'bron' : 'leeg' });
    caption('GM-teller', GM.bron ? `Bron staat er sinds t = ${GM.start} s.` : 'Geen bron: je meet de achtergrond.');
  };
  $('#gbron').onclick = () => { GM.bron = !GM.bron; if (GM.bron && GM.start === null) GM.start = GM.t; vrijGM(); };
  $('#gmeet').onclick = () => {
    const bronDeel = GM.bron && GM.start !== null ? GM_START * GM_TH / Math.LN2 * (0.5 ** ((GM.t - GM.start) / GM_TH) - 0.5 ** ((GM.t + 10 - GM.start) / GM_TH)) : 0;
    GM.rijen.push([GM.t, GM.bron, poisson(GM_ACHTER * 10 + bronDeel)]); GM.t += 10; teken();
  };
  $('#gwacht').onclick = () => { GM.t += 60; teken(); };
  $('#greset').onclick = () => { GM = null; vrijGM(); };
  $('#gschat').addEventListener('submit', e => {
    e.preventDefault();
    const v = Number($('#gth').value.replace(',', '.')), fb = $('#gfb');
    if (!Number.isFinite(v) || v <= 0) { fb.className = 'fb hint'; fb.innerHTML = '<b>! Vul een getal in.</b>'; return; }
    const af = Math.abs(v - GM_TH) / GM_TH;
    fb.className = af <= 0.2 ? 'fb good' : 'fb bad';
    fb.innerHTML = af <= 0.2 ? `<b>✓ Goed geschat.</b> De echte halveringstijd van barium-137m is ${komma(GM_TH)} s (ongeveer 2,6 minuten).` : `<b>✗ Nog niet goed.</b> Trek de achtergrond af en zoek wanneer de telling van de bron de helft is geworden.`;
  });
  naVerval = null;
  teken();
}

/* =================== Uitleg =================== */
let U = lees('uitleg', 0), speel = null;
const terugNaar = UitlegHulp.hervat();
function stappen() { return STAPPEN.filter(s => (s.niv || ['havo', 'vwo']).includes(NIVEAU) && (!s.vwo || vwo())); }
function renderUitleg() {
  const L = stappen(); if (U >= L.length) U = 0;
  const w = L[U];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${U + 1} van ${L.length}<span class="wdots">${L.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < U ? 'done' : ''} ${i === U ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep"><h3>${w.t}${Niveau.label(NIVEAUS, NIVEAU, n => (w.vwo ? ['vwo'] : w.niv || ['havo', 'vwo']).includes(n))}</h3><p>${w.p}</p></div>
    ${UitlegHulp.html(w.id, HULP, { titel: w.t, laatste: U === L.length - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${U === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${U === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">▶ Speel alles af</button></div></section>
    ${NIVEAU === 'vmbo' ? `<section class="card"><h2>In Binas (vmbo-kgt)</h2><p>Tabel 22: doordringend vermogen van straling. Tabel 32: isotopen. Halveringstijd: halveer steeds, één keer per halveringstijd.</p></section>` : `<section class="card"><h2>Formules (Binas)</h2><div class="decide">
      <div class="a"><b>Halveringstijd</b><br>N = N₀ · (½)ⁿ, n = t / t½<br>A = A₀ · (½)ⁿ${vwo() ? '<br>A = (ln 2 / t½) · N' : ''}</div>
      <div class="b"><b>Afschermen en dosis</b><br>I = I₀ · (½)ⁿ, n = d / d½<br>D = E / m · H = w_R · D${vwo() ? '<br>E = Δm · c²' : ''}</div></div>
      <p class="small">In Binas (havo/vwo) staan deze formules bij kernfysica en radioactiviteit (tabel 35E3). Vervalwijze en halveringstijd van een kern zoek je op in de nuclidentabel.</p></section>`}`;
  const ga = i => { U = i; bewaar('uitleg', U); renderUitleg(); };
  $('#wvor').onclick = () => { stopLater(speel); ga(U - 1); };
  $('#wvol').onclick = () => { stopLater(speel); ga(U + 1); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopLater(speel); ga(+b.dataset.w); });
  $('#wspeel').onclick = () => { stopLater(speel); ga(0); const door = () => { if (TAB !== 'uitleg') return; if (U < stappen().length - 1) speel = later(() => { ga(U + 1); door(); }, 7000); }; door(); };
  toonBeeld(w.beeld);
  caption(w.t);
}
UitlegHulp.koppel({ gaNaar: id => { const i = stappen().findIndex(s => s.id === id); if (i >= 0) { stopLater(speel); U = i; bewaar('uitleg', U); renderUitleg(); } } });
document.addEventListener('click', e => { if (e.target.closest('.uh-knop')) stopLater(speel); });
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
  if (e.key === 'ArrowRight' && !$('#wvol').disabled) $('#wvol').click();
  if (e.key === 'ArrowLeft' && !$('#wvor').disabled) $('#wvor').click();
});

/* =================== Oefenen =================== */
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
let PROG = lees('voortgang', {}), R = null, Q = null;
const sleutel = id => `${NIVEAU}-${id}`;
const levels = () => VOLGORDE.map(id => LEVELS.find(l => l.id === id)).filter(l => l.niv.includes(NIVEAU));
function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  verberg = false;
  const L = levels(), next = L.find(l => !PROG[sleutel(l.id)]?.mastered) || L.at(-1);
  toonPlaat({ plaat: 'soorten' });
  caption('Leerpad', `Niveau ${NIVEAU}. Kies een onderdeel.`);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad <span class="tag">${NIVEAU}</span></h2>
    <p class="hand">Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder.${NIVEAU === 'vmbo' ? '' : ' Getallen mag je typen als 1,2e-3 of 1,2·10^-3.'}</p>
    <ol class="path">${L.map((l, nr) => { const p = PROG[sleutel(l.id)] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : nr + 1}</span>
      <div class="lvtxt"><strong>${l.titel}${Niveau.label(NIVEAUS, NIVEAU, n => l.niv.includes(n))}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = { level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], vorige: -1 }; nieuweVraag(); }
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let q = null, i, poging = 0;
  while (!q && poging < 40) { i = Math.floor(Math.random() * L.maak.length); poging++; if (i === R.vorige && L.maak.length > 1) continue; q = L.maak[i](vwo(), NIVEAU); }
  R.vorige = i;
  Q = { ...q, stap: 0, fout: false };
  verberg = true;
  toonBeeld(Q.beeld);
  caption(L.titel, 'Lees de vraag. Het beeld helpt je.');
  render();
}
/* leest 1,2e-3 · 1,2·10^-3 · 1,2x10^-3 · 1.2*10^-3 */
function leesGetal(t) {
  t = t.trim().replace(/\s/g, '').replace(/,/g, '.').replace(/−/g, '-');
  const m = t.match(/^([-+]?\d*\.?\d+)(?:[·x×*]10\^?([-+]?\d+)|e([-+]?\d+))?$/i);
  if (!m) return NaN;
  return Number(m[1]) * 10 ** Number(m[2] ?? m[3] ?? 0);
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
const toonGetal = x => Math.abs(x) >= 1e5 || (Math.abs(x) < 1e-3 && x !== 0) ? macht(x, 3) : komma(Number(x.toPrecision(4)));
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  const st = Q.stappen.map((s, i) => {
    if (i > Q.stap) return '';
    const klaar = i < Q.stap, num = Q.stappen.length > 1 ? `<span class="num">${i + 1}</span>` : '';
    const inhoud = s.soort === 'keuze'
      ? `<div class="choices">${s.opties.map((t, k) => `<button type="button" class="choice ${klaar && k === s.goed ? 'ok' : ''}" data-k="${k}" ${klaar ? 'disabled' : ''}>${t}</button>`).join('')}</div>`
      : `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">Je antwoord${s.eenheid ? ` (in ${s.eenheid})` : ''}</label>
        <input id="in${i}" inputmode="decimal" autocomplete="off" ${klaar ? `disabled value="${toonGetal(s.goed)}"` : ''}><button class="btn" ${klaar ? 'disabled' : ''}>Controleer</button></form>`;
    return `<section class="card step ${klaar ? 'done' : ''}"><h3>${num}${s.vraag}</h3>${!klaar ? hint(s.hint) : ''}${inhoud}<div class="fb" id="fb${i}" aria-live="polite"></div></section>`;
  }).join('');
  $('#left').innerHTML = `<div class="qhead"><span>${levels().indexOf(L) + 1}. ${L.titel} · vraag ${R.i + 1} van ${ROUND_LEN}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt"><div class="big">${Q.vraag}</div></div>${st}<div id="nextwrap"></div>`;
  $('#stop').onclick = () => { R = null; Q = null; verberg = false; render(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  const s = Q.stappen[Q.stap]; if (!s) return;
  if (s.soort === 'keuze') $('#left').querySelectorAll('.step:not(.done) .choice').forEach(b => b.onclick = () => {
    if (+b.dataset.k === s.goed) { b.classList.add('ok'); stapGoed(s); }
    else { b.classList.add('no'); b.disabled = true; Q.fout = true; const fb = $('#fb' + Q.stap); fb.className = 'fb bad'; fb.innerHTML = '<b>✗ Niet goed.</b> Kijk nog eens naar de vraag en kies een ander antwoord.'; }
  });
  else {
    $(`form[data-f="${Q.stap}"]`).addEventListener('submit', e => {
      e.preventDefault();
      const v = leesGetal($('#in' + Q.stap).value), fb = $('#fb' + Q.stap);
      if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.innerHTML = '<b>! Vul een getal in.</b> Bijvoorbeeld 25 of 1,2e-3.'; return; }
      const ok = Math.abs(v - s.goed) <= Math.max(s.marge || 0, (s.rel || 0) * Math.abs(s.goed)) + 1e-12;
      if (ok) stapGoed(s);
      else { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>✗ Niet goed.</b> ${s.hint ? 'Tip: ' + s.hint : 'Probeer het nog eens.'}`; }
    });
    later(() => $('#in' + Q.stap)?.focus(), 0);
  }
}
function stapGoed(s) {
  const id = '#fb' + Q.stap;
  Q.stap++;
  if (Q.stap < Q.stappen.length) { renderVraag(); const fb = $('#fb' + (Q.stap - 1)); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed.</b> ${s.uitleg || ''}`; return; }
  const schoon = !Q.fout;
  R.res.push({ ok: schoon, t: Q.vraag.replace(/<[^>]+>/g, '') }); schoon ? R.goed++ : R.fout++;
  const melding = adapt(schoon);
  verberg = false;
  if (Q.beeld && Q.beeld.kern) toonKern(Q.beeld.kern);
  else if (Q.beeld && Q.beeld.verborgen) toonPlaat({ ...Q.beeld, verborgen: false });
  renderVraag();
  const fb = $(id); fb.className = 'fb good'; fb.innerHTML = `<b>✓ Goed!</b> ${s.uitleg || ''}`;
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const k = sleutel(R.level), p = PROG[k] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[k] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>✓ Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>✗ Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen nog een keer, of lees eerst de Uitleg.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === NIVEAU)));
Niveau.regel(NIVEAUS, NIVEAU);
const start = { '#uitleg': 'uitleg', '#oefenen': 'oefen', '#oefen': 'oefen' }[location.hash];
if (start) { TAB = start; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === start))); }
if (terugNaar) { const i = stappen().findIndex(s => s.id === terugNaar); if (i >= 0) { U = i; TAB = 'uitleg'; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === 'uitleg'))); } }
render();
