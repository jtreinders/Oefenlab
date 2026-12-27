import { startLab, toon, speelClip, vlak, pad, balken, schuif, seg, lijst, koppel, nl, $, B, H, L, R, T, O } from '../fotolab.js';
import { FOTO, CLIP } from './foto.js';
import { STATIONS, PAREN, STROMEN } from './data.js';
import { dichtheid, OMGEVING } from './model.js';
import { UITLEG, ONDERDELEN } from './inhoud.js';
import { HULP } from './uitleghulp.js';
import { filmvak, film, klok, vaart, vaartknop } from '../beweging.js';
import { bak } from './beeld.js';

const V = { stroom: 'golf', maand: 'jan', paar: 'noord', gok: '', temp: 2, zout: 35 };
const ROOD = '#b3261e', BLAUW = '#1f4f9e';
const MND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

/* De kaart is een gewone lengte-breedtekaart: 180° W tot 180° O, 70° Z tot 80° N, 1920 x 800 pixels. */
const X = lon => (lon + 180) / 360 * 1920, Y = lat => (80 - lat) / 150 * 800;
function opKaart(binnen, naam) {
  let s = $('#stage svg'); if (s) s.remove(); if (!binnen) return;
  $('#stage').insertAdjacentHTML('beforeend', `<svg class="op" viewBox="0 0 1920 800" role="img" aria-label="${naam}">${binnen}</svg>`);
}
const pijl = s => { const p = s.pad.map(([x, y]) => [X(x), Y(y)]), [a, b] = p.slice(-2), h = Math.atan2(b[1] - a[1], b[0] - a[0]), k = d => [b[0] - 40 * Math.cos(h + d), b[1] - 40 * Math.sin(h + d)], kl = s.soort === 'warm' ? ROOD : BLAUW;
  return `<path d="${pad(p)}" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="${pad([k(.55), b, k(-.55)])}" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="${pad(p)}" fill="none" stroke="${kl}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${s.soort === 'koud' ? 'stroke-dasharray="26 20" class="vaart"' : ''}/>${s.soort === 'warm' ? `<path class="vaart" d="${pad(p)}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 45"/>` : ''}<path d="${pad([k(.55), b, k(-.55)])}" fill="none" stroke="${kl}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`; };
const inzoom = s => { const xs = s.pad.map(p => X(p[0])), ys = s.pad.map(p => Y(p[1])), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), b = Math.max(420, x1 - x0 + 160, (y1 - y0 + 120) * 2), h = b / 2; const vx = Math.max(0, Math.min(1920 - b, (x0 + x1 - b) / 2)), vy = Math.max(0, Math.min(800 - h, (y0 + y1 - h) / 2));
  return `<svg class="inzoom" viewBox="${vx.toFixed(0)} ${vy.toFixed(0)} ${b.toFixed(0)} ${h.toFixed(0)}" role="img" aria-label="Uitvergroting van de ${s.naam}"><image href="foto/${FOTO[V.maand].f}" width="1920" height="800" preserveAspectRatio="none"/>${pijl(s)}</svg>`; };
const LEGENDA = `<p class="sleutel">${[['#c92600', '29 °C'], ['#ff8900', '25 °C'], ['#62cc00', '20 °C'], ['#297fce', '14 °C'], ['#760671', '4 °C']].map(([k, t]) => `<span><i style="border-top:12px solid ${k}"></i>${t}</span>`).join('')}</p>`;

