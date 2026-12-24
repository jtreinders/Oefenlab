// A5 — moleculair beeld bij de waterkringloop: zes faseovergangen van water als deeltjesmodel.
// Schematisch onderwijsmodel: het laat zien WAT er met de moleculen gebeurt (los, dicht bij elkaar, op een vaste plek),
// niet hoeveel. Geen echte krachten, geen echte aantallen, geen echte tijdschaal. Deze module kent geen document:
// ze rekent alleen de toestand door, zodat ze zonder browser te testen is.

export const B = 520, H = 300;            // beeldmaat in eigen eenheden
export const OPPERVLAK = 165;             // y van het wateroppervlak (bij een vloeibare onderlaag)
const KOLOMMEN = 16, RIJEN = 5, DX = 32, DY = 24, ROOSTER_ONDER = H - 18;
const ROOSTER = DX * DY;
export const PER_MOLECUUL = 690;          // ruimte per molecuul in vloeibaar water: iets minder dan in ijs (ROOSTER = 768)
const N_VLOEIBAAR = Math.round(B * (H - OPPERVLAK) / PER_MOLECUUL);
const MAX_BOVEN = 22;                     // daarboven waait gas weg
const AFSTAND = 23;                       // dichter dan dit komen moleculen in vloeibaar water niet bij elkaar

// onder/boven: fase in de onderste en bovenste laag. richting: 'op' = van onder naar boven.
// warmSneller: gaat de overgang sneller als het warmer is?
export const PROCESSEN = Object.freeze({
  verdamping:  { onder: 'vloeibaar', boven: 'gas',       richting: 'op',   warmSneller: true },
  condensatie: { onder: 'vloeibaar', boven: 'gas',       richting: 'neer', warmSneller: false },
  smelten:     { onder: 'vast',      boven: 'vloeibaar', richting: 'op',   warmSneller: true },
  bevriezen:   { onder: 'vast',      boven: 'vloeibaar', richting: 'neer', warmSneller: false },
  sublimatie:  { onder: 'vast',      boven: 'gas',       richting: 'op',   warmSneller: true },
  rijpen:      { onder: 'vast',      boven: 'gas',       richting: 'neer', warmSneller: false }
});
export const STANDEN = 5;                 // schuif: 1 = koudst, 5 = warmst (binnen wat bij het proces past)

const factor = stand => 0.6 + 0.2 * stand;           // 0,8 … 1,6: hoe snel de moleculen bewegen
export function tempo(proces, stand) {               // overgangen per seconde
  const f = factor(stand);
  return 1.3 * (PROCESSEN[proces].warmSneller ? f : 2.4 - f);
}

function molecuul(t, fase, x, y) {
  const r = t.rng;
  return { fase, laag: 'boven', x, y, vx: 0, vy: 0, a: r() * 6.283, va: (r() - 0.5) * 2, plek: -1, doel: -1, trilfase: r() * 6.283 };
}
function snelheid(t, m, v) { const h = t.rng() * 6.283; m.vx = Math.cos(h) * v; m.vy = Math.sin(h) * v; }

