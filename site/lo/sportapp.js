// Motor van de sport-apps (Voetbal, Volleybal, Basketbal, Handbal, Hockey): het spel en de spelregels leren op het speelbord.
// Elke app geeft zijn eigen inhoud, regels en hulpmiddelen mee; de werkvormen Vrij proberen · Uitleg · Oefenen zijn gelijk.
// Het speelbord komt uit Tactiek bij teamsporten (natuurkunde/tactieklab/veld.js).
import '../gedeeld/uitleghulp.js';
import {$, metrics, focusHeading} from './sportlab.js';
import {line} from './sportbeeld.js';
import {makeField} from '../natuurkunde/tactieklab/veld.js';
import {sports} from '../natuurkunde/tactieklab/model.js';
import {maat, opBord, passReden, bordVoor as basisBord} from './sportbord.js';

const tabNames = ['vrij', 'uitleg', 'oefen'];
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const husselen = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PIJLEN = [['-1', '0', 'Naar links', '←'], ['1', '0', 'Naar rechts', '→'], ['0', '-1', 'Omhoog', '↑'], ['0', '1', 'Omlaag', '↓']];

export function startSportApp(cfg) {
  const {sportId, store, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tools, docent, verdieping} = cfg;
  const sport = sports[sportId];
  const {L, W} = maat(sportId);
  const marge = cfg.balMarge ?? 3;
  const sMarge = cfg.spelerMarge ?? 0; // spelers mogen zo ver buiten het veld (bijvoorbeeld de opslaggever)
  const stap = cfg.stap ?? Math.max(.5, L / 50); // pijlknop: zoveel meter per klik
  const legenda = cfg.legenda || 'Blauw speelt naar rechts, oranje naar links.';
  const bordVoor = bord => basisBord(sportId, bord, marge, sMarge);
  const kleur = team => team === 'A' ? 'blauw' : 'oranje';
  const spelerNaam = id => id === 'bal' ? 'de bal' : `${kleur(id[0])} ${id.slice(1)}`;
  const opslag = {
    lees(key, fallback) { try { return JSON.parse(localStorage.getItem(store + key)) ?? fallback; } catch { return fallback; } },
    schrijf(key, value) { try { localStorage.setItem(store + key, JSON.stringify(value)); } catch {} }
  };
  const beschrijf = actors => {
    const groep = team => Object.keys(actors).filter(id => id[0] === team).map(id => id.slice(1)).join(', ');
    return [groep('A') && `Blauw: ${groep('A')}`, groep('B') && `Oranje: ${groep('B')}`, actors.bal && `De bal is bij ${plekNaam(actors.bal)}`].filter(Boolean).join('. ') + '.';
  };

  const picker = $('#onderdeel');
  const pickerCard = $('#onderdeelkaart');
  const sections = Object.fromEntries(tabNames.map(n => [n, $('#' + n)]));
  const buttons = tabNames.map(n => $('#' + n + '-tab'));
  const viewer = $('#beeld');
  const aside = viewer.closest('aside');
  const measure = $('#meetwaarden');
  const field = makeField();
  const srText = document.createElement('p');
  srText.className = 'sr-only';
  srText.setAttribute('aria-live', 'polite');
  const beeldKnoppen = document.createElement('div');
  beeldKnoppen.className = 'sport-actions sa-beeld';
  beeldKnoppen.innerHTML = `<button type="button" class="btn sec" id="zoomknop" aria-pressed="false">Heel veld</button>
    <button type="button" class="btn sec" id="grootknop" aria-pressed="false">Groot beeld</button>`;
  viewer.append(beeldKnoppen, field.view, srText);
  let tab = 'vrij', module = modules[0], round = null;
  const uitlegStap = {};
  let progress = opslag.lees('voortgang', {});
  let heelVeld = !!opslag.lees('heelveld', false);
  for (const m of modules) picker.add(new Option(m.name, m.id));
  $('#docenttekst').innerHTML = docent;

  // ---------- zoom en groot beeld ----------
  // Op een smal scherm zoomt het bord in op de spelers die ertoe doen; de knop Heel veld zet dat uit.
  const smal = () => (field.view.clientWidth || 800) < 480 || document.body.classList.contains('sa-groot') && innerHeight < 500;
  // cfg.zoomAltijd: ook op een breed scherm inzoomen (korfbal: bijna alles gebeurt in één vak, rond de paal).
  function zoomVoor(punten, {altijd = !!cfg.zoomAltijd} = {}) {
    // Minder dan twee punten (een kennisvraag zonder spelsituatie): geen zoom, dan toont het bord het hele veld (#1595).
    if (heelVeld || punten.length < 2 || !(altijd || smal())) return null;
    const xs = punten.map(p => p.x), ys = punten.map(p => p.y);
    const pad = Math.max(L, W) * .07;
    let x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    const aspect = (field.width - 72) / (field.height - 75);
    let w = Math.max(x1 - x0, L * .4), h = Math.max(y1 - y0, w / aspect);
    w = Math.max(w, h * aspect);
    if (w >= L * .85 || h >= W * .95) return null;
    const cx = Math.min(L + marge - w / 2, Math.max(-marge + w / 2, (x0 + x1) / 2));
    const cy = Math.min(W + marge - h / 2, Math.max(-marge + h / 2, (y0 + y1) / 2));
    return {x0: cx - w / 2, x1: cx + w / 2, y0: cy - h / 2, y1: cy + h / 2};
  }
  // De zoom volgt wat ertoe doet: ligt een punt buiten het kader, dan schuift het kader mee (zonder in of uit te zoomen).
  // rand (in meter) houdt het punt iets van de rand. Tijdens het slepen is rand 0: dan schuift het bord alleen mee
  // als je tot aan de rand sleept, zodat een speler niet vanzelf wegloopt onder je vinger.
  function volg(z, punten, rand = null) {
    if (!z) return z;
    const w = z.x1 - z.x0, h = z.y1 - z.y0, r = rand ?? Math.min(w, h) * .12;
    let x0 = z.x0, y0 = z.y0;
    for (const p of punten.filter(Boolean)) {
      if (p.x < x0 + r) x0 = p.x - r; else if (p.x > x0 + w - r) x0 = p.x + r - w;
      if (p.y < y0 + r) y0 = p.y - r; else if (p.y > y0 + h - r) y0 = p.y + r - h;
    }
    x0 = Math.min(L + marge - w, Math.max(-marge, x0));
    y0 = Math.min(W + marge - h, Math.max(-marge, y0));
    return x0 === z.x0 && y0 === z.y0 ? z : {x0, x1: x0 + w, y0, y1: y0 + h};
  }
  // Is de bal uit, dan hoort ook de lijn waar hij overheen ging in beeld: het dichtstbijzijnde punt op die lijn.
  const lijnBij = b => b && (b.x < 0 || b.x > L || b.y < 0 || b.y > W) ? {x: Math.min(L, Math.max(0, b.x)), y: Math.min(W, Math.max(0, b.y))} : null;
  const puntenVan = (actors, extra = {}, overlay = {}) => {
    const pts = Object.values(actors);
    const ref = r => typeof r === 'string' ? actors[r] : r && {x: r[0] * L, y: r[1] * W};
    for (const p of extra.pijlen || []) pts.push(ref(p.van), ref(p.naar));
    for (const l of overlay.labels || []) pts.push({x: l.x * L, y: l.y * W});
    if (overlay.cirkel) pts.push({x: overlay.cirkel.x - overlay.cirkel.r, y: overlay.cirkel.y - overlay.cirkel.r}, {x: overlay.cirkel.x + overlay.cirkel.r, y: overlay.cirkel.y + overlay.cirkel.r});
    for (const l of extra.lijnen || []) if (l.x != null) pts.push({x: l.x * L, y: W / 2});
    return pts.filter(Boolean);
  };
  $('#zoomknop').onclick = () => { heelVeld = !heelVeld; opslag.schrijf('heelveld', heelVeld); vrij.zoom = null; knoppen(); paint(); };
  const grootAan = () => document.body.classList.contains('sa-groot');
  $('#grootknop').onclick = () => {
    if (grootAan()) return sluitGroot();
    document.body.classList.add('sa-groot');
    aside.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}).finally(() => { zetDraai(); paint(); });
    zetDraai();
    knoppen();
    paint();
    $('#grootknop').focus();
  };
  function sluitGroot() {
    document.body.classList.remove('sa-groot');
    zetDraai();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    try { screen.orientation?.unlock?.(); } catch {}
    knoppen();
    paint();
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && grootAan()) sluitGroot(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && grootAan()) sluitGroot(); });
  function knoppen() {
    $('#zoomknop').setAttribute('aria-pressed', String(heelVeld));
    $('#grootknop').setAttribute('aria-pressed', String(grootAan()));
    $('#grootknop').textContent = grootAan() ? 'Sluit groot beeld' : 'Groot beeld';
  }
  knoppen();

  // Rechtop in Groot beeld draaien we het bord een kwartslag, zodat het veld de lengte van het scherm gebruikt.
  const gedraaid = () => document.body.classList.contains('sa-gedraaid');
  function zetDraai() {
    const aan = grootAan() && innerHeight > innerWidth;
    if (aan !== gedraaid()) { document.body.classList.toggle('sa-gedraaid', aan); vrij.zoom = null; if (round) round.zoom = undefined; }
  }
  addEventListener('resize', () => { if (grootAan()) { zetDraai(); paint(); } });
  function naarVeld(event) {
    if (!gedraaid()) return field.toField(event);
    const box = field.view.getBoundingClientRect(), r = field.rect();
    if (!r) return {x: NaN, y: NaN, hitRadius: 0};
    const u = (event.clientY - box.top) / box.height * field.width, v = (box.right - event.clientX) / box.width * field.height;
    return {x: (u - r.left) / r.scale, y: (v - r.top) / r.scale, hitRadius: 28 * field.factor() / r.scale};
  }

  // ---------- tekenen ----------
  function teken(actors, extra = {}, overlay = {}, selected = null, zoom = undefined) {
    const {passen, ...rest} = extra;
    if (zoom === undefined) zoom = zoomVoor(puntenVan(actors, extra, overlay));
    // cfg.versier(actors, extra): sportregels die op elk bord terugkomen (korfbal: D/H bij elke speler).
    field.draw(sport, sportId, actors, {}, selected, false, null, {...rest, ...(cfg.versier?.(actors, rest) || {}), zoom: zoom || undefined});
    const ctx = field.ctx, r = field.rect(), k = field.factor();
    if (!r) return;
    const from = p => [r.left + p.x * r.scale, r.top + p.y * r.scale];
    for (const g of overlay.gebieden || []) cfg.tekenGebied?.(ctx, g, from, r.scale);
    for (const p of passen || []) {
      const a = from(actors[p.van]), b = from(actors[p.naar]);
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, gap = 16 * k;
      if (len < gap * 2) continue;
      const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      line(ctx, [[a[0] + u[0] * gap, a[1] + u[1] * gap], [b[0] - u[0] * gap, b[1] - u[1] * gap]], p.vrij ? '#17703f' : '#b3261e', 3 * Math.min(k, 1.5), p.vrij ? [] : [6, 5]);
    }
    if (overlay.cirkel) {
      ctx.beginPath();
      ctx.arc(...from(overlay.cirkel), overlay.cirkel.r * r.scale, 0, 2 * Math.PI);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.strokeStyle = '#3f245d'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
    }
    if (overlay.punt) {
      const [x, y] = from(overlay.punt), c = overlay.punt.kleur || '#16233b';
      ctx.beginPath(); ctx.arc(x, y, 9 * k, 0, 2 * Math.PI);
      ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = c; ctx.stroke();
      line(ctx, [[x - 5 * k, y], [x + 5 * k, y]], c, 2.5);
      line(ctx, [[x, y - 5 * k], [x, y + 5 * k]], c, 2.5);
    }
    for (const lab of overlay.labels || []) label(ctx, lab.t, ...from({x: lab.x * L, y: lab.y * W}), Math.min(k, 1.5));
  }
  function label(ctx, tekst, x, y, k) {
    ctx.font = `700 ${Math.round(13 * k)}px "Atkinson Hyperlegible", sans-serif`;
    const w = ctx.measureText(tekst).width + 12 * k, h = 20 * k;
    const lx = Math.min(field.width - w - 2, Math.max(2, x - w / 2)), ly = Math.min(field.height - h / 2 - 2, Math.max(h / 2 + 2, y));
    ctx.fillStyle = '#ffffffee'; ctx.strokeStyle = '#16233b'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(lx, ly - h / 2, w, h, 5 * k); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#16233b'; ctx.textAlign = 'center';
    ctx.fillText(tekst, lx + w / 2, ly + 4.6 * k);
  }

  // ---------- navigatie ----------
  function chooseFromHash() {
    const [key, mode] = location.hash.slice(1).split('/').map(decodeURIComponent);
    const next = modules.find(m => m.id === key) || modules[0];
    if (next !== module || !vrij.tool) { vrij.tool = next.vrij; vrij.zoom = null; }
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
  let breedte = 0;
  new ResizeObserver(() => { const b = field.view.clientWidth; if (Math.abs(b - breedte) > 2) { breedte = b; vrij.zoom = null; paint(); } }).observe(field.view);

  function render() {
    buttons.forEach((button, index) => {
      const active = tabNames[index] === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      sections[tabNames[index]].hidden = !active;
    });
    if (tab !== 'oefen') document.body.classList.remove('sa-vraag');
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
  const onderschrift = (titel, extraHtml = '') => {
    metrics(measure, titel);
    measure.insertAdjacentHTML('beforeend', `<p class="sa-noot">${legenda}${extraHtml}</p>`);
  };

  // ---------- Vrij proberen ----------
  const vrij = {tool: null, standen: {}, keuzes: {}, gekozen: 'bal', drag: null, zoom: null};
  const tool = () => tools[vrij.tool];
  const vrijStand = () => vrij.standen[vrij.tool] ||= tool().beginBord ? tool().beginBord() : bordVoor({stand: tool().start});
  const keuzeWaarde = c => vrij.keuzes[vrij.tool + '.' + c.id] ?? c.opties[0][0];

  function renderFree(focus) {
    const root = sections.vrij;
    const t = tool();
    const actors = vrijStand();
    const ids = Object.keys(actors);
    if (!ids.includes(vrij.gekozen)) vrij.gekozen = ids.includes('bal') ? 'bal' : ids[0];
    root.innerHTML = `<section class="card">
      <div class="kop"><h2>${cfg.vrijTitel || 'Scheidsrechter op het bord'}</h2><details class="info"><summary aria-label="Hulp"><span>?</span></summary><div>
        <p>Sleep met de muis of je vinger. Met het toetsenbord kies je eerst een speler of de bal en verplaats je die met de pijlknoppen.</p><p>${legenda}</p></div></details></div>
      <div class="sport-actions sa-keuzes" role="group" aria-label="Kies wat je wilt proberen">${Object.entries(tools).map(([key, x]) =>
        `<button type="button" class="btn sec" data-tool="${key}" aria-pressed="${key === vrij.tool}">${x.naam}</button>`).join('')}</div>
      <p>${t.uitleg}</p>
      <div class="sport-controls">
        ${(t.keuzes || []).map(c => `<label class="sport-field">${c.label}<select data-keuze="${c.id}">${c.opties.map(([v, n]) =>
          `<option value="${v}" ${v === keuzeWaarde(c) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}
        ${t.knoppen ? `<div class="sport-actions">${t.knoppen.map(k => `<button type="button" class="btn sec" data-actie="${k.id}">${k.naam}</button>`).join('')}</div>` : ''}
        <label class="sport-field">Verplaats<select id="gekozen">${ids.map(id => `<option value="${id}" ${id === vrij.gekozen ? 'selected' : ''}>${hoofd(spelerNaam(id))}</option>`).join('')}</select></label>
        <div class="sport-actions" role="group" aria-label="Verplaatsen">
          ${PIJLEN.map(([dx, dy, l, s]) => `<button type="button" class="btn sec" data-dx="${dx}" data-dy="${dy}" aria-label="${l}">${s}</button>`).join('')}
          <button type="button" class="btn sec" id="beginstand">Beginstand</button>
        </div>
      </div>
      <div class="fb info" id="vrij-uitkomst" role="status"></div>
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></section>`;
    root.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { vrij.tool = b.dataset.tool; vrij.zoom = null; renderFree(`[data-tool="${vrij.tool}"]`); });
    root.querySelectorAll('[data-keuze]').forEach(s => s.onchange = () => { vrij.keuzes[vrij.tool + '.' + s.dataset.keuze] = s.value; paintFree(); });
    root.querySelectorAll('[data-actie]').forEach(b => b.onclick = () => {
      vrij.standen[vrij.tool] = t.knoppen.find(k => k.id === b.dataset.actie).doe(actors, keuzes());
      renderFree(`[data-actie="${b.dataset.actie}"]`);
    });
    const sel = $('#gekozen', root);
    sel.onchange = () => { vrij.gekozen = sel.value; paintFree(true); };
    root.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => {
      const p = actors[vrij.gekozen];
      actors[vrij.gekozen] = opBord(sportId, {x: p.x + +b.dataset.dx * stap, y: p.y + +b.dataset.dy * stap}, vrij.gekozen === 'bal', marge, sMarge);
      paintFree(true);
    });
    $('#beginstand', root).onclick = () => { delete vrij.standen[vrij.tool]; vrij.zoom = null; renderFree('#beginstand'); };
    naarBeeld(root);
    if (focus) $(focus, root)?.focus({preventScroll: true});
    paintFree();
  }
  const keuzes = () => Object.fromEntries((tool().keuzes || []).map(c => [c.id, keuzeWaarde(c)]));
  function paintFree(announce = false) {
    field.view.style.touchAction = 'none';
    const actors = vrijStand();
    const u = tool().uitkomst(actors, keuzes());
    const extra = {pijlen: [], lijnen: [], ...(u.extra || {}), nadruk: [...(u.extra?.nadruk || []), vrij.gekozen].filter(id => id !== 'bal')};
    const overlay = u.overlay || {};
    // In Vrij proberen ligt de grootte van de zoom vast; hij wordt opnieuw bepaald bij een nieuw hulpmiddel of de beginstand.
    // Het kader schuift wel mee met de bal, de lijn waar de bal overheen gaat en de gekozen speler (die als laatste, die gaat voor).
    if (vrij.zoom === null) vrij.zoom = zoomVoor([...puntenVan(actors), ...(tool().zoomExtra || [])]) || false;
    const gekozen = actors[vrij.gekozen];
    vrij.zoom = volg(vrij.zoom, vrij.gekozen === 'bal' ? [lijnBij(actors.bal), gekozen] : [actors.bal, lijnBij(actors.bal), gekozen], vrij.drag ? 0 : null);
    teken(actors, extra, overlay, vrij.gekozen === 'bal' ? null : vrij.gekozen, vrij.zoom || null);
    field.view.setAttribute('aria-label', `Speelbord: ${tool().naam}.`);
    onderschrift(`Vrij proberen · ${tool().naam}`, u.noot ? ' ' + u.noot : '');
    const box = $('#vrij-uitkomst');
    if (box) box.innerHTML = `<p class="sa-uitkomst">${u.kop}</p>${u.tekst ? `<p>${u.tekst}</p>` : ''}${u.lijst ? `<ul class="sa-lijst">${u.lijst}</ul>` : ''}`;
    srText.textContent = announce ? `${hoofd(spelerNaam(vrij.gekozen))} staat bij ${plekNaam(actors[vrij.gekozen])}. ${u.kop}.` : beschrijf(actors);
  }

  // ---------- Uitleg ----------
  const {UitlegHulp} = window;
  /* Naar een uitlegstap met een vaste ID: vanuit een hulptekst, of als de leerling terugkomt uit een ander lab. */
  function kiesStap(id) {
    const m = modules.find(x => kaarten[x.id].some(k => k.id === id));
    if (m) uitlegStap[m.id] = kaarten[m.id].findIndex(k => k.id === id);
    return m;
  }
  function gaNaarStap(id) {
    const m = kiesStap(id);
    if (!m) return;
    if (m === module) renderExplanation(); else go(m, 'uitleg');
    focusHeading(sections.uitleg);
  }
  function paintExplanation() {
    field.view.style.touchAction = 'pan-y';
    const kaart = kaarten[module.id][uitlegStap[module.id] || 0];
    const actors = bordVoor(kaart.bord);
    const {extra, overlay} = extraVoor(kaart.bord, actors);
    teken(actors, extra, overlay, null, kaart.bord.heelVeld ? null : undefined);
    field.view.setAttribute('aria-label', kaart.alt);
    srText.textContent = kaart.alt;
    onderschrift(`${module.name} · ${kaart.titel}`, cfg.pijlLegenda ? ' ' + cfg.pijlLegenda : '');
  }
  function renderExplanation(focus) {
    const root = sections.uitleg;
    const lijst = kaarten[module.id];
    const nu = uitlegStap[module.id] || 0;
    const kaart = lijst[nu];
    const laatste = nu === lijst.length - 1;
    const volgende = modules[modules.indexOf(module) + 1];
    root.innerHTML = `<div class="card walk"><div class="kop"><h2>${module.name}</h2><details class="info"><summary aria-label="Hulp bij de uitleg"><span>?</span></summary><div>
        <p>Lees de stap en kijk naar het bord (op een telefoon: boven). Ga met Volgende verder.</p></div></details></div>
      <p class="hand">Stap ${nu + 1} van ${lijst.length}</p>
      <div class="wdots" role="group" aria-label="Uitlegstappen">${lijst.map(({titel}, i) =>
        `<button type="button" data-step="${i}" class="${i === nu ? 'on' : i < nu ? 'done' : ''}" aria-label="Stap ${i + 1}: ${titel}" ${i === nu ? 'aria-current="step"' : ''}></button>`).join('')}</div>
      <div class="wstep" aria-live="polite"><h3>${kaart.titel}</h3>${kaart.tekst}</div>
      ${UitlegHulp.html(kaart.id, cfg.hulp, {titel: kaart.titel, laatste: laatste && !volgende})}
      <div class="sport-actions">
        <button type="button" class="btn sec" id="stap-terug" ${nu === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="stap-verder" ${laatste ? 'disabled' : ''}>Volgende →</button>
      </div>
      ${laatste ? `<p>Klaar met dit onderdeel? Test jezelf bij <a href="#${module.id}/oefen">Oefenen</a>${volgende ? ` of ga verder met <a href="#${volgende.id}/uitleg">${volgende.name}</a>` : ''}.</p>` : ''}
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></div>`;
    const change = (next, target) => { uitlegStap[module.id] = Math.min(lijst.length - 1, Math.max(0, next)); renderExplanation(target); };
    root.querySelectorAll('[data-step]').forEach(b => b.onclick = () => change(+b.dataset.step, '[aria-current=step]'));
    $('#stap-terug', root).onclick = () => change(nu - 1, '#stap-terug');
    $('#stap-verder', root).onclick = () => change(nu + 1, '#stap-verder');
    $('.wdots', root).onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      change(nu + (event.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]');
    };
    naarBeeld(root);
    UitlegHulp.koppel({gaNaar: gaNaarStap});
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
    vraagInBeeld();
  }
  function loadQuestion() {
    const q = round.items[round.i];
    const actors = bordVoor(q.bord);
    Object.assign(round, {q, actors, start: structuredClone(actors), picked: null, missed: false, solved: false, feedback: '', kind: '',
      order: q.type === 'kies' ? husselen(q.opties.length) : null, drag: null, zoom: undefined});
  }
  function paintPractice() {
    if (!round || round.i >= round.items.length) {
      field.view.style.touchAction = 'pan-y';
      const actors = bordVoor(cfg.rustbord || {});
      teken(actors, {}, {}, null, null);
      field.view.setAttribute('aria-label', `Speelveld ${cfg.naam}.`);
      srText.textContent = '';
      metrics(measure, `Oefenen · ${module.name}`);
      return;
    }
    const q = round.q;
    field.view.style.touchAction = (q.type === 'sleep' || q.type === 'plek') && !round.solved ? 'none' : 'pan-y';
    const bord = bordVan(q);
    const {extra, overlay} = extraVoor(bord, round.actors, {toon: !bord.toonNa || round.solved});
    if (!round.solved && bord.toonLijnen && !bord.passlijnen) { delete extra.passen; delete extra.spelerMarks; }
    if (q.type === 'speler' && round.picked) extra.spelerMarks = {...(round.solved ? extra.spelerMarks : {}), [round.picked]: round.solved ? 'goed' : round.kind === 'bad' ? 'fout' : 'keuze'};
    if (q.type === 'sleep') extra.nadruk.push(q.speler);
    if (q.type === 'plek' && round.picked) overlay.punt = {...round.picked, kleur: round.solved ? '#17703f' : round.kind === 'bad' ? '#b3261e' : '#16233b'};
    // De zoom ligt vast per vraag, zodat het bord niet verspringt tijdens het slepen. Plekvragen tonen altijd het hele veld.
    if (round.zoom === undefined) round.zoom = q.type === 'plek' || bord.heelVeld ? null : zoomVoor(puntenVan(round.actors, extra, overlay));
    if (q.type === 'sleep') round.zoom = volg(round.zoom, [round.actors[q.speler]], round.drag ? 0 : null);
    teken(round.actors, extra, overlay, q.type === 'speler' ? round.picked : null, round.zoom);
    field.view.setAttribute('aria-label', `Speelbord bij vraag ${round.i + 1}: ${q.alt}`);
    srText.textContent = q.alt;
    metrics(measure, `Vraag ${round.i + 1}: ${q.vraag}`);
    measure.insertAdjacentHTML('beforeend', `<p class="sa-noot">${legenda}${round.solved && cfg.oplosNoot ? ' ' + cfg.oplosNoot(bord) : ''}</p>`);
  }

  // Telefoon rechtop: tijdens een vraag blijft het bord bovenin staan en schuift de vraag er net onder.
  const telefoon = () => matchMedia('(max-width:880px) and (orientation:portrait)').matches;
  function vraagInBeeld() {
    if (!telefoon() || !document.body.classList.contains('sa-vraag')) return;
    const kaart = $('.step', sections.oefen);
    if (!kaart) return;
    const d = kaart.getBoundingClientRect().top - aside.getBoundingClientRect().height - 8;
    if (Math.abs(d) > 4) window.scrollBy(0, d);
  }
  function renderPractice() {
    const root = sections.oefen;
    document.body.classList.toggle('sa-vraag', tab === 'oefen' && !!round && round.i < round.items.length);
    if (!round) {
      const m = module.id;
      const volgende = modules[modules.indexOf(module) + 1];
      root.innerHTML = `<section class="card"><div class="kop"><h2>Leerpad ${module.name.replace(/^\d+\. /, '')}</h2><details class="info"><summary aria-label="Hulp bij het leerpad"><span>?</span></summary><div>
          <p>Je beantwoordt vragen óp het bord: je kiest een antwoord, klikt een speler of een plek aan, of sleept een speler.</p>
          <p>Vragen die beginnen met <strong>Fluit jij?</strong> gaan over wat de scheidsrechter beslist.</p></div></details></div>
        <p>${vragen[m].length} vragen in twee rondes. Nieuw met ${cfg.naam.toLowerCase()}? Lees eerst de <a href="#${m}/uitleg">Uitleg</a>.</p>
        <ol class="path">${rondes.map((name, index) => {
          const r = index + 1, best = progress[m]?.[r], size = roundSize(m, r);
          const next = !beheerst(m, r) && rondes.slice(0, index).every((_, j) => beheerst(m, j + 1));
          return `<li class="${beheerst(m, r) ? 'mastered' : next ? 'next' : ''}"><span class="lvnum">${beheerst(m, r) ? '✓' : r}</span>
          <div class="lvtxt"><strong>Ronde ${r}: ${name}</strong><span class="small">${best != null ? `Beste ronde: ${best} van ${size} in één keer goed` : `${size} vragen · nog niet gedaan`}</span></div>
          <div class="lvact"><button type="button" class="btn sec" data-ronde="${r}">Start<span class="sr-only"> ronde ${r}</span></button></div></li>`;
        }).join('')}</ol>
        ${volgende ? `<p><a href="#${volgende.id}/oefen">Volgend onderdeel: ${volgende.name} →</a></p>` : ''}</section>
        ${verdieping ? `<section class="card sa-verder"><h3>Verdieping: tactiek</h3><p>${verdieping.tekst}</p><p><a class="btn sec" href="${verdieping.href}">Naar Tactiek bij teamsporten →</a></p></section>` : ''}`;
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
        <option value="">Kies een plek</option>${plekken.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select></label>
        <p class="sport-caption" id="plek-melding" role="status">${round.picked ? `Gekozen: ${plekNaam(round.picked)}.` : ''}</p>`;
    } else {
      input = `<p class="hand">Sleep ${spelerNaam(q.speler)} (met de gele ring) op het bord, of gebruik de pijlen.</p>
        <div class="sport-actions" role="group" aria-label="${hoofd(spelerNaam(q.speler))} verplaatsen">
        ${PIJLEN.map(([dx, dy, l, s]) => `<button type="button" class="btn sec" data-dx="${dx}" data-dy="${dy}" aria-label="${l}" ${round.solved ? 'disabled' : ''}>${s}</button>`).join('')}
        <button type="button" class="btn sec" id="zet-terug" ${round.solved ? 'disabled' : ''}>Zet terug</button></div>
        <p class="sport-caption" id="sleep-plek" role="status"></p>`;
    }
    root.innerHTML = `<section class="card step"><p class="qhead"><span>${module.name} · ronde ${round.ronde} · vraag ${round.i + 1} van ${size}</span></p>
      <h2><span class="num">${round.i + 1}</span> ${q.vraag}</h2>
      <p class="sa-noot sa-telefoon">${legenda}</p>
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
    if (pk) pk.onchange = () => { if (pk.value !== '') kiesPlek(plekken[+pk.value][1]); };
    root.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => {
      const p = round.actors[q.speler];
      round.actors[q.speler] = opBord(sportId, {x: p.x + +b.dataset.dx * stap, y: p.y + +b.dataset.dy * stap}, false, marge, sMarge);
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
      vraagInBeeld();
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
    if (['bad', 'hint', 'warn'].includes(round.kind)) {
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
  // Bij een foute speler: eerst de tekst bij de vraag, dan de reden uit het model (passlijn, of een regel van de sport via cfg.reden).
  function foutReden(q) {
    if (q.fout?.[round.picked]) return q.fout[round.picked];
    const reden = cfg.reden?.(q, round.actors, round.picked) || (q.toonLijnen && passReden(round.actors, q.toonLijnen, round.picked, spelerNaam));
    return reden ? hoofd(reden) : null;
  }
  function beoordeel(q) {
    if (q.type === 'kies') return round.picked === 0 ? {goed: true, tekst: q.uitleg} : {goed: false, tekst: q.opties[round.picked][1]};
    if (q.type === 'speler') {
      const goed = typeof q.goed === 'function' ? q.goed(round.actors) : q.goed;
      return goed.includes(round.picked) ? {goed: true, tekst: q.uitleg} : {goed: false, tekst: foutReden(q) || `${hoofd(spelerNaam(round.picked))} is niet het goede antwoord.`};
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
    const p = naarVeld(event);
    if (!Number.isFinite(p.x)) return;
    if (tab === 'vrij') {
      const hit = hitActor(vrijStand(), p);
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
      const hit = hitActor(round.actors, p, id => id !== 'bal' && id[0] === (q.team || 'A'));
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
    const p = naarVeld(event);
    if (tab === 'vrij' && vrij.drag?.pointer === event.pointerId) {
      vrijStand()[vrij.gekozen] = opBord(sportId, {x: p.x - vrij.drag.dx, y: p.y - vrij.drag.dy}, vrij.gekozen === 'bal', marge, sMarge);
      paintFree();
    }
    if (tab === 'oefen' && round?.drag?.pointer === event.pointerId) {
      round.actors[round.q.speler] = opBord(sportId, {x: p.x - round.drag.dx, y: p.y - round.drag.dy}, false, marge, sMarge);
      round.picked = true;
      paintPractice();
    }
  });
  const stopDrag = event => {
    if (vrij.drag?.pointer === event.pointerId) { vrij.drag = null; paintFree(true); }
    if (round?.drag?.pointer === event.pointerId) { round.drag = null; clearBad(); announceDrag(); paintPractice(); }
  };
  for (const type of ['pointerup', 'pointercancel']) field.view.addEventListener(type, stopDrag);

  const terug = UitlegHulp.hervat(), hervatModule = terug && kiesStap(terug);
  if (hervatModule) history.replaceState(null, '', `#${hervatModule.id}/uitleg`);
  chooseFromHash();
}