/* ---------- 1. Zeestromen op de kaart ---------- */
function kaart(el) {
  el.innerHTML = `<p>De kleuren laten zien hoe warm het zeewater echt was. Kies een zeestroom. Klopt de kleur met de naam warm of koud?</p>
    ${lijst('stroom', STROMEN.map(s => [s.id, s.naam]), 'Kies een zeestroom', V.stroom)}${seg('maand', [['jan', 'januari'], ['apr', 'april'], ['jul', 'juli'], ['okt', 'oktober']], 'Maand in 2025', V.maand)}<div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const s = STROMEN.find(x => x.id === V.stroom); $('#zin').innerHTML = `<b>${s.naam}: een ${s.soort === 'warm' ? 'warme' : 'koude'} zeestroom.</b> ${s.t}`;
    toon(V.maand, { kop: s.naam, onder: `${s.soort === 'warm' ? 'Rode pijl met witte stippen: warm.' : 'Blauwe, onderbroken pijl: koud.'} De pijl geeft ongeveer aan waar het water stroomt. De onderste kaart is uitvergroot. Grijs is land of zee-ijs.`, grafiek: inzoom(s) + vaartknop() + LEGENDA }); opKaart(pijl(s), `Pijl voor de ${s.naam}`); vaart(); };
  koppel(V, ['stroom', 'maand'], f); f();
}

/* ---------- 2. Vergelijk twee plaatsen ---------- */
function grafiek(p) {
  const a = STATIONS[p.a], b = STATIONS[p.b], alles = [...a.t, ...b.t], lo = Math.min(0, 5 * Math.floor(Math.min(...alles) / 5)), hi = 5 * Math.ceil(Math.max(...alles) / 5);
  const x = i => L + 14 + (B - L - R - 28) * i / 11, y = v => H - O - (H - O - T) * (v - lo) / (hi - lo), st = hi - lo > 30 ? 10 : 5, tik = []; for (let v = lo; v <= hi; v += st) tik.push(v);
  return vlak(`<path class="lijn" d="${pad(a.t.map((v, i) => [x(i), y(v)]))}"/><path class="lijn2" d="${pad(b.t.map((v, i) => [x(i), y(v)]))}"/>${lo < 0 ? `<line x1="${L}" x2="${B - R}" y1="${y(0)}" y2="${y(0)}" stroke="#b9b09c"/>` : ''}
    ${tik.map(v => `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v < 0 ? '−' + -v : v}</text>`).join('')}${MND.map((m, i) => i % 2 ? '' : `<text x="${x(i)}" y="${H - O + 14}" text-anchor="middle">${m}</text>`).join('')}`, 'maand', 'temperatuur (°C)', `Gemiddelde temperatuur per maand. Januari: ${a.naam} ${nl(a.t[0], 0)}, ${b.naam} ${nl(b.t[0], 0)} graden. Juli: ${a.naam} ${nl(a.t[6], 0)}, ${b.naam} ${nl(b.t[6], 0)} graden.`)
    + `<p class="sleutel"><span><i style="border-top:3px solid #7a5a12"></i>${a.naam}</span><span><i style="border-top:3px dashed #1f6f8b"></i>${b.naam}</span></p>`;
}
const stippen = p => ['a', 'b'].map(k => { const s = STATIONS[p[k]], x = X(s.lon), y = Y(s.lat), links = x > 1500 || (k === 'a' && p.id === 'kaap'); return `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#111" stroke-width="6"/><text x="${x + (links ? -28 : 28)}" y="${y + 15}" text-anchor="${links ? 'end' : 'start'}" font-size="46" font-weight="700" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">${s.naam}</text>`; }).join('');
function plaatsen(el) {
  el.innerHTML = `<p>Twee plaatsen aan zee. Waar is het in januari warmer? Kies eerst zelf.</p>${lijst('paar', PAREN.map(p => [p.id, p.naam]), 'Kies een paar', V.paar)}<div id="gok"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const nieuw = () => { V.gok = ''; const p = PAREN.find(x => x.id === V.paar), br = s => `${nl(Math.abs(s.lat), 0)}° ${s.lat > 0 ? 'NB' : 'ZB'}`;
    $('#gok').innerHTML = seg('gok', ['a', 'b'].map(k => [k, `${STATIONS[p[k]].naam} (${br(STATIONS[p[k]])})`]), 'Warmer in januari', ''); $('#zin').textContent = 'Kijk op de kaart naar de kleur van de zee bij elke plaats.';
    toon('jan', { kop: p.naam, onder: 'De kaart toont het zeewater op 15 januari 2025.' }); opKaart(stippen(p), `${STATIONS[p.a].naam} en ${STATIONS[p.b].naam} op de kaart`);
    koppel(V, ['gok'], () => { const w = STATIONS[p.a].t[0] > STATIONS[p.b].t[0] ? 'a' : 'b', d = Math.abs(STATIONS[p.a].t[0] - STATIONS[p.b].t[0]);
      $('#zin').innerHTML = `<b>${V.gok === w ? 'Goed gekozen.' : 'Nee, andersom.'}</b> In ${STATIONS[p[w]].naam} is het in januari gemiddeld ${nl(d, 0)} graden warmer. ${p.t}`;
      toon('jan', { kop: p.naam, onder: `Meetperiodes: ${STATIONS[p.a].naam} ${STATIONS[p.a].per}, ${STATIONS[p.b].naam} ${STATIONS[p.b].per}.`, grafiek: grafiek(p) }); }); };
  koppel(V, ['paar'], nieuw); nieuw();
}

const kg = v => `${v.toFixed(1).replace('.', ',').replace(/^1/, '1\u202f')} kg/m³`;
/* ---------- 3. Zinkt het water? ---------- */
function zinken(el) {
  el.innerHTML = `<p>Je hebt een bak zeewater. De zee eromheen is ${OMGEVING.T} °C en bevat ${OMGEVING.S} gram zout per kilo. Maak jouw water zo dat het zinkt.</p>
    ${schuif('temp', 'Temperatuur', -1.5, 28, .5, V.temp)}${schuif('zout', 'Zout per kilo water', 30, 38, .5, V.zout)}<div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>
    <div class="actions"><button type="button" class="btn sec" id="film">▶ ${CLIP.band.knop}</button></div>`;
  const f = () => { const r = dichtheid(V.temp, V.zout), z = dichtheid(OMGEVING.T, OMGEVING.S), d = r - z; $('#o-temp').textContent = `${nl(V.temp, 1)} °C`.replace('-', '−'); $('#o-zout').textContent = `${nl(V.zout, 1)} gram`;
    $('#uit').innerHTML = balken([['jouw water', Math.max(1, r - 1015), kg(r), '#7a5a12'], ['zee eromheen', z - 1015, kg(z), '#1f6f8b']], 17);
    $('#zin').innerHTML = Math.abs(d) < .05 ? '<b>Even zwaar.</b> Het water blijft zweven.' : d > 0 ? '<b>Jouw water zinkt.</b> Het is zwaarder dan de zee eromheen. Zo zakt koud, zout water bij Groenland naar de diepte.' : '<b>Jouw water drijft.</b> Het is lichter dan de zee eromheen.';
    toon('', { kop: 'Koud en zout is zwaar', onder: 'De verschillen lijken klein. Toch zijn ze groot genoeg om water kilometers diep te laten zakken. De balken beginnen bij 1015 kg/m³. In het vergrootglas zijn de verschillen sterk overdreven.', grafiek: filmvak(`Bak zeewater in de zee. Jouw water ${Math.abs(d) < .05 ? 'zweeft' : d > 0 ? 'zinkt' : 'drijft'}.`, 430) }); const begin = klok(); film(t => bak(V.temp, V.zout, OMGEVING, d, t, begin)); };
  koppel(V, ['temp', 'zout'], f); f(); $('#film').onclick = () => speelClip('band');
}

for (const u of UITLEG) if (u.paar) { const p = PAREN.find(x => x.id === u.paar); u.grafiek = () => grafiek(p); }
startLab({ app: 'zeestromen', foto: FOTO, clip: CLIP, begin: 'jan', uitleg: UITLEG, hulp: HULP, onderdelen: ONDERDELEN,
  proeven: [['kaart', 'Zeestromen op de kaart', kaart], ['plaatsen', 'Vergelijk twee kusten', plaatsen], ['zinken', 'Zinkt het water?', zinken]],
  samen: [['Warme zeestroom', 'komt van de evenaar · maakt de kust milder'], ['Koude zeestroom', 'komt uit het koude gebied · maakt de kust koeler en droger']],
  verder: [['../weerlab/index.html', 'Weer en klimaat: berg en regen'], ['../weerlab/index.html?deel=wereld', 'Klimaten van de wereld'], ['../verdieping/index.html?proef=klimaat', 'Klimaatverandering']] });
