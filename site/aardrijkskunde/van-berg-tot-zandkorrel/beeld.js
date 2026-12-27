// Bewegende tekeningen bij Van berg tot zandkorrel. Tempo en sterkte volgen model.js; vormen zijn schematisch.
import { INKT, WATER, DIEP, lijnpad, opLijn, stip, toeval, tekst, wolk } from '../beweging.js';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ROTS = { graniet: ['#a9a4a0', '#6d6763'], zandsteen: ['#d8b27a', '#a77f45'], kalksteen: ['#e3dcc6', '#b5ab8c'] };
const spikkels = (soort, n = 46) => Array.from({ length: n }, (_, i) => `<circle cx="${(210 + toeval(i, 1) * 480).toFixed(0)}" cy="${(180 + toeval(i, 2) * 200).toFixed(0)}" r="${2 + toeval(i, 3) * 4}" fill="${ROTS[soort][1]}" opacity=".6"/>`).join('');

/* ---------- 1. Rots breekt af ---------- */
export function rots(w, soort, temp, t) { // w = uitkomst van verwering()
  const [k, r] = ROTS[soort], soortw = w.sterkste, kracht = soortw ? w[soortw] / 100 : 0, c = (t / 7) % 1; // één ronde duurt 7 seconden
  let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 380H900V430H0Z" fill="#a5814f" stroke="${INKT}" stroke-width="2"/>`, uitleg = '';
  const blok = (x0, x1, dx, rot = 0) => `<g transform="translate(${dx} 0) rotate(${rot} ${x1} 382)"><path d="M${x0} 382L${x0 + 6} 190L${(x0 + x1) / 2} 160L${x1 - 4} 176L${x1} 382Z" fill="${k}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/></g>`;
  if (soortw === 'vorst') { const ijs = c > .35 && c < .8, wijd = 10 + (c < .35 ? 0 : c < .5 ? (c - .35) / .15 : 1) * 34 * kracht, val = klem((c - .8) / .2), kop = 420;
    s += blok(170, kop, 0) + `<path d="M${kop} 176L${kop + wijd} 176L${kop + 4} 330Z" fill="${ijs ? '#eaf6ff' : WATER}" stroke="${INKT}" stroke-width="2" opacity="${val ? 1 - val : 1}"/>${ijs ? `<path d="M${kop - 30} 230H${kop - 4}M${kop + wijd + 4} 230H${kop + wijd + 30}M${kop - 22} 222L${kop - 32} 230L${kop - 22} 238M${kop + wijd + 22} 222L${kop + wijd + 32} 230L${kop + wijd + 22} 238" stroke="#b3261e" stroke-width="5" fill="none"/>` : ''}` + blok(kop + 4, 690, wijd - 6, val * 24 * kracht);
    uitleg = c < .35 ? 'overdag: water loopt in de scheur' : c < .8 ? 'het vriest: ijs heeft meer ruimte nodig' : 'de scheur is wijder, een stuk breekt af';
  } else if (soortw === 'zon') { const dag = c < .5, uit = Math.sin(c * Math.PI * 2) > 0 ? Math.sin(c * Math.PI * 2) : 0, los = (t / 21) % 1 * 60 * kracht;
    if (!dag) s += `<rect width="900" height="380" fill="#1f2c52"/>${Array.from({ length: 24 }, (_, i) => `<circle cx="${toeval(i, 1) * 900}" cy="${toeval(i, 2) * 150}" r="2" fill="#fff"/>`).join('')}`;
    s += `<circle cx="${120 + c * 2 * 660}" cy="${dag ? 90 : -90}" r="38" fill="#ffd23f" stroke="#e0a800" stroke-width="4"/><path d="M190 382Q190 180 450 170Q710 180 710 382Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>`;
    for (let i = 0; i < 3; i++) { const o = i * 16; s += `<path d="M${214 + o} 382Q${214 + o} ${204 + o} 450 ${194 + o}Q${686 - o} ${204 + o} ${686 - o} 382" fill="none" stroke="${r}" stroke-width="2"/>`; }
    s += `<path d="M560 ${176 - uit * 14}Q708 ${196 - uit * 10} ${712 + uit * 10} 330L${694 + uit * 8} 332Q690 212 556 ${194 - uit * 8}Z" transform="translate(${los} ${los * .9})" fill="${dag ? '#e08a5a' : k}" stroke="${INKT}" stroke-width="3"/>`;
    uitleg = dag ? 'dag: de buitenkant wordt heet en zet uit' : 'nacht: de buitenkant koelt af en krimpt';
  } else if (soortw === 'wortels') { const g = 4 + ((t / 14) % 1) * 30 * kracht;
    s += blok(170, 440, -g / 2) + blok(452, 700, g / 2, 0) + `<path d="M446 176C440 230 452 270 446 ${330}" fill="none" stroke="#6b4a2d" stroke-width="${8 + g}" stroke-linecap="round"/><path d="M446 250Q410 262 390 300M448 230Q490 250 506 292" fill="none" stroke="#6b4a2d" stroke-width="${3 + g * .25}" stroke-linecap="round"/><path d="M446 184V96" stroke="#6b4a2d" stroke-width="${14 + g * .3}"/>${[[446, 58, 46], [406, 84, 32], [488, 84, 32]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#3f8a3c" stroke="${INKT}" stroke-width="2"/>`).join('')}<path d="M400 210H372M382 200L370 210L382 220M494 210H522M512 200L524 210L512 220" stroke="#b3261e" stroke-width="5" fill="none"/>`;
    uitleg = 'de wortel wordt elk jaar dikker en duwt de rots uit elkaar';
  } else if (soortw === 'chemisch') { const f = (t / 16) % 1, kalk = soort === 'kalksteen', diep = f * 90 * kracht;
    s += wolk(300, 50, 1.2) + wolk(600, 46, 1.1) + `<path d="M170 382L176 ${190 + diep * .25}Q300 ${168 + diep * .5} 420 ${176 + diep * .3}T700 ${184 + diep * .5}L710 382Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>`;
    if (kalk) s += `<path d="M436 178Q428 230 ${440 - diep * .5} ${270}Q${400 - diep} ${330} 440 352Q${500 + diep} ${330} ${460 + diep * .5} 270Q452 230 456 178Z" fill="#5b5344" stroke="${INKT}" stroke-width="2"/>`;
    else for (let i = 0; i < 30 * kracht; i++) { const u = (t * .16 + toeval(i, 5)) % 1; s += stip(190 + toeval(i, 6) * 500 + u * 30, 190 + u * 186, 4, '#b4673a'); }
    for (let i = 0; i < 40; i++) { const u = (t * 1.2 + toeval(i, 7)) % 1, x = 190 + toeval(i, 8) * 510; s += `<path d="M${x.toFixed(0)} ${(76 + u * 110).toFixed(0)}l-3 12" stroke="${DIEP}" stroke-width="3" stroke-linecap="round"/>`; }
    if (kalk) for (let i = 0; i < 16; i++) { const u = (t * .22 + i / 16) % 1, [x, y] = opLijn([[446, 176], [446, 340], [560, 372], [860, 376]], u * 760); s += stip(x, y + (toeval(i, 3) - .5) * 8, 4.5, '#fff'); }
    uitleg = kalk ? 'regenwater lost de kalk op en neemt hem mee: er groeit een grot' : 'water en lucht maken de korrels zacht en los';
  } else { s += blok(190, 700, 0); uitleg = 'hier gebeurt bijna niets'; }
  return s + (soortw === 'zon' || soortw === 'chemisch' ? '' : `<g opacity=".9">${soortw ? '' : spikkels(soort, 30)}</g>`) + tekst(450, 418, uitleg, { a: 'middle', m: 23 }) + tekst(14, 30, `${String(temp).replace('-', '−')} °C`, { m: 24 });
}