export function maakToestand(proces, { stand = 3, rng = Math.random } = {}) {
  if (!PROCESSEN[proces]) throw new Error(`onbekend proces: ${proces}`);
  const p = PROCESSEN[proces];
  const t = { proces, stand: Math.max(1, Math.min(STANDEN, Math.round(stand))), rng, tijd: 0, klok: 0, overgangen: 0, rust: 0, ronde: 1, M: [], plekken: [] };
  if (p.onder === 'vast') {
    for (let rij = 0; rij < RIJEN; rij++) for (let k = 0; k < KOLOMMEN; k++)
      t.plekken.push({ rij, k, x: 20 + k * DX + (rij % 2 ? DX / 2 : 0), y: ROOSTER_ONDER - rij * DY, m: null, vrij: true });
    const gevuld = p.richting === 'op' ? RIJEN : 1;   // smelten/sublimatie: vol rooster; bevriezen/rijpen: één laag als begin
    for (const s of t.plekken) if (s.rij < gevuld) { const m = molecuul(t, 'vast', s.x, s.y); m.laag = 'onder'; m.plek = t.plekken.indexOf(s); s.m = m; s.vrij = false; t.M.push(m); }
  } else {
    for (let i = 0; i < N_VLOEIBAAR; i++) { const m = molecuul(t, 'vloeibaar', 12 + rng() * (B - 24), OPPERVLAK + 10 + rng() * (H - OPPERVLAK - 20)); m.laag = 'onder'; snelheid(t, m, 20); t.M.push(m); }
  }
  const nBoven = p.boven === 'vloeibaar' ? plaatsVoorWater(t) : p.richting === 'neer' ? 14 : 3;
  for (let i = 0; i < nBoven; i++) nieuwBoven(t, false);
  for (let i = 0; i < 60; i++) {              // begin met water dat al gelijkmatig verdeeld is
    duwUitElkaar(t);
    for (const m of t.M) if (m.fase === 'vloeibaar') {
      m.x = Math.min(B - 10, Math.max(10, m.x));
      m.y = m.laag === 'boven' ? Math.min(frontBij(t, m.x) + 3, Math.max(10, m.y)) : Math.min(H - 9, Math.max(OPPERVLAK + 9, m.y));
    }
  }
  return t;
}

// y van de bovenkant van de onderlaag: het wateroppervlak, of de hoogste bezette rij van het ijs.
// Bovenkant van het ijs op plek x. Naast een nog niet volle laag staat gewoon water (of lucht).
export function frontBij(t, x) {
  if (PROCESSEN[t.proces].onder !== 'vast') return OPPERVLAK;
  let y = H + 8; for (const s of t.plekken) if (s.m && s.m.fase === 'vast' && Math.abs(s.x - x) < DX * .62 && s.y < y) y = s.y;
  return y - 14;
}
// Zoveel vloeibare moleculen passen er boven het ijs.
export function plaatsVoorWater(t) {
  const vast = t.plekken.filter(s => s.m).length;
  return Math.max(0, Math.round((B * H - vast * ROOSTER - B * 6) / PER_MOLECUUL));
}
const ruimteBoven = t => PROCESSEN[t.proces].boven === 'vloeibaar' ? plaatsVoorWater(t) : PROCESSEN[t.proces].richting === 'neer' ? 14 : MAX_BOVEN;
export function front(t) {
  if (PROCESSEN[t.proces].onder !== 'vast') return OPPERVLAK;
  let y = H; for (const s of t.plekken) if (s.m && s.m.fase === 'vast' && s.y < y) y = s.y;
  return y === H ? H - 6 : y - 14;
}
function nieuwBoven(t, vanBoven) {
  const p = PROCESSEN[t.proces], f = factor(t.stand), grens = front(t);
  const m = molecuul(t, p.boven, 12 + t.rng() * (B - 24), vanBoven ? 10 : 12 + t.rng() * Math.max(10, grens - 30));
  snelheid(t, m, p.boven === 'gas' ? 70 * f : 20 * f);
  if (vanBoven) m.vy = Math.abs(m.vy) + 10;
  t.M.push(m); return m;
}
const boven = t => t.M.filter(m => m.laag === 'boven' && m.doel < 0);
const weg = (t, m) => { const i = t.M.indexOf(m); if (i >= 0) t.M.splice(i, 1); };

// Een plek in het ijs ligt vrij aan de buitenkant als de plekken erboven leeg zijn.
function buitenkant(t) {
  return t.plekken.filter(s => s.m && s.m.fase === 'vast' && !t.plekken.some(o => o.rij === s.rij + 1 && Math.abs(o.x - s.x) <= DX / 2 + 1 && !o.vrij));
}
// Een lege plek kan bezet worden als ze op de bodem ligt of op bezette plekken steunt.
function aangroei(t) {
  return t.plekken.filter(s => s.vrij && (s.rij === 0 || t.plekken.some(o => o.rij === s.rij - 1 && Math.abs(o.x - s.x) <= DX / 2 + 1 && o.m && o.m.fase === 'vast')));
}

