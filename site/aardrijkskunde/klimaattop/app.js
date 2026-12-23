// Klimaattop: het spel aan de ronde tafel.
import { BLOK, IDS, NIEUWS, nieuw, temp, stemming, zegt } from './top.js';
import { LAND } from './land.js';
import { $, nl, rustig, fases, P, pauze } from './hulp.js';
import { startSchip, stopSchip } from './schip.js';

export const knoppen = (id, naam, opties, nu) => `<div class="keus"><b id="l-${id}">${naam}</b><span class="seg" role="group" aria-labelledby="l-${id}">${opties.map(([v, t]) => `<button type="button" data-k="${id}" data-v="${v}" aria-pressed="${v === nu}">${t}</button>`).join('')}</span></div>`;
const K = { spel: 'top', wie: 'alleen', niveau: 'vmbo', klok: 'nee' };
try { Object.assign(K, JSON.parse(localStorage.getItem('klimaattop-keuze') || '{}')); } catch (e) {}
const DOEL = { vmbo: 2.2, hv: 2 };

let S, G, lus = 0, klok = 0;

/* ---------- startscherm ---------- */
export function start() {
  stopSchip(); pauze(false, false); cancelAnimationFrame(lus); clearInterval(klok); document.body.dataset.fase = 'start';
  $('#spel').innerHTML = `<section class="start">
    <button type="button" class="agenda" data-spel="top" aria-pressed="${K.spel === 'top'}"><img src="../../maatschappijleer/verkiezingen/beeld/formatie-tafel.webp" alt=""><span><b>De klimaattop</b>Zes delegaties, één tafel. Krijg jij ze op één lijn?</span></button>
    <button type="button" class="agenda" data-spel="schip" aria-pressed="${K.spel === 'schip'}"><img src="../../maatschappijleer/verkiezingen/beeld/nieuws-energie.webp" alt=""><span><b>Het laatste schip</b>Er is te weinig gas. Wie houdt het licht aan?</span></button>
    <div class="instelling" id="instelling"></div></section>`;
  const inst = () => {
    $('#instelling').innerHTML = `<p class="nieuwsregel">${K.spel === 'top' ? '<b>Echt gebeurd:</b> in november 2026 ging de klimaattop in Antalya uit elkaar zonder slotakkoord. Lukt het jou wel?' : '<b>Echt gebeurd:</b> in 2022 kocht Europa zoveel gas dat er voor Pakistan en Bangladesh te weinig overbleef. Daar viel de stroom uit.'}</p>
      ${knoppen('wie', 'Spelers', K.spel === 'top' ? [['alleen', 'Alleen of samen'], ['klas', 'Klas in zes groepen']] : [['alleen', 'Alleen'], ['klas', 'Klas in groepen']], K.wie)}
      ${knoppen('niveau', 'Niveau', [['vmbo', 'vmbo'], ['hv', 'havo / vwo']], K.niveau)}
      ${K.spel === 'top' ? knoppen('klok', 'Klok', [['nee', 'uit'], ['ja', K.wie === 'klas' ? '40 seconden per beurt' : '90 seconden per dag']], K.klok) : ''}
      <button type="button" class="btn groot" id="speel">Speel</button>`;
    $('#instelling').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { K[b.dataset.k] = b.dataset.v; bewaar(); const f = `[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`; inst(); $(f).focus(); });
    $('#speel').onclick = () => K.spel === 'top' ? begin() : startSchip(K, start);
  };
  document.querySelectorAll('.agenda').forEach(b => b.onclick = () => { K.spel = b.dataset.spel; bewaar(); document.querySelectorAll('.agenda').forEach(q => q.setAttribute('aria-pressed', q === b)); inst(); });
  inst(); fases();
}
const bewaar = () => { try { localStorage.setItem('klimaattop-keuze', JSON.stringify(K)); } catch (e) {} };

