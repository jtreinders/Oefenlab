/* =====================================================================
   Industriële chemie – tekeningen (SVG): blokschema, atoomeconomie, rendement
   ===================================================================== */
import * as M from './model.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const pijlDef = `<defs><marker id="ic-pk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b1b1b"/></marker>
  <marker id="ic-pkv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ic-vakvul"/></marker></defs>`;
const num = (x, y, n, vraag) => `<g class="ic-num${vraag ? ' vraag' : ''}"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}" text-anchor="middle">${n}</text></g>`;
const lijst = (st, max = 3) => st.length > max ? st.slice(0, max).join(', ') + ', …' : st.join(', ');
const ton = m => Number.isFinite(m) ? `${M.komma(m, 1)} t/h` : '? t/h';

/* Blokschema met reactor (R), scheiding (S) en recycling.
   o.massa: object uit M.blokschema of null; o.vraag: stroomnummer dat oplicht;
   o.verberg: stroomnummer waarvan de stoffen en massa verborgen zijn. */
export function blokschema(p, o = {}) {
  const st = M.stromen(p), b = o.massa, rec = p.conversie < 100, bij = p.rechts.length > 1;
  const mas = n => b ? ton(b['s' + n]) : '';
  /* stoffen onder elkaar, met de massa eronder */
  const tekst = (n, x, y, anker = 'middle') => {
    if (o.verberg === n) return `<text x="${x}" y="${y}" text-anchor="${anker}" class="ic-st">?</text>`;
    const r = st[n].map((t, i) => `<tspan x="${x}" dy="${i ? 21 : 0}">${esc(t)}</tspan>`).join('');
    return `<text x="${x}" y="${y}" text-anchor="${anker}" class="ic-st">${r}${b ? `<tspan x="${x}" dy="21" class="ic-m">${mas(n)}</tspan>` : ''}</text>`;
  };
  const hl = n => o.vraag === n ? ' ic-hl' : '';
  let h = `<svg class="ic-svg" viewBox="0 0 720 400" role="img" aria-label="Blokschema van de productie van ${esc(p.naam)}">${pijlDef}`;
  h += `<rect class="ic-blok" x="270" y="170" width="110" height="80" rx="8"/><text x="325" y="207" text-anchor="middle" class="ic-bl">R</text><text x="325" y="232" text-anchor="middle" class="ic-bs">reactor</text>`;
  h += `<rect class="ic-blok" x="470" y="170" width="110" height="80" rx="8"/><text x="525" y="207" text-anchor="middle" class="ic-bl">S</text><text x="525" y="232" text-anchor="middle" class="ic-bs">scheiding</text>`;
  // stroom 1
  h += `<line class="ic-s${hl(1)}" x1="10" y1="210" x2="${rec ? 170 : 268}" y2="210" ${rec ? '' : 'marker-end="url(#ic-pk)"'}/>${num(60, 210, 1, o.vraag === 1)}${tekst(1, 10, 250, 'start')}`;
  if (rec) {
    h += `<circle cx="180" cy="210" r="9" class="ic-meng"/>`;
    h += `<line class="ic-s${hl(2)}" x1="189" y1="210" x2="268" y2="210" marker-end="url(#ic-pk)"/>${num(226, 210, 2, o.vraag === 2)}`;
    if (b) h += `<text x="226" y="186" text-anchor="middle" class="ic-m">${o.verberg === 2 ? '?' : mas(2)}</text>`;
    h += `<polyline class="ic-s ic-rec${hl(6)}" points="525,168 525,90 180,90 180,199" fill="none" marker-end="url(#ic-pk)"/>${num(250, 90, 6, o.vraag === 6)}`;
    h += o.verberg === 6 ? `<text x="380" y="70" text-anchor="middle" class="ic-st">?</text>` : `<text x="380" y="50" text-anchor="middle" class="ic-st">${esc(st[6].join(', '))}${b ? `<tspan x="380" dy="21" class="ic-m">${mas(6)}</tspan>` : ''}</text>`;
    h += `<text x="380" y="116" text-anchor="middle" class="ic-noot">recycling</text>`;
  }
  // stroom 3
  h += `<line class="ic-s${hl(3)}" x1="382" y1="210" x2="468" y2="210" marker-end="url(#ic-pk)"/>${num(425, 210, 3, o.vraag === 3)}`;
  h += o.verberg === 3 ? `<text x="425" y="290" text-anchor="middle" class="ic-st">?</text>` : `<text x="425" y="290" text-anchor="middle" class="ic-st ic-klein">${st[3].map((t, i) => `<tspan x="425" dy="${i ? 19 : 0}">${esc(t)}</tspan>`).join('')}${b ? `<tspan x="425" dy="19" class="ic-m">${mas(3)}</tspan>` : ''}</text>`;
  // stroom 4
  h += `<line class="ic-s ic-prod${hl(4)}" x1="582" y1="210" x2="710" y2="210" marker-end="url(#ic-pkv)"/>${num(625, 210, 4, o.vraag === 4)}${tekst(4, 712, 165, 'end')}`;
  // stroom 5
  if (bij) h += `<line class="ic-s${hl(5)}" x1="525" y1="252" x2="525" y2="340" marker-end="url(#ic-pk)"/>${num(525, 296, 5, o.vraag === 5)}${tekst(5, 545, 330, 'start')}`;
  return h + `</svg>`;
}

