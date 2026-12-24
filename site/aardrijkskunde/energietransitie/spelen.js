import { toon, schuif, seg, koppel, nl, $ } from '../fotolab.js';
import { WEKEN, HERKOMST, reken, kosten } from './net.js';
import { WEEK } from './weken.js';
import { eeuw } from './eeuw.js';
import * as C from './koolstof.js';
const rustig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KL = { kern: '#6d28d9', zee: '#1f6f8b', land: '#5b93a8', zon: '#e0a800', batterij: '#2f7d32', buiten: '#8a8172', h2: '#0f9d8a', gas: '#b45309', kolen: '#2b2b2b' };
const NM = { kern: 'kernenergie', zee: 'wind op zee', land: 'wind op land', zon: 'zon', batterij: 'batterij', buiten: 'uit het buitenland', h2: 'waterstof', gas: 'gas', kolen: 'kolen' };

/* ==================== 1. Genoeg stroom? ==================== */
const NU = { vraag: 100, zon: 29, land: 7, zee: 5, kern: .5, batterij: 1, h2: 0, buiten: 6, vanwaar: 'kolen', gas: 13, kolen: 4, slim: 'nee' };
const ZET = {
  huis: { naam: 'Huis', c: { zon: 10, batterij: 0, pomp: 'nee', auto: 'nee', net: 'nee' }, eenheid: 'kW', deel: 'kWh' },
  stad: { naam: 'Stad', c: { zon: 200, land: 50, batterij: 100, buiten: 250 }, eenheid: 'MW', deel: 'MWh' },
  land: { naam: 'Nederland', c: { ...NU }, eenheid: 'GW', deel: 'GWh' }
};
const S = { schaal: 'land', week: 'donker', uur: 0, gezien: false };
const model = () => { const c = ZET[S.schaal].c; return S.schaal === 'huis' ? { ...c, zon: c.zon * .43, buiten: c.net === 'ja' ? 17 : 0 } : c; };
const ALLE = ['zon', 'wind', 'donker'];

