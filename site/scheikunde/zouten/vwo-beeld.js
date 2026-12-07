/* =====================================================================
   Zouten havo/vwo – tekeningen (SVG): kroesje op de balans, ionen in een
   maatkolf en een neerslagreactie met een tabel begin/reactie/eind.
   ===================================================================== */
import * as M from './vwo-model.js';
const Z = M.Z;
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const K = M.komma;

/* Kroesje met zout op een balans, vóór en na verhitten. o.na = toon na verhitten; o.verbergNa */
export function verhitten(k, o = {}) {
  const h = k.h, kroes = (x, kleur, massa, kop) => `
    <text x="${x + 110}" y="40" text-anchor="middle" class="zv-kop">${kop}</text>
    <path d="M${x + 50},90 L${x + 170},90 L${x + 150},170 L${x + 70},170 Z" class="zv-kroes"/>
    <path d="M${x + 62},120 L${x + 158},120 L${x + 150},166 L${x + 70},166 Z" fill="${kleur}" class="zv-zout"/>
    ${Array.from({length: 14}, (_, i) => `<rect x="${x + 72 + (i % 7) * 11}" y="${126 + Math.floor(i / 7) * 16 + (i % 2) * 4}" width="8" height="8" transform="rotate(${(i * 37) % 60} ${x + 76 + (i % 7) * 11} ${130 + Math.floor(i / 7) * 16})" class="zv-korrel"/>`).join('')}
    <rect x="${x + 20}" y="180" width="180" height="16" rx="4" class="zv-schaal"/><rect x="${x + 30}" y="196" width="160" height="70" rx="8" class="zv-balans"/>
    <rect x="${x + 48}" y="214" width="124" height="34" rx="4" class="zv-scherm"/><text x="${x + 110}" y="238" text-anchor="middle" class="zv-getal">${massa}</text>`;
  let s = `<svg class="zv-svg" viewBox="0 0 720 360" role="img" aria-label="Kroesje met ${esc(M.hNaam(h))} vóór en na verhitten">`;
  s += kroes(40, h.kleur[0], `${K(k.mH, 3)} g`, 'vóór verhitten');
  s += `<text x="360" y="150" text-anchor="middle" class="zv-pijl">→</text><text x="360" y="182" text-anchor="middle" class="zv-noot">verhitten,</text><text x="360" y="202" text-anchor="middle" class="zv-noot">water verdampt</text>`;
  s += kroes(460, h.kleur[1], o.verbergNa ? '? g' : `${K(k.mZ, 3)} g`, 'na verhitten');
  s += `<text x="360" y="312" text-anchor="middle" class="zv-st">${o.toonFormule ? `${M.hFormule(h)} → ${Z.formule(h.p, h.n)} + ${h.w} H₂O` : `${Z.formule(h.p, h.n)}·<tspan class="zv-vraag">x</tspan>H₂O → ${Z.formule(h.p, h.n)} + <tspan class="zv-vraag">x</tspan> H₂O`}</text>`;
  s += `<text x="360" y="340" text-anchor="middle" class="zv-noot">massa kroesje zelf al afgetrokken</text>`;
  return s + '</svg>';
}

/* Ionen in een maatkolf: verhouding zichtbaar. o.toon = concentraties tonen */
export function maatkolf(r, o = {}) {
  const P = Z.pos(r.p), N = Z.neg(r.n), [a, b] = Z.verhouding(r.p, r.n);
  const nP = Math.min(12, 4 * a), nN = 4 * b;
  let s = `<svg class="zv-svg" viewBox="0 0 720 380" role="img" aria-label="Maatkolf met ${esc(Z.zoutNaam(r.p, r.n))}-oplossing: per formule-eenheid ${a} ${esc(P.naam)}-ion${a > 1 ? 'en' : ''} en ${b} ${esc(N.naam)}-ion${b > 1 ? 'en' : ''}">`;
  s += `<path d="M150,40 L190,40 L190,150 Q300,190 300,280 Q300,350 170,350 Q40,350 40,280 Q40,190 150,150 Z" class="zv-kolf"/><line x1="148" y1="95" x2="192" y2="95" class="zv-streep"/>`;
  s += `<path d="M50,250 Q60,190 150,160 L190,160 Q280,190 290,250 Q300,345 170,345 Q40,345 50,250 Z" class="zv-vloeistof"/>`;
  /* vaste plekken in de kolf, in een vaste door elkaar gehusselde volgorde */
  const PLEK = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const x = 72 + c * 33 + (r % 2) * 16, y = 196 + r * 30; if (Math.abs(x - 170) < Math.min(108, 50 + (y - 180) * 1.6) && y < 300) PLEK.push([x, y]); }
  const volg = PLEK.map((_, k) => (k * 17) % PLEK.length); let i = 0; const plek = () => PLEK[volg[i++ % PLEK.length]];
  for (let k = 0; k < nP; k++) { const [x, y] = plek(); s += `<circle cx="${x}" cy="${y}" r="11" class="zv-pos"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="zv-ion">+</text>`; }
  for (let k = 0; k < nN; k++) { const [x, y] = plek(); s += `<circle cx="${x}" cy="${y}" r="9" class="zv-neg"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="zv-ion">−</text>`; }
  s += `<text x="170" y="30" text-anchor="middle" class="zv-noot">${K(r.V, 1)} mL</text>`;
  s += `<text x="340" y="80" class="zv-st">${Z.formule(r.p, r.n)}(s) →</text><text x="340" y="112" class="zv-st">${a > 1 ? a + ' ' : ''}${Z.ionF(P, true)}(aq) + ${b > 1 ? b + ' ' : ''}${Z.ionF(N, false)}(aq)</text>`;
  s += `<circle cx="352" cy="160" r="11" class="zv-pos"/><text x="352" y="165" text-anchor="middle" class="zv-ion">+</text><text x="372" y="166" class="zv-noot">${esc(P.naam)}-ion</text>`;
  s += `<circle cx="352" cy="196" r="9" class="zv-neg"/><text x="352" y="201" text-anchor="middle" class="zv-ion">−</text><text x="372" y="202" class="zv-noot">${esc(N.naam)}-ion</text>`;
  if (o.toon) {
    s += `<text x="340" y="252" class="zv-st">[${Z.ionF(P, true)}] = ${K(r.cz * a, 3)} M</text><text x="340" y="284" class="zv-st">[${Z.ionF(N, false)}] = ${K(r.cz * b, 3)} M</text>`;
  } else s += `<text x="340" y="252" class="zv-st">${K(r.m ?? r.mol * r.M, 2)} g in ${K(r.V, 1)} mL</text>`;
  return s + '</svg>';
}

