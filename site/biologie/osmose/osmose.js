// Lab Osmose: Vrij proberen (drie baden), Uitleg (stap voor stap) en Oefenen (leerpad op het model).
import { baden as BADEN, badKort, beginVolume, celToestand, eindVolume, gebarsten, osmoseStap, osmoseToestand, richting, waterpotentiaal } from './model.js';
import { baden as tekenBaden, beschrijf, dichtbij, membraan } from './beeld.js';
import { niveaus } from './vragen.js';
import { lessen } from './inhoud.js';
import { maakOefenen } from '../../aardrijkskunde/oefenmotor.js';
import '../../gedeeld/uitleghulp.js';
import '../hulpbeeld.js';
import './hulpbeelden.js';
import './uitleghulp.js';

const { UitlegHulp, HULP_OSMOSE: HULP } = window;

const $ = s => document.querySelector(s);
const werkblad = $('#werkblad');
const tabs = [...document.querySelectorAll('[data-tab]')];
const tabNamen = tabs.map(t => t.dataset.tab);
const minderBeweging = matchMedia('(prefers-reduced-motion: reduce)');
const SLEUTEL = 'osmoselab-staat-v2';
const KEUS = ['zoet', 'gelijk', 'zout'];
const nl = (n, d = 0) => n.toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d }).replace('-', '−');

const nieuweVolumes = () => ({ zoet: beginVolume, gelijk: beginVolume, zout: beginVolume, eigen: beginVolume });
const begin = () => ({
  tab: 'vrij', niveau: 'bk', cel: 'plant', zicht: 'baden', focus: 'zout', eigenBad: 450,
  vol: { plant: nieuweVolumes(), dier: nieuweVolumes() }, voorspel: { zoet: '', gelijk: '', zout: '' }, les: 0, stap: 0
});

function lees() {
  try {
    const s = JSON.parse(localStorage.getItem(SLEUTEL));
    if (s && typeof s === 'object' && !Array.isArray(s)) {
      const b = begin();
      return { ...b, ...s, vol: { plant: { ...b.vol.plant, ...s.vol?.plant }, dier: { ...b.vol.dier, ...s.vol?.dier } }, voorspel: { ...b.voorspel, ...s.voorspel } };
    }
  } catch { /* De app werkt ook zonder opslag. */ }
  return begin();
}
let st = lees();
function bewaar() {
  try { localStorage.setItem(SLEUTEL, JSON.stringify(st)); } catch { /* geen opslag */ }
}

// Vmbo (osmoselab.html) en havo/vwo (havo-vwo.html) hebben een eigen pagina met dezelfde code. De niveauknoppen in de html bepalen welke niveaus hier horen.
const { Niveau } = window;
const HIER = [...document.querySelectorAll('[data-niveau]')].map(b => b.dataset.niveau);
const LIJST = Object.keys(niveaus).map(id => ({ id, naam: niveaus[id].naam, ...(HIER.includes(id) ? {} : { pagina: document.querySelector(`.nivlink[href*="${id === 'hv' ? 'havo-vwo' : id}"]`).getAttribute('href') }) }));
const EIGEN = LIJST.filter(n => !n.pagina);
// Deeplinks: #oefen, #oefenen, #uitleg, #vrij of ?tab=…; ?niveau=bk|gt|hv.
const zoek = new URLSearchParams(location.search);
const gevraagd = (location.hash.slice(1) || zoek.get('tab') || '').replace(/^oefen$/, 'oefenen');
if (tabNamen.includes(gevraagd)) st.tab = gevraagd;
if (!tabNamen.includes(st.tab)) st.tab = 'vrij';
Niveau.paginas(LIJST, HIER.includes('bk') ? 'bk' : null, st.niveau);
{ const nieuw = Niveau.start(EIGEN, st.niveau); if (nieuw !== st.niveau) Object.assign(st, { niveau: nieuw, les: 0, stap: 0 }); }
if (st.focus === 'eigen' && st.niveau !== 'hv') st.focus = 'zout';

const plant = () => st.cel === 'plant';
const hv = () => st.niveau === 'hv';
const badVan = k => (k === 'eigen' ? st.eigenBad : BADEN[k]);