/* ---------- 2. Meenemen of laten liggen ---------- */
const straal = d => 4 + (Math.log10(d) + 3) * 8.5; // korrels zijn uitvergroot; grotere korrel = grotere bol
const steentje = (x, y, r, k = '#c9a27a', h = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${h.toFixed(0)})"><path d="M${-r} 0Q${-r * .9} ${-r * .8} ${-r * .1} ${-r}Q${r * .9} ${-r * .8} ${r} ${-r * .1}Q${r * .8} ${r * .9} 0 ${r * .92}Q${-r * .9} ${r * .8} ${-r} 0Z" fill="${k}" stroke="${INKT}" stroke-width="1.8"/><path d="M${-r * .5} ${-r * .3}L${r * .3} ${-r * .5}" stroke="${INKT}" stroke-width="1" opacity=".5"/></g>`;
// onder = { d, laag }: er ligt al een laag grotere korrels (d in mm); de nieuwe korrels vormen daarbovenop een laag die groeit (laag van 0 tot 1).
export function vervoer(door, d, v, uit, t, onder = null) {
  const r = straal(d), grond = 340, bodem = onder ? grond - straal(onder.d) * 1.6 : grond; let s = '', zin = '';
  if (door === 'ijs') { const x = (t * 9) % 130;
    s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 118Q300 92 620 120Q760 150 800 ${bodem}H0Z" fill="#cfe9f6" stroke="${INKT}" stroke-width="3"/>`;
    for (let i = -1; i < 26; i++) { const q = 3 + [2, 14, 5, 30, 8, 3, 20][(i + 28) % 7], px = ((i * 71 + 900 + t * 9) % 820) - 20, py = 160 + toeval(i + 2, 4) * 160; if (px < 640 + (py - 120) * .55) s += steentje(px, py, q, ['#8d8378', '#c9a27a', '#a9a4a0'][(i + 3) % 3], i * 40); }
    s += `<path d="M0 ${bodem}H900V430H0Z" fill="#8c6b40" stroke="${INKT}" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => steentje(800 + toeval(i, 1) * 90, bodem - 6 - toeval(i, 2) * 26, 4 + toeval(i, 3) * 20, ['#8d8378', '#c9a27a'][i % 2], i * 50)).join('')}<path d="M${60 + x} 84H${190 + x}M${174 + x} 72L${192 + x} 84L${174 + x} 96" stroke="#b3261e" stroke-width="6" fill="none"/>`;
    return s + tekst(450, 414, 'groot en klein samen, langzaam vooruit', { a: 'middle', m: 23, k: '#fff', rand: INKT }) + tekst(886, 290, 'smelt', { a: 'end', m: 22 }); }
  const water = door === 'water', tempo = water ? 40 + 95 * (Math.log10(v) + 1) : 420;
  s = `<rect width="900" height="430" fill="${water ? '#dcebf5' : '#e9e3d2'}"/>${water ? `<rect y="70" width="900" height="${grond - 70}" fill="${WATER}"/>` : ''}`;
  for (let i = 0; i < 16; i++) { const y = 92 + toeval(i, 1) * 210, x = (toeval(i, 2) * 1000 + t * tempo * (.6 + (bodem - y) / 500)) % 1000 - 60, l = 14 + tempo * .1; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}h${l.toFixed(0)}" stroke="${water ? '#e6f6fd' : '#b7ab8c'}" stroke-width="3" stroke-linecap="round"/>`; }
  s += `<path d="M0 ${grond}H900V430H0Z" fill="#a5814f" stroke="${INKT}" stroke-width="2"/>`;
  const stand = water ? uit : d < .063 ? 'zweef' : d < 2 ? 'los' : 'neer', k = d < .063 ? '#8a6a4a' : d < 2 ? '#e2c27a' : '#a9a4a0', afst = Math.max(r * 2.05, 16), sn = Math.min(260, tempo * .6);
  if (onder) { const g = straal(onder.d); for (let i = 0; i < 900 / (g * 2.05) + 1; i++) s += steentje(i * g * 2.05, grond - g * .75, g, '#a9a4a0', i * 67); }
  for (let i = 0; i < 900 / afst + 1; i++) if (!onder || (i * .618) % 1 < onder.laag) s += steentje(i * afst, bodem - r * .75, r, k, i * 67); // de rustende laag op de bodem
  const n = d > 60 ? 2 : d > 2 ? 4 : 9;
  for (let i = 0; i < n; i++) { const p = (i + toeval(i, 3) * .55) / n;
    if (stand === 'zweef' || (stand !== 'neer' && d < .01)) { const x = (p * 1000 + t * sn) % 1000 - 40; s += steentje(x, 110 + toeval(i, 5) * 190 + Math.sin(t * 2 + i) * 10, r, k, t * 60 + i * 40); }
    else if (stand === 'los') { const x = (p * 1000 + t * sn * .7) % 1000 - 40, h = Math.abs(Math.sin(x / (r + 60) + i)) * (d > 60 ? 16 : 80); s += steentje(x, bodem - r * 2.4 - h, r, k, x * 1.4); }
    else if (stand === 'mee') { const x = (p * 1000 + t * sn * .7) % 1000 - 40; s += steentje(x, bodem - r * 3 - 26 - Math.abs(Math.sin(x / 90 + i)) * 40, r, k, x); }
    else { const c = (t * .16 + p) % 1, val = klem(c / .55), x0 = 40 + toeval(i, 6) * 640; s += steentje(x0 + val * sn * .8, (water ? 100 : bodem - r * 2.4) + val * (water ? bodem - r * 2.3 - 100 : 0), r, k, i * 40); }
  }
  zin = { los: water ? 'het water rukt korrels los van de bodem' : 'zandkorrels springen over de grond', mee: 'wat beweegt, gaat mee; wat ligt, blijft liggen', neer: water ? 'de korrels zakken naar de bodem' : 'te zwaar: de stenen blijven liggen', zweef: 'fijn stof zweeft ver weg' }[stand];
  return s + tekst(450, 416, zin, { a: 'middle', m: 23, k: '#fff', rand: INKT }) + tekst(14, 34, water ? 'rivier van opzij, korrel uitvergroot' : 'wind over droge grond, korrel uitvergroot', { m: 21 });
}