function overgang(t) {
  const p = PROCESSEN[t.proces], f = factor(t.stand), r = t.rng;
  if (p.onder === 'vloeibaar' && p.richting === 'op') {                 // verdamping
    const kand = t.M.filter(m => m.laag === 'onder').sort((a, b) => a.y - b.y).slice(0, 8);
    const m = kand[Math.floor(r() * kand.length)]; if (!m) return false;
    m.fase = 'gas'; m.laag = 'boven'; m.y = OPPERVLAK - 9; snelheid(t, m, 70 * f); m.vy = -Math.abs(m.vy) - 15;
    const n = molecuul(t, 'vloeibaar', 12 + r() * (B - 24), H - 10); n.laag = 'onder'; snelheid(t, n, 20 * f); t.M.push(n);   // water stroomt toe
    const los = boven(t); if (los.length > MAX_BOVEN) weg(t, los.sort((a, b) => a.y - b.y)[0]);                              // waterdamp waait weg
  } else if (p.onder === 'vloeibaar') {                                 // condensatie
    const m = boven(t).sort((a, b) => b.y - a.y)[0]; if (!m) { nieuwBoven(t, true); return false; }
    m.fase = 'vloeibaar'; m.laag = 'onder'; m.y = OPPERVLAK + 9; snelheid(t, m, 20 * f); m.vy = Math.abs(m.vy);
    const onder = t.M.filter(x => x.laag === 'onder'); if (onder.length > N_VLOEIBAAR) weg(t, onder.sort((a, b) => b.y - a.y)[0]);
    nieuwBoven(t, true);                                                // vochtige lucht stroomt toe
  } else if (p.richting === 'op') {                                     // smelten of sublimatie
    const kand = buitenkant(t); const s = kand[Math.floor(r() * kand.length)]; if (!s) return false;
    const m = s.m; s.m = null; s.vrij = true; m.plek = -1; m.fase = p.boven; m.laag = 'boven';
    snelheid(t, m, p.boven === 'gas' ? 70 * f : 20 * f); m.vy = -Math.abs(m.vy) - (p.boven === 'gas' ? 15 : 4);
    const los = boven(t); if (los.length > ruimteBoven(t)) weg(t, los.sort((a, b) => a.y - b.y)[0]);   // waait of stroomt weg
  } else {                                                              // bevriezen of rijpen
    const alle = aangroei(t); if (!alle.length) return false;
    const laag = Math.min(...alle.map(s => s.rij)), kand = alle.filter(s => s.rij === laag);   // eerst de onderste laag vol
    const los = boven(t); if (!los.length) { nieuwBoven(t, true); return false; }
    let beste = null, bd = 1e9;
    for (const s of kand) for (const m of los) { const d = (s.x - m.x) ** 2 + (s.y - m.y) ** 2; if (d < bd) { bd = d; beste = [s, m]; } }
    const [s, m] = beste; s.vrij = false; s.m = m; m.doel = t.plekken.indexOf(s);
    if (boven(t).length < ruimteBoven(t)) nieuwBoven(t, true);
    else if (boven(t).length > ruimteBoven(t)) weg(t, boven(t).sort((a, b) => a.y - b.y)[0]);   // ijs neemt meer ruimte in dan water
  }
  t.overgangen++; return true;
}

function klaar(t) {
  const p = PROCESSEN[t.proces]; if (p.onder !== 'vast') return false;
  return p.richting === 'op' ? !t.plekken.some(s => s.m) : !t.plekken.some(s => s.vrij) && !t.M.some(m => m.doel >= 0);
}