// ---------- het beeld rechts ----------
const legendaTekst = {
  cel: '<span><i class="pk deeltje" aria-hidden="true"></i>opgeloste stof</span><span><svg class="pijlicoon" viewBox="0 0 20 16" aria-hidden="true"><path d="M5 2v10M15 14V4" stroke="#1e526e" stroke-width="2.4"/><path d="M1 10l4 5 4-5zM11 6l4-5 4 5z" fill="#1e526e"/></svg>water in beide richtingen; de dikkere pijl geeft de netto richting aan</span>',
  membraan: '<span><i class="pk deeltje" aria-hidden="true"></i>opgeloste stof</span><span><i class="pk water" aria-hidden="true"></i>watermolecuul</span><span>Dunne pijlen: beweging, geen aantallen. Aparte dikke pijl: netto richting.</span>'
};
const fotos = {
  plasmolyse: { src: 'plasmolyse.webp', alt: 'Microscoopfoto van opperhuidcellen van Tradescantia. De roze celinhoud is gekrompen en is op meerdere plekken losgekomen van de celwand.', bron: 'Echte Tradescantia-cellen na plasmolyse. Foto: Mnolf, CC BY-SA 3.0.' },
  turgor: { src: '../cellen/beelden/veld-waterpest.webp', alt: 'Microscoopfoto van waterpest met aaneengesloten cellen, duidelijke celwanden en veel groene bladgroenkorrels langs de celrand.', bron: 'Echte waterpestcellen met turgor, 400× vergroot. Foto: M. Aderholt, CC BY 4.0.' }
};

const toestandWoord = (isPlant, t) => {
  const bk = st.niveau === 'bk';
  return {
    turgor: bk ? 'stevig: celinhoud drukt tegen de wand' : 'turgor', slap: 'niet veranderd', plasmolyse: bk ? 'celinhoud los van de wand' : 'plasmolyse',
    gekrompen: 'gekrompen', normaal: 'niet veranderd', gezwollen: 'opgezwollen', gebarsten: 'gebarsten'
  }[t];
};
const waterWoord = { in: 'netto naar binnen', uit: 'netto naar buiten', geen: 'evenveel in als uit' };

function metingenVan(p) {
  const t = celToestand(p.plant, p.volume);
  const kapot = t === 'gebarsten';
  const rij = [['Water', kapot ? '—' : waterWoord[richting(p.plant, p.volume, p.bad)]], ['Cel', toestandWoord(p.plant, t)]];
  if (st.niveau === 'gt') rij.push(['Celinhoud', `${nl(p.volume * 100)} % van het begin`]);
  if (hv()) {
    const { binnen } = osmoseToestand(p.plant, p.volume, p.bad);
    const psi = waterpotentiaal(p.plant, p.volume, p.bad);
    rij.push(['Volume', `${nl(p.volume * 100)} %`], ['Binnen', kapot ? '—' : `${nl(binnen)} mOsm/L`], ['Buiten', `${nl(p.bad)} mOsm/L`],
      ['ψ binnen', kapot ? '—' : `${nl(psi.binnen, 2)} MPa`], ['ψ buiten', `${nl(psi.buiten, 2)} MPa`]);
  }
  return rij;
}

function toon({ beeld, tekst, metingen = [], legenda = '' }) {
  $('#stage').innerHTML = beeld;
  const dl = metingen.map(([n, w]) => `<div><dt>${n}</dt><dd>${w}</dd></div>`).join('');
  if ($('#metingen').innerHTML !== dl) $('#metingen').innerHTML = dl;
  $('#metingen').hidden = !metingen.length;
  if ($('#legenda').innerHTML !== legenda) $('#legenda').innerHTML = legenda;
  $('#legenda').hidden = !legenda;
  if ($('#caption').innerHTML !== tekst) $('#caption').innerHTML = tekst;
}

