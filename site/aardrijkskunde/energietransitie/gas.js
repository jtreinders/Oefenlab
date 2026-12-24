// Vooral vwo: de wereldmarkt van gas, LNG en stroom.
import { toon, schuif, seg, balken, koppel, nl, $ } from '../fotolab.js';
import { WERELDDATA } from '../weerlab/beeld/werelddata.js';
import { MAAND, GEBEURD, INVOER } from './gasdata.js';
import { markt } from './gasmodel.js';
const N = MAAND.length, idx = m => MAAND.findIndex(r => r[0] === m), na = (i, m) => MAAND[i][0] >= m;
const NAMEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'], naam = i => `${NAMEN[+MAAND[i][0].slice(5) - 1]} ${MAAND[i][0].slice(0, 4)}`;
const EU = '#b3261e', US = '#1f6f8b', JP = '#6d28d9', ST = '#7a5a12', VR = '#2f7d32';

/* ---------- kaart ---------- */
const X = lon => (lon + 180) * 4, Y = lat => (90 - lat) * 4;
const boog = (p, dik, lng) => dik < 1 ? '' : `<path d="M${p.map(([a, b]) => `${X(a)} ${Y(b)}`).join('L')}" fill="none" stroke="${lng ? US : ST}" stroke-width="${(3 + dik / 9).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round" ${lng ? 'stroke-dasharray="16 12"' : ''} opacity=".9"/>`;
const plek = (lon, lat, t, kant = 'start', dy = -16) => `<circle cx="${X(lon)}" cy="${Y(lat)}" r="8" fill="#fff" stroke="#111" stroke-width="4"/><text x="${X(lon) + (kant === 'start' ? 6 : kant === 'end' ? -6 : 0)}" y="${Y(lat) + dy}" text-anchor="${kant}">${t}</text>`;
const dicht = (lon, lat) => `<g transform="translate(${X(lon)} ${Y(lat)})"><circle r="21" fill="#b3261e" stroke="#fff" stroke-width="4"/><path d="M-9 -9L9 9M9 -9L-9 9" stroke="#fff" stroke-width="6"/></g>`;
export function gaskaart(i) { // dikte van de lijnen: ongeveer de hoeveelheid gas per jaar
  const rus = na(i, '2025-01') ? 16 : na(i, '2022-09') ? 25 : na(i, '2022-06') ? 60 : na(i, '2021-09') ? 110 : 150, vs = na(i, '2025-01') ? 76 : na(i, '2022-03') ? 52 : 19, hor = na(i, '2026-03');
  return `<svg class="gaskaart" viewBox="190 40 1230 370" role="img" aria-label="Wereldkaart met gasstromen naar Europa en Azië in ${naam(i)}. ${na(i, '2022-09') ? 'Er komt weinig gas uit Rusland.' : 'Het meeste gas voor Europa komt uit Rusland en Noorwegen.'} ${hor ? 'De Straat van Hormuz is dicht.' : ''}"><rect x="190" y="40" width="1230" height="370" fill="#dbe8ee"/><path d="${WERELDDATA.land.join('')}" fill="#e6dfcc" stroke="#b9ad92"/>
    ${boog([[73, 66], [45, 58], [20, 53], [7, 52]], rus)}${boog([[4, 61], [5, 53]], na(i, '2022-03') ? 90 : 80)}${boog([[4, 33], [2, 41], [4, 49]], 37)}${boog([[-93, 28.5], [-81, 24.5], [-72, 33], [-30, 45], [0, 50]], vs, 1)}
    ${boog([[51.5, 26], [56.8, 26.3], [60, 23], [52, 13], [43.3, 12.5], [33, 28], [32, 32], [11, 37.5], [-6, 36], [-10, 44], [0, 50]], hor ? 2 : na(i, '2025-01') ? 9 : 16, 1)}${boog([[56.8, 26.3], [66, 20], [80, 5], [98, 5], [105, 2], [118, 18], [135, 33]], hor ? 25 : 85, 1)}${boog([[116, -8], [122, 10], [137, 32]], 70, 1)}
    ${plek(5, 52, 'Europa', 'end', 34)}${plek(-93, 29, 'Verenigde Staten', 'middle', 44)}${plek(73, 66, 'Rusland', 'start', 40)}${plek(4, 61, 'Noorwegen', 'end')}${plek(51.5, 25.5, 'Qatar', 'end', 30)}${plek(137, 34, 'Japan', 'middle', -24)}${na(i, '2022-09') ? dicht(17, 55.5) : ''}${hor ? dicht(56.8, 26.3) : ''}</svg>
    <p class="sleutel"><span><i style="border-top:6px solid ${ST}"></i>buis</span><span><i style="border-top:6px dashed ${US}"></i>schip met LNG</span><span>dikker = meer gas (ongeveer)</span></p>`;
}
/* ---------- grafieken ---------- */
const B = 560, L = 48, R = 8, x = i => L + (B - L - R) * i / (N - 1);
function lijnen(reeks, max, stap, eenheid, H, nu, tot) {
  const y = v => H - 22 - (H - 34) * v / max, pad = k => { let s = '', aan = false; MAAND.forEach((r, i) => { if (i > tot || r[k] == null) { aan = false; return; } s += `${aan ? 'L' : 'M'}${x(i).toFixed(1)} ${y(r[k]).toFixed(1)}`; aan = true; }); return s; };
  const jaren = MAAND.map((r, i) => r[0].endsWith('-01') ? [i, r[0].slice(0, 4)] : null).filter(Boolean), ticks = []; for (let v = 0; v <= max; v += stap) ticks.push(v);
  return `<svg viewBox="0 0 ${B} ${H}" role="img" aria-label="${reeks.map(([k, n]) => `${n} in ${naam(nu)}: ${MAAND[nu][k] ?? 'onbekend'} ${eenheid}`).join('. ')}">${ticks.map(v => `<line x1="${L}" x2="${B - R}" y1="${y(v)}" y2="${y(v)}" stroke="#111" opacity=".1"/><text x="${L - 5}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${jaren.map(([i, j]) => `<text x="${x(i)}" y="${H - 6}">${j}</text><line x1="${x(i)}" x2="${x(i)}" y1="10" y2="${H - 22}" stroke="#111" opacity=".12"/>`).join('')}
    ${GEBEURD.filter(g => idx(g.m) <= tot).map(g => `<circle cx="${x(idx(g.m))}" cy="12" r="4" fill="${idx(g.m) === nu ? EU : '#8a8172'}"/>`).join('')}<line x1="${x(nu)}" x2="${x(nu)}" y1="10" y2="${H - 22}" stroke="#111" stroke-width="1.5"/>${reeks.map(([k, , kl, streep]) => `<path d="${pad(k)}" fill="none" stroke="${kl}" stroke-width="3" ${streep ? `stroke-dasharray="${streep}"` : ''}/>`).join('')}</svg>`;
}
const GAS = [[1, 'Europa', EU], [3, 'Japan (LNG)', JP, '3 4'], [2, 'Verenigde Staten', US, '9 5']];
const sleutel = r => `<p class="sleutel">${r.map(([, n, k, s]) => `<span><i style="border-top:4px ${s ? 'dashed' : 'solid'} ${k}"></i>${n}</span>`).join('')}</p>`;
export const gasbeeld = m => { const i = idx(m); return gaskaart(i); };
export const prijsbeeld = () => `<h3>Gasprijs, dollar per MWh</h3>${lijnen(GAS, 250, 50, 'dollar', 200, N - 1, N - 1)}${sleutel(GAS)}`;

/* ---------- 1. Tijdlijn ---------- */
const V = { maand: 0, onder: 'voorraad', open: {} };
export function gasmarkt(el) {
  let klok = null, vorige = 0, tel = 0;
  el.innerHTML = `<p class="small"><b>Vooral vwo</b></p><p>Speel af. Bij elke gebeurtenis stopt de tijd. Voorspel dan wat de gasprijs in Europa doet.</p>
    <div class="actions"><button type="button" class="btn" id="speel">▶ Speel af</button><button type="button" class="btn sec" id="vorig">← Gebeurtenis</button><button type="button" class="btn sec" id="volg">Gebeurtenis →</button></div>${schuif('maand', 'Maand', 0, N - 1, 1, V.maand)}
    <div id="zin" aria-live="polite"></div>${seg('onder', [['voorraad', 'gasvoorraad in de EU'], ['stroom', 'stroomprijs in Nederland']], 'Onderste grafiek', V.onder)}`;
  const stop = () => { cancelAnimationFrame(klok); klok = null; if ($('#speel')) $('#speel').textContent = V.maand >= N - 1 ? '▶ Opnieuw' : '▶ Speel af'; };
  const f = () => {
    const i = V.maand, r = MAAND[i], g = GEBEURD.find(q => q.m === r[0]), laatste = [...GEBEURD].reverse().find(q => q.m <= r[0]);
    $('#s-maand').value = i; $('#o-maand').textContent = naam(i);
    const toekomst = g && !V.open[g.m] && i + 3 < N; // eerst voorspellen, dan pas de lijn
    const t = V.onder === 'voorraad' ? [[5, 'gasvoorraad', VR]] : [[4, 'stroom', ST]];
    toon('', { kop: naam(i), onder: `Gas in Europa: ${r[1]} dollar per MWh. In de VS: ${r[2]}. ${r[5] ? `Voorraad in de EU: ${nl(r[5])} TWh.` : ''}`,
      grafiek: `${gaskaart(i)}<h3>Gasprijs, dollar per MWh</h3>${lijnen(GAS, 250, 50, 'dollar', 190, i, i)}${sleutel(GAS)}<h3>${V.onder === 'voorraad' ? 'Gasvoorraad in de EU, TWh' : 'Stroomprijs in Nederland, euro per MWh'}</h3>${lijnen(t, V.onder === 'voorraad' ? 1200 : 450, V.onder === 'voorraad' ? 400 : 150, V.onder === 'voorraad' ? 'TWh' : 'euro', 130, i, i)}` });
    const verschil = i + 3 < N ? MAAND[i + 3][1] / r[1] - 1 : 0, uit = verschil > .1 ? 'op' : verschil < -.1 ? 'neer' : 'gelijk';
    $('#zin').innerHTML = !g && !laatste ? '<div class="fb info">Een gewone tijd. Gas is overal goedkoop.</div>' : `<div class="fb info"><b>${(g || laatste).kop}${g ? '' : ` (${naam(idx(laatste.m))})`}.</b> ${(g || laatste).t}</div>${toekomst ? `<p>Wat doet de gasprijs in Europa in de drie maanden hierna?</p><div class="actions">${[['op', 'stijgt'], ['gelijk', 'blijft ongeveer gelijk'], ['neer', 'daalt']].map(([k, n]) => `<button type="button" class="btn sec" data-gok="${k}">${n}</button>`).join('')}</div>` : g && V.open[g.m] ? `<div class="fb ${V.open[g.m] === uit ? 'good' : 'bad'}"><b>${V.open[g.m] === uit ? 'Goed voorspeld.' : 'Anders dan je dacht.'}</b> Van ${r[1]} naar ${MAAND[i + 3][1]} dollar per MWh. ${uitleg(g.m)}</div>` : ''}`;
    el.querySelectorAll('[data-gok]').forEach(b => b.onclick = () => { V.open[g.m] = b.dataset.gok; f(); $('#speel').focus(); });
  };
  const naar = i => { stop(); V.maand = Math.max(0, Math.min(N - 1, i)); f(); stop(); };
  function tik(nu) { if (!el.isConnected || !$('#s-maand')) { klok = null; return; } tel += Math.max(0, Math.min(100, nu - vorige)); vorige = nu; if (tel > 170) { tel = 0; V.maand++; f(); if (V.maand >= N - 1 || GEBEURD.some(g => g.m === MAAND[V.maand][0])) return stop(); } klok = requestAnimationFrame(tik); }
  koppel(V, ['maand'], () => naar(V.maand)); koppel(V, ['onder'], f);
  $('#speel').onclick = () => { if (klok) return stop(); if (V.maand >= N - 1) { V.maand = 0; V.open = {}; f(); } $('#speel').textContent = 'Pauzeren'; vorige = performance.now(); tel = 0; klok = requestAnimationFrame(tik); };
  $('#volg').onclick = () => { const g = GEBEURD.find(q => idx(q.m) > V.maand); naar(g ? idx(g.m) : N - 1); }; $('#vorig').onclick = () => { const g = [...GEBEURD].reverse().find(q => idx(q.m) < V.maand); naar(g ? idx(g.m) : 0); };
  f(); stop();
}
const uitleg = m => ({
  '2020-04': 'Er was zoveel gas dat de voorraden snel vol raakten.', '2021-09': 'Veel vraag en weinig aanbod: kopers bieden tegen elkaar op.', '2022-02': 'Kopers waren bang dat er minder Russisch gas zou komen. In maart was de prijs nog hoger, daarna zakte hij even.',
  '2022-06': 'In augustus was gas ongeveer tien keer zo duur als in een gewoon jaar. Landen wilden hun voorraad vullen, wat het ook kostte.', '2022-09': 'De voorraden waren bijna vol en het was warm in het najaar. Er was even minder vraag.', '2023-01': 'Er was genoeg voorraad. De angst voor een tekort verdween.',
  '2025-01': 'Het was al lang bekend dat het contract zou stoppen. De handel had er rekening mee gehouden. In het voorjaar is er ook minder gas nodig.', '2026-01': 'De kou in de VS ging snel voorbij. Maar eind februari begon een oorlog in het Midden-Oosten.', '2026-03': 'De prijs maakte in maart al een sprong. Daarna leek het even mee te vallen. Vanaf de zomer steeg hij weer, omdat Europa moest concurreren met Azië om zijn voorraad te vullen.'
})[m] || '';

/* ---------- 2. Wat als? ---------- */
const W = { jaar: 2025, rus: 'nee', hormuz: 'ja', vs: 'nee', kou: 'nee', sparen: 0, bod: 0, voorraad: 90 };
const JN = [['nee', 'nee'], ['ja', 'ja']];
export function watals(el) {
  el.innerHTML = `<p class="small"><b>Vooral vwo</b></p><p>Kies een probleem. Zoek daarna een oplossing. Krijg je de gasprijs weer onder de 45 euro per MWh?</p>${seg('jaar', Object.entries(INVOER).map(([k, v]) => [k, v.naam]), 'Beginstand', W.jaar)}
    <h3>Wat gaat er mis?</h3>${seg('rus', JN, 'Rusland levert niets meer', W.rus)}${seg('hormuz', JN, 'De Straat van Hormuz is dicht', W.hormuz)}${seg('vs', JN, 'De VS houden de helft van hun LNG zelf', W.vs)}${seg('kou', JN, 'Strenge winter', W.kou)}
    <h3>Wat doe je eraan?</h3>${schuif('sparen', 'Minder gas gebruiken', 0, 25, 1, W.sparen)}${schuif('bod', 'Extra LNG kopen dat naar Azië ging', 0, 60, 5, W.bod)}${schuif('voorraad', 'Voorraad op 1 oktober', 50, 100, 5, W.voorraad)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => {
    const r = markt(W), b = INVOER[W.jaar]; $('#o-sparen').textContent = `${W.sparen}%`; $('#o-bod').textContent = `${W.bod} miljard m³`; $('#o-voorraad').textContent = `${W.voorraad}% vol`;
    const rij = [['Rusland', W.rus === 'ja' ? 0 : b.rus], ['Noorwegen', b.noor], ['LNG uit de VS', W.vs === 'ja' ? b.vs / 2 : b.vs], ['LNG uit Qatar', W.hormuz === 'ja' ? 0 : b.qatar], ['eigen gas en andere landen', b.rest], ['extra LNG', W.bod]];
    toon('', { kop: `Gas: ${r.gas >= 250 ? 'meer dan 250' : `ongeveer ${nl(Math.round(r.gas / 5) * 5)}`} euro per MWh`, onder: `Stroom op een uur dat een gascentrale nodig is: ${r.gas >= 250 ? 'meer dan 500' : `ongeveer ${nl(Math.round(r.stroom / 5) * 5)}`} euro per MWh. Gewoon is dat hier 90.`,
      grafiek: `<h3>Prijs, euro per MWh</h3>${balken([['gas, gewoon', 30, '30', '#b9ad92'], ['gas nu', r.gas, r.gas >= 250 ? '> 250' : nl(Math.round(r.gas)), EU], ['stroom, gewoon', 88, '88', '#b9ad92'], ['stroom nu', r.stroom, r.gas >= 250 ? '> 500' : nl(Math.round(r.stroom)), ST]], 530)}<h3>Waar komt het gas vandaan? Miljard m³ per jaar</h3>${balken(rij.map(([n, v]) => [n, v, nl(v), n.includes('LNG') ? US : ST]), 160)}<h3>Tekort en oplossing, miljard m³</h3>${balken([...Object.entries(r.weg).map(([n, v]) => [n, v, `−${nl(v)}`, EU]), ...Object.entries(r.bij).filter(([, v]) => v).map(([n, v]) => [n, Math.abs(v), `${v > 0 ? '+' : '−'}${nl(Math.abs(v))}`, v > 0 ? VR : EU])], 160)}` });
    const dl = 100 * r.deel; let t = dl > 1 ? `<b>Er ontbreekt ${nl(dl)}% van al het gas.</b> ${dl > 23 ? 'Dat is veel meer dan in 2022. De regering moet gas gaan verdelen.' : dl > 12 ? 'Dat lijkt op 2022. Fabrieken stoppen en huishoudens betalen veel meer.' : 'Een klein tekort geeft al een grote prijsstijging, want mensen kunnen niet zomaar stoppen met stoken.'}` : dl < -1 ? '<b>Er is gas over.</b> De prijs daalt.' : '<b>Vraag en aanbod zijn in balans.</b>';
    if (W.bod >= 20) t += ` Jij koopt ${W.bod} miljard m³ LNG weg. Die schepen waren voor een ander. In 2026 kreeg Pakistan ruim 70% minder LNG.`;
    else if (W.hormuz === 'ja' && W.jaar == 2025) t += ' Europa haalt maar weinig gas uit Qatar. Toch raakt het Europa: de kopers uit Azië zoeken nu dezelfde schepen als wij.';
    if (r.gas < 45 && Object.keys(r.weg).length) t += ' <b>Gelukt: de prijs is bijna gewoon.</b>'; $('#zin').innerHTML = t; };
  koppel(W, ['jaar', 'rus', 'hormuz', 'vs', 'kou', 'sparen', 'bod', 'voorraad'], f); f();
}