// Vloeibaar water: moleculen raken elkaar bijna en schuiven langs elkaar. Overlappen ze, dan duwen ze elkaar weg.
function duwUitElkaar(t) {
  const M = t.M.filter(m => m.fase === 'vloeibaar' && m.doel < 0).sort((a, b) => a.x - b.x);
  for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length && M[j].x - M[i].x < AFSTAND; j++) {
    const a = M[i], b = M[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01;
    if (d >= AFSTAND) continue;
    const u = (AFSTAND - d) / d * .22; a.x -= dx * u; a.y -= dy * u; b.x += dx * u; b.y += dy * u;
  }
}

export function stap(t, dt) {
  dt = Math.min(0.05, Math.max(0, dt)); if (!dt) return t;
  const p = PROCESSEN[t.proces], f = factor(t.stand), r = t.rng;
  t.tijd += dt;
  if (klaar(t)) {                                    // even laten zien, dan opnieuw beginnen
    t.rust += dt;
    if (t.rust > 2.5) { const n = maakToestand(t.proces, { stand: t.stand, rng: t.rng }); n.overgangen = t.overgangen; n.tijd = t.tijd; n.ronde = t.ronde + 1; Object.assign(t, n); }
  } else {
    t.klok += tempo(t.proces, t.stand) * dt;
    while (t.klok >= 1) { t.klok -= 1; overgang(t); }
  }
  duwUitElkaar(t);
  for (const m of t.M) {
    m.a += m.va * dt * (m.fase === 'vast' ? 0 : f);
    if (m.doel >= 0) {                               // onderweg naar een plek in het ijs
      const s = t.plekken[m.doel], dx = s.x - m.x, dy = s.y - m.y, d = Math.hypot(dx, dy), v = 90 * dt;
      if (d <= v) { m.x = s.x; m.y = s.y; m.doel = -1; m.plek = t.plekken.indexOf(s); m.fase = 'vast'; m.laag = 'onder'; m.vx = m.vy = 0; }
      else { m.x += dx / d * v; m.y += dy / d * v; }
      continue;
    }
    if (m.fase === 'vast') { const s = t.plekken[m.plek], amp = 0.9 * f; m.x = s.x + Math.sin(t.tijd * 9 * f + m.trilfase) * amp; m.y = s.y + Math.cos(t.tijd * 7 * f + m.trilfase * 1.7) * amp; continue; }
    if (m.fase === 'vloeibaar') {                    // dicht bij elkaar, schuivend: steeds een nieuw duwtje
      const doel = 20 * f; m.vx += (r() - 0.5) * 240 * dt; m.vy += (r() - 0.5) * 240 * dt;
      const v = Math.hypot(m.vx, m.vy) || 1; if (v > doel * 1.6) { m.vx *= doel * 1.6 / v; m.vy *= doel * 1.6 / v; }
    }
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (m.x < 10) { m.x = 10; m.vx = Math.abs(m.vx); } else if (m.x > B - 10) { m.x = B - 10; m.vx = -Math.abs(m.vx); }
    const min = m.laag === 'boven' ? 10 : OPPERVLAK + 9, max = m.laag === 'boven' ? Math.min(H - 9, frontBij(t, m.x) + 3) : H - 9;
    if (m.y < min) { m.y = min; m.vy = Math.abs(m.vy); } else if (m.y > max) { m.y = max; m.vy = -Math.abs(m.vy); }
  }
  return t;
}

export function telling(t) {
  const uit = { gas: 0, vloeibaar: 0, vast: 0 };
  for (const m of t.M) uit[m.fase]++;
  return uit;
}
// Buren in het ijs, voor de streepjes tussen de moleculen (waterstofbruggen).
export function bindingen(t) {
  const uit = [], vast = t.plekken.filter(s => s.m && s.m.fase === 'vast');
  for (const a of vast) for (const b of vast) {
    if (a === b) continue;
    if ((b.rij === a.rij && b.k === a.k + 1) || (b.rij === a.rij + 1 && Math.abs(b.x - a.x) <= DX / 2 + 1)) uit.push([a.m, b.m]);
  }
  return uit;
}