/* ---------- toneel ---------- */
const BREED = { b: 1000, h: 640, bol: [500, 318, 108], tafel: [500, 322, 262, 196], plek: { eiland: [310, 128], eu: [650, 128], vs: [870, 316], china: [650, 512], india: [310, 512], olie: [92, 316] } };
const SMAL = { b: 440, h: 800, bol: [220, 398, 66], tafel: [220, 398, 128, 300], plek: { eiland: [72, 132], eu: [318, 132], vs: [334, 398], china: [318, 664], india: [72, 664], olie: [58, 398] } };
let V;
const HOOG = { eu: 62, vs: 84, china: 104, india: 66, olie: 60, eiland: 22 }; // hoogte schoorsteen: grofweg naar totale uitstoot
const gezicht = t => { const m = Math.max(-1, Math.min(1, (t - 50) / 28)); return `<circle r="15" fill="${t >= 50 ? '#8cbf7a' : t >= 35 ? '#e9c46a' : '#e58a7a'}" stroke="#1d211c" stroke-width="2"/><circle cx="-5" cy="-3" r="2" fill="#1d211c"/><circle cx="5" cy="-3" r="2" fill="#1d211c"/><path d="M-6.500 ${6 - m * 2}Q0 ${6 + m * 6} 6.500 ${6 - m * 2}" fill="none" stroke="#1d211c" stroke-width="2.200" stroke-linecap="round"/>${t < 30 ? '<path d="M-9 -9L-3 -7M9 -9L3 -7" stroke="#1d211c" stroke-width="2" stroke-linecap="round"/>' : ''}`; };
const poppetje = { // eigen, neutrale borstbeelden als er (nog) geen geschilderde delegatie is
  eu: ['#e8b58f', '#6b4a33', 'M-20 -8C-24 -34 24 -34 20 -8C16 -20 -8 -22 -20 -8Z'], vs: ['#8d5a3b', '#1d211c', 'M-18 -12C-18 -32 18 -32 18 -12C10 -20 -10 -20 -18 -12Z'], china: ['#efc49c', '#22262b', 'M-20 4C-26 -34 26 -34 20 4C18 -14 8 -20 -4 -18C-14 -16 -18 -8 -20 4Z'],
  india: ['#a8714a', '#2b1d16', 'M-19 -8C-22 -32 22 -32 19 -8C10 -22 -6 -18 -19 -8Z'], olie: ['#c98f63', '#d8d4cb', 'M-18 -10C-18 -30 18 -30 18 -10C8 -18 -8 -18 -18 -10Z'], eiland: ['#7a4a2f', '#241a15', 'M-22 8C-30 -36 30 -36 22 8C18 -14 6 -20 0 -20C-6 -20 -18 -14 -22 8Z']
};
const portret = i => { const [h, k, haar] = poppetje[i], b = BLOK[i]; return `<circle r="40" fill="#f3f6fb"/><g clip-path="url(#rond)"><path d="M-36 44C-34 20 -16 18 0 18S34 20 36 44Z" fill="${b.kl}" stroke="#1d211c" stroke-width="2"/><path d="M-8 18L0 30L8 18" fill="#fff" stroke="#1d211c" stroke-width="1.500"/><path d="M-7 8V20Q0 26 7 20V8Z" fill="${h}" stroke="#1d211c" stroke-width="1.500"/><ellipse cy="-5" rx="17" ry="20" fill="${h}" stroke="#1d211c" stroke-width="2"/><path d="${haar}" fill="${k}" stroke="#1d211c" stroke-width="1.500"/><circle cx="-6" cy="-5" r="1.800" fill="#1d211c"/><circle cx="6" cy="-5" r="1.800" fill="#1d211c"/><path d="M0 -3L-2 3H1" fill="none" stroke="#1d211c" stroke-width="1.200"/><path data-mond="${i}" d="M-5 7Q0 9 5 7" fill="none" stroke="#1d211c" stroke-width="1.800" stroke-linecap="round"/></g>`; };
const munt = '<circle r="11" fill="#e9bd4f" stroke="#1d211c" stroke-width="2"/><circle r="7" fill="none" stroke="#a87a1c" stroke-width="1.500"/><path d="M3 -3.500A4.200 4.200 0 1 0 3 3.500M-5 -1.200H1M-5 1.200H1" fill="none" stroke="#6d4c0c" stroke-width="1.500"/>';