function decor() { // de tekening; onderdelen worden per uur bijgewerkt
  const g = S.schaal, molen = (i, x, y, s) => `<g data-molen="${i}" transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0L-7 150H7L4 0Z" fill="#f4f6f8" stroke="#7b8794"/><g class="wiek"><path d="M0 0L-5 -20L0 -78L5 -20Z" fill="#fff" stroke="#7b8794"/><path d="M0 0L-5 -20L0 -78L5 -20Z" fill="#fff" stroke="#7b8794" transform="rotate(120)"/><path d="M0 0L-5 -20L0 -78L5 -20Z" fill="#fff" stroke="#7b8794" transform="rotate(240)"/></g><circle r="6" fill="#7b8794"/></g>`;
  const huis = (x, y, b, h, k, dak = 1) => `<rect x="${x}" y="${y - h}" width="${b}" height="${h}" fill="${k}" stroke="#5b4636"/>${dak ? `<path d="M${x - 6} ${y - h}L${x + b / 2} ${y - h - b * .45}L${x + b + 6} ${y - h}Z" fill="#8c3b2a" stroke="#5b4636"/>` : ''}${Array.from({ length: Math.max(1, Math.floor(h / 30)) }, (_, r) => Array.from({ length: Math.max(1, Math.floor(b / 26)) }, (_, q) => `<rect class="raam" x="${x + 9 + q * 26}" y="${y - h + 9 + r * 30}" width="13" height="15"/>`).join('')).join('')}`;
  const panelen = (x, y, n, s = 1) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 34 * s} ${y}l${10 * s} ${-20 * s}h${24 * s}l${-10 * s} ${20 * s}Z" fill="#1d3b63" stroke="#dbe6f2"/>`).join('');
  const midden = g === 'huis' ? `<rect x="330" y="220" width="190" height="130" fill="#d9b48f" stroke="#5b4636"/><path d="M318 220L425 134L532 220Z" fill="#8c3b2a" stroke="#5b4636"/><rect x="410" y="290" width="32" height="60" fill="#5b4636"/>${[[346, 236], [464, 236], [346, 298], [464, 298]].map(([x, y]) => `<rect class="raam" x="${x}" y="${y}" width="40" height="34" stroke="#5b4636" stroke-width="2"/>`).join('')}<g id="opdak"></g><rect x="545" y="300" width="34" height="50" rx="4" fill="#fff" stroke="#333"/><rect id="vol" x="549" width="26" fill="${KL.batterij}"/><g id="bnet"><path d="M790 350V210M770 225h40M775 245h30" stroke="#444" stroke-width="5"/><path id="draad" d="M520 260Q660 290 790 225" fill="none" stroke="${KL.buiten}" stroke-width="4"/></g><g id="autob"><path d="M190 350v-16q0-8 10-9l14-18h48l16 18q12 2 12 9v16Z" fill="#1f6f8b" stroke="#123"/><circle cx="212" cy="350" r="10"/><circle cx="268" cy="350" r="10"/></g><g id="pompb"><rect x="292" y="318" width="34" height="32" rx="3" fill="#eef2f5" stroke="#555"/><circle cx="309" cy="334" r="11" fill="none" stroke="#555" stroke-width="3"/></g>`
    : `<path d="M0 300Q130 285 210 312V420H0Z" fill="#3b7ea1"/><g id="zeemolens">${molen(0, 40, 190, .72)}${molen(1, 100, 175, .8)}${molen(2, 160, 190, .72)}</g><g id="landmolens">${molen(3, 640, 175, 1)}${molen(4, 710, 190, .92)}</g>
      <g id="bkern"><path d="M246 350Q262 300 254 262H306Q298 300 314 350Z" fill="#dfe4ea" stroke="#66707c"/><path id="stoom" d="M262 258q-14-22 8-32q4-22 28-14q20-6 18 14q18 12 0 28Z" fill="#fff"/><path d="M318 350v-34a22 22 0 0 1 44 0v34Z" fill="#c9d1da" stroke="#66707c"/></g>
      ${[[386, 60, 70], [420, 90, 40], [462, 46, 90], [512, 80, 50], [566, 52, 76]].map(([x, h, b], i) => huis(x, 350, Math.min(44, b), h, ['#d9b48f', '#c9a27a', '#b9c2cc', '#d8c3a5', '#cbb08c'][i], i % 2)).join('')}
      <g id="bgas"><rect x="764" y="312" width="58" height="38" fill="#c98b4a" stroke="#5b3a16"/><rect x="800" y="252" width="13" height="62" fill="#c98b4a" stroke="#5b3a16"/><path id="rookgas" d="M806 246q-16-10-4-24q-8-22 14-26q22-8 24 14q14 14-4 26q-12 14-30 10Z" fill="#8d8d8d"/></g>
      <g id="bkolen"><rect x="834" y="304" width="58" height="46" fill="#4a4a4a" stroke="#111"/><rect x="866" y="226" width="15" height="80" fill="#4a4a4a" stroke="#111"/><path id="rookkolen" d="M872 220q-20-12-6-30q-10-28 16-30q18-14 26 8q18 14 2 32q-12 22-38 20Z" fill="#333"/></g>
      <g id="bpanelen">${panelen(250, 398, 6, 1)}</g><rect x="490" y="372" width="30" height="42" rx="4" fill="#fff" stroke="#333"/><rect id="vol" x="494" width="22" fill="${KL.batterij}"/><g id="bnet"><path d="M600 414V360M584 368h32M588 380h24" stroke="#333" stroke-width="4"/><path id="draad" d="M600 366Q740 400 900 372" fill="none" stroke="${KL.buiten}" stroke-width="4"/></g>`;
  return `<svg class="decor" viewBox="0 0 900 420" role="img" aria-labelledby="stand"><defs><linearGradient id="lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cb7e0"/><stop offset="1" stop-color="#dff0fa"/></linearGradient></defs><rect width="900" height="420" fill="url(#lucht)"/><circle id="zon" r="30" fill="#ffd23f" stroke="#e0a800" stroke-width="3"/>
    <g id="wolk" fill="#aab4bf"><path d="M90 96q-6-34 34-36q14-34 54-20q38-14 46 20q40 4 28 36Z"/><path d="M420 84q-6-34 34-36q14-34 54-20q38-14 46 20q40 4 28 36Z"/><path d="M690 104q-6-34 34-36q14-34 54-20q38-14 46 20q40 4 28 36Z"/></g><rect id="nacht" width="900" height="420" fill="#0b1b3a"/><rect y="350" width="900" height="70" fill="#7fae66"/>${midden}<g id="uitval"><rect x="300" y="16" width="300" height="48" rx="8" fill="#b3261e"/><text x="450" y="49" text-anchor="middle" class="groot">Te weinig stroom</text></g></svg>`;
}
const GB = 560, GH = 190, GL = 8, GO = 24;
function weekgrafiek(uit, max) { // gestapelde vlakken, met de vraag als zwarte lijn
  const x = i => GL + (GB - 2 * GL) * i / 168, y = v => GH - GO - (GH - GO - 8) * Math.min(v, max) / max, laag = Array(168).fill(0); let s = '';
  for (const k of Object.keys(KL)) { if (!uit.some(u => u[k] > 0)) continue; const o = [...laag]; uit.forEach((u, i) => laag[i] += u[k]); s += `<path d="M${laag.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}L${x(i + 1).toFixed(1)} ${y(v).toFixed(1)}`).join('L')}L${o.map((v, i) => [i, v]).reverse().map(([i, v]) => `${x(i + 1).toFixed(1)} ${y(v).toFixed(1)}L${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('L')}Z" fill="${KL[k]}"/>`; }
  return `<svg viewBox="0 0 ${GB} ${GH}" aria-hidden="true"><defs><clipPath id="tot"><rect id="knip" x="0" y="0" height="${GH}" width="0"/></clipPath></defs><g clip-path="url(#tot)">${s}${uit.map((u, i) => u.tekort ? `<rect x="${x(i).toFixed(1)}" y="${y(u.vraag).toFixed(1)}" width="${(x(1) - x(0) + .3).toFixed(1)}" height="${(y(laag[i]) - y(u.vraag)).toFixed(1)}" fill="#f4b6b1"/>` : '').join('')}</g>
    <path d="M${uit.map((u, i) => `${x(i + .5).toFixed(1)} ${y(u.vraag).toFixed(1)}`).join('L')}" fill="none" stroke="#111" stroke-width="2"/><line class="as" x1="${GL}" x2="${GB - GL}" y1="${GH - GO}" y2="${GH - GO}"/>${WEKEN[S.week].dagen.map((d, i) => `<text x="${x(i * 24 + 12)}" y="${GH - 7}" text-anchor="middle">${d}</text>${i ? `<line x1="${x(i * 24)}" x2="${x(i * 24)}" y1="8" y2="${GH - GO}" stroke="#111" opacity=".12"/>` : ''}`).join('')}</svg>`;
}

