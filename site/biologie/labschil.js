/* =====================================================================
   labschil.js – de bediening van de bovenbouwlabs biologie:
   tabbladen, leerpad met rondes en aflopende hulp, vrij proberen,
   stap-voor-stap-uitleg en het canvas rechts.

   Gebruik in een lab:
     import { startLab } from '../labschil.js';
     startLab({
       app:      'zenuwcellen',          voorvoegsel voor localStorage
       levels:   [{id, title, desc, ex, vragen:[…]} , {…, mix:true}],
       start:    {scene, titel, tekst},  beeld bij het leerpad
       situaties:[{n, intro, bediening(V) → html, koppel(V, ververs), beeld(V) → scene, legUit:[…]}],
       reeksen:  [{n, legUit:[…], stappen:[{t, p, sc}]}],
       naslag:   html onder de uitleg,
       scenes:   {type: (g, S) => tekenen},   g = tekengereedschap (zie onder)
       legenda:  {type: [[kleur, tekst], …]}, of {type: S => […]}
       beschrijf:(S) => tekst voor de schermlezer,
       fotos:    {id: {f, titel, zie, maker, licentie, bron}},
       tekeningen: idem, alleen voor de bronnenlijst,
       nivlabel: (stapId) => html,       label achter de titel van een stap (zie niveaukeuze.js),
       hoog:     ['kring', …]            scènes die op een telefoon meer hoogte krijgen
     });
   Een scène {type:'foto', id} toont een foto met bronvermelding.
   ===================================================================== */
import { fmt, controleer, kiesVraag } from './labkern.js';
import '../gedeeld/uitleghulp.js';

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const kaal = h => String(h ?? '').replace(/<[^>]+>/g, '');
const RM = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const schuif = (id, label, min, max, stap, val, uit) => `<label for="${id}">${label}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${stap}" value="${val}"><output id="${id}O" for="${id}">${uit}</output>`;
export const knoppen = (naam, label, lijst, gekozen) => `<fieldset class="veld"><legend>${label}</legend><div class="knoprij">${lijst.map(([k, t]) => `<button type="button" class="chipbtn" data-${naam}="${k}" aria-pressed="${String(k) === String(gekozen)}">${t}</button>`).join('')}</div></fieldset>`;
export function koppelKnoppen(naam, doe) {
  const alle = [...document.querySelectorAll(`[data-${naam}]`)];
  alle.forEach(b => b.onclick = () => { alle.forEach(x => x.setAttribute('aria-pressed', String(x === b))); doe(b.dataset[naam]); });
}