function toneel() {
  V = innerWidth < 760 ? SMAL : BREED; const [tx, ty, trx, tr] = V.tafel, [bx, by, br] = V.bol, sm = V === SMAL;
  $('#spel').innerHTML = `<div class="zaal" id="zaal"><svg id="t" viewBox="0 0 ${V.b} ${V.h}" role="group" aria-label="De onderhandeltafel">
    <defs><clipPath id="rond"><circle r="38"/></clipPath><radialGradient id="zee" cx=".38" cy=".32"><stop offset="0" stop-color="#cfe6f2"/><stop offset="1" stop-color="#7fb0cf"/></radialGradient><clipPath id="bolclip"><circle cx="${bx}" cy="${by}" r="${br}"/></clipPath></defs>
    ${decor()}
    <ellipse cx="${tx}" cy="${ty + 12}" rx="${trx}" ry="${tr}" fill="#5f3f28" stroke="#1d211c" stroke-width="2.500"/><ellipse cx="${tx}" cy="${ty}" rx="${trx}" ry="${tr}" fill="#b98052" stroke="#1d211c" stroke-width="2.500"/><ellipse cx="${tx}" cy="${ty}" rx="${trx - 16}" ry="${tr - 16}" fill="none" stroke="#a16b41" stroke-width="2"/>
    ${papier()}
    <g><circle cx="${bx}" cy="${by}" r="${br + 5}" fill="#fff" stroke="#1d211c" stroke-width="2.500"/><circle cx="${bx}" cy="${by}" r="${br}" fill="url(#zee)"/><path id="land" fill="#8cbf7a" stroke="#4c6b43" stroke-width="1"/><circle id="gloed" cx="${bx}" cy="${by}" r="${br}" fill="#d9480f" opacity="0"/><circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#1d211c" stroke-width="2.500"/>
      <g transform="translate(${bx} ${by})"><rect x="${sm ? -52 : -62}" y="-26" width="${sm ? 104 : 124}" height="50" rx="12" fill="#fff" stroke="#1d211c" stroke-width="2.500"/><text id="graden" y="10" class="graden" text-anchor="middle"></text></g></g>
    <g id="damp"></g>
    ${IDS.map(i => blok(i)).join('')}<g id="vlieg"></g></svg>
    <div class="ballon" id="ballon" hidden></div><div class="over" id="over" hidden></div></div>
    <div class="lade" id="lade"></div>`;
  bedien(); teken(true);
}
function decor() { // nachtelijke zaal in dezelfde vlakke stijl
  const w = V.b, h = V.h, ramen = Math.round(w / 110), rb = w / ramen; let s = `<rect width="${w}" height="${h}" fill="#e9dccb"/><rect width="${w}" height="${h * .27}" fill="#6f4a31"/>`;
  for (let r = 0; r < ramen; r++) { const x = r * rb + 12, b = rb - 24, y = 0, H = h * .22; s += `<path d="M${x} ${H}V${y}H${x + b}V${H}Z" fill="#26344d" stroke="#1d211c" stroke-width="2"/>`; for (let q = 0; q < 5; q++) s += `<rect x="${x + 8 + (q * 37 + r * 13) % (b - 22)}" y="${H - 12 - (q * 29 + r * 17) % (H * .5)}" width="5" height="6" fill="#f0c766"/>`; s += `<path d="M${x + b / 2} 0V${H}M${x} ${H * .5}H${x + b}" stroke="#8b6243" stroke-width="4"/>`; }
  return s + `<rect y="${h * .235}" width="${w}" height="${h * .035}" fill="#8b6243"/><ellipse cx="${w / 2}" cy="${h * .62}" rx="${w * .56}" ry="${h * .44}" fill="#8fb3d9" opacity=".45"/>`;
}
const papier = () => { const [x, y, a, b] = V.tafel; return [[-.72, -.2, -12], [.7, -.25, 9], [-.42, .72, 6], [.4, .74, -8], [-.35, -.76, 10], [.38, -.75, -6]].map(([p, q, r]) => `<g transform="translate(${x + p * a} ${y + q * b}) rotate(${r})"><rect x="-15" y="-10" width="30" height="20" fill="#fff" stroke="#1d211c" stroke-width="1.500"/><path d="M-10 -4H9M-10 1H6M-10 5H9" stroke="#8fa3ba" stroke-width="1.500"/></g>`).join(''); };
function blok(i) {
  const [x, y] = V.plek[i], b = BLOK[i], H = HOOG[i], schuif = b.w > 0;
  return `<g class="del" id="d-${i}" transform="translate(${x} ${y})">
    <circle class="stoel" r="47" fill="#334155" stroke="#1d211c" stroke-width="2.500"/><circle r="47" fill="none" stroke="#fff" stroke-width="7"/><circle class="ring" r="47" fill="none" stroke="#8cbf7a" stroke-width="7" pathLength="100" stroke-dasharray="50 100" transform="rotate(-90)"/>
    <g class="kop" role="button" tabindex="0" aria-label="">${portret(i)}</g><g class="smoel" transform="translate(-34 -34)"></g>
    <g transform="translate(0 64)"><rect x="${-b.naam.length*4.3-10}" y="-13" width="${b.naam.length*8.6+20}" height="25" rx="7" fill="#fff" stroke="#1d211c" stroke-width="2"/><text class="naam" y="5" text-anchor="middle">${b.naam}</text></g>
    ${schuif ? `<g class="fabriek" transform="translate(72 46)"><path d="M-20 0V-20L-8 -28V-20L4 -28V-20H20V0Z" fill="#a7b1bd" stroke="#1d211c" stroke-width="2"/><g class="pijp" data-i="${i}" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Uitstoot van ${b.naam}" aria-valuemin="0" aria-valuemax="60"><rect x="-26" y="${-H - 44}" width="66" height="${H + 48}" fill="transparent"/><rect x="-5" y="${-H - 20}" width="24" height="${H}" fill="none" stroke="#1d211c" stroke-width="1.500" stroke-dasharray="4 4" opacity=".55"/><rect class="steen" x="-5" width="24" fill="#c65f46" stroke="#1d211c" stroke-width="2"/><path class="voeg" stroke="#7d3626" stroke-width="1.500"/><g class="greep"><rect x="-13" y="-11" width="40" height="18" rx="7" fill="#fff" stroke="#1d211c" stroke-width="2.500"/><path d="M2 -5L7 -9L12 -5M2 1L7 5L12 1" fill="none" stroke="#1d211c" stroke-width="2"/></g></g></g>` : ''}
    <g class="munten" transform="translate(6 98)"></g></g>`;
}

/* ---------- beeld bijwerken ---------- */
const af = i => S.cut[i] / 60 * .82; // zoveel zakt de schoorsteen
const dicht = i => G.klas && G.fase === 'dag' && G.beurt !== i;
function teken(alles) {
  const T = temp(S); $('#graden').textContent = `+${nl(T, 1)} °C`; $('#gloed').setAttribute('opacity', (Math.max(0, T - 1.7) / 1.1 * .5).toFixed(2));
  for (const i of IDS) {
    const g = $('#d-' + i), { t } = stemming(S, i), b = BLOK[i], kl = t >= 50 ? '#6fae5c' : t >= 35 ? '#e0a526' : '#cf5a45';
    const r = g.querySelector('.ring'); r.setAttribute('stroke-dasharray', `${t} 100`); r.setAttribute('stroke', kl); g.querySelector('.smoel').innerHTML = gezicht(t);
    const m = Math.max(-1, Math.min(1, (t - 50) / 28)); g.querySelector('[data-mond]').setAttribute('d', `M-5 ${8 - m}Q0 ${8 + m * 4} 5 ${8 - m}`);
    g.querySelector('.kop').setAttribute('aria-label', `${b.naam}: ${t >= 50 ? 'stemt voor' : 'stemt tegen'}, ${Math.round(t)} van de 100 tevreden`); g.classList.toggle('dicht', dicht(i)); g.classList.toggle('beurt', !!G.klas && G.beurt === i && G.fase === 'dag');
    const p = g.querySelector('.pijp'); if (p) { const h = HOOG[i] * (1 - af(i)); p.querySelector('.steen').setAttribute('y', -20 - h); p.querySelector('.steen').setAttribute('height', h); let v = ''; for (let q = 10; q < h; q += 10) v += `M-5 ${-20 - q}H19`; p.querySelector('.voeg').setAttribute('d', v); p.querySelector('.greep').setAttribute('transform', `translate(0 ${-20 - h})`); p.setAttribute('aria-valuenow', S.cut[i]); p.setAttribute('aria-valuetext', `${S.cut[i]} procent minder`); }
    if (alles !== 'rook') muntjes(g.querySelector('.munten'), i);
  }
  const gek = $('#gekozen'); if (gek) uitleg(G.kijk);
}
function muntjes(el, i) {
  const b = BLOK[i]; if (b.munten) { const n = b.munten - (S.gaf[i] || 0); let s = ''; for (let k = 0; k < n; k++) s += `<g transform="translate(${k * 16 - (b.munten - 1) * 8} 0)">${munt}</g>`; el.innerHTML = `<g class="beurs ${G.hand === i ? 'pak' : ''}" data-i="${i}" role="button" tabindex="0" aria-pressed="${G.hand === i}" aria-label="${b.naam}: nog ${n} munten. Pak een munt."><rect x="-56" y="-18" width="112" height="38" fill="transparent"/>${s}</g>`; }
  else { const n = S.kreeg[i] || 0; let s = ''; for (let k = 0; k < n; k++) s += `<g transform="translate(${Math.min(14, 84 / Math.max(1, n - 1)) * (k - (n - 1) / 2)} 1)">${munt}</g>`; el.innerHTML = `<g class="ontvang ${G.hand ? 'wenk' : ''}" data-i="${i}" role="button" tabindex="0" aria-label="${b.naam} heeft ${n} munten hulp. ${G.hand ? 'Geef de munt hier.' : 'Haal een munt terug.'}"><rect x="-56" y="-17" width="112" height="36" rx="10" fill="#fff8e6" stroke="#1d211c" stroke-width="2" stroke-dasharray="5 4"/>${s || '<text class="hulp" y="6" text-anchor="middle">hulpgeld</text>'}</g>`; }
}

/* ---------- bediening ---------- */
const punt = e => { const p = $('#t').createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform($('#t').getScreenCTM().inverse()); };
const mag = i => G.fase === 'dag' && !dicht(i);
function bedien() {
  const t = $('#t');
  t.querySelectorAll('.pijp').forEach(p => {
    const i = p.dataset.i, zet = v => { S.cut[i] = Math.max(0, Math.min(60, Math.round(v / 5) * 5)); G.gedaan = true; teken('rook'); };
    p.onpointerdown = e => { if (!mag(i)) return; e.preventDefault(); p.setPointerCapture(e.pointerId); const y0 = punt(e).y, c0 = S.cut[i]; p.onpointermove = m => zet(c0 + (punt(m).y - y0) / (HOOG[i] * .82) * 60); };
    p.onpointerup = p.onpointercancel = () => { if (!p.onpointermove) return; p.onpointermove = null; reactie(i); };
    p.onkeydown = e => { const d = { ArrowDown: 5, ArrowRight: 5, ArrowUp: -5, ArrowLeft: -5, PageDown: 15, PageUp: -15 }[e.key]; if (!mag(i) || (d == null && e.key !== 'Home' && e.key !== 'End')) return; e.preventDefault(); zet(e.key === 'Home' ? 0 : e.key === 'End' ? 60 : S.cut[i] + d); reactie(i); };
  });
  t.addEventListener('pointerdown', e => { const b = e.target.closest('.beurs'); if (!b || !mag(b.dataset.i)) return; const i = b.dataset.i; if ((S.gaf[i] || 0) >= BLOK[i].munten) return; e.preventDefault(); const p0 = punt(e); let g = null; const bew = m => { const p = punt(m); if (!g && Math.hypot(p.x - p0.x, p.y - p0.y) > 6) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = munt; $('#vlieg').append(g); G.hand = i; teken(); } if (g) g.setAttribute('transform', `translate(${p.x} ${p.y}) scale(1.5)`); }, los = u => { removeEventListener('pointermove', bew); removeEventListener('pointerup', los); removeEventListener('pointercancel', los); if (!g) return; g.remove(); const p = punt(u); G.hand = null; G.sleep = performance.now(); const n = ['india', 'eiland'].map(q => [q, Math.hypot(p.x - V.plek[q][0] - 20, p.y - V.plek[q][1])]).sort((a, c) => a[1] - c[1])[0]; if (n[1] < 125) geef(i, n[0]); else teken(); }; addEventListener('pointermove', bew); addEventListener('pointerup', los); addEventListener('pointercancel', los); });
  const klik = e => { const b = e.target.closest('.beurs,.ontvang,.kop'); if (!b || performance.now() - (G.sleep || 0) < 250) return; const cls = b.classList;
    if (cls.contains('kop')) { G.kijk = b.parentNode.id.slice(2); zeg(G.kijk); uitleg(G.kijk); return; }
    const i = b.dataset.i; if (G.fase !== 'dag') return;
    if (cls.contains('beurs')) { if (!mag(i) || (S.gaf[i] || 0) >= BLOK[i].munten) return; G.hand = G.hand === i ? null : i; teken(); $(`.beurs[data-i="${i}"]`).focus(); }
    else if (G.hand) { const h = G.hand; G.hand = null; geef(h, i, true); $(`.ontvang[data-i="${i}"]`).focus(); }
    else { const w = [...G.giften].reverse().find(q => q[1] === i && mag(q[0])); if (!w) return; G.giften.splice(G.giften.lastIndexOf(w), 1); S.gaf[w[0]]--; S.kreeg[i]--; teken(); reactie(i); } };
  t.addEventListener('click', klik); t.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.pijp')) { e.preventDefault(); klik(e); } });
}
function geef(van, naar, vlieg) {
  const klaar = () => { S.gaf[van] = (S.gaf[van] || 0) + 1; S.kreeg[naar]++; G.giften.push([van, naar]); G.gedaan = true; teken(); reactie(naar); };
  if (!vlieg || rustig) return klaar(); const [x0, y0] = V.plek[van], [x1, y1] = V.plek[naar], g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), t0 = performance.now(); g.innerHTML = munt; $('#vlieg').append(g); klaar();
  const st = t => { const k = Math.max(0, Math.min(1, (t - t0) / 600)); g.setAttribute('transform', `translate(${x0 + 72 + (x1 - x0) * k} ${y0 + 60 + (y1 - y0 - 40) * k - Math.sin(k * Math.PI) * 90}) scale(1.4)`); if (k < 1) requestAnimationFrame(st); else g.remove(); }; requestAnimationFrame(st);
}
function reactie(i) { G.kijk = i; // wie verandert er het meest van mening? die roept iets
  const nu = Object.fromEntries(IDS.map(q => [q, stemming(S, q).t])), oud = G.oud || nu; G.oud = nu; const w = IDS.filter(q => q !== i).sort((a, b) => Math.abs(nu[b] - oud[b]) - Math.abs(nu[a] - oud[a]))[0]; const flip = IDS.find(q => (nu[q] >= 50) !== (oud[q] >= 50)); zeg(flip || (Math.random() < .5 && Math.abs(nu[w] - oud[w]) > 3 ? w : i)); uitleg(i); balk(); }
function zeg(i, t) { const z = $('#zaal'), b = $('#ballon'), [x, y] = V.plek[i], k = $('#t').clientWidth / V.b; b.hidden = false; b.innerHTML = `<b>${BLOK[i].naam}</b>${t || zegt(S, i)}`; b.className = 'ballon ' + (stemming(S, i).t >= 50 ? 'voor' : 'tegen'); const w = Math.min(230, z.clientWidth * .56); b.style.width = w + 'px'; b.style.left = Math.max(6, Math.min(z.clientWidth - w - 6, x * k - w / 2)) + 'px'; b.style.top = Math.max(4, (y - 60) * k - b.offsetHeight - 8) + 'px'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); clearTimeout(G.bt); G.bt = setTimeout(() => { b.hidden = true; }, 4200); }

/* ---------- lade onder de tafel ---------- */
const voor = () => IDS.filter(i => stemming(S, i).t >= 50).length;
function lade() {
  const d = DOEL[K.niveau]; $('#lade').innerHTML = `<div class="doelen"><div class="meter" id="m1"><b></b><span>doel: hoogstens ${nl(d, 1)} °C</span></div><div class="meter" id="m2"><b></b><span>doel: iedereen stemt voor</span></div>${K.klok === 'ja' ? '<div class="meter" id="m3"><b></b><span>seconden</span></div>' : ''}<div class="knopvak"><button type="button" class="btn groot" id="verder"></button></div></div>
    <p class="hulpregel" id="hulpregel">${G.klas ? '' : '<b>Trek een schoorsteen omlaag</b> of <b>sleep een munt</b> naar India of de eilanden. Tik op een gezicht om te horen wat een land wil.'}</p><div id="gekozen"></div>`; $('#verder').onclick = verder; balk(); if (G.klas) beurtregel();
}
function balk() { const T = temp(S), d = DOEL[K.niveau]; if (!$('#m1')) return; $('#m1 b').textContent = `${nl(T, 1)} °C`; $('#m1').classList.toggle('ok', +T.toFixed(1) <= d); $('#m2 b').textContent = `${voor()} van de 6`; $('#m2').classList.toggle('ok', voor() === 6); $('#verder').textContent = G.klas && G.beurt !== IDS_KLAS[5] ? 'Volgende groep' : G.dag < 3 ? `Naar dag ${G.dag + 1}` : 'Stemmen!'; }
function uitleg(i) {
  if (!i || !$('#gekozen')) return; const { r, t } = stemming(S, i), b = BLOK[i], rij = [['kosten van minder uitstoot', r.last], ['minder opwarming', r.klimaat], [b.krijg ? 'hulpgeld gekregen' : 'hulpgeld betaald', r.geld], ['doet meer dan de anderen', r.eerlijk]].filter(q => Math.abs(q[1]) >= .5);
  $('#gekozen').innerHTML = `<div class="kaartje" style="--k:${b.kl}"><h2>${b.naam} <small>${t >= 50 ? 'stemt nu voor' : 'stemt nu tegen'}</small></h2><p class="feit"><b>${nl(b.pp, 1)} ton</b> CO₂ per persoon per jaar${i === 'eiland' ? ' (Tuvalu)' : i === 'olie' ? ' (Saoedi-Arabië)' : ''}<span><b>${b.ooit ? nl(b.ooit) + '%' : 'bijna 0%'}</b> van alle CO₂ ooit</span></p>
    ${K.niveau === 'hv' ? `<div class="redenen">${rij.map(([n, v]) => `<div><span>${n}</span><i><u class="${v < 0 ? 'min' : 'plus'}" style="width:${Math.min(50, Math.abs(v))}%"></u></i><b>${v < 0 ? '−' : '+'}${Math.round(Math.abs(v))}</b></div>`).join('') || '<p>Schuif iets en kijk wat dit land ervan vindt.</p>'}</div>` : ''}</div>`;
}

/* ---------- verloop: drie dagen, dan stemmen ---------- */
const IDS_KLAS = ['eiland', 'india', 'eu', 'china', 'vs', 'olie'], NAMEN = ['Dag 1', 'Dag 2', 'Dag 3', 'Stemming'];
function begin() {
  pauze(false); S = nieuw(); const mix = NIEUWS.map((_, i) => i).sort(() => Math.random() - .5); G = { klas: K.wie === 'klas', dag: 0, fase: 'dag', giften: [], hand: null, nieuws: mix.slice(0, 2), beurt: null, extra: false }; document.body.dataset.fase = 'top'; dag(1); if (!lus || true) { cancelAnimationFrame(lus); lus = requestAnimationFrame(tik); }
}
function dag(n) {
  G.dag = n; G.fase = 'dag'; if (G.klas) G.beurt = IDS_KLAS[0]; G.oud = null; fases(NAMEN, n - 1); if (!$('#t')) toneel(); lade(); teken(); scrollTo(0, 0);
  if (n === 1) kaart({ kop: G.klas ? 'Zes groepen, zes landen' : 'Jij leidt de klimaattop', t: G.klas ? 'Elke groep is één delegatie. Overleg eerst: wat wil jouw land? Om de beurt passen jullie alleen je eigen schoorsteen en munten aan. Praten met andere groepen mag altijd.' : `Als landen doen wat ze nu doen, wordt de aarde in 2100 ongeveer 2,8 graden warmer. Haal ${nl(DOEL[K.niveau], 1)} graden of minder. Maar: als één land tegenstemt, is er geen akkoord.`, k: 'Beginnen' }, () => { klokje(); zeg('eiland'); });
  else { const e = NIEUWS[G.nieuws[n - 2]]; for (const [i, m] of Object.entries(e.mod)) { S.mod[i] ??= {}; for (const q in m) S.mod[i][q] = (S.mod[i][q] || 0) + m[q]; } teken(); kaart({ boven: `Nieuws op dag ${n}`, ...e, k: 'Terug naar de tafel' }, () => { klokje(); balk(); zeg(Object.keys(e.mod)[0]); }); }
}

function kaart(e, dan) {
  const o = $('#over'); o.hidden = false; $('#ballon').hidden = true; const b = e.beeld ? tafereel(e.beeld) : ''; o.innerHTML = `<div class="nkaart" role="dialog" aria-modal="true" aria-labelledby="nk">${b}<div>${e.boven ? `<span class="boven">${e.boven}</span>` : ''}<h2 id="nk">${e.kop}</h2><p>${e.t}</p>${e.extra || ''}<div class="actions"><button type="button" class="btn groot" id="ok">${e.k}</button>${e.k2 ? `<button type="button" class="btn sec" id="ok2">${e.k2}</button>` : ''}</div></div></div>`; $('#t').setAttribute('inert', ''); $('#lade').setAttribute('inert', ''); $('#ok').focus({ preventScroll: true });
  const weg = f => () => { o.hidden = true; $('#t').removeAttribute('inert'); $('#lade').removeAttribute('inert'); f?.(); }; $('#ok').onclick = weg(dan); if (e.k2) $('#ok2').onclick = weg(e.dan2);
}
function tafereel(w) { // klein bewegend plaatje bij het nieuws
  const s = { orkaan: `<rect width="400" height="150" fill="#5f7389"/><g class="wind" stroke="#c9d6e2" stroke-width="4" stroke-linecap="round"><path d="M-40 30H60M100 52H210M250 24H350M30 80H110"/></g><path d="M0 118Q50 104 100 118T200 118T300 118T400 118V150H0Z" fill="#2f6d8c"/><path d="M120 118Q200 88 290 118Z" fill="#d8bd80"/><g class="buig"><path d="M190 106Q196 70 222 50" stroke="#6b4a2d" stroke-width="7" fill="none"/><path d="M222 50Q260 40 278 62M222 50Q256 60 262 86M222 50Q244 26 274 34M222 50Q232 74 226 92" stroke="#4d8043" stroke-width="8" fill="none" stroke-linecap="round"/></g><path d="M140 108V84H178V108Z" fill="#e6d6bd" stroke="#1d211c" stroke-width="2"/><g class="dak"><path d="M132 86L159 66L186 86Z" fill="#b3472f" stroke="#1d211c" stroke-width="2"/></g>`,
    hitte: `<rect width="400" height="150" fill="#f3b562"/><circle class="puls" cx="310" cy="42" r="26" fill="#fff0b5"/><path d="M0 150V80H46V60H84V92H126V48H170V88H214V66H258V98H300V74H344V92H400V150Z" fill="#a85f3d"/><g class="tril" stroke="#fff0b5" stroke-width="4" fill="none" opacity=".7"><path d="M60 50Q70 40 60 30T60 10M150 40Q160 30 150 20T150 4M236 56Q246 46 236 36T236 16"/></g>`,
    zon: `<rect width="400" height="150" fill="#bfe0ee"/><circle class="puls" cx="66" cy="38" r="24" fill="#f6cf55"/><path d="M0 120H400V150H0Z" fill="#8cbf7a"/>${[0, 1, 2, 3, 4].map(i => `<g class="paneel" style="animation-delay:${i * .18}s"><path d="M${96 + i * 58} 122L${112 + i * 58} 78H${160 + i * 58}L${144 + i * 58} 122Z" fill="#2c4a73" stroke="#1d211c" stroke-width="2"/><path d="M${104 + i * 58} 100H${152 + i * 58}M${136 + i * 58} 78L${120 + i * 58} 122" stroke="#9cc0e0" stroke-width="2"/></g>`).join('')}`,
    tanker: `<rect width="400" height="150" fill="#d9c9a4"/><path d="M0 96H400V150H0Z" fill="#3f7f9e"/><g class="vaar"><path d="M90 96H300L284 122H110Z" fill="#9c3b2c" stroke="#1d211c" stroke-width="2"/><rect x="112" y="70" width="26" height="26" fill="#fff" stroke="#1d211c" stroke-width="2"/><rect x="146" y="82" width="140" height="14" fill="#5b6470" stroke="#1d211c" stroke-width="2"/></g><path d="M318 24L340 44L352 36L384 66" fill="none" stroke="#b3261e" stroke-width="7"/><path d="M388 72L370 68L384 52Z" fill="#b3261e"/>` }[w];
  return s ? `<svg class="tafereel" viewBox="0 0 400 150" aria-hidden="true">${s}</svg>` : `<img class="tafereel" src="../../maatschappijleer/verkiezingen/beeld/nieuws-energie.webp" alt="">`;
}
function klokje() { clearInterval(klok); if (K.klok !== 'ja') return; let s = G.klas ? 40 : 90; const z = () => { const m = $('#m3 b'); if (!m) return clearInterval(klok); m.textContent = s; $('#m3').classList.toggle('nood', s <= 10); }; z(); klok = setInterval(() => { if (!$('#over').hidden || P.aan) return; s--; z(); if (s <= 0) { clearInterval(klok); verder(); } }, 1000); }
function beurtregel() { $('#hulpregel').innerHTML = `Aan de beurt: <b>${BLOK[G.beurt].naam}</b>. ${G.beurt === 'eiland' ? 'Jullie hebben geen fabrieken en geen geld, maar wel een stem. Zeg hardop wat je nodig hebt.' : BLOK[G.beurt].munten ? 'Trek je schoorsteen omlaag en geef munten weg. Of doe dat niet.' : 'Trek je schoorsteen omlaag. Vraag om hulp als het te duur is.'}`; G.kijk = G.beurt; uitleg(G.beurt); }
function verder() {
  G.hand = null; if (G.klas) { const k = IDS_KLAS.indexOf(G.beurt); if (k < 5) { G.beurt = IDS_KLAS[k + 1]; teken(); balk(); beurtregel(); zeg(G.beurt); klokje(); return; } }
  if (G.dag < 3) return dag(G.dag + 1); clearInterval(klok); if (G.klas) return klasstem(); stem();
}
function klasstem() { G.fase = 'stem'; teken(); fases(NAMEN, 3); const st = Object.fromEntries(IDS.map(i => [i, stemming(S, i).t >= 50])); $('#lade').innerHTML = `<h2>Elke groep stemt zelf</h2><p>De knop staat op wat jouw land er waarschijnlijk van vindt. Jullie mogen anders kiezen.</p><div class="stembus">${IDS_KLAS.map(i => `<button type="button" data-i="${i}" aria-pressed="${st[i]}"></button>`).join('')}</div><div class="actions"><button type="button" class="btn groot" id="tel">Tel de stemmen</button></div>`; const v = b => { const j = st[b.dataset.i]; b.innerHTML = `<b>${BLOK[b.dataset.i].naam}</b>${j ? 'voor' : 'tegen'}`; b.setAttribute('aria-pressed', j); }; $('#lade').querySelectorAll('[data-i]').forEach(b => { v(b); b.onclick = () => { st[b.dataset.i] = !st[b.dataset.i]; v(b); }; }); $('#tel').onclick = () => stem(st); }
function stem(st) {
  G.fase = 'stem'; teken(); fases(NAMEN, 3); $('#lade').innerHTML = '<h2 class="spanning" aria-live="polite">De stemming begint…</h2>'; scrollTo(0, 0); const rij = [...IDS].sort((a, b) => stemming(S, b).t - stemming(S, a).t); if (st) rij.sort((a, b) => st[b] - st[a]); let k = 0;
  const hand = () => { if (!$('#t') || G.fase !== 'stem') return; if (k === rij.length) return setTimeout(() => slot(rij.filter(i => st ? !st[i] : stemming(S, i).t < 50)), rustig ? 100 : 900); const i = rij[k++], ja = st ? st[i] : stemming(S, i).t >= 50, g = $('#d-' + i); g.insertAdjacentHTML('beforeend', `<g class="stem"><circle r="34" fill="${ja ? '#17703f' : '#b3261e'}" stroke="#fff" stroke-width="5"/><path d="${ja ? 'M-14 1L-4 12L15 -11' : 'M-12 -12L12 12M12 -12L-12 12'}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`); $('#lade h2').textContent = `${BLOK[i].naam}: ${ja ? 'voor' : 'tegen'}`; setTimeout(hand, rustig ? 150 : k >= rij.length - 1 ? 1300 : 750); }; setTimeout(hand, 600);
}
function slot(tegen) {
  const T = +temp(S).toFixed(1), d = DOEL[K.niveau], gelukt = !tegen.length, doel = T <= d, ster = gelukt ? (doel ? (T <= d - .2 ? 3 : 2) : 1) : 0; let best = 9; try { best = +localStorage.getItem('klimaattop-best') || 9; if (gelukt && T < best) localStorage.setItem('klimaattop-best', T); } catch (e) {}
  if (gelukt && !rustig) confetti(); const w = $('#zaal'), alle = tegen.map(i => BLOK[i].naam), namen = alle.length > 2 ? [alle.slice(0, -1).join(', '), alle.at(-1)] : alle; w.dataset.slot = gelukt ? 'ja' : 'nee';
  const schaal = `<div class="schaal" role="img" aria-label="Jouw akkoord: ${nl(T, 1)} graden. Als landen doen wat ze nu doen: 2,8 graden.">${[[gelukt ? T : 2.8, gelukt ? 'jouw akkoord' : 'zonder akkoord', 'jij'], [2.8, 'huidig beleid', ''], [2.6, 'alle beloftes van nu', '']].map(([v, n, c]) => `<div class="${c}"><span>${n}</span><i style="width:${v / 3 * 100}%"></i><b>${nl(v, 1)} °C</b></div>`).join('')}</div>`;
  const opnieuw = () => { w.removeAttribute('data-slot'); start(); };
  kaart({ boven: gelukt ? '★'.repeat(ster) + '☆'.repeat(3 - ster) : 'Geen akkoord', kop: gelukt ? (doel ? 'Er is een akkoord!' : 'Een akkoord, maar een zwak akkoord') : `${namen.join(' en ')} ${namen.length > 1 || ['eiland', 'olie', 'vs'].includes(tegen[0]) ? 'stemmen' : 'stemt'} tegen`, t: gelukt ? (doel ? `Iedereen stemt voor. De aarde warmt ${nl(T, 1)} graden op in plaats van 2,8.${best < 9 && T < best ? ' Dat is jouw beste resultaat.' : ''}` : `Iedereen stemt voor, maar met ${nl(T, 1)} graden halen jullie het doel van ${nl(d, 1)} niet. Dat gebeurt in het echt ook vaak.`) : 'Bij een klimaattop beslissen landen samen. Eén boos land kan alles stoppen.', extra: schaal, k: !gelukt && !G.extra ? 'Onderhandel de nacht door' : 'Nieuw spel', k2: !gelukt && !G.extra ? 'Stoppen' : null, dan2: opnieuw }, () => { if (!gelukt && !G.extra) { G.extra = true; w.removeAttribute('data-slot'); document.querySelectorAll('.stem').forEach(q => q.remove()); G.fase = 'dag'; G.dag = 3; if (G.klas) G.beurt = IDS_KLAS[0]; fases(['Dag 1', 'Dag 2', 'Dag 3', 'Extra nacht'], 3); lade(); teken(); klokje(); zeg(tegen[0]); } else opnieuw(); });
}
function confetti() { let s = ''; for (let k = 0; k < 60; k++) s += `<i style="left:${Math.random() * 100}%;background:${['#8cbf7a', '#d9a441', '#8fb3d9', '#c65f46'][k % 4]};animation-delay:${Math.random() * 1.2}s"></i>`; const d = document.createElement('div'); d.className = 'confetti'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = s; $('#zaal').append(d); setTimeout(() => d.remove(), 5000); }