export function genoeg(el) {
  let klok = null, R = null, vorige = 0; const hoek = [0, 37, 74, 111, 148]; // stand van de wieken per molen
  const stop = () => { cancelAnimationFrame(klok); klok = null; if ($('#speel')) $('#speel').textContent = S.uur >= 167 ? '▶ Opnieuw' : '▶ Speel de week'; };
  const E = () => ZET[S.schaal];
  const opties = () => { const c = E().c, s = (id, l, a, b, st) => schuif(id, l, a, b, st, c[id]);
    if (S.schaal === 'huis') return `${s('zon', 'Zonnepanelen', 0, 40, 1)}${s('batterij', 'Thuisbatterij', 0, 60, 5)}${seg('pomp', [['nee', 'nee'], ['ja', 'ja']], 'Warmtepomp', c.pomp)}${seg('auto', [['nee', 'nee'], ['ja', 'ja']], 'Elektrische auto', c.auto)}${seg('net', [['nee', 'nee'], ['ja', 'ja']], 'Aangesloten op het stroomnet', c.net)}`;
    if (S.schaal === 'stad') return `${s('zon', 'Zonnepanelen op daken', 0, 1000, 20)}${s('land', 'Windmolens', 0, 800, 5)}${s('batterij', 'Buurtbatterijen', 0, 5000, 100)}${s('buiten', 'Kabel naar het landelijke net', 0, 400, 10)}`;
    return `${s('vraag', 'Hoeveel stroom gebruiken we?', 70, 200, 10)}<h3>Hangt af van het weer</h3>${s('zon', 'Zonnepanelen', 0, 120, 1)}${s('zee', 'Wind op zee', 0, 60, 1)}${s('land', 'Wind op land', 0, 15, 1)}<h3>Kan altijd aan</h3>${s('kern', 'Kernenergie', 0, 10, .5)}${s('gas', 'Gascentrales', 0, 20, 1)}${s('kolen', 'Kolencentrales', 0, 8, 1)}<h3>Kopen in het buitenland</h3>${s('buiten', 'Kabels naar andere landen', 0, 12, 1)}${seg('vanwaar', Object.entries(HERKOMST).map(([k, h]) => [k, h[0]]), 'Die stroom komt uit', c.vanwaar)}<h3>Bewaren en schuiven</h3>${s('batterij', 'Batterijen', 0, 200, 1)}${s('h2', 'Waterstofcentrales', 0, 20, 1)}${seg('slim', [['nee', 'nee'], ['ja', 'ja']], 'Auto’s en fabrieken wachten op een rustig uur', c.slim)}`; };
  const eenheid = (id, v) => id === 'vraag' ? `${v}% van nu` : S.schaal === 'huis' ? (id === 'zon' ? `${v} panelen` : `${v} kWh`) : id === 'batterij' ? `${nl(v)} ${E().deel}` : id === 'land' && S.schaal === 'stad' ? `${nl(v / 5)} molens` : `${nl(v, 1)} ${E().eenheid}`;
  function kader() {
    stop(); S.uur = 0; S.gezien = false;
    el.innerHTML = `<p>Zorg dat er elk uur genoeg stroom is. Kies een week, voorspel en speel hem af. Het weer is echt: het is gemeten.</p>
      ${seg('schaal', Object.entries(ZET).map(([k, z]) => [k, z.naam]), 'Voor wie?', S.schaal)}${seg('week', ALLE.map(k => [k, WEKEN[k].naam]), 'Welk weer?', S.week)}
      <div class="actions"><button type="button" class="btn" id="speel">▶ Speel de week</button>${S.schaal === 'land' ? '<button type="button" class="btn sec" id="nunu">Terug naar nu</button>' : ''}</div><div class="fb info" id="zin" aria-live="polite">Wat denk je: blijft het licht aan?</div><div id="weken"></div><div id="opties">${opties()}</div>`;
    toon('', { kop: '', onder: '', grafiek: `${decor()}<p id="stand" class="stand"></p><div id="grafiekvak"></div><p class="sleutel" id="legenda"></p>` });
    koppel(S, ['schaal'], () => { kader(); $(`#proef [data-schaal="${S.schaal}"]`).focus(); }); koppel(S, ['week'], () => { stop(); S.uur = 0; nieuw(); });
    const ids = Object.keys(E().c); koppel(E().c, ids, () => { stop(); nieuw(true); });
    $('#speel').onclick = () => { if (klok) return stop(); if (S.uur >= 167) S.uur = 0; if (rustig()) { S.uur = 167; beeld(); klaar(); return stop(); } $('#speel').textContent = 'Pauzeren'; vorige = performance.now(); klok = requestAnimationFrame(tik); };
    if ($('#nunu')) $('#nunu').onclick = () => { ZET.land.c = { ...NU }; kader(); $('#nunu').focus(); };
    nieuw();
  }
  function nieuw(blijf) { // opnieuw doorrekenen na een keuze
    const c = model(); for (const id of Object.keys(E().c)) if ($('#o-' + id)) $('#o-' + id).textContent = eenheid(id, E().c[id]);
    R = reken(S.schaal, c, S.week); const max = Math.max(...R.uur.map(u => u.vraag)) * 1.45;
    $('#grafiekvak').innerHTML = weekgrafiek(R.uur, max); $('#legenda').innerHTML = `${Object.keys(KL).filter(k => R.uur.some(u => u[k] > 0)).map(k => `<span><i style="border-top:12px solid ${KL[k]}"></i>${k === 'buiten' && S.schaal !== 'land' ? 'van het stroomnet' : NM[k]}</span>`).join('')}<span><i style="border-top:3px solid #111"></i>gebruik</span><span><i style="border-top:12px solid #f4b6b1"></i>tekort</span>`;
    if (blijf && S.gezien) { S.uur = 167; klaar(); } else if (!blijf) { $('#zin').innerHTML = 'Wat denk je: blijft het licht aan?'; $('#weken').innerHTML = ''; S.gezien = false; }
    bouw(); beeld();
  }
  const zet = (id, o) => { const e = $(id); if (e) e.style.opacity = o; };
  function bouw() { const c = model(), g = S.schaal;
    if (g === 'huis') { const n = Math.min(12, Math.round(E().c.zon / 40 * 12 + (E().c.zon ? .5 : 0))); $('#opdak').innerHTML = Array.from({ length: n }, (_, i) => `<rect x="${[389, 372][Math.floor(i / 6)] + (i % 6) * [12, 18][Math.floor(i / 6)]}" y="${[170, 192][Math.floor(i / 6)]}" width="${[11, 16][Math.floor(i / 6)]}" height="17" fill="#1d3b63" stroke="#dbe6f2"/>`).join(''); zet('#autob', c.auto === 'ja' ? 1 : 0); zet('#pompb', c.pomp === 'ja' ? 1 : 0); zet('#bnet', c.net === 'ja' ? 1 : 0); return; }
    const wis = g === 'land' ? { zee: 60, land: 15 } : { zee: 1, land: 800 }; const aan = (sel, v, max) => document.querySelectorAll(sel + ' [data-molen]').forEach((m, i, a) => { m.style.opacity = v > 0 && i < Math.max(1, Math.ceil(a.length * v / max * 1.6)) ? 1 : 0; });
    aan('#zeemolens', c.zee || 0, wis.zee); aan('#landmolens', c.land || 0, wis.land); zet('#bkern', c.kern ? 1 : 0); zet('#bgas', c.gas ? 1 : 0); zet('#bkolen', c.kolen ? 1 : 0); zet('#bpanelen', c.zon ? 1 : 0); zet('#bnet', c.buiten ? 1 : 0); }
  function beeld() {
    const i = Math.min(167, Math.floor(S.uur)), u = R.uur[i], w = WEEK[S.week], uurdag = S.uur % 24, dag = Math.floor(i / 24), licht = Math.max(0, Math.sin((uurdag - (S.week === 'zon' ? 5.3 : 8.4)) / (S.week === 'zon' ? 16.7 : 8.2) * Math.PI)), op = uurdag > (S.week === 'zon' ? 5.3 : 8.4) && uurdag < (S.week === 'zon' ? 22 : 16.6);
    const zon = $('#zon'); if (!zon) return stop(); const h = op ? licht : 0, t = (uurdag - 5) / 17;
    zon.setAttribute('cx', 60 + 780 * t); zon.setAttribute('cy', 330 - (S.week === 'zon' ? 280 : 170) * h); zon.style.opacity = op ? 1 : 0; zet('#nacht', op ? Math.max(0, .5 - h) : .62);
    zet('#wolk', S.week === 'zon' ? .15 : S.week === 'wind' ? .8 : 1);
    const donker = !op || h < .35, uitval = u.tekort > 0; document.querySelectorAll('.raam').forEach(r => r.setAttribute('fill', uitval ? '#1a1a1a' : donker ? '#ffe27a' : '#cfe4f2'));
    zet('#uitval', uitval ? 1 : 0); zet('#rookgas', u.gas ? .35 + .6 * u.gas / (model().gas || 1) : 0); zet('#rookkolen', u.kolen ? .35 + .6 * u.kolen / (model().kolen || 1) : 0); zet('#stoom', .9);
    const d = $('#draad'); if (d) { d.setAttribute('stroke', u.buiten ? '#e0a800' : '#666'); d.setAttribute('stroke-width', u.buiten ? 7 : 3); }
    const vol = $('#vol'); if (vol) { const [y0, y1] = S.schaal === 'huis' ? [346, 42] : [410, 34]; vol.setAttribute('y', y0 - y1 * u.vol); vol.setAttribute('height', y1 * u.vol); }
    document.querySelectorAll('.wiek').forEach((k, n) => k.setAttribute('transform', `rotate(${hoek[n] % 360})`));
    $('#knip').setAttribute('width', S.uur >= 167 ? GB : GL + (GB - 2 * GL) * S.uur / 168);
    const f = v => nl(v, S.schaal === 'stad' ? 0 : 1); $('#stand').innerHTML = `<b>${WEKEN[S.week].dagen[dag]} ${String(Math.floor(uurdag)).padStart(2, '0')}.00 uur</b> · nodig ${f(u.vraag)} ${E().eenheid} · zon ${f(u.zon)}${S.schaal === 'huis' ? '' : ` · wind ${f(u.zee + u.land)}`}${uitval ? ` · <b>tekort ${f(u.tekort)}</b>` : ''}`;
  }
  function tik(nu) { if (!el.isConnected || !$('#zon') || !$('#speel')) { klok = null; return; } const dt = Math.max(0, Math.min(.1, (nu - vorige) / 1000)); vorige = nu; S.uur = Math.min(167, S.uur + dt * 12); { const w = WEEK[S.week], i = Math.min(167, Math.floor(S.uur)); hoek.forEach((h, n) => { hoek[n] = h + dt * 420 * (n < 3 ? w.zee[i] : w.land[i]); }); } beeld(); if (S.uur >= 167) { klaar(); return stop(); } klok = requestAnimationFrame(tik); }
  function klaar() {
    S.gezien = true; const c = model(), alle = ALLE.map(w => reken(S.schaal, c, w)), co = R.co2, land = S.schaal === 'land', D = E().deel;
    const co2 = land ? `${nl(co)} miljoen kilo CO₂` : S.schaal === 'stad' ? `${nl(co / 1000, 1)} miljoen kilo CO₂` : `${nl(co)} kilo CO₂`;
    const tip = R.uren ? (S.week === 'donker' ? (E().c.batterij > (land ? 20 : 0) ? 'Een batterij raakt na uren tot een dag leeg. Deze week duurt zeven dagen. Wat kan wél lang aan?' : 'Meer zonnepanelen helpen nu niet, want er is geen zon. Wat kan wél?') : 'Wanneer ging het mis: overdag of ’s nachts? Pas je plan aan.') : R.over > R.uur.reduce((s, u) => s + u.vraag, 0) * .1 ? `Er was ook ${nl(R.over)} ${D} over. Dat kun je bewaren of verkopen.` : 'Kan het ook met minder CO₂?';
    $('#zin').innerHTML = `<b>${R.uren ? `In ${R.uren} van de 168 uren was er te weinig stroom.` : 'Het licht bleef de hele week aan.'}</b> Uitstoot: ${co2}. ${tip}`;
    const goed = alle.every(r => !r.uren), schoon = goed && alle.every(r => r.co2 < 1), geld = land ? kosten(c, NU) : 0;
    $('#weken').innerHTML = `<h3>Je plan in alle drie de weken</h3><ul class="weeklijst">${ALLE.map((w, i) => `<li><span class="mk ${alle[i].uren ? 'no' : 'ok'}">${alle[i].uren ? '✗' : '✓'}</span>${WEKEN[w].naam}: ${alle[i].uren ? `${alle[i].uren} uur te weinig` : 'genoeg'}</li>`).join('')}</ul>
      ${land ? `<p>${geld > .5 ? `Nieuw bouwen kost ongeveer <b>${nl(geld)} miljard euro</b>.` : 'Je bouwt niets nieuws.'}</p><h3>Lukt dit ook?</h3><ul class="weeklijst">${[['Drie weken genoeg stroom', goed], ['Drie weken genoeg, zonder CO₂', schoon], ['Dat ook als we 150% stroom gebruiken', schoon && c.vraag >= 150]].map(([t, ok]) => `<li><span class="mk ${ok ? 'ok' : ''}">${ok ? '✓' : '○'}</span>${t}</li>`).join('')}</ul>` : ''}`;
  }
  kader();
}