export function startLab(L) {
  const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(`${L.app}_${k}`) || 'null') ?? f; } catch (e) { return f; } };
  const bewaar = (k, v) => { try { localStorage.setItem(`${L.app}_${k}`, JSON.stringify(v)); } catch (e) { /* voortgang is dan alleen in deze sessie */ } };

  /* ---------- tekengereedschap ---------- */
  const cv = $('#cv'), ctx = cv.getContext('2d'), css = getComputedStyle(document.body);
  const K = { vak: css.getPropertyValue('--vak').trim() || '#15803d', wash: css.getPropertyValue('--vak-soft').trim() || '#e6f4ea', ink: '#16233b', soft: '#4f5a6e', line: '#c9d4e5', rood: '#b3261e', blauw: '#1d4fd8', oranje: '#c2410c', paars: '#6d28d9', geel: '#c99a06', groen: '#15803d', grijs: '#9aa5b8' };
  const g = { ctx, K, W: 300, H: 300, t: 0, RM, kaal, fmt };
  let S = { type: 'leeg' }, PAUZE = false, VUIL = true;
  function maat() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    g.W = Math.max(200, r.width); g.H = Math.max(140, r.height);
    cv.width = Math.round(g.W * d); cv.height = Math.round(g.H * d); ctx.setTransform(d, 0, 0, d, 0, 0); VUIL = true;
  }
  new ResizeObserver(maat).observe(cv);
  g.tekst = (t, x, y, o = {}) => {
    const { kleur = K.ink, grootte = 14, uitlijn = 'left', vet = true, achter = false, max = 0 } = o;
    ctx.font = `${vet ? 700 : 400} ${grootte}px "Atkinson Hyperlegible", system-ui, sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const regels = [];
    if (max) { let r = ''; String(t).split(' ').forEach(w => { const p = r ? r + ' ' + w : w; if (ctx.measureText(p).width > max && r) { regels.push(r); r = w; } else r = p; }); regels.push(r); } else regels.push(String(t));
    regels.forEach((r, i) => {
      const w = ctx.measureText(r).width, yy = y + i * grootte * 1.25; let xx = uitlijn === 'center' ? x - w / 2 : uitlijn === 'right' ? x - w : x;
      xx = Math.max(3, Math.min(g.W - w - 3, xx));
      if (achter) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(xx - 3, yy - grootte + 1, w + 6, grootte + 5); }
      ctx.fillStyle = kleur; ctx.fillText(r, xx, yy);
    });
  };
  g.bol = (x, y, r, vul, rand = K.ink, dik = 1.3) => { ctx.beginPath(); ctx.arc(x, y, Math.max(.5, r), 0, 7); ctx.fillStyle = vul; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.stroke(); } };
  g.lijn = (p, kleur, dik = 2, stippel = []) => { if (p.length < 2) return; ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = kleur; ctx.lineWidth = dik; ctx.lineJoin = ctx.lineCap = 'round'; ctx.setLineDash(stippel); ctx.stroke(); ctx.setLineDash([]); };
  g.vak = (x, y, w, h, r, vul, rand = K.ink, dik = 1.4) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (vul) { ctx.fillStyle = vul; ctx.fill(); } if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = dik; ctx.stroke(); } };
  g.pijl = (x1, y1, x2, y2, kleur, dik = 2.5) => {
    const l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return; const u = (x2 - x1) / l, v = (y2 - y1) / l, k = Math.min(10, l * .5);
    g.lijn([[x1, y1], [x2 - u * k * .8, y2 - v * k * .8]], kleur, dik);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - u * k - v * k * .55, y2 - v * k + u * k * .55); ctx.lineTo(x2 - u * k + v * k * .55, y2 - v * k - u * k * .55); ctx.closePath(); ctx.fillStyle = kleur; ctx.fill();
  };
  /** assen({x,y,w,h}, {xmin,xmax,ymin,ymax,xl,yl,xt,yt}) → {X, Y}; xt en yt zijn de getallen bij de as. */
  g.assen = (b, o) => {
    const X = v => b.x + (v - o.xmin) / (o.xmax - o.xmin) * b.w, Y = v => b.y + b.h - (v - o.ymin) / (o.ymax - o.ymin) * b.h;
    (o.xt || []).forEach(v => { g.lijn([[X(v), b.y], [X(v), b.y + b.h]], '#e6ebf3', 1); g.tekst(fmt(v), X(v), b.y + b.h + 15, { uitlijn: 'center', grootte: 12, vet: false, kleur: K.soft }); });
    (o.yt || []).forEach(v => { g.lijn([[b.x, Y(v)], [b.x + b.w, Y(v)]], '#e6ebf3', 1); g.tekst(fmt(v), b.x - 6, Y(v) + 4, { uitlijn: 'right', grootte: 12, vet: false, kleur: K.soft }); });
    g.lijn([[b.x, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]], K.ink, 1.5);
    if (o.xl) g.tekst(o.xl, b.x + b.w, b.y + b.h + 30, { uitlijn: 'right', grootte: 12 });
    if (o.yl) g.tekst(o.yl, b.x - 38, b.y - 9, { grootte: 12 });
    return { X, Y };
  };
  /** Verloop van 0 naar 1 tussen tijdstip a en b (seconden sinds het begin van de scène). */
  g.fase = (a, b) => Math.max(0, Math.min(1, (g.t - a) / (b - a)));
  /** Tekent in een vast vlak van w × h dat passend in het beeld wordt geschaald. */
  g.kader = (w, h, fn) => { const W = g.W, H = g.H, s = Math.min(W / w, H / h); ctx.save(); ctx.translate((W - w * s) / 2, (H - h * s) / 2); ctx.scale(s, s); g.W = w; g.H = h; try { fn(); } finally { g.W = W; g.H = H; ctx.restore(); } };
  g.meng = (a, b, f) => a + (b - a) * f;

  /* ---------- het beeld ---------- */
  const foto = document.createElement('img'), fbron = document.createElement('p');
  fbron.className = 'fotobron'; foto.alt = ''; foto.hidden = fbron.hidden = true; $('#stage').append(foto, fbron);
  function toon(sc, cap) {
    S = { ...sc }; g.t = 0; g.S = S;
    const f = S.type === 'foto' ? L.fotos[S.id] : null;
    cv.style.visibility = f ? 'hidden' : ''; foto.hidden = fbron.hidden = !f;
    if (f) { foto.src = f.f; foto.alt = f.zie; fbron.textContent = `${f.maker} · ${f.licentie}`; }
    else cv.setAttribute('aria-label', L.beschrijf?.(S) || 'Beeld bij de uitleg');
    const lg = L.legenda?.[S.type], leg = f ? null : typeof lg === 'function' ? lg(S) : lg;
    $('#legenda').innerHTML = (leg || []).map(([k, t]) => `<span><i class="dot" style="background:${k}"></i>${t}</span>`).join('');
    if (cap) $('#caption').innerHTML = `<div class="f">${cap[0] || ''}</div><div class="hand">${cap[1] || ''}</div>`;
    $('#pauze').hidden = $('#opnieuw').hidden = !!f; $('#stage').classList.toggle('hoog', !!L.hoog?.includes(S.type)); VUIL = true;
  }
  $('#pauze').onclick = () => { PAUZE = !PAUZE; $('#pauze').setAttribute('aria-pressed', String(PAUZE)); $('#pauze').textContent = PAUZE ? '▶ Verder' : '⏸ Pauzeren'; };
  $('#opnieuw').onclick = () => { g.t = 0; S.stil = false; VUIL = true; };
  let laatst = 0;
  function lus(ts) {
    const dt = Math.min(.05, (ts - laatst) / 1000 || 0); laatst = ts;
    if (!PAUZE && !document.hidden && !S.stil && S.type !== 'foto') { g.t = RM ? 1e4 : g.t + dt; if (!RM) VUIL = true; }
    if (VUIL && S.type !== 'foto') { VUIL = false; ctx.clearRect(0, 0, g.W, g.H); L.scenes[S.type]?.(g, S); }
    requestAnimationFrame(lus);
  }

  /* ---------- tabbladen ---------- */
  let TAB = 'vrij', R = null, Q = null, VD = 0;
  const tabs = [...document.querySelectorAll('nav.tabs button')];
  tabs.forEach(b => b.onclick = () => kiesTab(b.dataset.tab));
  $('nav.tabs').addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const j = (tabs.findIndex(t => t.dataset.tab === TAB) + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; kiesTab(tabs[j].dataset.tab); tabs[j].focus(); });
  function kiesTab(t) {
    stopSpelen(); VD++; if (Q) Q.speelt = false; TAB = t;
    tabs.forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
    if (t === 'uitleg') gaStap(WI, true);
    if (t === 'oefen') Q ? toonVraagbeeld() : startbeeld();
    render();
  }
  function render() {
    document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
    $('#score').hidden = !(TAB === 'oefen' && R && !R.klaar);
    ({ oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg })[TAB]();
  }
  const startbeeld = () => toon(L.start.scene, [L.start.titel, L.start.tekst]);
  const OPEN = {};
  const legUit = (titel, regels, id) => regels?.length ? `<details class="uitklap legUit" id="${id}" ${OPEN[id] ? 'open' : ''}><summary class="btn sec">${titel}</summary><div class="lucontent"><ul>${regels.map(r => `<li>${r}</li>`).join('')}</ul></div></details>` : '';
  document.addEventListener('toggle', e => { if (e.target.classList?.contains('legUit')) OPEN[e.target.id] = e.target.open; }, true);

  /* ---------- oefenen ---------- */
  const LEN = 6, MEESTER = 5, HULP = ['full', 'medium', 'none'], HULPNAAM = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
  const PROG = lees('voortgang', {});
  function renderOefen() {
    if (R?.klaar) return renderResultaat();
    if (Q) return renderVraag();
    const next = L.levels.find(l => !PROG[l.id]?.mastered) || L.levels.at(-1);
    $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Leerpad</h2>
      <details class="info"><summary aria-label="Hoe werkt het leerpad?"><span aria-hidden="true">?</span></summary><div><p>Elk onderdeel heeft rondes van ${LEN} vragen. Heb je er ${MEESTER} foutloos, dan beheers je het onderdeel.</p><p>Een kleine afwijking door afronden telt als goed.</p></div></details></div>
      <p class="hand">Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <ol class="path">${L.levels.map(l => { const p = PROG[l.id] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}"><span class="lvnum">${p.mastered ? '✓' : l.nr || l.id}</span>
        <div class="lvtxt"><strong>${l.title}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
        <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}" aria-label="Start ${esc(l.title)}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best !== undefined ? `beste: ${p.best} van ${LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
      <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
    document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
  }
  function startRonde(id) { $('#score').textContent = ''; R = { level: id, i: 0, goed: 0, fout: 0, hints: 0, hulp: 'full', reeks: 0, res: [], gebruikt: [] }; nieuweVraag(); }
  function nieuweVraag() {
    VD++; Q = kiesVraag(L.levels, R.level, R.gebruikt); R.gebruikt.push(Q.gen);
    Q.vis = R.hulp === 'none' ? Q.steps.filter(s => s.kern) : Q.steps; Q.stap = 0; Q.fout = false; Q.pogingen = 0; Q.klaar = false;
    toonVraagbeeld(); render(); window.scrollTo({ top: 0 }); window.vraagInBeeld?.();
  }
  const toonVraagbeeld = () => Q.klaar ? toon(Q.naScene, ['Zo zit het', kaal(Q.res)]) : toon(Q.scene, [Q.tag, 'Het beeld kan veranderen als je de vraag hebt beantwoord.']);
  const hint = t => !t || R.hulp === 'none' ? '' : R.hulp === 'medium' ? `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${t}</p></div>` : `<p class="hand">${t}</p>`;
  function stapHtml(s, i) {
    const af = i < Q.stap, nu = i === Q.stap && !Q.speelt;
    const body = s.t === 'choice'
      ? `<div class="choices">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''}" data-k="${k}" ${nu ? '' : 'disabled'}>${o}</button>`).join('')}</div>`
      : `<form class="inrow" data-form="${i}"><label class="small" for="in${i}" style="width:100%">${s.label} (${s.eenheid})</label><input id="in${i}" inputmode="text" autocomplete="off" ${nu ? '' : 'disabled'} value="${af ? esc(s.gegeven ?? '') : ''}"><button class="btn" ${nu ? '' : 'disabled'}>Controleer</button></form>`;
    return `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${i + 1}</span><span>${s.titel}</span></h3>${i === Q.stap ? hint(s.hint) : ''}${body}<div class="fb" id="fb${i}" aria-live="polite"></div>${af && s.uitw ? `<p class="uitw">${s.uitw}</p>` : ''}${nu && s.t === 'num' && Q.pogingen >= 2 ? '<button type="button" class="link" id="toon">Toon het antwoord (telt als fout)</button>' : ''}</section>`;
  }
  function renderVraag() {
    const V = L.levels.find(l => l.id === R.level), n = HULP.indexOf(R.hulp);
    $('#left').innerHTML = `<div class="qhead"><span>${V.nr || V.id}. ${V.title} · vraag ${R.i + 1} van ${LEN}</span><span class="tag">${Q.tag}</span><span class="sup">${[0, 1, 2].map(k => `<i class="${k <= 2 - n ? 'on' : ''}"></i>`).join('')} ${HULPNAAM[R.hulp]}</span><span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
      <div class="prompt"><div class="ask">${Q.ask}</div><div class="big">${Q.big}</div>${Q.ctx ? `<div class="ctx">${Q.ctx}</div>` : ''}</div>
      ${Q.vis.slice(0, Q.stap + 1).map(stapHtml).join('')}
      ${Q.klaar ? '' : `<div class="actions" id="voordoenrij">${Q.speelt ? '<span class="small" role="status">Wordt voorgedaan…</span><button type="button" class="btn sec" id="direct">Toon alles direct</button>' : '<button type="button" class="btn sec" id="voordoen">▶ Doe alles voor</button><span class="small">Telt niet als foutloos.</span>'}</div>`}<div id="nextwrap"></div>`;
    $('#stop').onclick = () => { VD++; R = Q = null; startbeeld(); render(); };
    $('#voordoen')?.addEventListener('click', voordoen); $('#direct')?.addEventListener('click', () => { Q.direct = true; });
    document.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
    const s = Q.vis[Q.stap]; if (!s || Q.klaar || Q.speelt) return;
    const fb = $('#fb' + Q.stap), kaart = fb.closest('.step');
    if (s.t === 'choice') kaart.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      const k = +b.dataset.k; if (k === s.goed) return volgendeStap();
      b.classList.add('no'); b.disabled = true; Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout[k] || 'Lees de hint en probeer het nog eens.'}`;
    });
    else {
      const inp = $('#in' + Q.stap); inp.focus({ preventScroll: true });
      inp.form.onsubmit = e => {
        e.preventDefault(); const r = controleer(s, inp.value);
        if (r.ok) { s.gegeven = inp.value; return volgendeStap(); }
        if (r.leeg) { fb.className = 'fb hint'; fb.textContent = r.melding; return; }
        Q.fout = true; Q.pogingen++; const oud = inp.value; if (Q.pogingen === 2) { renderVraag(); $('#in' + Q.stap).value = oud; }
        const f = $('#fb' + Q.stap); f.className = 'fb bad'; f.innerHTML = `<b>Niet goed.</b> ${r.melding}`;
      };
      $('#toon')?.addEventListener('click', () => { s.gegeven = fmt(s.ans); Q.fout = true; volgendeStap(); });
    }
  }
  async function voordoen() {
    const gen = ++VD; Q.voorgedaan = Q.fout = Q.speelt = true; renderVraag();
    const wacht = ms => new Promise(r => setTimeout(r, RM || Q?.direct ? 0 : ms));
    while (Q && gen === VD && Q.stap < Q.vis.length) {
      const s = Q.vis[Q.stap], fb = $('#fb' + Q.stap);
      fb.closest('.step').scrollIntoView({ block: 'nearest' }); fb.className = 'fb info'; fb.innerHTML = `<b>Zo doe je het.</b> ${s.hint || ''}`;
      await wacht(2200); if (gen !== VD || !Q) return;
      if (s.t === 'num') s.gegeven = fmt(s.ans);
      volgendeStap(); await wacht(900);
    }
  }
  function volgendeStap() {
    Q.stap++; Q.pogingen = 0;
    if (Q.stap < Q.vis.length) { renderVraag(); [...document.querySelectorAll('.step')].at(-1).scrollIntoView({ block: 'nearest' }); return; }
    Q.klaar = true; Q.speelt = false; const ok = !Q.fout; ok ? R.goed++ : R.fout++;
    R.res.push({ ok, t: (Q.voorgedaan ? 'voorgedaan: ' : '') + kaal(Q.res) });
    const n = HULP.indexOf(R.hulp); let meld = '';
    if (ok) { R.reeks++; if (n < 2 && R.reeks >= (n ? 3 : 2)) { R.hulp = HULP[n + 1]; R.reeks = 0; meld = `<div class="fb good">Bij de volgende vraag krijg je minder hulp: <b>${HULPNAAM[R.hulp]}</b>.</div>`; } }
    else { R.reeks = 0; if (n > 0) { R.hulp = HULP[n - 1]; meld = `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${HULPNAAM[R.hulp]}</b>.</div>`; } }
    toonVraagbeeld(); renderVraag();
    $('#nextwrap').innerHTML = `<div class="fb ${ok ? 'good' : 'info'}"><b>${ok ? 'Goed!' : Q.voorgedaan ? 'Voorgedaan.' : 'Klaar.'}</b> ${Q.res}</div>${meld}${legUit('Leg uit', Q.legUit, 'lu-vraag')}<div class="actions"><button type="button" class="btn" id="verder">${R.i === LEN - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
    $('#verder').onclick = () => { R.i++; if (R.i < LEN) return nieuweVraag(); R.klaar = true; Q = null; const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MEESTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); render(); };
    $('#verder').focus({ preventScroll: true }); $('#score').textContent = `✓ ${R.goed} van ${R.i + 1}`;
  }
  function renderResultaat() {
    $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2><div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
      ${R.goed >= MEESTER ? '<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>' : `<div class="fb bad"><b>Nog niet gehaald.</b> Je hebt ${MEESTER} van de ${LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
      <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn" id="terug">Naar het leerpad</button><button class="btn sec" id="nog">Nog een ronde</button></div></section>`;
    const lv = R.level; $('#terug').onclick = () => { R = null; startbeeld(); render(); }; $('#nog').onclick = () => startRonde(lv);
  }

  /* ---------- vrij proberen ---------- */
  let VI = 0; const V = L.stand || {};
  function renderVrij() {
    const s = L.situaties[VI], n = L.situaties.length;
    $('#left').innerHTML = `<section class="card"><h2>Vrij proberen</h2><p>Hier zijn geen opgaven en geen score. ${L.vrijIntro}</p>
      <div class="pick"><label class="picklabel" for="vkies">Kies een proef <span>(${n} proeven)</span></label><div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorige proef">←</button><select id="vkies">${L.situaties.map((x, i) => `<option value="${i}" ${i === VI ? 'selected' : ''}>${x.n}</option>`).join('')}</select><button type="button" class="btn sec" id="vvol" aria-label="Volgende proef">→</button></div></div>
      <p>${s.intro}</p>${s.bediening ? s.bediening(V) : ''}<div class="fb info" id="vfb" aria-live="polite"></div>${legUit('Leg uit', s.legUit, 'lu-vrij-' + VI)}</section>`;
    const naar = i => { VI = (i + n) % n; renderVrij(); $('#vkies').focus({ preventScroll: true }); };
    $('#vkies').onchange = e => naar(+e.target.value); $('#vvor').onclick = () => naar(VI - 1); $('#vvol').onclick = () => naar(VI + 1);
    /* ververs(true) houdt de lopende animatie vast; ververs() begint opnieuw */
    const ververs = door => { const b = s.beeld(V), t = g.t; toon(b, [s.n, s.bij || '']); if (door) g.t = t; const m = s.meld?.(V); $('#vfb').innerHTML = m || ''; };
    s.koppel?.(V, ververs); ververs();
  }

  /* ---------- uitleg ---------- */
  let WR = 0, WI = 0, KLOK = null, SPEELT = null;
  function stopSpelen() { clearTimeout(KLOK); SPEELT = null; }
  function speel(wat) { stopSpelen(); if (wat === 'alles') WR = 0; gaStap(0, true); SPEELT = wat; renderUitleg(); plan(); }
  function plan() {
    clearTimeout(KLOK);
    KLOK = setTimeout(() => {
      if (!SPEELT || TAB !== 'uitleg') return; if (PAUZE) return plan();
      if (WI < L.reeksen[WR].stappen.length - 1) WI++; else if (SPEELT === 'alles' && WR < L.reeksen.length - 1) { WR++; WI = 0; } else { SPEELT = null; return renderUitleg(); }
      gaStap(WI, true); renderUitleg(); plan();
    }, 5000 + 45 * kaal(L.reeksen[WR].stappen[WI].p).length);
  }
  function gaStap(i, stil) { if (!stil) stopSpelen(); WI = i; const w = L.reeksen[WR].stappen[WI]; toon(w.sc, [w.t, w.bij || (w.sc.type === 'foto' ? L.fotos[w.sc.id].zie : '')]); if (!stil) renderUitleg(); }
  function renderUitleg() {
    const r = L.reeksen[WR], w = r.stappen[WI], eind = WI === r.stappen.length - 1;
    $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2><div class="wex" role="group" aria-label="Onderwerp">${L.reeksen.map((x, i) => `<button type="button" class="chipbtn" data-r="${i}" aria-pressed="${i === WR}">${x.n}</button>`).join('')}</div>
      <div class="wprog">Stap ${WI + 1} van ${r.stappen.length}<span class="wdots">${r.stappen.map((_, i) => `<button type="button" aria-label="Stap ${i + 1}" class="${i < WI ? 'done' : ''} ${i === WI ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
      <div class="wstep"><h3>${WI + 1}. ${w.t}${L.nivlabel?.(w.id) || ''}</h3><p>${w.p}</p></div>
      ${L.hulp ? UitlegHulp.html(w.id, L.hulp, { titel: w.t, laatste: eind && WR === L.reeksen.length - 1 }) : ''}
      <div class="actions"><button type="button" class="btn sec" id="wvor" ${WI ? '' : 'disabled'}>← Vorige</button><button type="button" class="btn" id="wvol">${!eind ? 'Volgende →' : WR < L.reeksen.length - 1 ? 'Volgend onderwerp →' : 'Naar Oefenen →'}</button><button type="button" class="btn sec" id="walles">${SPEELT ? '■ Stop' : '▶ Speel alles af'}</button></div>${legUit('Leg uit: wat zie je in het beeld?', r.legUit, 'lu-uitleg-' + WR)}</section>${L.naslag || ''}`;
    document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { WR = +b.dataset.r; gaStap(0); });
    document.querySelectorAll('[data-w]').forEach(b => b.onclick = () => gaStap(+b.dataset.w));
    $('#wvor').onclick = () => gaStap(WI - 1);
    $('#wvol').onclick = () => { if (!eind) gaStap(WI + 1); else if (WR < L.reeksen.length - 1) { WR++; gaStap(0); } else kiesTab('oefen'); };
    $('#walles').onclick = () => { if (SPEELT) { stopSpelen(); renderUitleg(); } else speel('alles'); };
    if (L.hulp) UitlegHulp.koppel({ gaNaar: gaNaarStap });
  }
  /* Hulpknoppen onder een stap (gedeeld/uitleghulp.js, alleen als het lab `hulp` meegeeft): naar een stap via zijn vaste ID. */
  function gaNaarStap(id) { L.reeksen.forEach((r, ri) => r.stappen.forEach((x, si) => { if (x.id === id) { WR = ri; gaStap(si); } })); }
  document.addEventListener('keydown', e => {
    if (TAB !== 'uitleg' || e.target.closest('input,select,textarea,nav')) return;
    if (e.key === 'ArrowRight' && WI < L.reeksen[WR].stappen.length - 1) gaStap(WI + 1); if (e.key === 'ArrowLeft' && WI > 0) gaStap(WI - 1);
  });

  /* ---------- fotobronnen en start ---------- */
  const lijst = $('#beeldbronnen');
  if (lijst) lijst.innerHTML = Object.values({ ...L.fotos, ...L.tekeningen }).map(f => `<li>${f.titel}: ${f.maker}, <a href="${f.licentieUrl}">${f.licentie}</a>, <a href="${f.bron}">bron</a>${f.bewerking ? ` (${f.bewerking})` : ''}</li>`).join('');
  maat();
  let t = 'vrij'; try { const u = new URLSearchParams(location.search).get('tab') || location.hash.slice(1); if (['oefen', 'uitleg'].includes(u)) t = u; } catch (e) { /* gewone start */ }
  const hervat = L.hulp ? UitlegHulp.hervat() : null;
  kiesTab(hervat ? 'uitleg' : t); if (hervat) gaNaarStap(hervat); requestAnimationFrame(lus);
}
