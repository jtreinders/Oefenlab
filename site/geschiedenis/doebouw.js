/* Doe-onderdelen voor de geschiedenislabs met stappenlab.js: foto's met aan te klikken punten en een rij besluiten. Geen DOM.
   Gebruikt door Eerste Wereldoorlog, Interbellum, Tweede Wereldoorlog en Stemrecht en grondwet.
   Punten: {punten: [[x, y, naam, tekst], …], samen}; x en y zijn delen van de foto (0 tot 1). In het lab staan V.punt (nummer of null) en V.zien. */
const INKT = '#16233b', GEEL = '#ffd24d', VAK = '#8a4826';
const klem = (x, a, b) => Math.max(a, Math.min(b, x));

/** Genummerde rondjes over een foto. K = {x, y, b, h}: de plaats van de foto in het beeld. */
export const punten = (K, P, kies = null, zien = []) => P.punten.map(([x, y, naam], i) => {
  const cx = klem(K.x + x * K.b, K.x + 17, K.x + K.b - 17).toFixed(1), cy = klem(K.y + y * K.h, K.y + 17, K.y + K.h - 17).toFixed(1), aan = kies === i;
  return `<g data-klik="p${i}" role="button" tabindex="0" aria-label="Punt ${i + 1}: ${naam}${zien.includes(i) ? ' (bekeken)' : ''}"><circle cx="${cx}" cy="${cy}" r="23" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="14.5" fill="${aan ? VAK : zien.includes(i) ? '#fff' : GEEL}" stroke="${aan ? '#fff' : INKT}" stroke-width="2.5"/><text x="${cx}" y="${(+cy + 6).toFixed(1)}" font-size="17" font-weight="700" text-anchor="middle" fill="${aan ? '#fff' : INKT}">${i + 1}</text></g>`;
}).join('');
const zienVan = (V, foto) => V.zien?.[foto] || [];
export const puntBeeld = (V, foto) => ({punten: true, kies: V.punt ?? null, zien: zienVan(V, foto)});
export function puntKies(V, foto, i) { V.punt = i; V.zien = {...V.zien, [foto]: [...new Set([...zienVan(V, foto), i])]}; }
export const puntKlik = (naam, V, foto) => { if (/^p\d+$/.test(naam)) puntKies(V, foto, +naam.slice(1)); };
/** Tekst en knop naast een foto met punten, voor vrij.bediening. */
export function puntVelden(V, foto, P) {
  const n = P.punten.length, i = V.punt < n ? V.punt ?? null : null, klaar = zienVan(V, foto).length >= n, p = P.punten[i];
  return [{soort: 'html', html: p ? `<div class="fb info"><b>${i + 1}. ${p[2]}.</b> ${p[3]}</div>` : `<p class="klikhier"><b>Klik een nummer aan in het beeld.</b> Er zijn ${n} punten.</p>`},
    {soort: 'doe', label: p ? 'Volgend punt' : 'Naar punt 1', doe: W => puntKies(W, foto, p ? (i + 1) % n : 0)},
    {soort: 'html', html: klaar ? `<div class="fb good"><b>Je hebt alles bekeken.</b> ${P.samen}</div>` : ''}];
}

/** Een rij besluiten. L = [{d, vraag, opties: [{t, g, echt?, …}], echt}]; V[k] = lijst met gekozen nummers, V[k + 'Uit'] = de uitkomst staat open. */
export const gekozen = (V, k, L) => (V[k] || []).map((j, i) => L[i].opties[j]);
export function besluitVelden(V, k, L, {volgende = 'Volgende besluit', slot = ''} = {}) {
  const K = V[k] || [], uit = V[k + 'Uit'], i = uit ? K.length - 1 : K.length, b = L[i], opnieuw = {soort: 'doe', label: 'Opnieuw', doe: W => { W[k] = []; W[k + 'Uit'] = false; }}, leeg = {soort: 'html', html: ''};
  if (!b) return [{soort: 'html', html: `<div class="fb info"><b>Klaar.</b> Bij ${K.filter((j, n) => L[n].opties[j].echt).length} van de ${L.length} besluiten koos je hetzelfde als toen. ${slot}</div><ul>${L.map((x, n) => `<li><b>${x.d}:</b> ${x.opties[K[n]].t}</li>`).join('')}</ul>`}, opnieuw];
  const kop = `<p class="small">Besluit ${i + 1} van ${L.length} · ${b.d}</p>`;
  if (!uit) return [{soort: 'html', html: `${kop}<p><b>${b.vraag}</b></p>`}, ...b.opties.map((o, j) => ({soort: 'doe', label: o.t, doe: W => { W[k] = [...K, j]; W[k + 'Uit'] = true; }}))];
  const o = b.opties[K[i]];   // lege velden houden de knop op dezelfde plek, zodat de focus blijft staan
  return [{soort: 'html', html: `${kop}<p>Jij koos: <b>${o.t}</b></p><div class="fb info"><b>Gevolg.</b> ${o.g}</div><div class="fb ${o.echt ? 'good' : 'hint'}"><b>In het echt.</b> ${b.echt}</div>`}, ...Array(K[i]).fill(leeg), {soort: 'doe', label: i < L.length - 1 ? volgende : 'Bekijk het overzicht', doe: W => { W[k + 'Uit'] = false; }}, opnieuw];
}