/* ==================== 2. De koolstofkringloop ==================== */
const K = { stroom: 'nu', thuis: 100, fabriek: 100, bos: 'kap' };
// routes van de bewegende stippen in de tekening van 900 x 600
const ROUTE = {
  // fossiel: door de put omhoog, door de leiding naar de gebruiker en dan door de schoorsteen of uitlaat de lucht in
  stroom: [[290, 505], [290, 366], [233, 366], [233, 240], [300, 130]], thuis: [[290, 505], [290, 366], [379, 366], [379, 278], [390, 130]], auto: [[290, 505], [290, 366], [424, 366], [424, 346], [440, 300], [450, 130]], fabriek: [[290, 505], [290, 366], [516, 366], [516, 250], [540, 130]],
  adem: [[90, 330], [60, 240], [90, 130]], groei: [[150, 130], [165, 230], [130, 310]], zeein: [[690, 130], [720, 260], [720, 390]], zeeuit: [[800, 390], [810, 260], [780, 130]]
};
const SCHOORSTEEN = { nu: 233, kolen: 213, gas: 228.5 };
const LEIDING = 'M290 505V366M233 366H516M233 366V350M379 366V350M424 366V352M516 366V350'; // zelfde lijnen als de routes hierboven
// punt op een route bij deel t (0 tot 1), met gelijke snelheid; laatste = de stip is in de open lucht
const punt = (r, t) => { const l = r.slice(1).map((p, i) => Math.hypot(p[0] - r[i][0], p[1] - r[i][1])); let d = t * l.reduce((a, b) => a + b), i = 0; while (i < l.length - 1 && d > l[i]) d -= l[i++]; const f = Math.min(1, d / l[i]); return [r[i][0] + (r[i + 1][0] - r[i][0]) * f, r[i][1] + (r[i + 1][1] - r[i][1]) * f, i === l.length - 1 ? f : 0]; };
const vast = i => { const x = 110 + (i * .7549 % 1) * 760, y = 16 + (i * .5698 % 1) * 136; return [x, y]; };
const boom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-22" width="8" height="24" fill="#6b4a2b"/><circle cy="-40" r="22" fill="#2f7d32"/><circle cx="-14" cy="-28" r="15" fill="#37913b"/><circle cx="14" cy="-28" r="15" fill="#2a6e2d"/></g>`;
const kringdecor = () => `<svg class="decor" viewBox="0 0 900 600" role="img" aria-labelledby="stand"><rect width="900" height="170" fill="#dcecf6"/><rect y="170" width="900" height="190" fill="#eef6fa"/><path d="M0 350H610L650 400V470H0Z" fill="#8bb36f"/><path d="M640 380Q700 368 760 380T900 380V470H640Z" fill="#3b7ea1"/><path d="M0 440H640L700 470H900V600H0Z" fill="#a98d6b"/><path d="M150 500Q320 476 520 502Q560 540 500 566Q320 590 170 566Q120 536 150 500Z" fill="#221d1a"/><text x="330" y="548" text-anchor="middle" class="wit">kolen, olie en gas</text><path d="${LEIDING}" fill="none" stroke="#4a4f57" stroke-width="22" stroke-linejoin="round"/><path d="${LEIDING}" fill="none" stroke="#e9e4d8" stroke-width="15" stroke-linejoin="round"/><text x="306" y="432" class="wit">mijn of put</text>
  <text x="14" y="26" class="kop">Lucht</text><text x="14" y="430" class="kop">Planten en bodem</text><text x="886" y="430" text-anchor="end" class="wit">Zee</text><g id="lbol"></g>
  <g id="bomen"></g><g id="vuur"><path d="M60 350q-16-30 6-54q4 18 14 18q-4-30 16-46q0 26 16 38q12 18 0 44Z" fill="#e4572e"/></g>
  <g id="centrale"></g><g><path d="M345 350v-46l34-26l34 26v46Z" fill="#d9b48f" stroke="#5b4636"/><path d="M424 350v-10q0-6 8-7l9-12h30l10 12q8 1 8 7v10Z" fill="#b3261e" stroke="#400"/><circle cx="438" cy="350" r="7"/><circle cx="476" cy="350" r="7"/></g><g><path d="M505 350v-54l24 14v-14l24 14v-14l24 14v40Z" fill="#9aa5b1" stroke="#444"/><rect x="510" y="250" width="12" height="50" fill="#9aa5b1" stroke="#444"/></g><g id="stip"></g></svg>`;
