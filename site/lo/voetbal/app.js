// Voetbal: het spel en de spelregels. Gebruikt het speelbord van Tactiek bij teamsporten.
import {$, metrics, focusHeading} from '../sportlab.js';
import {line} from '../sportbeeld.js';
import {makeField} from '../../natuurkunde/tactieklab/veld.js';
import {sports} from '../../natuurkunde/tactieklab/model.js';
import {VELD, opBord, inGebied, balUit, vrijeTrap, buitenspel, redenTekst, vrijeLijnen, kleurNaam, stand} from './regels.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {bordVoor, extraVoor} from './bord.js';

const STORE = 'lovoetbal_';
const tabNames = ['oefen', 'vrij', 'uitleg'];
const L = VELD.lengte, W = VELD.breedte;
const sport = sports.voetbal;
const opslag = {
  lees(key, fallback) { try { return JSON.parse(localStorage.getItem(STORE + key)) ?? fallback; } catch { return fallback; } },
  schrijf(key, value) { try { localStorage.setItem(STORE + key, JSON.stringify(value)); } catch {} }
};
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const spelerNaam = id => id === 'bal' ? 'de bal' : `${kleurNaam(id[0])} ${id.slice(1)}`;
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const husselen = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Plekken om te kiezen zonder muis (bij plekvragen).
const PLEKKEN = [
  ['Strafschopgebied van blauw', {x: 10, y: 22}], ['Doelgebied van blauw', {x: 3, y: 34}], ['Strafschopstip van blauw', {x: 11, y: 34}],
  ['Middencirkel', {x: 52.5, y: 34}], ['Middenveld, langs de zijlijn', {x: 52.5, y: 4}],
  ['Strafschopgebied van oranje', {x: 95, y: 22}], ['Doelgebied van oranje', {x: 102, y: 34}], ['Strafschopstip van oranje', {x: 94, y: 34}],
  ['Hoek rechtsboven', {x: 104, y: 1}], ['Hoek rechtsonder', {x: 104, y: 67}]
];
function plekNaam(p) {
  if (afstand(p, {x: L - 11, y: 34}) <= 2.2) return 'de strafschopstip van oranje';
  if (afstand(p, {x: 11, y: 34}) <= 2.2) return 'de strafschopstip van blauw';
  for (const t of ['A', 'B']) {
    if (inGebied(p, t, 'doel')) return `het doelgebied van ${kleurNaam(t)}`;
    if (inGebied(p, t)) return `het strafschopgebied van ${kleurNaam(t)}`;
  }
  if (afstand(p, {x: L / 2, y: 34}) <= 9.15) return 'de middencirkel';
  if (afstand(p, {x: L, y: 0}) <= 4) return 'de hoek rechtsboven';
  if (afstand(p, {x: L, y: W}) <= 4) return 'de hoek rechtsonder';
  return p.x < L / 2 ? 'de helft van blauw' : 'de helft van oranje';
}

// Korte beschrijving van de stand, voor de schermlezer.
function beschrijf(actors) {
  const groep = team => Object.keys(actors).filter(id => id[0] === team).map(id => id.slice(1)).join(', ');
  const delen = [];
  if (groep('A')) delen.push(`Blauw: ${groep('A')}`);
  if (groep('B')) delen.push(`Oranje: ${groep('B')}`);
  if (actors.bal) delen.push(`De bal ligt bij ${plekNaam(actors.bal)}`);
  return delen.join('. ') + '.';
}