/* Neerslag: twee bekers en een tabel begin / reactie / eind in mmol. o.toon = alles tonen */
export function neerslag(n, o = {}) {
  const P = Z.pos(n.ns.p), N = Z.neg(n.ns.n), z = Z.formule(n.ns.p, n.ns.n);
  const beker = (x, kleur, tekst, sub) => `<path d="M${x},40 L${x},150 Q${x},166 ${x + 16},166 L${x + 104},166 Q${x + 120},166 ${x + 120},150 L${x + 120},40" class="zv-beker"/><rect x="${x + 3}" y="80" width="114" height="83" rx="10" fill="${kleur}" class="zv-vl"/><text x="${x + 60}" y="190" text-anchor="middle" class="zv-noot">${tekst}</text><text x="${x + 60}" y="210" text-anchor="middle" class="zv-noot">${sub}</text>`;
  let s = `<svg class="zv-svg" viewBox="0 0 720 400" role="img" aria-label="Neerslagreactie: ${esc(M.neerslagVgl(n.ns))}">`;
  s += beker(20, '#e0ecff', `${K(n.V1, 1)} mL ${K(n.c1, 3)} M`, esc(Z.zoutNaam(...n.z1)));
  s += `<text x="160" y="110" text-anchor="middle" class="zv-pijl">+</text>`;
  s += beker(180, '#fde8c8', `${K(n.V2, 1)} mL ${K(n.c2, 3)} M`, esc(Z.zoutNaam(...n.z2)));
  s += `<text x="330" y="110" text-anchor="middle" class="zv-pijl">→</text>`;
  s += beker(380, '#eef2f7', `${K(n.V1 + n.V2, 1)} mL`, 'na mengen');
  s += `<path d="M386,150 Q440,128 494,150 L494,158 Q440,166 386,158 Z" fill="${Z.KLEURHEX?.[Z.neerslagKleur?.(n.ns.p, n.ns.n)] || '#f4f4ef'}" class="zv-ns"/>`;
  // tabel
  const kol = [`${Z.ionF(P, true)}`, `${Z.ionF(N, false)}`, `${z}(s)`], X = [150, 320, 490, 660];
  const rij = (y, kop, waarden, cls = '') => `<text x="40" y="${y}" class="zv-tk">${kop}</text>${waarden.map((w, i) => `<text x="${X[i] + 85}" y="${y}" text-anchor="middle" class="zv-tw${cls}">${w}</text>`).join('')}`;
  s += `<line x1="30" y1="250" x2="700" y2="250" class="zv-lijn"/>` + kol.map((k, i) => `<text x="${X[i] + 85}" y="242" text-anchor="middle" class="zv-tk">${k}</text>`).join('');
  const t = o.toon, a = n.a, b = n.b;
  s += rij(278, 'begin (mmol)', [K(n.nPos, 2), K(n.nNeg, 2), '0']);
  s += rij(312, 'reactie', t ? [`− ${K(n.nZout * a, 2)}`, `− ${K(n.nZout * b, 2)}`, `+ ${K(n.nZout, 3)}`] : ['?', '?', '?']);
  s += `<line x1="30" y1="324" x2="700" y2="324" class="zv-lijn"/>`;
  s += rij(352, 'eind', t ? [K(n.nPos - n.nZout * a, 2), K(n.nNeg - n.nZout * b, 2), K(n.nZout, 3)] : ['?', '?', '?'], ' vet');
  s += `<text x="360" y="390" text-anchor="middle" class="zv-noot">${esc(M.neerslagVgl(n.ns))}</text>`;
  return s + '</svg>';
}