/* ---------- 3. Jong en oud gebergte ---------- */
export function bergen(mln, h, t) {
  const H = h / 8000 * 250, spits = klem(1.15 - mln / 180, .12, 1), duw = mln < 50, basis = 330, pt = [];
  for (let i = 0; i <= 60; i++) { const x = 130 + i * 10.7, u = (i - 30) / 30, bult = Math.exp(-u * u * 4.2), z = ((i % 6) < 3 ? (i % 6) / 3 : 2 - (i % 6) / 3) - .5; pt.push([x, basis - H * bult * (1 + z * .55 * spits)]); }
  const top = x => pt[Math.max(0, Math.min(60, Math.round((x - 130) / 10.7)))][1], sch = duw ? Math.sin(t * 2) * 3 : 0;
  let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 330H450L430 430H0Z" transform="translate(${sch} 0)" fill="#b98f62" stroke="${INKT}" stroke-width="2"/><path d="M450 330H900V430H430Z" transform="translate(${-sch} 0)" fill="#a5814f" stroke="${INKT}" stroke-width="2"/><path d="M${lijnpad(pt).slice(1)}L772 334H130Z" fill="#9c9086" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  if (H > 130) s += pt.slice(20, 41).map(([x, y], i, a) => i && y < basis - 140 ? `<path d="M${a[i - 1][0]} ${a[i - 1][1]}L${x} ${y}L${x} ${Math.min(y + 24, basis - 128)}L${a[i - 1][0]} ${Math.min(a[i - 1][1] + 24, basis - 128)}Z" fill="#fff"/>` : '').join('');
  if (duw) s += `<g stroke="#b3261e" stroke-width="9" fill="none"><path d="M${60 + (t * 20) % 24} 390H${170 + (t * 20) % 24}M${150 + (t * 20) % 24} 374l22 16l-22 16"/><path d="M${840 - (t * 20) % 24} 390H${730 - (t * 20) % 24}M${750 - (t * 20) % 24} 374l-22 16l22 16"/></g>`;
  const n = Math.round(6 + 30 * klem(h / 8000)); for (let i = 0; i < n; i++) { const kant = i % 2 ? 1 : -1, u = (t * .12 + toeval(i, 1)) % 1, x = 450 + kant * (20 + u * 400); s += stip(x, (x > 130 && x < 772 ? top(x) : basis) - 4, 4, '#7a5a12'); }
  return s + tekst(450, 418, duw ? 'de platen duwen: omhoog wint van afslijten' : mln <= 50 ? 'de platen stoppen met duwen' : 'niemand duwt nog: het gebergte slijt af', { a: 'middle', m: 23 }) + tekst(14, 30, 'bruine stippen: puin dat naar beneden gaat', { m: 20 });
}