function start() {
  const picker = $('#onderdeel');
  const pickerCard = $('#onderdeelkaart');
  const sections = Object.fromEntries(tabNames.map(n => [n, $('#' + n)]));
  const buttons = tabNames.map(n => $('#' + n + '-tab'));
  const viewer = $('#beeld');
  const measure = $('#meetwaarden');
  const field = makeField();
  const srText = document.createElement('p');
  srText.className = 'sr-only';
  srText.setAttribute('aria-live', 'polite');
  viewer.append(field.view, srText);
  let tab = 'vrij', module = modules[0], round = null;
  const uitlegStap = {};
  let progress = opslag.lees('voortgang', {});
  for (const m of modules) picker.add(new Option(m.name, m.id));
  $('#docenttekst').innerHTML = docent;

  // ---------- tekenen ----------
  function rect() {
    const scale = Math.min((field.width - 72) / L, (field.height - 75) / W);
    return {scale, left: (field.width - L * scale) / 2, top: (field.height - W * scale) / 2};
  }
  function teken(actors, extra = {}, overlay = {}, selected = null) {
    const {passen, ...rest} = extra;
    field.draw(sport, 'voetbal', actors, {}, selected, false, null, rest);
    const ctx = field.ctx, {scale, left, top} = rect(), k = field.factor();
    const from = p => [left + p.x * scale, top + p.y * scale];
    for (const g of overlay.gebieden || []) {
      const diep = g.soort === 'doel' ? VELD.doelgebiedDiep : VELD.strafschopDiep, half = g.soort === 'doel' ? VELD.doelgebiedHalf : VELD.strafschopHalf;
      const x0 = g.team === 'A' ? 0 : L - diep;
      ctx.fillStyle = g.soort === 'doel' ? '#ffe9a866' : '#ffe9a840';
      ctx.fillRect(left + x0 * scale, top + (W / 2 - half) * scale, diep * scale, 2 * half * scale);
    }
    for (const p of passen || []) {
      const a = from(actors[p.van]), b = from(actors[p.naar]);
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, gap = 16 * k;
      if (len < gap * 2) continue;
      const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      line(ctx, [[a[0] + u[0] * gap, a[1] + u[1] * gap], [b[0] - u[0] * gap, b[1] - u[1] * gap]], p.vrij ? '#17703f' : '#b3261e', 3 * Math.min(k, 1.5), p.vrij ? [] : [6, 5]);
    }
    if (overlay.cirkel) {
      ctx.beginPath();
      ctx.arc(...from(overlay.cirkel), overlay.cirkel.r * scale, 0, 2 * Math.PI);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = '#3f245d';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (overlay.punt) {
      const [x, y] = from(overlay.punt);
      ctx.beginPath();
      ctx.arc(x, y, 9 * k, 0, 2 * Math.PI);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = overlay.punt.kleur || '#16233b';
      ctx.stroke();
      line(ctx, [[x - 5 * k, y], [x + 5 * k, y]], overlay.punt.kleur || '#16233b', 2.5);
      line(ctx, [[x, y - 5 * k], [x, y + 5 * k]], overlay.punt.kleur || '#16233b', 2.5);
    }
    for (const lab of overlay.labels || []) label(ctx, lab.t, ...from({x: lab.x * L, y: lab.y * W}), Math.min(k, 1.5));
  }
  function label(ctx, tekst, x, y, k) {
    ctx.font = `700 ${Math.round(13 * k)}px "Atkinson Hyperlegible", sans-serif`;
    const w = ctx.measureText(tekst).width + 12 * k, h = 20 * k;
    const lx = Math.min(field.width - w - 2, Math.max(2, x - w / 2));
    ctx.fillStyle = '#ffffffee';
    ctx.strokeStyle = '#16233b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(lx, y - h / 2, w, h, 5 * k);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#16233b';
    ctx.textAlign = 'center';
    ctx.fillText(tekst, lx + w / 2, y + 4.6 * k);
  }

  // ---------- navigatie ----------
  function chooseFromHash() {
    const [key, mode] = location.hash.slice(1).split('/').map(decodeURIComponent);
    const next = modules.find(m => m.id === key) || modules[0];
    if (next !== module) vrij.tool = next.vrij;
    module = next;
    tab = tabNames.includes(mode) ? mode : 'vrij';
    render();
  }
  function go(picked, mode) {
    const target = `#${picked.id}/${mode}`;
    if (location.hash === target) return;
    history.pushState(null, '', target);
    chooseFromHash();
  }
  picker.onchange = () => go(modules.find(m => m.id === picker.value), tab);
  $('#vorig-onderdeel').onclick = () => go(modules[modules.indexOf(module) - 1], tab);
  $('#volgend-onderdeel').onclick = () => go(modules[modules.indexOf(module) + 1], tab);
  window.addEventListener('hashchange', chooseFromHash);
  window.addEventListener('popstate', chooseFromHash);
  buttons.forEach((button, index) => {
    button.onclick = () => go(module, tabNames[index]);
    button.onkeydown = event => {
      const offsets = {ArrowLeft: -1, ArrowRight: 1};
      if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + offsets[event.key] + 3) % 3;
      go(module, tabNames[next]);
      buttons[next].focus();
    };
  });
  new ResizeObserver(() => paint()).observe(field.view);

  function render() {
    buttons.forEach((button, index) => {
      const active = tabNames[index] === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      sections[tabNames[index]].hidden = !active;
    });
    picker.value = module.id;
    if (round && round.module !== module.id) round = null;
    pickerCard.hidden = tab === 'oefen' && !!round;
    $('#vorig-onderdeel').disabled = module === modules[0];
    $('#volgend-onderdeel').disabled = module === modules.at(-1);
    if (tab === 'vrij') renderFree();
    if (tab === 'uitleg') renderExplanation();
    if (tab === 'oefen') renderPractice();
  }
  function paint() {
    if (tab === 'vrij') return paintFree();
    if (tab === 'uitleg') return paintExplanation();
    if (tab === 'oefen') return paintPractice();
  }
  const naarBeeld = root => {
    const b = $('.sport-naar-beeld', root);
    if (b) b.onclick = () => { viewer.tabIndex = -1; viewer.focus({preventScroll: true}); viewer.scrollIntoView({block: 'start'}); };
  };

  // ---------- Vrij proberen ----------
  const TOOLS = {
    uit: {naam: 'Bal uit', start: {A9: [.8, .38], B4: [.88, .45], B1: [.98, .5], bal: [.86, .3]},
      uitleg: 'Sleep de bal over een lijn: de zijlijn, de doellijn of in het doel. Kies wie de bal het laatst raakte.'},
    overtreding: {naam: 'Overtreding', start: {A9: [.85, .45], B4: [.86, .48], B1: [.98, .5], bal: [.86, .47]},
      uitleg: 'Sleep de bal naar de plek van de overtreding. Kies wie de overtreding maakt en wat voor overtreding het is.'},
    buitenspel: {naam: 'Buitenspel', start: {A6: [.55, .5], bal: [.565, .5], A9: [.84, .4], A10: [.76, .65], A11: [.72, .2], B1: [.98, .5], B3: [.8, .42], B4: [.79, .6], B2: [.78, .2], B6: [.66, .48]},
      uitleg: 'Sleep spelers en de bal. De blauwe speler die het dichtst bij de bal staat, geeft de pass. Het bord tekent de buitenspellijn.'},
    passlijnen: {naam: 'Passlijnen', start: {A6: [.45, .5], bal: [.46, .5], A8: [.62, .48], A7: [.55, .18], A10: [.6, .78], A9: [.75, .45], B6: [.54, .49], B8: [.6, .3], B4: [.72, .55]},
      uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 3 meter van de passlijn.'}
  };
  const vrij = {tool: modules[0].vrij, standen: {}, laatst: 'A', door: 'B', soort: 'direct', gekozen: 'bal', drag: null};
  const vrijStand = () => vrij.standen[vrij.tool] ||= bordVoor({stand: TOOLS[vrij.tool].start});
  const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

  function vrijUitkomst(actors) {
    const t = vrij.tool;
    if (t === 'uit') { const r = balUit(actors.bal, vrij.laatst); return {tekst: r.tekst, kop: hoofd(r.hervatting === 'doorspelen' ? 'bal in het spel' : r.hervatting + (r.voor ? ' voor ' + kleurNaam(r.voor) : ''))}; }
    if (t === 'overtreding') { const r = vrijeTrap(actors.bal, vrij.door, vrij.soort); return {tekst: r.tekst, kop: hoofd(r.hervatting === 'geen' ? 'buiten het veld' : r.hervatting + ' voor ' + kleurNaam(r.voor)), r}; }
    if (t === 'buitenspel') {
      const p = passer(actors), b = buitenspel(actors, 'A', p);
      const lijst = Object.entries(b.spelers).map(([id, s]) => `<li class="${s.positie ? 'fout' : ''}">${hoofd(spelerNaam(id))} ${redenTekst[s.reden]}.</li>`).join('');
      const n = Object.values(b.spelers).filter(s => s.positie).length;
      return {kop: n ? `${n} speler${n > 1 ? 's' : ''} in buitenspelpositie` : 'Niemand in buitenspelpositie', tekst: `${hoofd(spelerNaam(p))} geeft de pass. De lijn ligt bij ${b.balBepaalt ? 'de bal' : 'de voorlaatste tegenstander'}.`, lijst};
    }
    const p = passer(actors), r = vrijeLijnen(actors, p);
    return {kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(spelerNaam(p))} heeft de bal.`,
      lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(spelerNaam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'} (${Math.round(Math.min(x.ruimte, 99))} m ruimte).</li>`).join('')};
  }
  function renderFree(focus) {
    const root = sections.vrij;
    const t = TOOLS[vrij.tool];
    const actors = vrijStand();
    const ids = Object.keys(actors);
    if (!ids.includes(vrij.gekozen)) vrij.gekozen = 'bal';
    const keuze = (id, label, opties, waarde) => `<label class="sport-field">${label}<select id="${id}">${opties.map(([v, n]) => `<option value="${v}" ${v === waarde ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
    root.innerHTML = `<section class="card">
      <div class="kop"><h2>Scheidsrechter op het bord</h2><details class="info"><summary aria-label="Hulp"><span>?</span></summary><div>
        <p>Sleep met de muis of je vinger. Met het toetsenbord kies je eerst een speler of de bal en verplaats je die met de pijlknoppen.</p><p>Blauw speelt naar rechts, oranje naar links.</p></div></details></div>
      <div class="sport-actions vb-keuzes" role="group" aria-label="Kies wat je wilt proberen">${Object.entries(TOOLS).map(([key, x]) =>
        `<button type="button" class="btn sec" data-tool="${key}" aria-pressed="${key === vrij.tool}">${x.naam}</button>`).join('')}</div>
      <p>${t.uitleg}</p>
      <div class="sport-controls">
        ${vrij.tool === 'uit' ? keuze('laatst', 'Laatst geraakt door', [['A', 'blauw'], ['B', 'oranje']], vrij.laatst) : ''}
        ${vrij.tool === 'overtreding' ? keuze('door', 'Overtreding door', [['B', 'oranje'], ['A', 'blauw']], vrij.door) + keuze('soort', 'Soort overtreding', [['direct', 'met contact of hands (direct)'], ['indirect', 'zonder contact (indirect)']], vrij.soort) : ''}
        ${keuze('gekozen', 'Verplaats', ids.map(id => [id, hoofd(spelerNaam(id))]), vrij.gekozen)}
        <div class="sport-actions" role="group" aria-label="Verplaatsen">
          ${[['-1', '0', 'Naar links', '←'], ['1', '0', 'Naar rechts', '→'], ['0', '-1', 'Omhoog', '↑'], ['0', '1', 'Omlaag', '↓']].map(([dx, dy, l, s]) =>
            `<button type="button" class="btn sec" data-dx="${dx}" data-dy="${dy}" aria-label="${l}">${s}</button>`).join('')}
          <button type="button" class="btn sec" id="beginstand">Beginstand</button>
        </div>
      </div>
      <div class="fb info" id="vrij-uitkomst" role="status"></div>
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></section>`;
    root.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { vrij.tool = b.dataset.tool; renderFree(`[data-tool="${vrij.tool}"]`); });
    for (const key of ['laatst', 'door', 'soort', 'gekozen']) { const s = $('#' + key, root); if (s) s.onchange = () => { vrij[key] = s.value; paintFree(); }; }
    root.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => {
      const p = actors[vrij.gekozen];
      actors[vrij.gekozen] = opBord({x: p.x + +b.dataset.dx * 2, y: p.y + +b.dataset.dy * 2}, vrij.gekozen === 'bal');
      paintFree(true);
    });
    $('#beginstand', root).onclick = () => { delete vrij.standen[vrij.tool]; renderFree('#beginstand'); };
    naarBeeld(root);
    if (focus) $(focus, root)?.focus({preventScroll: true});
    paintFree();
  }
  function paintFree(announce = false) {
    field.view.style.touchAction = 'none';
    const actors = vrijStand();
    const extra = {pijlen: [], nadruk: [vrij.gekozen].filter(id => id !== 'bal'), lijnen: []};
    const overlay = {};
    if (vrij.tool === 'buitenspel') {
      const p = passer(actors), b = buitenspel(actors, 'A', p);
      if (b.lijn > L / 2) extra.lijnen.push({x: b.lijn / L, label: 'buitenspellijn'});
      extra.spelerMarks = Object.fromEntries(Object.entries(b.spelers).filter(([, s]) => s.positie).map(([id]) => [id, 'fout']));
    }
    if (vrij.tool === 'passlijnen') {
      const p = passer(actors), r = vrijeLijnen(actors, p);
      extra.spelerMarks = Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout']));
      extra.passen = r.map(x => ({van: p, naar: x.id, vrij: x.vrij}));
    }
    const uitkomst = vrijUitkomst(actors);
    if (vrij.tool === 'overtreding') {
      overlay.gebieden = [{team: 'A', soort: 'strafschop'}, {team: 'B', soort: 'strafschop'}];
      if (uitkomst.r.hervatting.includes('vrije trap')) overlay.cirkel = {...actors.bal, r: 9.15};
      if (uitkomst.r.hervatting === 'strafschop') overlay.punt = {x: vrij.door === 'B' ? L - 11 : 11, y: W / 2, kleur: '#3f245d'};
    }
    teken(actors, extra, overlay, vrij.gekozen === 'bal' ? null : vrij.gekozen);
    field.view.setAttribute('aria-label', `Speelbord: ${TOOLS[vrij.tool].naam}.`);
    metrics(measure, `Vrij proberen · ${TOOLS[vrij.tool].naam}`);
    measure.insertAdjacentHTML('beforeend', `<p class="vb-noot">Blauw speelt naar rechts, oranje naar links.${vrij.tool === 'overtreding' ? ' De cirkel is 9,15 meter: zo ver blijven tegenstanders van de bal.' : ''}</p>`);
    const box = $('#vrij-uitkomst');
    if (box) box.innerHTML = `<p class="vb-uitkomst">${uitkomst.kop}</p><p>${uitkomst.tekst}</p>${uitkomst.lijst ? `<ul class="vb-lijst">${uitkomst.lijst}</ul>` : ''}`;
    srText.textContent = announce ? `${hoofd(spelerNaam(vrij.gekozen))} staat bij ${plekNaam(actors[vrij.gekozen])}. ${uitkomst.kop}.` : beschrijf(actors);
  }

  // ---------- Uitleg ----------
  function paintExplanation() {
    field.view.style.touchAction = 'pan-y';
    const lijst = kaarten[module.id];
    const kaart = lijst[uitlegStap[module.id] || 0];
    const actors = bordVoor(kaart.bord);
    const {extra, overlay} = extraVoor(kaart.bord, actors);
    teken(actors, extra, overlay);
    field.view.setAttribute('aria-label', kaart.alt);
    srText.textContent = kaart.alt;
    metrics(measure, `${module.name} · ${kaart.titel}`);
    measure.insertAdjacentHTML('beforeend', `<p class="vb-noot">Blauw speelt naar rechts, oranje naar links. Doorgetrokken pijl = looproute, stippelpijl = pass, rode pijl = druk zetten.</p>`);
  }
  function renderExplanation(focus) {
    const root = sections.uitleg;
    const lijst = kaarten[module.id];
    const stap = uitlegStap[module.id] || 0;
    const kaart = lijst[stap];
    const laatste = stap === lijst.length - 1;
    const volgende = modules[modules.indexOf(module) + 1];
    root.innerHTML = `<div class="card walk"><div class="kop"><h2>${module.name}</h2><details class="info"><summary aria-label="Hulp bij de uitleg"><span>?</span></summary><div>
        <p>Lees de stap en kijk naar het bord (op een telefoon: boven). Ga met Volgende verder.</p></div></details></div>
      <p class="hand">Stap ${stap + 1} van ${lijst.length}</p>
      <div class="wdots" role="group" aria-label="Uitlegstappen">${lijst.map(({titel}, i) =>
        `<button type="button" data-step="${i}" class="${i === stap ? 'on' : i < stap ? 'done' : ''}" aria-label="Stap ${i + 1}: ${titel}" ${i === stap ? 'aria-current="step"' : ''}></button>`).join('')}</div>
      <div class="wstep" aria-live="polite"><h3>${kaart.titel}</h3>${kaart.tekst}</div>
      <div class="sport-actions">
        <button type="button" class="btn sec" id="stap-terug" ${stap === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="stap-verder" ${laatste ? 'disabled' : ''}>Volgende →</button>
      </div>
      ${laatste ? `<p>Klaar met dit onderdeel? Test jezelf bij <a href="#${module.id}/oefen">Oefenen</a>${volgende ? ` of ga verder met <a href="#${volgende.id}/uitleg">${volgende.name}</a>` : ''}.</p>` : ''}
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></div>`;
    const change = (next, target) => { uitlegStap[module.id] = Math.min(lijst.length - 1, Math.max(0, next)); renderExplanation(target); };
    root.querySelectorAll('[data-step]').forEach(b => b.onclick = () => change(+b.dataset.step, '[aria-current=step]'));
    $('#stap-terug', root).onclick = () => change(stap - 1, '#stap-terug');
    $('#stap-verder', root).onclick = () => change(stap + 1, '#stap-verder');
    $('.wdots', root).onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      change(stap + (event.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]');
    };
    naarBeeld(root);
    if (focus) { const t = $(focus, root); (t && !t.disabled ? t : $('[aria-current=step]', root))?.focus({preventScroll: true}); }
    paintExplanation();
  }

  // ---------- Oefenen ----------
  const poolFor = (m, r) => vragen[m].filter(q => q.ronde === r);
  const roundSize = (m, r) => Math.min(6, poolFor(m, r).length);
  const beheerst = (m, r) => (progress[m]?.[r] ?? 0) >= roundSize(m, r) - 1;
  const bordVan = q => ({...q.bord, toonLijnen: q.bord.toonLijnen || q.toonLijnen});

  function startRound(r) {
    const pool = poolFor(module.id, r);
    round = {module: module.id, ronde: r, items: husselen(pool.length).slice(0, roundSize(module.id, r)).map(i => pool[i]), i: 0, correct: 0};
    loadQuestion();
    render();
    focusHeading(sections.oefen);
  }
  function loadQuestion() {
    const q = round.items[round.i];
    const actors = bordVoor(q.bord);
    Object.assign(round, {q, actors, start: structuredClone(actors), picked: null, missed: false, solved: false, feedback: '', kind: '',
      order: q.type === 'kies' ? husselen(q.opties.length) : null, drag: null});
  }
  function goedeSpelers(q, actors) { return typeof q.goed === 'function' ? q.goed(actors) : q.goed; }

  function paintPractice() {
    if (!round || round.i >= round.items.length) {
      field.view.style.touchAction = 'pan-y';
      const actors = bordVoor({opstelling: '4-4-2', B: '4-3-3'});
      teken(actors);
      field.view.setAttribute('aria-label', 'Voetbalveld met twee teams.');
      srText.textContent = '';
      metrics(measure, `Oefenen · ${module.name}`);
      return;
    }
    const q = round.q;
    field.view.style.touchAction = (q.type === 'sleep' || q.type === 'plek') && !round.solved ? 'none' : 'pan-y';
    const bord = bordVan(q);
    const {extra, overlay} = extraVoor(bord, round.actors, {toon: !bord.toonNa || round.solved});
    if (!round.solved) { if (bord.toonNa) { delete extra.spelerMarks; extra.lijnen = []; } }
    if (!round.solved && bord.toonLijnen && !bord.passlijnen) { delete extra.passen; delete extra.spelerMarks; }
    if (q.type === 'speler' && round.picked) extra.spelerMarks = {...(round.solved ? extra.spelerMarks : {}), [round.picked]: round.solved ? 'goed' : round.kind === 'bad' ? 'fout' : 'keuze'};
    if (q.type === 'sleep') extra.nadruk.push(q.speler);
    if (q.type === 'plek' && round.picked) overlay.punt = {...round.picked, kleur: round.solved ? '#17703f' : round.kind === 'bad' ? '#b3261e' : '#16233b'};
    teken(round.actors, extra, overlay, q.type === 'speler' ? round.picked : null);
    field.view.setAttribute('aria-label', `Speelbord bij vraag ${round.i + 1}: ${q.alt}`);
    srText.textContent = q.alt;
    metrics(measure, `Oefenen · ${module.name} · ${rondes[round.ronde - 1]}`);
    measure.insertAdjacentHTML('beforeend', `<p class="vb-noot">Blauw speelt naar rechts, oranje naar links.${round.solved && bord.buitenspel ? ' De stippellijn is de buitenspellijn; een rode ring = buitenspelpositie.' : ''}${round.solved && bord.toonLijnen ? ' Groen = vrije passlijn, rood = een tegenstander staat in de weg.' : ''}</p>`);
  }

  function renderPractice() {
    const root = sections.oefen;
    if (!round) {
      const m = module.id;
      root.innerHTML = `<section class="card"><div class="kop"><h2>Leerpad ${module.name.replace(/^\d+\. /, '')}</h2><details class="info"><summary aria-label="Hulp bij het leerpad"><span>?</span></summary><div>
          <p>Je beantwoordt vragen óp het bord: je kiest een antwoord, klikt een speler of een plek aan, of sleept een speler.</p>
          <p>Vragen die beginnen met <strong>Fluit jij?</strong> gaan over wat de scheidsrechter beslist.</p></div></details></div>
        <p>${vragen[m].length} vragen in twee rondes. Nieuw met voetbal? Lees eerst de <a href="#${m}/uitleg">Uitleg</a>.</p>
        <ol class="path">${rondes.map((name, index) => {
          const r = index + 1, best = progress[m]?.[r], size = roundSize(m, r);
          const next = !beheerst(m, r) && rondes.slice(0, index).every((_, j) => beheerst(m, j + 1));
          return `<li class="${beheerst(m, r) ? 'mastered' : next ? 'next' : ''}"><span class="lvnum">${beheerst(m, r) ? '✓' : r}</span>
          <div class="lvtxt"><strong>Ronde ${r}: ${name}</strong><span class="small">${best != null ? `Beste ronde: ${best} van ${size} in één keer goed` : `${size} vragen · nog niet gedaan`}</span></div>
          <div class="lvact"><button type="button" class="btn sec" data-ronde="${r}">Start<span class="sr-only"> ronde ${r}</span></button></div></li>`;
        }).join('')}</ol>
        ${module === modules.at(-1) ? '' : `<p><a href="#${modules[modules.indexOf(module) + 1].id}/oefen">Volgend onderdeel: ${modules[modules.indexOf(module) + 1].name} →</a></p>`}</section>
        <section class="card vb-verder"><h3>Verdieping: tactiek</h3><p>Ken je de regels? Dan kun je verder met opstellingen, overtal en druk zetten.</p>
        <p><a class="btn sec" href="${TACTIEK}">Naar Tactiek bij teamsporten →</a></p></section>`;
      root.querySelectorAll('[data-ronde]').forEach(b => b.onclick = () => startRound(+b.dataset.ronde));
      paintPractice();
      return;
    }
    const size = round.items.length;
    if (round.i === size) {
      const ok = round.correct >= size - 1;
      root.innerHTML = `<section class="card"><h2>Resultaat ronde ${round.ronde}</h2><p>${round.correct} van ${size} vragen in één keer goed. <strong>${ok ? 'Ronde beheerst.' : 'Oefen deze ronde nog een keer.'}</strong></p>
        <p>${ok ? (round.ronde < rondes.length ? 'Ga door met de volgende ronde.' : 'Kies het volgende onderdeel.') : 'Lees de Uitleg nog eens bij de vragen die je miste.'}</p>
        <div class="sport-actions"><button type="button" class="btn" id="stop-ronde">Naar het leerpad</button>
        <button type="button" class="btn sec" id="opnieuw-ronde">Ronde opnieuw</button></div></section>`;
      $('#opnieuw-ronde', root).onclick = () => startRound(round.ronde);
      $('#stop-ronde', root).onclick = () => { round = null; render(); focusHeading(root); };
      paintPractice();
      return;
    }
    const q = round.q;
    const team = q.team || 'A';
    let input = '';
    if (q.type === 'kies') {
      input = `<fieldset ${round.solved ? 'disabled' : ''}><legend>Kies een antwoord</legend>${round.order.map(i =>
        `<label class="sport-choice"><input type="radio" name="antwoord" value="${i}" ${round.picked === i ? 'checked' : ''}>${q.opties[i][0]}</label>`).join('')}</fieldset>`;
    } else if (q.type === 'speler') {
      const ids = Object.keys(round.actors).filter(id => id !== 'bal' && id[0] === team);
      input = `<p class="hand">Klik op het bord op een speler, of kies hieronder.</p><label class="sport-field">Speler<select id="speler-keuze" ${round.solved ? 'disabled' : ''}>
        <option value="">Kies een speler</option>${ids.map(id => `<option value="${id}" ${round.picked === id ? 'selected' : ''}>${hoofd(spelerNaam(id))}</option>`).join('')}</select></label>`;
    } else if (q.type === 'plek') {
      input = `<p class="hand">Klik op het bord, of kies hieronder een plek.</p><label class="sport-field">Plek<select id="plek-keuze" ${round.solved ? 'disabled' : ''}>
        <option value="">Kies een plek</option>${PLEKKEN.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select></label>
        <p class="sport-caption" id="plek-melding" role="status">${round.picked ? `Gekozen: ${plekNaam(round.picked)}.` : ''}</p>`;
    } else {
      input = `<p class="hand">Sleep ${spelerNaam(q.speler)} (met de gele ring) op het bord, of gebruik de pijlen.</p>
        <div class="sport-actions" role="group" aria-label="${hoofd(spelerNaam(q.speler))} verplaatsen">
        ${[['-1', '0', 'Naar links', '←'], ['1', '0', 'Naar rechts', '→'], ['0', '-1', 'Omhoog', '↑'], ['0', '1', 'Omlaag', '↓']].map(([dx, dy, l, s]) =>
          `<button type="button" class="btn sec" data-dx="${dx}" data-dy="${dy}" aria-label="${l}" ${round.solved ? 'disabled' : ''}>${s}</button>`).join('')}
        <button type="button" class="btn sec" id="zet-terug" ${round.solved ? 'disabled' : ''}>Zet terug</button></div>
        <p class="sport-caption" id="sleep-plek" role="status"></p>`;
    }
    root.innerHTML = `<section class="card step"><p class="qhead"><span>${module.name} · ronde ${round.ronde} · vraag ${round.i + 1} van ${size}</span></p>
      <h2><span class="num">${round.i + 1}</span> ${q.vraag}</h2>
      <form class="sport-qform">${input}
        <div class="sport-actions">
          <button type="submit" class="btn" ${round.solved ? 'disabled' : ''}>Controleer</button>
          ${round.solved ? '' : '<button type="button" class="btn sec" id="vraaghint">Hint</button>'}
          ${round.solved ? `<button type="button" class="btn sec" id="volgende-vraag">${round.i === size - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
          <button type="button" class="btn sec" id="stop-ronde">Stoppen</button>
        </div><div class="fb ${round.kind}" id="vraagfb" role="status" tabindex="-1">${round.feedback}</div></form></section>`;
    const form = $('form', root);
    form.onchange = event => { if (event.target.name === 'antwoord') { round.picked = Number(event.target.value); clearBad(); } };
    const ps = $('#speler-keuze', root);
    if (ps) ps.onchange = () => { round.picked = ps.value || null; clearBad(); paintPractice(); };
    const pk = $('#plek-keuze', root);
    if (pk) pk.onchange = () => { if (pk.value !== '') kiesPlek(PLEKKEN[+pk.value][1]); };
    root.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => {
      const p = round.actors[q.speler];
      round.actors[q.speler] = opBord({x: p.x + +b.dataset.dx * 2, y: p.y + +b.dataset.dy * 2});
      round.picked = true;
      clearBad();
      announceDrag();
      paintPractice();
    });
    const reset = $('#zet-terug', root);
    if (reset) reset.onclick = () => { round.actors = structuredClone(round.start); round.picked = null; announceDrag(); paintPractice(); };
    form.onsubmit = event => { event.preventDefault(); check(); };
    const hint = $('#vraaghint', root);
    if (hint) hint.onclick = () => { round.feedback = `<strong>Hint.</strong> ${q.hint}`; round.kind = 'hint'; const fb = $('#vraagfb', root); fb.className = 'fb hint'; fb.innerHTML = round.feedback; };
    const next = $('#volgende-vraag', root);
    if (next) next.onclick = () => {
      round.i++;
      if (round.i === size) {
        progress[round.module] ||= {};
        progress[round.module][round.ronde] = Math.max(progress[round.module][round.ronde] ?? 0, round.correct);
        opslag.schrijf('voortgang', progress);
      } else loadQuestion();
      renderPractice();
      focusHeading(root);
    };
    $('#stop-ronde', root).onclick = () => { round = null; render(); focusHeading(root); };
    if (q.type === 'sleep') announceDrag();
    paintPractice();
  }
  function announceDrag() {
    const out = $('#sleep-plek');
    if (out && round) out.textContent = `${hoofd(spelerNaam(round.q.speler))} staat nu bij ${plekNaam(round.actors[round.q.speler])}.`;
  }
  function clearBad() {
    if (round.kind === 'bad' || round.kind === 'hint' || round.kind === 'warn') {
      round.kind = ''; round.feedback = '';
      const fb = $('#vraagfb');
      if (fb) { fb.className = 'fb'; fb.innerHTML = ''; }
    }
  }
  function kiesPlek(p) {
    if (round.solved) return;
    round.picked = p;
    clearBad();
    const out = $('#plek-melding');
    if (out) out.textContent = `Gekozen: ${plekNaam(p)}.`;
    paintPractice();
  }
  function beoordeel(q) {
    if (q.type === 'kies') {
      const optie = q.opties[round.picked];
      return round.picked === 0 ? {goed: true, tekst: q.uitleg} : {goed: false, tekst: optie[1]};
    }
    if (q.type === 'speler') {
      const goed = goedeSpelers(q, round.actors);
      if (goed.includes(round.picked)) return {goed: true, tekst: q.uitleg};
      return {goed: false, tekst: q.fout?.[round.picked] || `${hoofd(spelerNaam(round.picked))} is niet het goede antwoord.`};
    }
    if (q.type === 'plek') return q.goed(round.picked) ? {goed: true, tekst: q.uitleg} : {goed: false, tekst: `Je koos ${plekNaam(round.picked)}. ${q.mis(round.picked)}`};
    return q.goed(round.actors) ? {goed: true, tekst: q.uitleg} : {goed: false, tekst: q.mis(round.actors)};
  }
  function check() {
    const q = round.q;
    const fb = $('#vraagfb');
    if (round.picked == null || round.picked === '') {
      round.kind = 'warn';
      fb.className = 'fb warn';
      fb.innerHTML = `<strong>Nog geen antwoord.</strong> ${q.type === 'speler' ? 'Kies eerst een speler.' : q.type === 'plek' ? 'Kies eerst een plek.' : q.type === 'sleep' ? 'Verplaats eerst de speler.' : 'Kies eerst een antwoord.'}`;
      return;
    }
    const result = beoordeel(q);
    if (result.goed) {
      round.solved = true;
      if (!round.missed) round.correct++;
      round.feedback = `<strong>Goed.</strong> ${result.tekst}`;
      round.kind = 'good';
      renderPractice();
      $('#volgende-vraag')?.focus({preventScroll: true});
    } else {
      round.missed = true;
      round.feedback = `<strong>Nog niet.</strong> ${result.tekst} Kijk opnieuw naar het bord en probeer het nog een keer.`;
      round.kind = 'bad';
      if (q.type === 'sleep') { round.actors = structuredClone(round.start); round.picked = null; }
      renderPractice();
      $('#vraagfb')?.focus({preventScroll: true});
    }
  }

  // ---------- klikken en slepen ----------
  const hitActor = (actors, p, filter = () => true) => Object.entries(actors).filter(([id]) => filter(id))
    .sort(([, a], [, b]) => afstand(a, p) - afstand(b, p))[0];
  field.view.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    const p = field.toField(event);
    if (!Number.isFinite(p.x)) return;
    if (tab === 'vrij') {
      const actors = vrijStand();
      const hit = hitActor(actors, p);
      if (hit && afstand(hit[1], p) <= p.hitRadius * 1.3) {
        vrij.gekozen = hit[0];
        vrij.drag = {pointer: event.pointerId, dx: p.x - hit[1].x, dy: p.y - hit[1].y};
        field.view.setPointerCapture(event.pointerId);
        const sel = $('#gekozen');
        if (sel) sel.value = hit[0];
        event.preventDefault();
        paintFree();
      }
      return;
    }
    if (tab !== 'oefen' || !round || round.i >= round.items.length || round.solved) return;
    const q = round.q;
    if (q.type === 'plek') { kiesPlek({x: Math.max(0, Math.min(L, p.x)), y: Math.max(0, Math.min(W, p.y))}); event.preventDefault(); }
    if (q.type === 'speler') {
      const team = q.team || 'A';
      const hit = hitActor(round.actors, p, id => id !== 'bal' && id[0] === team);
      if (hit && afstand(hit[1], p) <= p.hitRadius * 1.2) {
        round.picked = hit[0];
        clearBad();
        const sel = $('#speler-keuze');
        if (sel) sel.value = hit[0];
        paintPractice();
      }
    }
    if (q.type === 'sleep' && afstand(round.actors[q.speler], p) <= p.hitRadius * 1.3) {
      round.drag = {pointer: event.pointerId, dx: p.x - round.actors[q.speler].x, dy: p.y - round.actors[q.speler].y};
      field.view.setPointerCapture(event.pointerId);
      event.preventDefault();
    }
  });
  field.view.addEventListener('pointermove', event => {
    const p = field.toField(event);
    if (tab === 'vrij' && vrij.drag?.pointer === event.pointerId) {
      vrijStand()[vrij.gekozen] = opBord({x: p.x - vrij.drag.dx, y: p.y - vrij.drag.dy}, vrij.gekozen === 'bal');
      paintFree();
    }
    if (tab === 'oefen' && round?.drag?.pointer === event.pointerId) {
      round.actors[round.q.speler] = opBord({x: p.x - round.drag.dx, y: p.y - round.drag.dy});
      round.picked = true;
      paintPractice();
    }
  });
  const stopDrag = event => {
    if (vrij.drag?.pointer === event.pointerId) { vrij.drag = null; paintFree(true); }
    if (round?.drag?.pointer === event.pointerId) { round.drag = null; clearBad(); announceDrag(); }
  };
  for (const type of ['pointerup', 'pointercancel']) field.view.addEventListener(type, stopDrag);

  chooseFromHash();
}

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren voetbal vanaf het begin: het doel van het spel, het veld en de posities, wanneer de bal uit is en wie hem krijgt, overtredingen en kaarten, buitenspel en eenvoudig samenspelen (aanspeelbaar zijn, breed en diep, verdedigen). Tactiek (opstellingen, overtal, druk zetten) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen, elk met een Uitleg in stappen op het speelbord en een leerpad van twee rondes (Basis en Verder, ${Object.values(vragen).flat().length} vragen samen). Vragen die beginnen met <em>Fluit jij?</em> laten een situatie zien waarin de leerling als scheidsrechter beslist. In Vrij proberen sleept de leerling de bal of spelers en ziet direct de beslissing: bal uit, vrije trap of strafschop, buitenspelpositie, vrije passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken zoals scheidsrechteren). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld). Welk niveau en examenprogramma de sectie aanhoudt, is nog niet vastgesteld.</p>
  <p><strong>Spelregels.</strong> Volgens de spelregels veldvoetbal van de KNVB en de IFAB voor seizoen 2026/’27, inclusief de nieuwe regels: de keeper die de bal langer dan acht seconden vasthoudt geeft een hoekschop (sinds 2025/26), en bij talmen bij een ingooi of doelschop kan de scheidsrechter vijf seconden aftellen (sinds 2026/27). Op school spreek je vaak eenvoudigere regels af; de app noemt de officiële regel. <strong>Nog niet gekeurd door de LO-sectie.</strong></p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de bal en van de speler. "Helemaal over de lijn" betekent op het bord: het midden van de bal ligt voorbij de lijn. Een speler binnen 25 cm van de buitenspellijn geldt als gelijk. Het bord weet niet of een speler "meedoet"; dat is een beslissing van de scheidsrechter en komt aan bod in de vragen. Een passlijn is vrij als geen tegenstander binnen 3 meter van de rechte lijn staat; dat zegt niets over snelheid of de hoogte van de bal.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

start();
