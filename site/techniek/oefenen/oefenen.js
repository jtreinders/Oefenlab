// Oefenen op het model — het tabblad Oefenen voor de techniek-labs.
// Gebruik: const oefen = maakOefenen({panel, lab, niveau, vernieuw}); oefen.toon(module);
// De app vraagt bij het tekenen oefen.view() op en roept oefen.decoreer(svg) aan.
import {HULP, STAPPEN, RONDE, beschikbareStappen, nieuweRonde, maakVraag, controleer, juistAntwoord,
  pasHulpAan, uitslag, esc, fmt, tijdVan, standaard, voorbeeldVoor} from './motor.js';

const HULPMODI = [['adapt', 'Past zich aan (aanbevolen)'], ['2', 'Altijd met hulp'], ['1', 'Altijd minder hulp'], ['0', 'Altijd zelfstandig']];
const NS = 'http://www.w3.org/2000/svg';

export function maakOefenen({panel, lab, niveau = () => 2, vernieuw = () => {}}) {
  const sleutel = `${lab}-oefenen`;
  let opslag = {};
  try { opslag = JSON.parse(localStorage.getItem(sleutel)) || {}; } catch { opslag = {}; }
  opslag.modules ??= {};
  opslag.hulpModus ??= 'adapt';
  opslag.hulp = Number.isInteger(opslag.hulp) ? opslag.hulp : 2;
  const bewaar = () => { try { localStorage.setItem(sleutel, JSON.stringify(opslag)); } catch {} };
  const rondes = new Map();   // per module: de lopende ronde (blijft bij wisselen van tab)
  let module = null;
  const $ = s => panel.querySelector(s);

  const huidig = () => rondes.get(module?.id);
  const hulpNu = () => opslag.hulpModus === 'adapt' ? opslag.hulp : Number(opslag.hulpModus);
  const voortgang = id => (opslag.modules[module.id] ??= {})[id] ??= {};

  function toon(m) {
    module = m;
    const r = huidig();
    if (r?.klaar) return resultaat();
    if (r?.vraag) return vraag();
    leerpad();
  }

  // ---------- leerpad ----------
  function leerpad() {
    const stappen = beschikbareStappen(module, niveau());
    const volgende = stappen.find(s => !voortgang(s.id).beheerst) ?? stappen.at(-1);
    panel.innerHTML = `<section class="card oef-card">
      <h2>Leerpad · ${esc(module.title)}</h2>
      <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      ${stappen.length ? `<ol class="path">${stappen.map((s, i) => {
        const p = voortgang(s.id), r = RONDE[s.ronde];
        return `<li class="${p.beheerst ? 'mastered' : ''} ${s === volgende ? 'next' : ''}"><span class="lvnum">${p.beheerst ? '✓' : i + 1}</span>
          <div class="lvtxt"><b>${esc(s.titel)}</b><div class="small">${esc(s.zin)}</div><div class="ex">${esc(voorbeeldVoor(module, s.id))}</div></div>
          <div class="lvact"><button type="button" class="btn ${s === volgende ? '' : 'sec'}" data-start="${s.id}">${p.beste != null ? 'Opnieuw' : 'Start'}</button>
          <span class="small">${p.beste != null ? `beste: ${p.beste} van ${r.lengte}` : 'nog niet gedaan'}</span></div></li>`;
      }).join('')}</ol>` : '<p>Voor dit onderdeel zijn nog geen oefenvragen. Gebruik Vrij proberen en Uitleg.</p>'}
      <label class="oef-hulp">Hulp <select id="oef-hulpmodus">${HULPMODI.map(([v, t]) => `<option value="${v}" ${opslag.hulpModus === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <p class="small">Een ronde heeft 6 vragen; je beheerst een stap bij 5 foutloos. <i>Alles door elkaar</i> heeft 10 vragen; daar heb je 8 foutloos nodig. Bij een fout krijg je een tweede kans. Je voortgang blijft in deze browser bewaard.</p>
    </section>`;
    panel.querySelectorAll('[data-start]').forEach(b => b.onclick = () => start(b.dataset.start));
    $('#oef-hulpmodus').onchange = e => { opslag.hulpModus = e.target.value; if (e.target.value !== 'adapt') opslag.hulp = Number(e.target.value); bewaar(); };
    vernieuw();
  }

  function start(stapId) {
    const r = nieuweRonde(module, stapId, niveau(), Math.random);
    r.opRij = 0;
    rondes.set(module.id, r);
    volgendeVraag();
  }

  function volgendeVraag() {
    const r = huidig();
    r.vraag = null;
    // Lukt een sjabloon met deze startwaarden niet, probeer dan een ander sjabloon uit dezelfde stap.
    for (let i = 0; i < r.reeks.length && !r.vraag; i++) {
      const id = r.reeks[(r.i + i) % r.reeks.length];
      r.vraag = maakVraag(module, id, hulpNu(), Math.random);
    }
    if (!r.vraag) { rondes.delete(module.id); return leerpad(); }
    Object.assign(r, {stapNr: 0, pogingen: 0, fout: false, hint: false, gekozen: [], antwoorden: [], schuif: null, onthul: false, melding: ''});
    vraag(true);
  }

  // ---------- een vraag ----------
  function vraag(focus = false) {
    const r = huidig(), v = r.vraag;
    const stap = STAPPEN.find(s => s.id === r.stap);
    const h = hulpNu();
    panel.innerHTML = `<section class="card oef-card">
      <div class="qhead"><span>${esc(stap.titel)} · vraag ${r.i + 1} van ${r.lengte}</span><span class="tag">${esc(v.tag)}</span>
        <span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= h ? 'on' : ''}"></i>`).join('')} ${HULP[h]}</span>
        <span class="grow"></span><button type="button" class="link" id="oef-stop">Stoppen</button></div>
      <div class="prompt"><div class="ask">${v.vraag}</div>${v.groot ? `<div class="big oef-groot">${esc(v.groot)}</div>` : ''}</div>
      ${v.stappen.map((s, i) => i <= r.stapNr ? stapKaart(s, i) : '').join('')}
      <div id="nextwrap" aria-live="polite">${r.onthul ? afsluiting() : ''}</div>
    </section>`;
    koppel();
    $('#oef-stop').onclick = () => { rondes.delete(module.id); leerpad(); };
    vernieuw();
    if (focus) (panel.querySelector('.oef-actief .choice:not(:disabled), .oef-actief input, .oef-actief button') ?? $('.ask'))?.focus?.();
  }

  function stapKaart(s, i) {
    const r = huidig();
    const actief = i === r.stapNr && !r.onthul;
    const klaar = i < r.stapNr || r.onthul;
    const nr = `<span class="num">${i + 1}</span>`;
    const fb = r.antwoorden[i] ?? {};
    const kanHint = s.hint && hulpNu() >= 1 && actief;
    let invoer = '';
    if (s.soort === 'keuze' || s.soort === 'punt') {
      const opties = s.soort === 'punt' ? s.punten.map(p => ({tekst: `Punt ${p.nr}`, waarde: p.nr})) : s.opties.map((o, k) => ({tekst: o.tekst, waarde: k}));
      invoer = `<div class="choices oef-keuzes">${opties.map(o => {
        const gekozen = (r.gekozen[i] ?? []).includes(o.waarde);
        const goed = s.soort === 'punt' ? o.waarde === s.doel : s.opties[o.waarde].goed;
        const cls = gekozen ? (goed ? 'ok' : 'no') : klaar && goed ? 'ok' : '';
        return `<button type="button" class="choice ${cls}" data-kies="${o.waarde}" ${!actief || gekozen ? 'disabled' : ''}>${esc(o.tekst)}</button>`;
      }).join('')}</div>`;
    } else if (s.soort === 'getal') {
      invoer = `<form class="oef-form">${s.invullen ? `<p class="oef-invullen">Vul in: <b>${esc(s.invullen)}</b></p>` : ''}
        <div class="inrow"><label class="oef-label" for="oef-getal-${i}">Antwoord</label><input id="oef-getal-${i}" inputmode="decimal" autocomplete="off" value="${esc(r.antwoorden[i]?.invoer ?? '')}" ${actief ? '' : 'disabled'}><span class="oef-eenheid">${esc(s.eenheid)}</span></div>
        ${actief ? `<div class="actions"><button class="btn">Controleer</button>${kanHint ? '<button type="button" class="btn sec oef-hintknop" aria-expanded="false">Hint</button>' : ''}</div>` : ''}</form>`;
    } else if (s.soort === 'schuif') {
      const w = r.schuif ?? s.start, m = s.meet(w);
      invoer = `<form class="oef-form"><div class="machine-field"><div class="machine-readout"><label for="oef-schuif-${i}">${esc(s.veld.name)}</label><output id="oef-schuif-uit-${i}">${fmt(w, 3)} ${esc(s.veld.unit)}</output></div>
        <input id="oef-schuif-${i}" type="range" min="${s.veld.min}" max="${s.veld.max}" step="${s.veld.step}" value="${w}" aria-valuetext="${fmt(w, 3)} ${esc(s.veld.unit)}" ${actief ? '' : 'disabled'}></div>
        <p class="oef-meter" aria-live="polite">${esc(s.meting)}: <b id="oef-meter-${i}">${fmt(m.value, s.digits)} ${esc(s.eenheid)}</b> · doel ${fmt(s.min, s.digits)} tot ${fmt(s.max, s.digits)} ${esc(s.eenheid)}</p>
        ${actief ? `<div class="actions"><button class="btn">Controleer</button>${kanHint ? '<button type="button" class="btn sec oef-hintknop" aria-expanded="false">Hint</button>' : ''}</div>` : ''}</form>`;
    }
    const hintKnop = kanHint && (s.soort === 'keuze' || s.soort === 'punt') ? '<div class="actions"><button type="button" class="btn sec oef-hintknop" aria-expanded="false">Hint</button></div>' : '';
    return `<div class="card step ${klaar ? 'done' : ''} ${actief ? 'oef-actief' : ''}" data-stap="${i}">
      <h3>${nr} ${esc(s.titel)}</h3>${actief ? `<p class="small">${esc(s.instructie ?? '')}</p>` : ''}
      ${invoer}${hintKnop}
      ${kanHint ? `<p class="hand oef-hint" hidden>${esc(s.hint)}</p>` : ''}
      <p class="fb ${fb.klasse ?? ''}" role="status">${fb.html ?? ''}</p></div>`;
  }

  function koppel() {
    const r = huidig();
    const kaart = panel.querySelector('.oef-actief');
    if (!kaart) return;
    const s = r.vraag.stappen[r.stapNr];
    kaart.querySelectorAll('[data-kies]').forEach(b => b.onclick = () => antwoord(Number(b.dataset.kies)));
    kaart.querySelector('.oef-hintknop')?.addEventListener('click', e => {
      const p = kaart.querySelector('.oef-hint'); p.hidden = !p.hidden;
      e.currentTarget.setAttribute('aria-expanded', String(!p.hidden));
      if (!p.hidden) r.hint = true;
    });
    const form = kaart.querySelector('form');
    if (form && s.soort === 'getal') form.onsubmit = e => { e.preventDefault(); antwoord(form.querySelector('input').value); };
    if (form && s.soort === 'schuif') {
      const invoer = form.querySelector('input[type=range]');
      invoer.oninput = () => {
        const w = invoer.valueAsNumber; r.schuif = w;
        const m = s.meet(w);
        form.querySelector('output').value = `${fmt(w, 3)} ${s.veld.unit}`;
        invoer.setAttribute('aria-valuetext', `${fmt(w, 3)} ${s.veld.unit}`);
        form.querySelector('.oef-meter b').textContent = `${fmt(m.value, s.digits)} ${s.eenheid}`;
        vernieuw();
      };
      form.onsubmit = e => { e.preventDefault(); antwoord(invoer.valueAsNumber); };
    }
  }

  function antwoord(waarde) {
    const r = huidig(), s = r.vraag.stappen[r.stapNr], i = r.stapNr;
    const uit = controleer(s, waarde);
    if (uit.leeg) { r.antwoorden[i] = {klasse: 'warn', html: esc(uit.tekst), invoer: waarde}; return vraag(); }
    if (s.soort === 'keuze' || s.soort === 'punt') (r.gekozen[i] ??= []).push(waarde);
    r.pogingen++;
    const invoer = s.soort === 'getal' ? waarde : undefined;
    if (uit.goed) {
      r.antwoorden[i] = {klasse: 'good', html: `<strong>Goed!</strong> ${esc(uit.tekst)}`, invoer};
      return volgendeStap();
    }
    r.fout = true;
    if (r.pogingen < 2) {
      r.antwoorden[i] = {klasse: 'bad', html: `<strong>Niet goed.</strong> ${esc(uit.tekst)} Probeer het nog een keer.`, invoer};
      return vraag(true);
    }
    r.antwoorden[i] = {klasse: 'bad', html: `<strong>Niet goed.</strong> ${esc(uit.tekst)} Het goede antwoord is <b>${esc(juistAntwoord(s))}</b>.${s.goedTekst ? ' ' + esc(s.goedTekst) : ''}`, invoer};
    if (s.soort === 'punt') (r.gekozen[i] ??= []).push(s.doel);
    volgendeStap();
  }

  function volgendeStap() {
    const r = huidig();
    r.pogingen = 0;
    if (r.stapNr < r.vraag.stappen.length - 1) { r.stapNr++; r.schuif = null; return vraag(true); }
    // Vraag klaar: hulp aanpassen en het model laten zien.
    r.onthul = true;
    r.uitslag.push({sjabloon: r.vraag.sjabloon, foutloos: !r.fout, hint: r.hint, tekst: `${r.vraag.tag} · ${r.vraag.groot || r.vraag.vraag}`});
    if (opslag.hulpModus === 'adapt') {
      const voor = opslag.hulp;
      const a = pasHulpAan(opslag.hulp, r.opRij, !r.fout);
      opslag.hulp = a.hulp; r.opRij = a.opRij;
      r.melding = a.hulp < voor ? `Goed bezig! Bij de volgende vraag krijg je minder hulp: ${HULP[a.hulp]}.`
        : a.hulp > voor ? `Bij de volgende vraag krijg je weer meer hulp: ${HULP[a.hulp]}.` : '';
      bewaar();
    }
    vraag();
    panel.querySelector('#oef-volgende')?.focus();
  }

  function afsluiting() {
    const r = huidig(), v = r.vraag;
    const laatste = r.i >= r.lengte - 1;
    return `${v.na?.tekst ? `<p class="fb info">${esc(v.na.tekst)}</p>` : ''}${r.melding ? `<p class="small"><b>${esc(r.melding)}</b></p>` : ''}
      <div class="actions"><button type="button" class="btn" id="oef-volgende">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  }
  panel.addEventListener('click', e => {
    if (e.target.id !== 'oef-volgende') return;
    const r = huidig();
    r.i++;
    if (r.i >= r.lengte) { r.klaar = true; r.vraag = null; bewaarUitslag(r); return resultaat(); }
    volgendeVraag();
  });

  function bewaarUitslag(r) {
    const u = uitslag(r), p = voortgang(r.stap);
    p.beste = Math.max(p.beste ?? 0, u.foutloos);
    if (u.beheerst) p.beheerst = true;
    bewaar();
  }

  function resultaat() {
    const r = huidig(), u = uitslag(r), stap = STAPPEN.find(s => s.id === r.stap);
    const stappen = beschikbareStappen(module, niveau());
    const volgende = stappen[stappen.findIndex(s => s.id === r.stap) + 1];
    panel.innerHTML = `<section class="card oef-card"><h2>Resultaat · ${esc(stap.titel)}</h2>
      <div class="sumgrid"><div><b>${u.foutloos}</b>foutloos</div><div><b>${u.fout}</b>met een fout</div><div><b>${u.hints}</b>hints</div></div>
      <p class="fb ${u.beheerst ? 'good' : 'info'}">${u.beheerst ? `<strong>Beheerst!</strong> Je had ${u.foutloos} van de ${r.lengte} foutloos.` : `<strong>Nog niet gehaald.</strong> Je had ${u.foutloos} van de ${r.lengte} foutloos; je hebt er ${r.beheerst} nodig. Oefen deze stap nog een keer.`}</p>
      <ul class="reslist">${r.uitslag.map(x => `<li><span class="mk">${x.foutloos ? '✓' : '✗'}</span><span>${esc(String(x.tekst).replace(/<[^>]+>/g, ''))}</span></li>`).join('')}</ul>
      <div class="actions">${u.beheerst && volgende ? `<button type="button" class="btn" id="oef-verder">Naar ${esc(volgende.titel)}</button>` : ''}
        <button type="button" class="btn ${u.beheerst && volgende ? 'sec' : ''}" id="oef-nogmaals">Nog een keer</button>
        <button type="button" class="btn sec" id="oef-pad">Naar het leerpad</button></div></section>`;
    $('#oef-verder')?.addEventListener('click', () => start(volgende.id));
    $('#oef-nogmaals').onclick = () => start(r.stap);
    $('#oef-pad').onclick = () => { rondes.delete(module.id); leerpad(); };
    vernieuw();
    $('h2').setAttribute('tabindex', '-1'); $('h2').focus();
  }

  // ---------- beeld ----------
  // Wat de app moet tekenen: parameters, afgedekte meetwaarden en eventueel genummerde punten.
  function view() {
    const r = huidig(), v = r?.vraag;
    if (!v) return null;
    const s = v.stappen[r.stapNr];
    let params = v.params, dek = v.dek ?? [];
    if (s?.soort === 'schuif' && !r.onthul) { params = {...v.params, [s.veld.id]: r.schuif ?? s.start}; if (r.stapNr > 0 || hulpNu() < 2) dek = []; }
    if (r.onthul) { params = v.na?.params ?? params; dek = []; }
    return {params: params ?? standaard(module), t: (r.onthul ? v.na?.t : undefined) ?? v.t ?? tijdVan(module), dek: new Set(dek), svg: (r.onthul ? v.na?.svg ?? v.svg : v.svg) ?? (module.draw ? undefined : module.oefenen?.beeld?.()), punten: s?.soort === 'punt' && !r.onthul ? s.punten : null,
      markeer: r.onthul ? v.na?.markeer : null, labelsUit: Boolean(v.punten) && !r.onthul};
  }

  // Vervang de labels door genummerde, klikbare punten.
  function decoreer(svg) {
    const r = huidig(), s = r?.vraag?.stappen[r.stapNr];
    svg.querySelectorAll('.machine-label').forEach(g => g.remove());
    if (!s || s.soort !== 'punt' || r.onthul) return;
    const gekozen = r.gekozen[r.stapNr] ?? [];
    svg.setAttribute('role', 'group');
    for (const p of s.punten) {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', `oef-punt${gekozen.includes(p.nr) ? ' oef-punt-fout' : ''}`);
      g.setAttribute('transform', `translate(${p.x} ${p.y})`);
      g.setAttribute('tabindex', gekozen.includes(p.nr) ? '-1' : '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Punt ${p.nr}`);
      g.innerHTML = `<circle r="15"/><text y="5" text-anchor="middle">${p.nr}</text>`;
      const kies = () => { if (!gekozen.includes(p.nr)) antwoord(p.nr); };
      g.addEventListener('click', kies);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(); } });
      svg.append(g);
    }
  }

  return {toon, view, decoreer, actief: () => Boolean(huidig()?.vraag)};
}