const CENTRALE = {
  nu: '<rect x="190" y="306" width="60" height="44" fill="#6b6b6b" stroke="#111"/><rect x="226" y="244" width="14" height="64" fill="#6b6b6b" stroke="#111"/><path d="M286 350L289 262H293L296 350Z" fill="#fff" stroke="#777"/><path d="M291 262L286 222L294 246L322 280L292 266L262 286Z" fill="#fff" stroke="#777"/>',
  kolen: '<rect x="185" y="300" width="80" height="50" fill="#3a3a3a" stroke="#000"/><rect x="205" y="226" width="16" height="76" fill="#3a3a3a" stroke="#000"/><rect x="235" y="226" width="16" height="76" fill="#3a3a3a" stroke="#000"/>',
  gas: '<rect x="190" y="306" width="70" height="44" fill="#c98b4a" stroke="#5b3a16"/><rect x="222" y="246" width="13" height="62" fill="#c98b4a" stroke="#5b3a16"/>',
  kern: '<path d="M186 350Q202 296 194 252H246Q238 296 254 350Z" fill="#dfe4ea" stroke="#66707c"/><path d="M258 350v-32a22 22 0 0 1 44 0v32Z" fill="#c9d1da" stroke="#66707c"/>',
  groen: '<path d="M206 350L209 236H213L216 350Z" fill="#fff" stroke="#777"/><path d="M211 236L206 190L215 220L250 258L212 240L178 266Z" fill="#fff" stroke="#777"/><path d="M240 350l14-28h54l-14 28Z" fill="#1d3b63" stroke="#dbe6f2"/>'
};
export function kringloop(el) {
  let s = C.begin(), F = C.stap(C.begin(), K), rij = [[2025, 425]], klok = null, vorige = 0, tel = 0, stippen = [], start = C.lucht(s);
  const stop = () => { cancelAnimationFrame(klok); klok = null; if ($('#speel')) $('#speel').textContent = s.jaar >= 2125 ? '▶ Opnieuw' : '▶ Laat de tijd lopen'; };
  el.innerHTML = `<p>Volg de koolstof. Grijze stippen gaan rond. Zwarte stippen komen uit de grond. Laat de tijd lopen en verander dan één ding.</p>
    <div class="actions"><button type="button" class="btn" id="speel">▶ Laat de tijd lopen</button><button type="button" class="btn sec" id="tien">10 jaar verder</button><button type="button" class="btn sec" id="weer">Terug naar 2025</button><button type="button" class="btn sec" id="mijneeuw" aria-expanded="false">Jouw eeuw</button></div><div id="eeuw" hidden></div>
    <div class="fb info" id="zin" aria-live="polite"></div>
    <label class="keuze" for="k-stroom"><span class="small">Stroom maken (de hele wereld)</span><select id="k-stroom">${Object.entries(C.STROOM).map(([k, v]) => `<option value="${k}" ${K.stroom === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
    ${schuif('thuis', 'Benzine, diesel en gas: vervoer en huizen', 0, 150, 10, K.thuis)}${schuif('fabriek', 'Kolen, olie en gas in fabrieken', 0, 150, 10, K.fabriek)}${seg('bos', [['kap', 'kappen, zoals nu'], ['stop', 'niet meer kappen'], ['plant', 'veel bomen planten']], 'Bos', K.bos)}
    <div class="actions"><button type="button" class="btn sec" id="brand">Het nieuwe bos brandt af</button></div>`;
  toon('', { kop: '', onder: '', grafiek: `${kringdecor()}<p class="sleutel"><span><i class="stip" style="background:#8d99a6"></i>koolstof die rondgaat</span><span><i class="stip" style="background:#1a1a1a"></i>nieuwe koolstof uit de grond</span></p><p id="stand" class="stand"></p><div id="lijnvak"></div><div id="balans"></div>` });
  if (!$('#stip')) return;
  const G = x => nl(Math.round(x));
  function teken() {
    const extra = Math.round((C.lucht(s) - 591) / 10); // 1 stip = 10 GtC; 591 GtC was er vóór 1750
    $('#lbol').innerHTML = Array.from({ length: 59 + Math.max(0, extra) }, (_, i) => { const [x, y] = vast(i); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5.5" fill="${i < 59 ? '#8d99a6' : '#1a1a1a'}"/>`; }).join('');
    const n = 6 + Math.round(s.bos / 10); $('#bomen').innerHTML = Array.from({ length: n }, (_, i) => boom(28 + (i * 47) % 145, 352 + (i % 3) * 22, i < 6 ? 1 : .8)).join('');
    $('#vuur').style.opacity = s.brand > 0 ? 1 : 0; $('#centrale').innerHTML = CENTRALE[K.stroom]; $('#brand').disabled = s.bos < 5 || s.brand > 0;
    $('#o-thuis').textContent = K.thuis === 100 ? 'zoals nu' : `${K.thuis}% van nu`; $('#o-fabriek').textContent = K.fabriek === 100 ? 'zoals nu' : `${K.fabriek}% van nu`;
    $('#stand').innerHTML = `<b>${s.jaar}</b> · CO₂ in de lucht: <b>${nl(C.ppm(s))} ppm</b>`;
    const x = j => 44 + 500 * (j - 2025) / 100, y = v => 128 - 116 * (v - 250) / 600; $('#lijnvak').innerHTML = `<svg viewBox="0 0 560 150" role="img" aria-label="Grafiek van CO₂ in de lucht. In ${s.jaar}: ${G(C.ppm(s))} ppm."><line class="as" x1="44" x2="548" y1="128" y2="128"/><line class="as" x1="44" x2="44" y1="8" y2="128"/>${[400, 600, 800].map(v => `<text x="38" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${[2025, 2075, 2125].map(j => `<text x="${x(j)}" y="145" text-anchor="${j === 2125 ? 'end' : 'middle'}">${j}</text>`).join('')}<line x1="44" x2="548" y1="${y(280)}" y2="${y(280)}" stroke="#2f7d32" stroke-dasharray="6 5" stroke-width="2"/><text x="52" y="${y(280) - 5}">280 ppm: vóór de fabrieken</text><path class="lijn" d="M${rij.map(([j, v]) => `${x(j).toFixed(1)} ${y(v).toFixed(1)}`).join('L')}"/></svg>`;
    const p = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${G(Math.abs(v))}`; $('#balans').innerHTML = `<h3>Verandering sinds 2025, in miljard ton koolstof</h3><div class="vakjes"><span>uit de grond<b>${p(-s.fossiel)}</b></span><span>lucht<b>${p(C.lucht(s) - start)}</b></span><span>planten en bodem<b>${p(s.land)}</b></span><span>zee<b>${p(s.zee)}</b></span></div><p class="small">Lucht, planten en zee samen: ${p(s.fossiel)}. Precies wat er uit de grond kwam.</p>`;
  }
  function zin() {
    const d = F.fos, fossiel = d > .05; let t;
    if (s.brand > 0 || F.brand) t = '<b>Het bos brandt.</b> De koolstof uit de bomen gaat terug naar de lucht. Er komt geen koolstof bij in de kringloop, maar in de lucht wel.';
    else if (!fossiel) t = '<b>Er komt niets meer bij uit de grond.</b> De koolstof gaat alleen nog rond. De zee en planten nemen langzaam een deel van de extra CO₂ op. Terug naar 280 ppm duurt nog heel lang.';
    else if (K.bos === 'plant') t = s.bos > 70 ? '<b>Het nieuwe bos is bijna volgroeid.</b> Het neemt nog weinig extra koolstof op. Uit de grond komt er elk jaar wel bij.' : '<b>Jonge bomen leggen koolstof vast.</b> Dat helpt zolang het bos groeit en blijft staan. Uit de grond komt er intussen steeds meer bij.';
    else t = `<b>Er komt elk jaar ${nl(d, 1)} miljard ton koolstof bij uit de grond.</b> ${{ nu: 'Ongeveer een derde daarvan komt van stroom maken.', kolen: 'Kolen geven per kilowattuur ruim twee keer zoveel CO₂ als gas.', gas: 'Gas geeft minder CO₂ dan kolen, maar het blijft nieuwe koolstof.', kern: 'Kerncentrales halen geen koolstof uit de grond. Auto’s, huizen en fabrieken doen dat nog wel.', groen: 'Zon en wind halen geen koolstof uit de grond. Auto’s, huizen en fabrieken doen dat nog wel.' }[K.stroom]}`;
    if ($('#zin').innerHTML !== t) { $('#zin').innerHTML = t; }
  }
  const jaar = () => { F = C.stap(s, K); rij.push([s.jaar, C.ppm(s)]); };
  const FOS = { stroom: 1, thuis: 1, fabriek: 1 };
  function beweeg(dt) { // stippen langs hun route; hoeveel er zijn, hangt af van de stroom
    const kans = { stroom: F.stroom, thuis: F.thuis, fabriek: F.fabriek, adem: 4 + (F.bos < 0 ? 1.3 : 0) + F.brand * .4, groei: 4 + F.land * .5 + Math.max(0, F.bos), zeein: 3.5 + F.zee * .5, zeeuit: 3.5 };
    for (const k in kans) if (Math.random() < kans[k] * dt * .75 && stippen.length < 110) stippen.push({ k, t: 0, dx: Math.random() * 26 - 13, zwart: k in FOS, r: k === 'thuis' && Math.random() < .5 ? 'auto' : k });
    stippen = stippen.filter(p => (p.t += dt * (p.zwart ? .3 : .38)) < 1);
    $('#stip').innerHTML = stippen.map(p => { let route = ROUTE[p.r]; if (p.r === 'stroom') { const s0 = SCHOORSTEEN[K.stroom] || 233; route = route.map(([a, b], i) => i === 3 ? [s0, b] : [a, b]); } const [x, y, vrij] = punt(route, p.t); return `<circle cx="${(x + p.dx * (p.zwart ? vrij : 1)).toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${p.zwart ? '#1a1a1a' : '#8d99a6'}" stroke="#fff" stroke-width="1.5"/>`; }).join('');
  }
  function tik(nu) { if (!el.isConnected || !$('#stip') || !$('#tien')) { klok = null; return; } const dt = Math.max(0, Math.min(.1, (nu - vorige) / 1000)); vorige = nu; beweeg(dt); tel += dt * 3; if (tel >= 1) { tel = 0; jaar(); zin(); teken(); } if (s.jaar >= 2125) return stop(); klok = requestAnimationFrame(tik); }
  const terug = () => { s = C.begin(); rij = [[2025, 425]]; stippen = []; F = C.stap(C.begin(), K); $('#stip').innerHTML = ''; };
  let hertekenEeuw = null;
  const na = () => { F = C.stap({ ...s, vak: [...s.vak] }, K); zin(); teken(); hertekenEeuw?.(); };
  koppel(K, ['stroom', 'thuis', 'fabriek', 'bos'], na);
  $('#speel').onclick = () => { if (klok) return stop(); if (s.jaar >= 2125) { terug(); na(); } $('#speel').textContent = 'Pauzeren'; vorige = performance.now(); klok = requestAnimationFrame(tik); };
  $('#tien').onclick = () => { for (let i = 0; i < 10 && s.jaar < 2125; i++) jaar(); zin(); teken(); if (!klok) stop(); };
  $('#weer').onclick = () => { stop(); terug(); na(); stop(); };
  $('#mijneeuw').onclick = e => { const v = $('#eeuw'); v.hidden = !v.hidden; e.currentTarget.setAttribute('aria-expanded', !v.hidden); if (!v.hidden && !hertekenEeuw) hertekenEeuw = eeuw(v, K, rustig()); };
  $('#brand').onclick = () => { s.brand = s.bos / 5; if (K.bos === 'plant') { K.bos = 'stop'; document.querySelectorAll('#proef [data-bos]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bos === 'stop'))); } na(); };
  na(); if (!rustig()) for (let i = 0; i < 30; i++) beweeg(.1); // meteen een paar stippen, zodat je de routes ziet
}
export const kringbeeld = () => kringdecor().replace('<g id="centrale"></g>', `<g>${CENTRALE.nu}</g>`).replace('<g id="lbol"></g>', Array.from({ length: 90 }, (_, i) => { const [x, y] = vast(i); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5.5" fill="${i < 59 ? '#8d99a6' : '#1a1a1a'}"/>`; }).join('')).replace('<g id="bomen"></g>', [0, 1, 2, 3, 4, 5].map(i => boom(28 + (i * 47) % 145, 352 + (i % 3) * 22, 1)).join('')).replace('<g id="vuur">', '<g style="opacity:0">').replace('<g id="stip"></g>', Object.entries(ROUTE).flatMap(([k, r]) => [.15, .45, .75].map(t => { const [x, y] = punt(r, t); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="${['stroom', 'thuis', 'fabriek'].includes(k) ? '#1a1a1a' : '#8d99a6'}" stroke="#fff" stroke-width="1.5"/>`; })).join('')).replace('aria-labelledby="stand"', 'aria-label="Koolstof gaat rond tussen lucht, planten en zee. Uit kolen, olie en gas komt er zwarte koolstof bij."');
export function weekbeeld() { const w = S.week; S.week = 'donker'; const r = reken('land', NU, 'donker'), t = weekgrafiek(r.uur, 27).replace('width="0"', `width="${GB}"`).replaceAll('id="tot"', 'id="totu"').replace('url(#tot)', 'url(#totu)').replace('aria-hidden="true"', 'role="img" aria-label="Stroom in Nederland in een donkere, windstille week. Bijna alles komt uit gas, kolen en het buitenland."'); S.week = w; return `${t}<p class="sleutel">${['kern', 'zee', 'land', 'zon', 'batterij', 'buiten', 'gas', 'kolen'].map(k => `<span><i style="border-top:12px solid ${KL[k]}"></i>${NM[k]}</span>`).join('')}</p>`; }