/* Staafdiagram atoomeconomie: beginstoffen links, producten rechts. */
export function atoomeconomie(p, o = {}) {
  const mL = M.massaLinks(p), W = 300, x0 = 200, kleur = ['ic-a', 'ic-b', 'ic-c'];
  let x = x0, h = `<svg class="ic-svg" viewBox="0 0 720 340" role="img" aria-label="Atoomeconomie van ${esc(p.naam)}">`;
  h += `<text x="20" y="96" class="ic-st">beginstoffen</text><text x="20" y="196" class="ic-st">producten</text>`;
  p.links.forEach(([c, f, n], i) => { const w = W * c * M.molmassa(f) / mL; h += `<rect x="${x}" y="70" width="${w}" height="44" class="${kleur[i]}"/>${w > 46 ? `<text x="${x + w / 2}" y="98" text-anchor="middle" class="ic-in">${c > 1 ? c + ' ' : ''}${M.mooi(f)}</text>` : ''}`; x += w; });
  x = x0;
  p.rechts.forEach(([c, f, n], i) => { const w = W * c * M.molmassa(f) / mL, g = i === p.gewenst; h += `<rect x="${x}" y="170" width="${w}" height="44" class="${g ? 'ic-gew' : 'ic-afv'}"/>${w > 46 ? `<text x="${x + w / 2}" y="198" text-anchor="middle" class="ic-in${g ? ' wit' : ''}">${c > 1 ? c + ' ' : ''}${M.mooi(f)}</text>` : ''}`; x += w; });
  h += `<text x="${x0 + W + 14}" y="98" class="ic-m">${M.komma(mL, 1)} u</text><text x="${x0 + W + 14}" y="198" class="ic-m">${M.komma(M.massaRechts(p), 1)} u</text>`;
  h += `<rect x="200" y="250" width="18" height="18" class="ic-gew"/><text x="226" y="265" class="ic-noot">gewenst product</text><rect x="400" y="250" width="18" height="18" class="ic-afv"/><text x="426" y="265" class="ic-noot">bijproduct of afval</text>`;
  h += `<text x="360" y="316" text-anchor="middle" class="ic-groot">atoomeconomie = ${o.verberg ? '?' : M.komma(M.atoomeconomie(p), 1) + ' %'}</text>`;
  return h + `</svg>`;
}

/* Staven rendement: theoretische en werkelijke opbrengst. */
export function rendement(theo, werkelijk, o = {}) {
  const max = Math.max(theo, werkelijk), W = 380, sc = W / max;
  let h = `<svg class="ic-svg" viewBox="0 0 720 300" role="img" aria-label="Theoretische en werkelijke opbrengst">`;
  h += `<text x="20" y="96" class="ic-st">theoretisch</text><rect x="190" y="70" width="${theo * sc}" height="44" class="ic-theo"/><text x="${200 + theo * sc}" y="98" class="ic-m">${o.verbergTheo ? '?' : M.komma(theo, 1) + ' kg'}</text>`;
  h += `<text x="20" y="176" class="ic-st">werkelijk</text><rect x="190" y="150" width="${werkelijk * sc}" height="44" class="ic-gew"/><text x="${200 + werkelijk * sc}" y="178" class="ic-m">${M.komma(werkelijk, 0)} kg</text>`;
  h += `<text x="360" y="262" text-anchor="middle" class="ic-groot">rendement = ${o.verberg ? '?' : M.komma(100 * werkelijk / theo, 1) + ' %'}</text>`;
  return h + `</svg>`;
}

/* E-factor: product tegenover afval */
export function efactor(prod, afval, o = {}) {
  const max = Math.max(prod, afval), sc = 380 / max;
  let h = `<svg class="ic-svg" viewBox="0 0 720 300" role="img" aria-label="Product en afval">`;
  h += `<text x="20" y="96" class="ic-st">product</text><rect x="190" y="70" width="${prod * sc}" height="44" class="ic-gew"/><text x="${200 + prod * sc}" y="98" class="ic-m">${M.komma(prod, 0)} kg</text>`;
  h += `<text x="20" y="176" class="ic-st">afval</text><rect x="190" y="150" width="${Math.max(2, afval * sc)}" height="44" class="ic-afv"/><text x="${200 + Math.max(2, afval * sc)}" y="178" class="ic-m">${M.komma(afval, 0)} kg</text>`;
  h += `<text x="360" y="262" text-anchor="middle" class="ic-groot">E-factor = ${o.verberg ? '?' : M.komma(afval / prod, 1)}</text>`;
  return h + `</svg>`;
}
