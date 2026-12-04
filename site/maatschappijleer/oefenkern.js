/* Oefenkern voor de labs van Maatschappijleer (Hoe komt een wet tot stand, Bestuurslagen).
 * Leerpad met niveaus, rondes van 6 vragen (5 foutloos = beheerst), adaptieve hulp en stappen per vraag,
 * volgens LABSTIJL.md §5. Een lab geeft niveaus en een vraaggenerator mee.
 *
 * Vraag: { tag, ask, big, extra?(html), stappen:[stap], samenvatting, beeld?(), na?() }
 * Stap:  { titel, hint, soort:'keuze', keuzes:[tekst], goed:index, fout?:[uitleg per keuze], goedTekst?, alleenMetHulp? }
 *     of { titel, hint, soort:'getal', label, check:(getal)=>({ok,uitleg}), alleenMetHulp? }
 */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const kies = a => a[Math.floor(Math.random() * a.length)];
export function getal(t) {
  t = String(t).trim().replace(/\s/g, ''); if (!t) return NaN;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}
/** Maak een keuzestap met geschudde opties. opties: [{t, ok?, fout?}] */
export function keuzestap(titel, hint, opties, extra = {}) {
  const s = schud(opties);
  return { titel, hint, soort: 'keuze', keuzes: s.map(o => o.t), goed: s.findIndex(o => o.ok), fout: s.map(o => o.fout || ''), ...extra };
}

