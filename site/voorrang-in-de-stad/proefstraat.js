// Proefstraten (Mispellaan en Magnusstraat): een vaste route in het gewone spel, met een meter voor de snelheid van het beeld.
// De tekenstijl zelf staat in stijl.js en hoort bij het gewone spel.
const VRAAG = new URLSearchParams(location.search);
let OUD = false;
// van, naar en kijk zijn punten op de kaart van Groningen, in meters
const STRATEN = {
  mispellaan: { naam: 'Mispellaan', van: [-610, 1216], naar: [-360, 1300], kijk: [-520, 1246] },
  magnusstraat: { naam: 'Magnusstraat', van: [-4060, 1046], naar: [-3800, 1184], kijk: [-3930, 1114] },
};
const SLEUTEL = STRATEN[VRAAG.get('straat')] ? VRAAG.get('straat') : 'mispellaan', HIER = STRATEN[SLEUTEL];
const adres = (straat, oud) => { const q = new URLSearchParams(); if (straat !== 'mispellaan') q.set('straat', straat); q.set('beeld', oud ? 'oud' : 'mooi'); return 'proefstraat.html?' + q; };
const wacht = f => new Promise(k => { const t = setInterval(() => { const r = f(); if (r) { clearInterval(t); k(r); } }, 80); });

/* ---------- proefpagina ---------- */
async function begin() {
  const t = await wacht(() => window.__test?.beeld && window.__test.S.fase === 'menu' && window.__test), { net, S } = t, W = net.wegen.filter(w => w.n === HIER.naam);
  OUD = !t.mooi; S.soort = 'fiets'; S.keus = 'route'; const punt = (x, y) => W.map(w => [w, Math.min(...w.x.map((a, i) => Math.hypot(a - x, w.y[i] - y)))]).sort((a, b) => a[1] - b[1])[0][0];
  const start = punt(...HIER.van), eind = punt(...HIER.naar); let beste = null; for (const a of [0, 1]) for (const b of [0, 1]) { let q = null; try { q = net.route('fiets', start.i * 2 + a, eind.i * 2 + b, w => w.fi !== 0, false, 1500); } catch { } if (q && q.length > 2 && (!beste || q.length < beste.length)) beste = q; }
  if (beste) { S.route = { q: beste, m: beste.reduce((a, x) => a + net.wegen[x >> 1].L, 0), st: net.stappen(beste) }; S.eigen = true; } t.zet(...HIER.kijk, 0); t.scherm();
  document.getElementById('titel').textContent = 'Proefstraat ' + HIER.naam; document.title = `Proefstraat ${HIER.naam} | Oefenlab`; document.getElementById('intro').textContent = `Fiets door de ${HIER.naam}. Wissel met de knoppen hieronder van straat en van tekenstijl. Huizen, tuinen, auto's en mensen zijn een benadering, geen kopie van de echte straat.`;
  paneel(t); window.__proef = { klaar: true, route: beste };
}
function paneel(t) {
  const st = document.createElement('style'); st.textContent = '#proef{display:flex;flex-wrap:wrap;gap:6px;font-size:15px;margin:0 0 12px}#proef.rit{position:fixed;left:10px;top:122px;z-index:3;display:grid;justify-items:start;margin:0;max-width:min(330px,calc(100vw - 118px))}#proef:not(.rit) #proefmeter{display:none}#proef button,#proef a{min-height:44px;padding:8px 13px;background:#fff;color:#10233c;border-radius:8px;box-shadow:0 2px 10px #0004;font-size:15px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center}#proef a:focus-visible{outline:4px solid #ffc81f;outline-offset:2px}#proefmeter{background:#10233ce6;color:#fff;padding:7px 11px;border-radius:8px;line-height:1.3;font-variant-numeric:tabular-nums}'; document.head.append(st);
  const d = document.createElement('div'); d.id = 'proef'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Proefstraat'); const m = document.createElement('div'); m.id = 'proefmeter'; m.textContent = 'Snelheid meten…'; const a = document.createElement('a'); a.href = adres(SLEUTEL, !OUD); a.textContent = OUD ? 'Toon de nieuwe stijl' : 'Toon de oude stijl'; const k = document.createElement('button'); k.type = 'button'; const naam = () => { k.textContent = t.S.uur > 19 ? 'Maak het dag' : 'Maak het avond'; }; k.onclick = () => { t.S.uur = t.S.uur > 19 ? 13 : 20; document.getElementById('uur').value = t.S.uur; t.beeld.zetUur(t.S.uur); t.w?.zetTijd?.(t.S.dag, t.S.uur); naam(); }; naam(); const an = Object.keys(STRATEN).find(x => x !== SLEUTEL), n = document.createElement('a'); n.href = adres(an, OUD); n.textContent = 'Naar de ' + STRATEN[an].naam; d.append(m, a, k, n); const plek = () => { const f = t.S.fase, r = f !== 'menu'; d.hidden = r && f !== 'rit'; if (d.classList.contains('rit') !== r || !d.parentNode) { d.classList.toggle('rit', r); if (r) document.body.append(d); else document.getElementById('intro').after(d); naam(); } const sm = document.getElementById('meter')?.getBoundingClientRect(), top = r && sm?.height && sm.left < 60 ? `${Math.max(122, Math.round(sm.bottom) + 8)}px` : ''; if (d.style.top !== top) d.style.top = top; }; plek();
  const DPR = t.beeld.dpr; let D = [], vorig = 0, sinds = 0; const lus = nu => { requestAnimationFrame(lus); plek(); if (vorig && nu - vorig < 1000) D.push(nu - vorig); vorig = nu; if (nu - sinds < 2000 || D.length < 5) return; const g = D.reduce((x, y) => x + y) / D.length, s = D.sort((x, y) => x - y)[Math.floor(D.length * .95)], i = t.beeld.r.info.render, fps = Math.round(1000 / g); D = []; sinds = nu;
    m.textContent = `${OUD ? 'Oude' : 'Nieuwe'} stijl${t.mooi?.zuinig ? ' (zuinig)' : ''}${t.beeld.dpr < DPR - .01 ? `, scherpte ${Math.round(t.beeld.dpr / DPR * 100)} %` : ''}: ${fps} beelden per seconde, traagste ${Math.round(1000 / s)}. ${(i.triangles / 1e6).toFixed(2).replace('.', ',')} miljoen driehoeken.`; }; requestAnimationFrame(lus);
}
begin().catch(e => { console.error(e); });
