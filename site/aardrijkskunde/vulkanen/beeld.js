// Bewegende tekeningen bij Vulkanen. Wat je ziet volgt uit model.js; afmetingen en tempo zijn schematisch.
import { INKT, WATER, DIEP, lijnpad, opLijn, lengte, stip, toeval, tekst } from '../beweging.js';
import { klem, uitbarsting, hoogte, smeltT, mantelT, GEVAAR } from './model.js';
const LUCHT = '#dcebf5', ROTS = '#9a8f86', KORST = '#b9a58a', MANTEL = '#d98f5c', GLOED = '#e8552b', GEEL = '#ffb52e', AS = '#6f6a68';
const mix = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - f) + parseInt(b.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
const magmaKleur = v => mix('#ffb52e', '#c8452b', klem((v - 1.3) / 6)); // dun en heet is geler, taai en koeler is donkerder
const bol = (x, y, r, k, o = 1, rand = 1.4) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(.1, r).toFixed(1)}" fill="${k}" stroke="${INKT}" stroke-width="${rand}" opacity="${o.toFixed(2)}"/>`;

/* ---------- 1. de uitbarsting ---------- */
const cyclus = t => { const c = (t / 11) % 1; return { druk: c < .5 ? c / .5 : c < .56 ? 1 : klem(1 - (c - .56) / .2), knal: c >= .56 && c < .97 ? (c - .56) / .41 : -1 }; };
function loep(r, t, kn) { // wat doen de gasbellen in het magma?
  const cx = 770, cy = 292, R = 108, taai = r.v > 3.4, n = Math.round(6 + r.gas * 5); let s = `<clipPath id="vloep"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R}" fill="${magmaKleur(r.v)}"/><g clip-path="url(#vloep)">`;
  const stuk = r.explosief && kn.knal >= 0 && kn.knal < .75;
  if (stuk) { s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f1e7dc"/>`; for (let i = 0; i < 46; i++) { const u = (t * 1.5 + toeval(i, 1)) % 1, x = cx - R + toeval(i, 2) * 2 * R, y = cy + R - u * 2.3 * R, q = 5 + toeval(i, 3) * 9; s += `<path d="M${(x - q).toFixed(1)} ${y.toFixed(1)}l${q} ${-q * .9}l${q * .9} ${q * .5}l${-q * .5} ${q}Z" fill="${magmaKleur(r.v)}" stroke="${INKT}" stroke-width="1.3"/>`; } }
  else for (let i = 0; i < n; i++) { const x = cx - R * .85 + toeval(i, 4) * R * 1.7;
    if (taai) { const q = 5 + (r.explosief ? kn.druk : .35) * (9 + toeval(i, 5) * 11), y = cy - R * .85 + toeval(i, 6) * R * 1.7 - (t * 2) % 6; s += bol(x, y, q, '#fff', .9); }
    else { const u = (t * (.28 + toeval(i, 7) * .2) + toeval(i, 6)) % 1; s += bol(x + Math.sin(t * 2 + i) * 4, cy + R * 1.1 - u * R * 2.2, 4 + u * 11, '#fff', .9); } }
  return s + `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INKT}" stroke-width="5"/>` + tekst(cx, 424, stuk ? 'magma breekt in stukken' : taai ? 'bellen zitten vast' : 'bellen ontsnappen', { a: 'middle', m: 21 });
}
export function berg(si, gas, t) {
  const r = { ...uitbarsting(si, gas), gas }, kn = cyclus(t), kl = magmaKleur(r.v), schild = r.v < 3.4, X = 330, top = schild ? 206 : 120, half = schild ? 330 : 215, voet = 262;
  const flank = k => [[X + k * 14, top + 4], [X + k * half * .3, top + (voet - top) * (schild ? .28 : .46)], [X + k * half * .65, top + (voet - top) * (schild ? .65 : .8)], [X + k * half, voet]];
  let s = `<rect width="900" height="440" fill="${LUCHT}"/><path d="M0 ${voet}H900V440H0Z" fill="${KORST}"/>`;
  const p = flank(1), q = flank(-1); let hap = '';
  if (r.explosief && kn.knal >= 0) { // aswolk: stijgt op, spreidt uit; gloedwolk rolt langs de helling
    const k = kn.knal, hg = klem(k / .35); for (let i = 0; i < 60; i++) { const u = toeval(i, 1), h = u * hg, br = 16 + h * 46 + (h > .72 ? (h - .72) * 420 : 0), y = top - h * (top + 10), op = klem((1 - k) * 3); hap += bol(X + (toeval(i, 2) - .5) * 2 * br + Math.sin(t * 2 + i) * 3, y + 10, 13 + h * 26, i % 3 ? AS : '#8d8783', op, 1); }
    for (const l of [p, q]) for (let i = 0; i < 9; i++) { const d = klem(k / .45) * lengte(l) - i * 15; if (d < 0) continue; const [x, y] = opLijn(l, d); hap += bol(x, y - 13 - toeval(i, 5) * 12, 17 + toeval(i, 6) * 9, i % 2 ? '#8d8783' : '#a49c95', klem((1 - k) * 3), 1); } }
  s += hap + `<path d="${lijnpad([...q].reverse())}L${X - 14} ${top + 4}L${X + 14} ${top + 4}${lijnpad(p).replace('M', 'L')}Z" fill="${ROTS}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  if (!schild) for (let i = 1; i < 5; i++) { const f = i / 5; s += [p, q].map(l => { const z = l.map(([x, y]) => [X + (x - X) * f, voet - (voet - y) * f + 2]); return `<path d="${lijnpad(z)}" fill="none" stroke="${i % 2 ? '#6b4a3a' : '#c9beb3'}" stroke-width="6"/>`; }).join(''); }
  // magmakamer en kraterpijp
  s += `<path d="M${X - 10} ${top}V340H${X + 10}V${top}Z" fill="${kl}" stroke="${INKT}" stroke-width="2.4"/><path d="M${X - 130} 372Q${X - 120} 322 ${X} 322Q${X + 120} 322 ${X + 130} 372Q${X + 110} 416 ${X} 416Q${X - 110} 416 ${X - 130} 372Z" fill="${kl}" stroke="${INKT}" stroke-width="3"/><path d="M${X - 9} 312H${X + 9}V336H${X - 9}Z" fill="${kl}"/>`;
  const prop = r.explosief && kn.knal < 0; if (prop) s += `<path d="M${X - 12} ${top - 2}H${X + 12}V${top + 32}H${X - 12}Z" fill="#54453f" stroke="${INKT}" stroke-width="2"/>`;
  const nb = Math.round(4 + gas * 4); for (let i = 0; i < nb; i++) { const taai = r.v > 3.4; if (taai && r.explosief && kn.knal < 0) { const y = 392 - toeval(i, 3) * 52, x = X - 95 + toeval(i, 2) * 190; s += bol(x, y, 3 + kn.druk * 6, '#fff', .9); }
    else { const u = (t * (r.explosief ? .9 : taai ? .05 : .22) + toeval(i, 3)) % 1, l = [[X - 90 + toeval(i, 2) * 180, 398], [X, 330], [X, top]], [x, y] = opLijn(l, u * lengte(l)); s += bol(x, y, 2.5 + u * 5, '#fff', .9); } }
  // lava langs dezelfde lijn als de helling
  const lava = (l, ver, br) => { const L = lengte(l) * ver, z = []; for (let d = 0; d <= L; d += 8) z.push(opLijn(l, d)); s += `<path d="${lijnpad(z)}" fill="none" stroke="${INKT}" stroke-width="${br + 4}" stroke-linecap="round"/><path d="${lijnpad(z)}" fill="none" stroke="${GLOED}" stroke-width="${br}" stroke-linecap="round"/>`; const n = Math.round(L / 34); for (let i = 0; i < n; i++) { const [x, y] = opLijn(l, (i * L / n + t * (schild ? 46 : 7)) % L); s += stip(x, y, 3.4, GEEL); } };
  if (r.type === 'rustig' || r.type === 'fontein') { lava(p, .97, 11); lava(q, .8, 11); }
  if (r.type === 'dik') { lava(p, .5, 24); lava(q, .32, 24); }
  if (r.type === 'dom') { const g = .5 + ((t / 20) % 1) * .5; s += `<path d="M${X - 46 * g} ${top + 14}Q${X - 50 * g} ${top - 44 * g} ${X} ${top - 50 * g}Q${X + 50 * g} ${top - 44 * g} ${X + 46 * g} ${top + 14}Z" fill="${kl}" stroke="${INKT}" stroke-width="3"/>`; }
  if (r.type === 'fontein' || r.type === 'rustig') { const h = r.type === 'fontein' ? 130 : 26; for (let i = 0; i < (r.type === 'fontein' ? 34 : 10); i++) { const u = (t * .8 + toeval(i, 8)) % 1, a = (toeval(i, 9) - .5) * 1.5; s += bol(X + a * h * u, top - h * (4 * u * (1 - u)) * (.6 + toeval(i, 4) * .4), 4.5, i % 2 ? GLOED : GEEL, 1, .8); } }
  if (r.explosief) { const d = kn.druk; s += `<rect x="24" y="284" width="26" height="110" rx="6" fill="#fff" stroke="${INKT}" stroke-width="3"/><rect x="28" y="${(390 - d * 102).toFixed(1)}" width="18" height="${(d * 102).toFixed(1)}" fill="#b3261e"/>` + tekst(60, 314, 'druk', { m: 21 }); }
  return s + tekst(X - 142, 424, 'magmakamer', { m: 20, a: 'end' }) + loep(r, t, kn);
}

/* ---------- 2. een vulkaan opbouwen ---------- */
const profiel = (X, voet, hw, h, hol) => { const z = []; for (let i = -20; i <= 20; i++) { const u = Math.abs(i) / 20, y = hol ? Math.pow(1 - u, 1.45) : 1 - u * u * .35 - u * .65; z.push([X + i / 20 * hw, voet - h * y]); } return z; };
export const MATEN = (soort, n) => soort === 'dun' ? { hw: 90 + n * 27, h: (90 + n * 27) * .125 } : { hw: 46 + n * 21, h: (46 + n * 21) * .72 };
export function opbouw(soort, n, nieuw, t) { // nieuw = tijd sinds de laatste uitbarsting (s)
  const X = 450, voet = 330, dun = soort === 'dun'; let s = `<rect width="900" height="430" fill="${LUCHT}"/><path d="M0 ${voet}H900V430H0Z" fill="${KORST}" stroke="${INKT}" stroke-width="2"/>`;
  for (let i = n; i >= 1; i--) { const { hw, h } = MATEN(soort, i), f = i === n ? klem(nieuw / 2.4) : 1, v = MATEN(soort, i - 1), a = i === n ? { hw: v.hw + (hw - v.hw) * f, h: v.h + (h - v.h) * f } : { hw, h }, as = !dun && i % 2 === 0; s += `<path d="${lijnpad(profiel(X, voet, a.hw, a.h, !dun))}Z" fill="${dun ? (i % 2 ? '#5b5552' : '#77706c') : as ? '#cfc6bb' : '#7a4a3a'}" stroke="${INKT}" stroke-width="1.8"/>`; }
  const M = MATEN(soort, Math.max(n, .01)), top = voet - M.h, as = !dun && n % 2 === 0;
  if (n && nieuw < 3.4) { const l = profiel(X, voet, M.hw, M.h, !dun), rr = l.slice(20), ll = l.slice(0, 21).reverse();
    if (as) for (let i = 0; i < 40; i++) { const u = klem(nieuw / 1.2 - toeval(i, 1) * .5), a = (toeval(i, 2) - .5) * 2, val = klem(nieuw - 1.4) * 1.1; s += bol(X + a * (30 + u * 150), top - u * (top - 30) * (.5 + toeval(i, 3) * .5) * (1 - val) + val * M.h * .3, 8 + u * 12, i % 2 ? AS : '#948d88', klem((3.4 - nieuw) * 1.2), .8); }
    else for (const z of [rr, ll]) { const L = lengte(z) * klem(nieuw / 2.2) * (dun ? 1 : .55), k = []; for (let d = 0; d <= L; d += 9) k.push(opLijn(z, d)); if (k.length > 1) s += `<path d="${lijnpad(k)}" fill="none" stroke="${GLOED}" stroke-width="${dun ? 8 : 16}" stroke-linecap="round"/>`; } }
  s += `<path d="M${X - 5} ${top + 3}V${voet + 98}H${X + 5}V${top + 3}Z" fill="${dun ? GEEL : '#c8452b'}" stroke="${INKT}" stroke-width="1.5"/>`;
  return s + tekst(20, 34, n ? `${n} ${n === 1 ? 'uitbarsting' : 'uitbarstingen'}` : 'nog geen vulkaan', { m: 24 }) + (n ? tekst(20, 66, `helling ongeveer ${dun ? '5' : '30'} graden`, { m: 21 }) : '');
}
export const schaal = () => { const k = 900 / 112, rij = (y, naam, km, h, hol) => `<path d="${lijnpad(profiel(450, y, km / 2 * k, h * k, hol))}Z" fill="${hol ? '#9a6a55' : '#6b6562'}" stroke="${INKT}" stroke-width="2"/>` + tekst(12, y - 44, naam, { m: 22 }); // hoogte en breedte op dezelfde schaal
  return `<svg viewBox="0 0 900 200" role="img" aria-label="Mauna Loa en Fuji op dezelfde schaal. Mauna Loa is veel breder.">${rij(80, 'Mauna Loa: 4,2 km hoog', 100, 4.17, false)}${rij(170, 'Fuji: 3,8 km hoog', 38, 3.78, true)}<path d="M${900 - 20 * k - 14} 190H886M${900 - 20 * k - 14} 183v14M886 183v14" stroke="${INKT}" stroke-width="3"/>${tekst(886 - 10 * k, 180, '20 km', { a: 'middle', m: 19 })}</svg>`; };

/* ---------- 3. een caldera ---------- f loopt van 0 tot 1 */
export function caldera(f, t) {
  const X = 450, voet = 250, top = 74, uit = klem((f - .16) / .28), leeg = uit, zak = klem((f - .42) / .2), meer = klem((f - .66) / .14), kegel = klem((f - .84) / .16), D = 92 * zak;
  const flank = k => [[X + k * 104, 136], [X + k * 170, 180], [X + k * 250, 218], [X + k * 350, voet]]; let s = `<rect width="900" height="440" fill="${LUCHT}"/><path d="M0 ${voet}H900V440H0Z" fill="${KORST}"/>`;
  if (uit > 0 && f < .62) for (let i = 0; i < 80; i++) { const h = toeval(i, 1) * klem(uit * 2.4), y = 130 - h * 135, br = 40 + h * 60 + (h > .6 ? (h - .6) * 560 : 0); s += bol(X + (toeval(i, 2) - .5) * 2 * br + Math.sin(t * 2 + i) * 4, y, 16 + h * 24, i % 3 ? AS : '#8d8783', klem((.62 - f) * 7), 1); }
  // magmakamer: het magma zakt, er ontstaat lege ruimte onder het dak
  s += `<path id="kamer" d="M${X - 150} 372Q${X - 140} 318 ${X} 318Q${X + 140} 318 ${X + 150} 372Q${X + 120} 426 ${X} 426Q${X - 120} 426 ${X - 150} 372Z" fill="#3a3432" stroke="${INKT}" stroke-width="3"/><clipPath id="kk"><path d="M${X - 150} 372Q${X - 140} 318 ${X} 318Q${X + 140} 318 ${X + 150} 372Q${X + 120} 426 ${X} 426Q${X - 120} 426 ${X - 150} 372Z"/></clipPath><rect x="${X - 160}" y="${318 + leeg * 74 - kegel * 34}" width="320" height="120" fill="#c8452b" clip-path="url(#kk)"/>`;
  // het vaste deel links en rechts
  for (const k of [-1, 1]) s += `<path d="${lijnpad(flank(k))}L${X + k * 104} ${voet + 2}Z" fill="${ROTS}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  // het dak: berg en gesteente boven de kamer zakt als een blok
  const weg = klem(uit * 1.2) * 34; s += `<g transform="translate(0 ${D.toFixed(1)})"><path d="M${X - 104} 136L${X - 40} ${top + weg}L${X + 40} ${top + weg}L${X + 104} 136V${318}Q${X} 306 ${X - 104} 318Z" fill="${ROTS}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>${zak < .02 || kegel ? `<path d="M${X - 8} ${top + weg}V322H${X + 8}V${top + weg}Z" fill="#c8452b" stroke="${INKT}" stroke-width="2"/>` : ''}</g>`;
  if (zak > 0) s += [-1, 1].map(k => `<path d="M${X + k * 104} 128V326" stroke="${INKT}" stroke-width="4" stroke-dasharray="10 7"/>`).join('');
  const bodem = 136 + D - 20; if (meer) s += `<path d="M${X - 103} ${bodem + 22 - meer * 58}H${X + 103}V${bodem + 24}L${X + 40} ${top + weg + D}H${X - 40}L${X - 103} ${bodem + 24}Z" fill="${WATER}" stroke="${DIEP}" stroke-width="2" opacity=".85"/>`;
  if (kegel) { const h = 24 + kegel * 58; s += `<path d="M${X - 46 * kegel - 8} ${top + weg + D + 2}L${X - 7} ${top + weg + D - h}H${X + 7}L${X + 46 * kegel + 8} ${top + weg + D + 2}Z" fill="#7a4a3a" stroke="${INKT}" stroke-width="2.4"/>`; for (let i = 0; i < 7; i++) { const u = (t * .3 + i / 7) % 1; s += bol(X + Math.sin(i + t) * 8, top + weg + D - h - u * 60, 5 + u * 10, '#c9c4bf', 1 - u, .8); } }
  return s + tekst(X + 160, 424, 'magmakamer', { m: 21 });
}
export const CALDERAFASE = f => f < .16 ? ['De magmakamer is vol', 'Het gewicht van de berg rust op het magma eronder. De vulkaan is stabiel.'] : f < .44 ? ['Een zeer zware uitbarsting', 'In korte tijd stroomt een groot deel van de magmakamer leeg. Onder het dak ontstaat ruimte.'] : f < .66 ? ['Het dak stort in', 'Het gesteente erboven wordt niet meer gedragen. Het zakt langs ronde breuken naar beneden.'] : f < .84 ? ['Er blijft een caldera over', 'De laagte is veel breder dan een gewone krater. Er kan een meer in ontstaan, of zee.'] : ['Een nieuwe vulkaan', 'De magmakamer vult zich weer. In de caldera groeit een nieuwe kegel.'];

/* ---------- 4. hotspot ---------- */
export function hotspot(v, t) { // v in cm per jaar; 1,4 eenheid = 1 km
  const T = t * .45, X = 720, zee = 170, plaat = 230, dik = 74, kmpx = v * 14; let s = `<rect width="900" height="440" fill="${LUCHT}"/><rect y="${zee}" width="900" height="70" fill="${WATER}"/><rect y="${plaat + dik}" width="900" height="200" fill="${MANTEL}"/>`;
  // mantelpluim: vast in de mantel
  s += `<path d="M${X - 26} 440Q${X - 20} 366 ${X - 70} ${plaat + dik + 8}Q${X} ${plaat + dik - 16} ${X + 70} ${plaat + dik + 8}Q${X + 20} 366 ${X + 26} 440Z" fill="${GLOED}" stroke="${INKT}" stroke-width="2.5"/>`; for (let i = 0; i < 14; i++) { const u = (t * .16 + i / 14) % 1; s += stip(X + (toeval(i, 1) - .5) * (30 + u * u * 80), 436 - u * 124, 4.5, GEEL); }
  s += `<rect y="${plaat}" width="900" height="${dik}" fill="#8d8178" stroke="${INKT}" stroke-width="2.5"/>`; for (let i = -1; i < 12; i++) { const x = 900 - ((T * kmpx + i * 90) % 1080); s += `<path d="M${x.toFixed(1)} ${plaat + 8}V${plaat + dik - 8}" stroke="#6f655d" stroke-width="3"/>`; }
  // vulkanen: elke 1,1 miljoen jaar een nieuwe, precies boven de pluim
  const stap = 1.1, n0 = Math.floor(T / stap), rij = []; for (let i = n0 + 1; i > n0 - 14; i--) { const oud = T - i * stap; if (oud < 0) continue; const groei = Math.min(oud, .7), x = X - (oud - groei * .5) * kmpx, h = hoogte(oud) * 128; if (x < -90) continue; rij.push([x, h, oud]); }
  for (const [x, h, oud] of rij.reverse()) { const act = oud < stap; s += `<path d="M${(x - 34 - h * .55).toFixed(1)} ${plaat + 2}L${(x - 9).toFixed(1)} ${(plaat - h).toFixed(1)}H${(x + 9).toFixed(1)}L${(x + 34 + h * .55).toFixed(1)} ${plaat + 2}Z" fill="${act ? '#5b5552' : plaat - h < zee ? '#6f8f4a' : '#7d8f96'}" stroke="${INKT}" stroke-width="2.4"/>`;
    if (act) { s += `<path d="M${X} ${plaat + dik + 6}L${x.toFixed(1)} ${plaat + 10}L${x.toFixed(1)} ${(plaat - h).toFixed(1)}" fill="none" stroke="${GLOED}" stroke-width="7"/>`; for (let i = 0; i < 9; i++) { const u = (t * .9 + toeval(i, 2)) % 1; s += bol(x + (toeval(i, 3) - .5) * 60 * u, plaat - h - 34 * 4 * u * (1 - u), 4, i % 2 ? GLOED : GEEL, 1, .8); } }
    if (oud > .25 && (stap * kmpx > 62 || act || Math.floor(oud / stap) % 2 === 0) && x > 26 && x < 880) s += tekst(x, plaat + 44, act ? 'actief' : oud.toFixed(1).replace('.', ','), { a: 'middle', m: 20 }); }
  s += `<path d="M330 ${plaat + dik + 34}H190M212 ${plaat + dik + 20}L190 ${plaat + dik + 34}L212 ${plaat + dik + 48}" stroke="${INKT}" stroke-width="7" fill="none"/>`;
  return s + tekst(346, plaat + dik + 42, 'de plaat schuift', { m: 22 }) + tekst(X - 88, 410, 'mantelpluim', { a: 'end', m: 21 }) + tekst(12, 34, 'getal: ouderdom in miljoen jaar', { m: 21 }) + tekst(888, zee + 26, 'zee', { a: 'end', m: 21 });
}

/* ---------- 5. gevaren ---------- */
export function gevaar(g, km, t, begin) { // de tocht duurt in beeld altijd 6 seconden
  const G = GEVAAR[g], c = ((t - begin) % 9), f = klem(c / 6), max = Math.min(G.bereik, 100), px = d => d < 10 ? 150 + d * 18 : 330 + (Math.min(d, 100) - 10) * 5.9, ver = Math.min(f * Math.max(km * 1.12, 6), max), dorp = px(km), baan = d => { const x = px(d); return [x, x < 330 ? 150 + (x - 150) * .92 : 316 + (x - 330) * .045]; };
  let s = `<rect width="900" height="430" fill="${LUCHT}"/><path d="M0 330L60 200L118 120H176L330 316L900 342V430H0Z" fill="#8fa86a" stroke="${INKT}" stroke-width="2.5"/><path d="M60 200L118 120H176L250 214L200 250L120 240Z" fill="${ROTS}" stroke="${INKT}" stroke-width="2.5"/>`;
  const l = []; for (let d = 0; d <= 100; d += 2) l.push(baan(d)); s += `<path d="${lijnpad(l)}" fill="none" stroke="${DIEP}" stroke-width="7"/>`;
  if (g === 'as') { for (let i = 0; i < 70; i++) { const u = toeval(i, 1), x = 146 + u * f * 760, h = 60 - Math.min(1, u * 4) * 24; s += bol(x, 26 + h + toeval(i, 2) * 34, 18 + u * 12, i % 2 ? AS : '#948d88', .85, .8); if (c > 1) { const v = (t * .35 + toeval(i, 3)) % 1; s += stip(x, 90 + v * 230, 2.4, '#4a4644'); } } }
  else { const z = []; for (let d = 0; d <= ver; d += .5) z.push(baan(d)); if (z.length > 1) s += `<path d="${lijnpad(z)}" fill="none" stroke="${{ lava: GLOED, lahar: '#6b4a2d', pyro: '#8d8783' }[g]}" stroke-width="${g === 'pyro' ? 30 : 18}" stroke-linecap="round"/>`; const [x, y] = baan(ver); if (g === 'pyro') for (let i = 0; i < 26; i++) { const d = Math.max(0, ver - toeval(i, 1) * ver), [a, b] = baan(d); s += bol(a, b - 16 - toeval(i, 2) * 34, 14 + toeval(i, 3) * 16, i % 2 ? '#8d8783' : '#aaa29b', .95, .8); } if (g === 'lahar') for (let i = 0; i < 22; i++) { const d = ver * toeval(i, 1), [a, b] = baan(d); s += bol(a, b - 4 + Math.sin(t * 5 + i) * 4, 4 + toeval(i, 2) * 5, i % 3 ? '#9a8f86' : '#4f3520', 1, .8); } if (g === 'lava') for (let i = 0; i < 16; i++) { const [a, b] = baan(ver * ((toeval(i, 1) + t * .06) % 1)); s += stip(a, b, 3.6, GEEL); } }
  const [dx, dy] = baan(Math.min(km, 100)); s += `<g transform="translate(${dorp.toFixed(1)} ${(dy - 14).toFixed(1)})">${[-26, 0, 26].map((x, i) => `<g transform="translate(${x} ${i === 1 ? -8 : 0})"><rect x="-11" y="-20" width="22" height="20" fill="#f3efe4" stroke="${INKT}" stroke-width="2"/><path d="M-15 -20L0 -36L15 -20Z" fill="#a45a39" stroke="${INKT}" stroke-width="2"/></g>`).join('')}</g>` + tekst(klem(dorp, 90, 830), dy - 66, 'dorp', { a: 'middle', m: 22 });
  const min = ver / G.v * 60; return s + tekst(884, 392, min < 90 ? `${Math.round(min)} minuten onderweg` : `${(min / 60).toFixed(min < 600 ? 1 : 0).replace('.', ',')} uur onderweg`, { a: 'end', m: 24 });
}

/* ---------- hulpanimaties (gedeeld/uitleghulp.js) ---------- */
const doek = (b, h, s) => `<svg viewBox="0 0 ${b} ${h}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
export function smeltlijn(wijze) { // wijze: 'druk' (gesteente stijgt) of 'water' (de smeltlijn verschuift)
  const x = T => 70 + (T - 900) / 800 * 360, y = km => 30 + km / 130 * 250;
  return { duur: 9000, fasen: 4, naam: wijze === 'druk' ? 'Heet gesteente stijgt op en smelt doordat de druk daalt' : 'Water verlaagt de smelttemperatuur van het gesteente', teken: t => {
    const w = wijze === 'water' ? klem((t - .2) / .5) : 0, km = wijze === 'druk' ? 120 - klem((t - .1) / .75) * 90 : 100, T = wijze === 'druk' ? mantelT(km) : 1250, smelt = T > smeltT(km, w), lijn = q => [0, 130].map(k => [x(smeltT(k, q)), y(k)]);
    let s = `<rect width="440" height="320" fill="#fff"/><clipPath id="sl${wijze}"><rect x="70" y="30" width="360" height="250"/></clipPath><g clip-path="url(#sl${wijze})"><path d="${lijnpad(lijn(w))}L${x(1700)} ${y(130)}V${y(0)}Z" fill="#ffd9b8"/>${w ? `<path d="${lijnpad(lijn(0))}" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>` : ''}<path d="${lijnpad(lijn(w))}" stroke="#b3261e" stroke-width="4" fill="none"/></g><path d="M70 30V280H430" stroke="${INKT}" stroke-width="2" fill="none"/>`;
    const L = (a, b, q, an = 'middle') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="15" font-weight="700" fill="${INKT}">${q}</text>`; s += L(250, 306, 'temperatuur: heter →') + `<text x="-155" y="24" transform="rotate(-90)" text-anchor="middle" font-size="15" font-weight="700">← dieper</text>` + L(110, 60, 'vast') + L(395, 60, 'smelt');
    s += `<circle cx="${x(T).toFixed(1)}" cy="${y(km).toFixed(1)}" r="13" fill="${smelt ? GLOED : '#9a8f86'}" stroke="${INKT}" stroke-width="2.5"/>`; if (smelt) for (let i = 0; i < 5; i++) s += `<circle cx="${(x(T) + Math.cos(i * 1.26 + t * 9) * 6).toFixed(1)}" cy="${(y(km) + Math.sin(i * 1.26 + t * 9) * 6).toFixed(1)}" r="2.6" fill="${GEEL}"/>`;
    return { svg: doek(440, 320, s), tekst: wijze === 'druk' ? (smelt ? 'De druk is nu lager. Een deel van het gesteente smelt, terwijl het niet heter is geworden.' : 'Diep in de mantel is het gesteente heet, maar de druk houdt het vast.') : (smelt ? 'Door het water ligt de smelttemperatuur lager. Hetzelfde gesteente smelt nu voor een deel.' : w ? 'Er komt water bij. De rode smeltlijn schuift naar links.' : 'Zonder water is dit gesteente niet heet genoeg om te smelten.') }; } };
}
export const bellen = { duur: 9000, fasen: 4, naam: 'Gasbellen in dun en in taai magma', teken: t => {
  let s = '<rect width="440" height="300" fill="#fff"/>'; [[30, 1.9, 'dun magma'], [250, 5.5, 'taai magma']].forEach(([x0, v, n], b) => { const taai = b === 1, breek = taai && t > .82, vol = 60; s += `<rect x="${x0}" y="${vol}" width="160" height="190" fill="${magmaKleur(v)}"/>`;
    if (!breek) for (let i = 0; i < 16; i++) { const x = x0 + 16 + toeval(i, 2) * 128; if (taai) s += bol(x, 238 - toeval(i, 3) * 160, 3 + t * (9 + toeval(i, 4) * 9), '#fff', .92); else { const u = (t * 2.6 + toeval(i, 3)) % 1; s += bol(x, 244 - u * 184, 3 + u * 8, '#fff', .92); } }
    else for (let i = 0; i < 30; i++) { const u = (t - .82) / .18, x = x0 + 80 + (toeval(i, 1) - .5) * (150 + u * 90), y = 240 - toeval(i, 2) * 160 - u * (60 + toeval(i, 3) * 130); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l9 -8l8 7l-7 9Z" fill="#c8452b" stroke="${INKT}" stroke-width="1.2"/>`; }
    s += `<path d="M${x0} ${breek ? 60 : 40}V250H${x0 + 160}V${breek ? 60 : 40}" fill="none" stroke="${INKT}" stroke-width="5"/>${taai && !breek ? `<rect x="${x0 + 3}" y="44" width="154" height="20" fill="#54453f" stroke="${INKT}" stroke-width="2"/>` : ''}<text x="${x0 + 80}" y="280" text-anchor="middle" font-size="17" font-weight="700">${n}</text>`; });
  return { svg: doek(440, 300, s), tekst: t < .3 ? 'In allebei komen gasbellen vrij.' : t < .82 ? 'Links stijgen de bellen op en knappen ze open. Rechts blijven ze zitten en groeien ze. De druk loopt op.' : 'Rechts houdt de prop het niet meer. Het magma vliegt in stukken uit elkaar.' }; } };