/* ---------- 4. Van korrel tot steen ---------- */
export function lagen(soort, diepte, r, t) {
  const k = { grind: '#b9a58a', zand: '#e2c27a', klei: '#8a6a4a', schelpen: '#efe6d2' }[soort], n = { grind: 8, zand: 13, klei: 17, schelpen: 9 }[soort], dik = klem(diepte / 5000) * 150, y0 = 60 + dik, y1 = 380, p = r.porie / 100, steen = r.fase === 'steen';
  let s = `<rect width="900" height="430" fill="#cfe5f0"/><rect y="${y0}" width="900" height="${y1 - y0}" fill="${steen ? '#d9a878' : WATER}"/>`;
  const B = 900 / n, R = B / 2 * Math.sqrt(klem((1 - p) / .785, .3, 1.27)), plat = soort === 'klei' ? .34 : soort === 'schelpen' ? .5 : 1, rijh = B * plat * (soort === 'klei' ? 1.12 : .98), rijen = Math.ceil((y1 - y0) / rijh);
  s += '<g>'; for (let j = 0; j < rijen; j++) for (let i = -1; i <= n; i++) { const x = i * B + B / 2 + (j % 2) * B / 2, y = y1 - (j + .5) * rijh, wieb = r.fase === 'los' ? Math.sin(t * 1.5 + i * 2 + j) * 1.5 : 0; if (y < y0 - rijh * .45) continue;
    s += soort === 'schelpen' ? `<path d="M${x - R} ${y + R * .4}Q${x} ${y - R * 1.1} ${x + R} ${y + R * .4}Z M${x} ${y - R * .3}V${y + R * .3}M${x - R * .4} ${y - R * .1}L${x - R * .2} ${y + R * .3}M${x + R * .4} ${y - R * .1}L${x + R * .2} ${y + R * .3}" fill="${k}" stroke="${INKT}" stroke-width="1.6"/>` : `<ellipse cx="${(x + wieb).toFixed(1)}" cy="${y.toFixed(1)}" rx="${R.toFixed(1)}" ry="${(R * plat).toFixed(1)}" fill="${k}" stroke="${INKT}" stroke-width="1.6"/>`; } s += '</g>';
  if (dik) s += `<rect y="60" width="900" height="${dik}" fill="#a5814f" stroke="${INKT}" stroke-width="2"/>${Array.from({ length: Math.floor(dik / 22) }, (_, i) => `<path d="M0 ${60 + (i + 1) * 22}H900" stroke="#7f5c37" stroke-width="3"/>`).join('')}`;
  if (r.fase === 'samengedrukt') { for (let i = 0; i < 26 * p + 6; i++) { const u = (t * .2 + toeval(i, 1)) % 1; s += stip(toeval(i, 2) * 900, y1 - u * (y1 - 40), 5, '#1f6f8b'); } }
  if (diepte) s += `<g stroke="#b3261e" stroke-width="7" fill="none">${[200, 450, 700].map(x => { const q = steen ? 0 : (t * 14) % 12; return `<path d="M${x} ${y0 - 34 + q}V${y0 - 4 + q}M${x - 12} ${y0 - 18 + q}L${x} ${y0 - 2 + q}L${x + 12} ${y0 - 18 + q}"/>`; }).join('')}</g>`;
  return s + `<rect y="${y1}" width="900" height="50" fill="#6b5a45"/>` + tekst(450, 414, { los: 'los: water vult de ruimte', samengedrukt: 'het gewicht perst water eruit', steen: 'kit plakt de korrels aan elkaar' }[r.fase], { a: 'middle', m: 23, k: '#fff', rand: INKT }) + tekst(14, 34, 'zeewater', { m: 21 }) + (dik > 40 ? tekst(14, 92, 'nieuwe lagen', { m: 21 }) : '');
}