export function maakOefenen({ app, levels, maakVraag, links, scoreEl, niveau, beeldStart, onVraagWissel }) {
  const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(app + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
  const bewaar = (k, v) => { try { localStorage.setItem(app + '-' + k, JSON.stringify(v)); } catch (e) { } };
  const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = { full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig' };
  let PROG = lees('voortgang', {}), R = null, Q = null;
  const lijst = () => levels.filter(l => !l.havo || niveau() === 'havo');
  const pkey = id => niveau() + '-' + id;
  const $ = s => links.querySelector(s);

  function render() {
    document.body.classList.toggle('vraag-actief', !!Q);
    if (scoreEl) scoreEl.hidden = !(R && !R.klaar);
    if (R && R.klaar) return resultaat();
    if (Q) return vraag();
    const L = lijst(), next = L.find(l => !PROG[pkey(l.id)]?.mastered) || L.at(-1);
    beeldStart?.();
    links.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <ol class="path">${L.map((l, n) => { const p = PROG[pkey(l.id)] || {}; return `<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
        <span class="lvnum">${p.mastered ? '✓' : n + 1}</span>
        <div class="lvtxt"><strong>${esc(l.title)}</strong><span class="small">${esc(l.desc)}</span><span class="ex">${esc(l.ex)}</span></div>
        <div class="lvact"><button type="button" class="btn ${l === next ? '' : 'sec'}" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
      <p class="small">Niveau: <b>${niveau() === 'havo' ? 'havo/vwo' : 'vmbo'}</b>. Je voortgang blijft bewaard in deze browser.</p></section>`;
    links.querySelectorAll('[data-start]').forEach(b => b.onclick = () => start(+b.dataset.start));
  }
  function start(id) { R = { level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: [], gehad: new Set() }; nieuw(); }
  function nieuw() {
    const L = levels.find(l => l.id === R.level);
    let g, n = 0;
    do { const type = L.type === 'mix' ? kies(lijst().filter(l => l.type !== 'mix').map(l => l.type)) : L.type; g = maakVraag(type, niveau()); n++; }
    while (R.gehad.has(g.samenvatting) && n < 30);
    R.gehad.add(g.samenvatting);
    g.actief = g.stappen.filter(st => !(st.alleenMetHulp && R.support === 'none'));
    Q = { ...g, stap: 0, fout: false };
    Q.beeld?.(); onVraagWissel?.(); render();
  }
  const dots = () => { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; };
  const hint = t => R.support === 'none' ? '' : R.support === 'medium' ? `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${t}</p></div>` : `<p class="hand">${t}</p>`;
  function stapHtml(st, n) {
    const klaar = Q.stap > n, nu = Q.stap === n, dis = klaar ? 'disabled' : '';
    const inv = st.soort === 'keuze'
      ? `<div class="choices">${st.keuzes.map((t, k) => `<button type="button" class="choice ${klaar && k === st.goed ? 'ok' : ''}" data-k="${k}" data-s="${n}" ${dis}>${esc(t)}</button>`).join('')}</div>`
      : `<form class="inrow" data-f="${n}"><label class="small" for="in${n}" style="width:100%">${esc(st.label)}</label><input id="in${n}" inputmode="decimal" autocomplete="off" ${dis} value="${klaar ? esc(st.gegeven ?? '') : ''}"><button class="btn" ${dis}>Controleer</button></form>`;
    return `<section class="card step ${klaar ? 'done' : ''}"><h3><span class="num">${klaar ? '✓' : n + 1}</span>${esc(st.titel)}</h3>${nu ? hint(st.hint) : ''}${inv}<div class="fb" id="fb${n}" aria-live="polite"></div>${n === Q.actief.length - 1 ? '<div id="nextwrap"></div>' : ''}</section>`;
  }
  function vraag() {
    const L = levels.find(l => l.id === R.level), n = lijst().indexOf(L) + 1;
    links.innerHTML = `<div class="qhead"><span>${n}. ${esc(L.title)} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${esc(Q.tag)}</span>${dots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
      <div class="prompt"><div class="ask">${esc(Q.ask)}</div><div class="big">${esc(Q.big)}</div>${Q.extra || ''}</div>
      ${Q.actief.slice(0, Q.stap + 1).map(stapHtml).join('')}`;
    $('#stop').onclick = () => { R = null; Q = null; render(); };
    links.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
    links.querySelectorAll('.choice:not([disabled])').forEach(b => b.onclick = () => {
      const n = +b.dataset.s, st = Q.actief[n], k = +b.dataset.k;
      if (k === st.goed) { st.uitleg = st.goedTekst || ''; goed(n); }
      else { b.classList.add('no'); b.disabled = true; Q.fout = true; const fb = $('#fb' + n); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(st.fout?.[k] || 'Kijk nog eens naar de hint.')} Probeer het nog eens.`; }
    });
    links.querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault(); const n = +f.dataset.f, st = Q.actief[n], fb = $('#fb' + n), v = getal($('#in' + n).value);
      if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in.'; return; }
      const r = st.check(v); if (!r.ok) { Q.fout = true; fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${esc(r.uitleg)}`; return; }
      st.gegeven = $('#in' + n).value; st.uitleg = r.uitleg; goed(n);
    }));
    if (Q.stap > 0 && Q.stap < Q.actief.length) { const v = Q.actief[Q.stap - 1]; if (v.uitleg) { const fb = $('#fb' + (Q.stap - 1)); fb.className = 'fb good'; fb.innerHTML = `<b>Goed!</b> ${esc(v.uitleg)}`; } }
    if (scoreEl) scoreEl.textContent = `${R.goed} van ${R.i} foutloos`;
  }
  function goed(n) {
    const st = Q.actief[n]; Q.stap = n + 1;
    if (Q.stap < Q.actief.length) { vraag(); (links.querySelector(`#in${Q.stap}`) || links.querySelector(`.choice[data-s="${Q.stap}"]`))?.focus(); return; }
    const schoon = !Q.fout; R.res.push({ ok: schoon, t: Q.samenvatting }); schoon ? R.goed++ : R.fout++;
    const melding = adapt(schoon); Q.na?.(); vraag();
    const fb = $('#fb' + n); fb.className = 'fb good'; fb.innerHTML = `<b>Goed!</b> ${esc(st.uitleg || '')}`;
    const laatste = R.i === ROUND_LEN - 1;
    $('#nextwrap').innerHTML = `${melding}<div class="actions" style="margin-top:10px"><button class="btn" id="verder" type="button">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
    $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); render(); } else nieuw(); }; $('#verder').focus();
    if (scoreEl) scoreEl.textContent = `${R.goed} van ${R.i + 1} foutloos`;
  }
  function adapt(schoon) {
    const i = SUPPORT.indexOf(R.support);
    if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
    else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
    return '';
  }
  function bewaarRonde() { const k = pkey(R.level), p = PROG[k] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[k] = p; bewaar('voortgang', PROG); }
  function resultaat() {
    if (scoreEl) scoreEl.textContent = '';
    links.innerHTML = `<section class="card"><h2>Resultaat</h2>
      <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
      ${R.goed >= MASTER ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
      <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn" id="terug" type="button">Naar het leerpad</button></div></section>`;
    $('#terug').onclick = () => { R = null; render(); };
  }
  return { render, bezig: () => !!Q, intern: () => ({ Q, R }) };
}