// Tekent een beeldbeschrijving uit de uitleg of het Oefenen.
function tekenSpec(spec, { metingen, verbergMetingen = false } = {}) {
  if (!spec) return;
  if (spec.soort === 'foto') {
    const f = fotos[spec.foto];
    return toon({ beeld: `<img src="${f.src}" alt="${f.alt}">`, tekst: `<p>${f.bron}</p>` });
  }
  if (spec.soort === 'membraan') {
    return toon({ beeld: membraan(spec.plant, spec.volume, spec.bad), tekst: '<p>Het membraan van heel dichtbij. Watermoleculen bewegen beide kanten op. De dikke pijl toont netto transport; geen dikke pijl betekent evenwicht, niet stilstand.</p>', legenda: legendaTekst.membraan });
  }
  if (spec.soort === 'dichtbij') {
    const p = spec.paneel;
    let m = metingen ?? spec.metingen ?? [];
    if (m === 'psi') {
      const psi = waterpotentiaal(p.plant, p.volume, p.bad);
      const { binnen } = osmoseToestand(p.plant, p.volume, p.bad);
      m = [['Binnen', `${nl(binnen)} mOsm/L`], ['Buiten', `${nl(p.bad)} mOsm/L`], ['ψs binnen', `${nl(psi.osmotisch, 2)} MPa`],
        ['ψp', `${nl(psi.druk, 2)} MPa`], ['ψ binnen', `${nl(psi.binnen, 2)} MPa`], ['ψ buiten', `${nl(psi.buiten, 2)} MPa`]];
    }
    return toon({ beeld: dichtbij(p), tekst: `<p>${beschrijf(p)}.</p>`, metingen: verbergMetingen ? [] : m, legenda: legendaTekst.cel });
  }
  return toon({ beeld: tekenBaden(spec.panelen), tekst: `<p>${spec.panelen.map(beschrijf).join('. ')}.</p>`, legenda: legendaTekst.cel });
}

function vrijPanelen() {
  return KEUS.map(k => ({ plant: plant(), bad: BADEN[k], volume: st.vol[st.cel][k], naam: badKort[k] }));
}
function focusPaneel() {
  return { plant: plant(), bad: badVan(st.focus), volume: st.vol[st.cel][st.focus], naam: '' };
}