/* ---------- animatie: draaiende bol en rook ---------- */
let vorig = 0, lon0 = 10, rook = [], uit = 0;
export function bolpad(l0, l1, x, y, r) { const R = Math.PI / 180, c1 = Math.cos(l1 * R), s1 = Math.sin(l1 * R); let s = ''; for (const p of LAND) { let zicht = false, q = ''; for (let k = 0; k < p.length; k += 2) { const a = (p[k] - l0) * R, b = p[k + 1] * R, cb = Math.cos(b), z = s1 * Math.sin(b) + c1 * cb * Math.cos(a); let u = cb * Math.sin(a), v = c1 * Math.sin(b) - s1 * cb * Math.cos(a); if (z < 0) { const m = Math.hypot(u, v) || 1; u /= m; v /= m; } else zicht = true; q += `${k ? 'L' : 'M'}${(x + u * r).toFixed(1)} ${(y - v * r).toFixed(1)}`; } if (zicht) s += q + 'Z'; } return s; }
function tik(t) {
  if (document.body.dataset.fase !== 'top') return; lus = requestAnimationFrame(tik); const dt = Math.max(0, Math.min(.1, (t - vorig) / 1000)); vorig = t; if (!$('#land') || (P.aan && $('#land').getAttribute('d'))) return;
  if (rustig) { if (!$('#land').getAttribute('d')) $('#land').setAttribute('d', bolpad(20, 15, ...V.bol)); return; }
  uit += dt; lon0 -= dt * 9; if (uit > .06) { uit = 0; $('#land').setAttribute('d', bolpad(lon0, 15, ...V.bol)); }
  for (const i of IDS) { const b = BLOK[i]; if (!b.w) continue; const sterk = (1 - S.cut[i] / 66) * HOOG[i] / 104; if (Math.random() < dt * 5.5 * sterk + .002) { const [x, y] = V.plek[i]; rook.push({ x: x + 79, y: y + 46 - 34 - HOOG[i] * (1 - af(i)), r: 4 + 5 * sterk, l: 0, w: Math.random() * 6, s: sterk }); } }
  rook = rook.filter(p => p.l < 1); let h = ''; for (const p of rook) { p.l += dt / (1.2 + p.s * 1.6); p.y -= dt * 26; p.x += Math.sin(p.w + p.l * 6) * dt * 9; h += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.r * (1 + p.l * 1.7)).toFixed(1)}" opacity="${(.62 * (1 - p.l)).toFixed(2)}"/>`; } $('#damp').innerHTML = h;
}
let breedte = innerWidth < 760; addEventListener('resize', () => { const b = innerWidth < 760; if (b !== breedte) { breedte = b; if (document.body.dataset.fase === 'top' && G.fase === 'dag' && $('#over').hidden) { rook = []; toneel(); lade(); } } });
$('#nieuw').onclick = start;
start();