function vrijBeeld() {
  $('#zichtbalk').hidden = false;
  document.querySelectorAll('[data-zicht]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zicht === st.zicht)));
  if (st.zicht === 'baden') {
    const panelen = vrijPanelen();
    const vol = st.vol[st.cel];
    const tekst = KEUS.every(k => vol[k] === beginVolume) ? 'Bij de start zijn de drie cellen gelijk. Kies <strong>Speel af</strong>.'
      : stabiel() ? (plant() ? 'Na een tijdje. In elk bad zijn de pijlen even dik: er gaat nu evenveel water in als uit.'
        : 'Na een tijdje. In zoet water is de cel gebarsten: een dierlijke cel heeft geen celwand. In de andere baden zijn de pijlen even dik.')
        : 'Het water stroomt. De dikke pijl wijst de netto richting aan.';
    toon({ beeld: tekenBaden(panelen), tekst: `<p>${tekst}</p>`, legenda: legendaTekst.cel,
      metingen: KEUS.map((k, i) => [badKort[k], toestandWoord(plant(), celToestand(plant(), panelen[i].volume))]) });
  } else if (st.zicht === 'dichtbij') {
    const p = focusPaneel();
    toon({ beeld: dichtbij(p), tekst: `<p><strong>${focusNaam()}.</strong> ${beschrijf(p)}.</p>`, metingen: metingenVan(p), legenda: legendaTekst.cel });
  } else if (st.zicht === 'membraan') {
    const p = focusPaneel();
    toon({ beeld: membraan(p.plant, p.volume, p.bad), legenda: legendaTekst.membraan, metingen: metingenVan(p),
      tekst: `<p><strong>${focusNaam()}.</strong> ${gebarsten(p.plant, p.volume) ? 'De cel is gebarsten. Het membraan houdt binnen en buiten niet meer gescheiden.' : 'Water gaat in beide richtingen door het kanaal. De opgeloste stof blijft aan haar eigen kant.'}</p>` });
  } else {
    tekenSpec({ soort: 'foto', foto: st.zicht === 'foto-turgor' ? 'turgor' : 'plasmolyse' });
  }
}
const focusNaam = () => (st.focus === 'eigen' ? `Eigen bad: ${nl(st.eigenBad)} mOsm/L` : { zoet: 'Zoet water', gelijk: 'Even zout als de cel', zout: 'Zout water' }[st.focus]);

// ---------- Vrij proberen ----------
let timer = null;
const stabiel = () => Object.keys(st.vol[st.cel]).every(k => {
  const v = st.vol[st.cel][k];
  return osmoseStap(plant(), v, badVan(k)) === v;
});
function stap(aantal = 1) {
  const vol = st.vol[st.cel];
  for (let i = 0; i < aantal; i++) for (const k of Object.keys(vol)) vol[k] = osmoseStap(plant(), vol[k], badVan(k));
}
function naarEind() {
  const vol = st.vol[st.cel];
  for (const k of Object.keys(vol)) vol[k] = eindVolume(plant(), badVan(k), vol[k]);
}
function stopSpelen() {
  clearInterval(timer);
  timer = null;
}
function afspelen() {
  if (timer) { stopSpelen(); bewaar(); renderVrijKnoppen(); return; }
  if (minderBeweging.matches) { naarEind(); klaarMetSpelen(); return; }
  if (stabiel()) { st.vol[st.cel] = nieuweVolumes(); }
  timer = setInterval(() => {
    stap(2);
    if (stabiel() || document.hidden) { stopSpelen(); klaarMetSpelen(); return; }
    vrijBeeld();
  }, 120);
  renderVrijKnoppen();
}
function klaarMetSpelen() {
  bewaar();
  vrijBeeld();
  renderVrijKnoppen();
  vergelijkVoorspelling();
}

const voorspelOpties = { krimpt: 'krimpt', gelijk: 'blijft gelijk', zwelt: 'zwelt op' };
function uitkomstVan(k) {
  const t = celToestand(plant(), st.vol[st.cel][k]);
  return ['turgor', 'gezwollen', 'gebarsten'].includes(t) ? 'zwelt' : ['plasmolyse', 'gekrompen'].includes(t) ? 'krimpt' : 'gelijk';
}
function vergelijkVoorspelling() {
  const vak = $('#vergelijk');
  if (!vak) return;
  const gekozen = KEUS.filter(k => st.voorspel[k]);
  if (!gekozen.length || !stabiel()) { vak.className = 'fb'; vak.innerHTML = ''; return; }
  const regels = gekozen.map(k => {
    const goed = st.voorspel[k] === uitkomstVan(k);
    return `<li>${goed ? '✓' : '✗'} ${badKort[k]}: je voorspelde <em>${voorspelOpties[st.voorspel[k]]}</em>. ${goed ? 'Klopt.' : `Het model laat zien: de cel ${voorspelOpties[uitkomstVan(k)]}.`}</li>`;
  });
  const alles = gekozen.every(k => st.voorspel[k] === uitkomstVan(k));
  vak.className = `fb ${alles ? 'good' : 'info'}`;
  vak.innerHTML = `<strong>${alles ? 'Je voorspelling klopt.' : 'Vergelijk met je voorspelling.'}</strong><ul>${regels.join('')}</ul>`;
}

function renderVrijKnoppen() {
  const knop = $('#speel');
  if (!knop) return;
  knop.textContent = timer ? 'Pauzeren' : minderBeweging.matches ? 'Toon het eind' : 'Speel af';
  knop.setAttribute('aria-pressed', String(Boolean(timer)));
}

const onderzoek = {
  bk: '<p>Voorspel eerst wat de cel in elk bad doet. Speel daarna af. Doe het ook met de dierlijke cel. Wat is het grootste verschil?</p>',
  gt: '<p>In welk bad zie je turgor, en in welk bad plasmolyse? Bekijk de cel in zout water van dichtbij. Wat zit er tussen de celwand en de celinhoud?</p>',
  hv: '<p>Kies <em>Eén cel</em> en het eigen bad. Laat een plantencel in 600 mOsm/L plasmolyseren. Zet de concentratie daarna op 100 mOsm/L en speel verder. Herstelt de cel? Vergelijk ψ binnen en buiten bij evenwicht.</p>'
};

function renderVrij() {
  const celKnop = (id, naam) => `<button type="button" data-cel="${id}" aria-pressed="${st.cel === id}">${naam}</button>`;
  const focusKeuze = st.zicht === 'dichtbij' || st.zicht === 'membraan';
  werkblad.innerHTML = `<section class="card pick">
      <div class="kop"><h2>Drie baden</h2><details class="info"><summary aria-label="Hulp bij Vrij proberen"><span aria-hidden="true">?</span></summary>
      <div><p>Elk bad bevat een andere hoeveelheid opgeloste stof (paarse blokjes). Het celmembraan laat water door, maar de opgeloste stof niet. Kies <em>Opnieuw</em> om alle cellen terug te zetten.</p></div></details></div>
      <p>Hier zijn geen opgaven en geen score. Zet een cel in zoet water, in water dat even zout is als de cel, en in zout water.</p>
      <span class="seg" role="group" aria-label="Kies een cel">${celKnop('plant', 'Plantencel')}${celKnop('dier', 'Dierlijke cel')}</span>
    </section>
    <section class="card"><h3>Voorspel en speel af</h3>
      <p>Wat doet de cel in elk bad? Voorspellen mag, maar hoeft niet.</p>
      <div class="voorspel">${KEUS.map(k => `<label><span>${badKort[k]}</span><select data-voorspel="${k}">
        <option value="">— kies —</option>${Object.entries(voorspelOpties).map(([w, t]) => `<option value="${w}" ${st.voorspel[k] === w ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="actions"><button type="button" class="btn" id="speel">Speel af</button>
        <button type="button" class="btn sec" id="stap">Eén stap</button><button type="button" class="btn sec" id="opnieuw">Opnieuw</button></div>
      <div class="fb" id="vergelijk" aria-live="polite"></div>
    </section>
    ${focusKeuze ? `<section class="card"><h3>Welk bad bekijk je?</h3>
      <label class="veld"><span>Bad</span><select id="focus">${[...KEUS, ...(hv() ? ['eigen'] : [])].map(k => `<option value="${k}" ${st.focus === k ? 'selected' : ''}>${k === 'eigen' ? 'Eigen concentratie' : { zoet: 'Zoet water', gelijk: 'Even zout als de cel', zout: 'Zout water' }[k]}</option>`).join('')}</select></label>
      ${hv() && st.focus === 'eigen' ? `<label class="veld" for="eigen"><span>Concentratie buiten <output id="eigen-uit" for="eigen">${nl(st.eigenBad)} mOsm/L</output></span>
        <input id="eigen" type="range" min="0" max="600" step="10" value="${st.eigenBad}" aria-valuetext="${nl(st.eigenBad)} mOsm/L"></label>
        <p class="small">De cel blijft zoals hij is als je de concentratie verandert. Zo kun je herstel na plasmolyse onderzoeken.</p>` : ''}
    </section>` : ''}
    <section class="card"><h3>Onderzoek</h3>${onderzoek[st.niveau]}</section>`;
  werkblad.querySelectorAll('[data-cel]').forEach(b => b.onclick = () => {
    stopSpelen(); st.cel = b.dataset.cel; bewaar(); renderVrij(); werkblad.querySelector(`[data-cel="${st.cel}"]`).focus();
  });
  werkblad.querySelectorAll('[data-voorspel]').forEach(s => s.onchange = () => { st.voorspel[s.dataset.voorspel] = s.value; bewaar(); vergelijkVoorspelling(); });
  $('#speel').onclick = afspelen;
  $('#stap').onclick = () => { stopSpelen(); stap(3); bewaar(); vrijBeeld(); renderVrijKnoppen(); vergelijkVoorspelling(); };
  $('#opnieuw').onclick = () => { stopSpelen(); st.vol[st.cel] = nieuweVolumes(); bewaar(); vrijBeeld(); renderVrijKnoppen(); vergelijkVoorspelling(); };
  if ($('#focus')) $('#focus').onchange = e => { st.focus = e.target.value; bewaar(); renderVrij(); $('#focus').focus(); };
  if ($('#eigen')) $('#eigen').oninput = e => {
    st.eigenBad = e.target.valueAsNumber;
    const t = `${nl(st.eigenBad)} mOsm/L`;
    $('#eigen-uit').value = t; e.target.setAttribute('aria-valuetext', t);
    bewaar(); vrijBeeld();
  };
  renderVrijKnoppen();
  vergelijkVoorspelling();
  vrijBeeld();
}

document.querySelectorAll('[data-zicht]').forEach(b => b.onclick = () => {
  st.zicht = b.dataset.zicht;
  if (st.focus === 'eigen' && !hv()) st.focus = 'zout';
  bewaar();
  renderVrij();
  document.querySelector(`[data-zicht="${st.zicht}"]`).focus();
});

// ---------- Uitleg ----------
let autoTimer = null;
function stopAuto() { clearTimeout(autoTimer); autoTimer = null; }
function renderUitleg(focusKop = false) {
  const lijst = lessen[st.niveau];
  if (!lijst[st.les]) st.les = 0;
  const les = lijst[st.les];
  if (!les.stappen[st.stap]) st.stap = 0;
  const [titel, tekst, spec, id] = les.stappen[st.stap];
  werkblad.innerHTML = `<section class="card walk">
    <h2>Stap voor stap</h2>
    <div class="wex" role="group" aria-label="Kies een voorbeeld">${lijst.map((l, i) => `<button type="button" class="chipbtn" data-les="${i}" aria-pressed="${i === st.les}">${l.naam}</button>`).join('')}</div>
    <p class="wprog">Stap ${st.stap + 1} van ${les.stappen.length}</p>
    <div class="wdots" role="group" aria-label="Kies een stap">${les.stappen.map(([n], i) => `<button type="button" data-stap="${i}" class="${i === st.stap ? 'on' : i < st.stap ? 'done' : ''}" aria-label="Stap ${i + 1}: ${n}" ${i === st.stap ? 'aria-current="step"' : ''}></button>`).join('')}</div>
    <div class="wstep"><h3 id="stapkop" tabindex="-1">${titel}</h3>${tekst}</div>
    ${UitlegHulp.html(id, HULP, { titel, laatste: st.les === lijst.length - 1 && st.stap === les.stappen.length - 1 })}
    <div class="actions"><button type="button" class="btn sec" id="vorige" ${st.stap === 0 ? 'disabled' : ''}>← Vorige</button>
      <button type="button" class="btn" id="volgende" ${st.stap === les.stappen.length - 1 ? 'disabled' : ''}>Volgende →</button>
      <button type="button" class="btn sec" id="auto">${autoTimer ? 'Pauzeren' : '▶ Speel alles af'}</button></div>
  </section>`;
  const naar = i => { if (i < 0 || i >= les.stappen.length) return; st.stap = i; bewaar(); renderUitleg(true); };
  werkblad.querySelectorAll('[data-les]').forEach(b => b.onclick = () => { stopAuto(); st.les = Number(b.dataset.les); st.stap = 0; bewaar(); renderUitleg(); werkblad.querySelector(`[data-les="${st.les}"]`).focus(); });
  werkblad.querySelectorAll('[data-stap]').forEach(b => b.onclick = () => { stopAuto(); naar(Number(b.dataset.stap)); });
  $('#vorige').onclick = () => { stopAuto(); naar(st.stap - 1); };
  $('#volgende').onclick = () => { stopAuto(); naar(st.stap + 1); };
  werkblad.querySelector('.walk').onkeydown = e => {
    if (e.target.tagName === 'SELECT' || e.target.closest('.uhulp')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); stopAuto(); naar(st.stap + (e.key === 'ArrowRight' ? 1 : -1)); }
  };
  $('#auto').onclick = () => {
    if (autoTimer) { stopAuto(); renderUitleg(); $('#auto').focus(); return; }
    if (st.stap === les.stappen.length - 1) st.stap = 0;
    const volgende = () => {
      autoTimer = setTimeout(() => {
        if (st.tab !== 'uitleg' || document.hidden || st.stap >= les.stappen.length - 1) { stopAuto(); renderUitleg(); return; }
        st.stap++; bewaar(); renderUitleg();
        if (st.stap < les.stappen.length - 1) volgende(); else { stopAuto(); renderUitleg(); }
      }, minderBeweging.matches ? 9000 : 6500);
    };
    volgende();
    renderUitleg();
    $('#auto').focus();
  };
  // Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen.
  werkblad.querySelector('.walk').onclick = e => { if (autoTimer && e.target.closest('.uh-knop')) { stopAuto(); $('#auto').textContent = '▶ Speel alles af'; } };
  UitlegHulp.koppel({ gaNaar: gaNaarStap });
  $('#zichtbalk').hidden = true;
  tekenSpec(spec);
  if (focusKop) $('#stapkop').focus();
}
// Een stap kan in meer niveaus staan: zoek eerst in het gekozen niveau.
function gaNaarStap(id) {
  for (const niveau of [st.niveau, ...HIER]) {
    const les = lessen[niveau].findIndex(l => l.stappen.some(s => s[3] === id));
    if (les < 0) continue;
    stopAuto();
    Object.assign(st, { tab: 'uitleg', niveau, les, stap: lessen[niveau][les].stappen.findIndex(s => s[3] === id) });
    render();
    $('#stapkop').focus();
    return;
  }
}

// ---------- Oefenen ----------
const motoren = {};
function oefenBeeld(vraag, _kies, q) {
  document.body.classList.toggle('vraag-actief', Boolean(vraag));
  $('#zichtbalk').hidden = true;
  if (!vraag) {
    tekenSpec({ soort: 'baden', panelen: KEUS.map(k => ({ plant: true, bad: BADEN[k], volume: 1, naam: badKort[k], pijlen: false })) });
    $('#caption').innerHTML = '<p>Bij de meeste vragen hoort hier een beeld van het model.</p>';
    return;
  }
  const b = vraag.beeld;
  if (!b) {
    toon({ beeld: '<div class="stage-msg" role="img" aria-label="Bij deze vraag hoort geen beeld."><b aria-hidden="true">ψ</b>Bij deze vraag hoort geen beeld.</div>', tekst: '' });
    return;
  }
  const na = q.klaar && b.na;
  if (b.soort === 'baden') tekenSpec({ soort: 'baden', panelen: na ? b.na : b.voor });
  else if (b.soort === 'dichtbij') tekenSpec({ soort: 'dichtbij', paneel: na ? b.na : b.voor, metingen: b.metingen || [] });
  else tekenSpec(b);
  const cap = $('#caption');
  if (!q.klaar && (b.soort === 'baden' || b.soort === 'dichtbij')) cap.innerHTML = '<p><strong>Beeld bij de vraag.</strong> Gebruik het om te voorspellen of af te lezen.</p>';
  else if (na) cap.innerHTML = cap.innerHTML.replace(/^<p>/, '<p><strong>Na een tijdje.</strong> ');
}
function oefenen() {
  if (!motoren[st.niveau]) {
    motoren[st.niveau] = maakOefenen({ panel: werkblad, levels: niveaus[st.niveau].levels, sleutel: `osmoselab-oefenen-${st.niveau}`, toonBeeld: oefenBeeld });
  }
  return motoren[st.niveau];
}

// ---------- tabbladen en niveau ----------
function render(focus = false) {
  stopSpelen();
  if (st.tab !== 'uitleg') stopAuto();
  if (st.tab !== 'oefenen') document.body.classList.remove('vraag-actief');
  tabs.forEach(t => {
    const gekozen = t.dataset.tab === st.tab;
    t.setAttribute('aria-selected', String(gekozen));
    t.tabIndex = gekozen ? 0 : -1;
  });
  werkblad.setAttribute('aria-labelledby', `tab-${st.tab}`);
  document.querySelectorAll('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === st.niveau)));
  if (st.tab === 'vrij') renderVrij();
  else if (st.tab === 'uitleg') renderUitleg();
  else oefenen().render(focus);
  bewaar();
}

tabs.forEach(t => t.addEventListener('click', () => { st.tab = t.dataset.tab; history.replaceState(null, '', '#' + (st.tab === 'oefenen' ? 'oefen' : st.tab)); render(true); }));
$('nav.tabs').addEventListener('keydown', e => {
  const i = tabNamen.indexOf(st.tab);
  const doel = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 }[e.key];
  if (doel === undefined) return;
  e.preventDefault();
  tabs[doel].click();
  tabs[doel].focus();
});
document.querySelectorAll('[data-niveau]').forEach(b => b.addEventListener('click', () => {
  st.niveau = b.dataset.niveau;
  st.les = 0; st.stap = 0;
  Niveau.bewaar(LIJST, st.niveau);
  if (st.focus === 'eigen' && !hv()) st.focus = 'zout';
  render();
  b.focus();
}));
minderBeweging.addEventListener('change', () => { stopSpelen(); renderVrijKnoppen(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopSpelen(); stopAuto(); renderVrijKnoppen(); } });

render();
{ const terug = UitlegHulp.hervat(); if (terug) gaNaarStap(terug); }
