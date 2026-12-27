// Animaties bij vergelijkingen in de hulpteksten van Vulkanen (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, stip, tekst, toeval, huisje, boom, wolk } from '../beweging.js';
import { klem, glad, deel, f, M, doek, pijl, hand, zie, maak } from '../beeldspraak-basis.js';

/* volle koffer: duwen houdt alles op zijn plaats */
function koffer(t) {
  const op = deel(t, .4, .75), h = op * 60, y = 190 - h; let s = `<path d="M250 200H650V310H250Z" fill="#7a4a2b" stroke="${INKT}" stroke-width="5"/>`;
  const K = ['#d97b5f', '#5aa9cf', '#e2c14e', '#8fb46a', '#a889b8']; for (let i = 0; i < 22; i++) { const x = 272 + (i % 11) * 34 + (i > 10 ? 14 : 0), r = i > 10 ? 1 : 0, yy = 222 - r * 10 - h * (.25 + .6 * r) * (.7 + toeval(i, 1) * .5); s += `<rect x="${f(x)}" y="${f(yy)}" width="${f(32 + op * 5)}" height="${f(24 + op * 16)}" rx="8" fill="${K[i % 5]}" stroke="${INKT}" stroke-width="2.5" transform="rotate(${f((toeval(i, 2) - .5) * 50 * op)} ${f(x + 16)} ${f(yy + 14)})"/>`; }
  s += `<path d="M244 ${f(y)}Q450 ${f(y - 24)} 656 ${f(y)}V${f(y + 16)}Q450 ${f(y - 8)} 244 ${f(y + 16)}Z" fill="#8f5a36" stroke="${INKT}" stroke-width="4"/><path d="M250 236H650V310H250Z" fill="#7a4a2b" stroke="${INKT}" stroke-width="5"/><path d="M420 262q30 -22 60 0" stroke="${INKT}" stroke-width="7" fill="none"/>`;
  const w = deel(t, .3, .45) * 110; for (const x of [350, 550]) s += `<g transform="translate(${x} ${f(y - 34 - w)}) rotate(90)">${hand(0, 0)}</g>`; s += zie(t < .32, pijl(450, 50, 0, 64)) + tekst(450, 346, t < .4 ? 'hoge druk: vast' : 'lage druk: ruimte om te smelten', { ...M, m: 27 });
  return { svg: doek(s), tekst: t < .35 ? 'Zolang je op de koffer duwt, blijft alles op zijn plaats. Zo houdt druk gesteente vast.' : 'Til je je handen op, dan krijgen de spullen ruimte. Zo smelt gesteente als de druk daalt.' };
}
/* losse knikkers en kralenkettingen van een helling */
function kralen(t) {
  const u = deel(t, .08, .6); let s = '';
  for (const k of [0, 1]) { const X = k * 450; s += `<path d="M${X + 40} 110L${X + 300} 270H${X + 430}" fill="none" stroke="#8a5a3c" stroke-width="14" stroke-linejoin="round"/>` + tekst(X + 235, 340, k ? 'veel silica: taai' : 'weinig silica: dun', { ...M, m: 26 }); }
  const pad = (d, X) => { const L = Math.hypot(260, 160); return d < L ? [X + 40 + d * 260 / L + 8, 110 + d * 160 / L - 18] : [X + 300 + d - L, 252]; };
  for (let i = 0; i < 16; i++) { const eind = 318 + (i % 7) * 20 - Math.floor(i / 7) * -10, d0 = 6 + (i % 8) * 20, laag = Math.floor(i / 8), d = d0 + (Math.min(eind, 440 - (i % 8) * 15) - d0) * klem(u * 1.4 - (7 - i % 8) * .05), [x, y] = pad(d, 0); s += `<circle cx="${f(x + laag * 6)}" cy="${f(y - laag * 21)}" r="11" fill="${['#5aa9cf', '#8fc6e4'][i % 2]}" stroke="${INKT}" stroke-width="2.5"/>`; }
  const kn = deel(t, .1, .9) * 62; for (let c = 0; c < 4; c++) { let p = ''; for (let i = 0; i < 16; i++) { const h = i * .75 + c * 1.6 + Math.sin(t * 5 + c) * .3, r = 16 + (i * 7 + c * 13) % 52, [bx, by] = pad(70 + kn, 450), x = bx + Math.cos(h) * r * .9 + 12, y = by - 15 + Math.sin(h) * r * .62; p += `${i ? 'L' : 'M'}${f(x)} ${f(y)}` } s += `<path d="${p}" fill="none" stroke="${INKT}" stroke-width="2"/>` + p.slice(1).split('L').map(q => { const [x, y] = q.split(' '); return `<circle cx="${x}" cy="${y}" r="8" fill="${['#d97b5f', '#e2c14e', '#a889b8', '#8fb46a'][c]}" stroke="${INKT}" stroke-width="2"/>`; }).join(''); }
  return { svg: doek(s), tekst: t < .6 ? 'De losse knikkers rollen vlot langs elkaar naar beneden.' : 'De kralenkettingen zitten in de knoop en komen bijna niet vooruit. Zo maken lange silicaketens magma taai.' };
}
/* pan water en pan havermout */
function pannen(t) {
  let s = ''; for (const k of [0, 1]) { const X = 90 + k * 420, kl = k ? '#e3cfa4' : '#8fc6e4'; s += `<path d="M${X} 110V280Q${X} 296 ${X + 16} 296H${X + 284}Q${X + 300} 296 ${X + 300} 280V110Z" fill="${kl}"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${X + 30 + i * 48} 330q-10 -16 0 -30q10 14 0 30Z" fill="#ffb02e" stroke="#e8552b" stroke-width="3"/>`;
    if (!k) { for (let i = 0; i < 20; i++) { const u = (t * 7 + toeval(i, 1)) % 1; s += `<circle cx="${f(X + 24 + toeval(i, 2) * 252 + Math.sin(u * 9 + i) * 5)}" cy="${f(286 - u * 172)}" r="${f(5 + u * 6)}" fill="#fff" stroke="${INKT}" stroke-width="2"/>`; } s += `<path d="M${X} 110${[...Array(6)].map((_, i) => `q25 ${f((i % 2 ? 9 : -9) * Math.sin(t * 60 + i))} 50 0`).join('')}" stroke="${INKT}" stroke-width="3" fill="none"/>`; }
    else for (let i = 0; i < 4; i++) { const c = (t * 1.7 + i * .27) % 1, g = klem(c / .8), x = X + 50 + i * 66, r = 8 + g * 25, y = 250 - g * 130 + r * .4; if (c < .8) s += `<path d="M${f(x - r - 12)} 111Q${f(x)} ${f(g > .75 ? 111 - (g - .75) * 130 : 111)} ${f(x + r + 12)} 111Z" fill="#e3cfa4" stroke="${INKT}" stroke-width="2.5"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff8e6" stroke="${INKT}" stroke-width="2.5"/>`; else { const q = (c - .8) / .2; for (let j = 0; j < 6; j++) s += `<circle cx="${f(x + (j - 2.5) * 17 * q)}" cy="${f(104 - Math.sin(Math.PI * q) * (46 + j % 3 * 14))}" r="7" fill="#e3cfa4" stroke="${INKT}" stroke-width="2"/>`; } }
    s += `<path d="M${X} 96V280Q${X} 296 ${X + 16} 296H${X + 284}Q${X + 300} 296 ${X + 300} 280V96" fill="none" stroke="#4a5568" stroke-width="10"/>` + tekst(X + 150, 38, k ? 'dikke havermout: plof' : 'water: borrelt vlot', { ...M, m: 26 }); }
  return { svg: doek(s, 345), tekst: t < .5 ? 'In het water stijgen de bellen vlot op. Zo ontsnapt gas uit dun magma.' : 'In de havermout blijven de bellen hangen, tot ze ploffen. Zo gaat het in taai magma.' };
}
/* stroop en zand */
function bouwen(t) {
  const n = 3, u = klem(t / .94) * n; let s = `<path d="M40 300H420M480 300H860" stroke="#8a919c" stroke-width="12" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) { const g = glad(klem((u - i) * 1.5)); if (g > 0) { const y = 294 - i * 13, w = 150 * g - i * 22 * g; s += `<path d="M${f(230 - w)} ${y}Q${f(230 - w)} ${y - 13} ${f(230 - w + 20)} ${y - 13}H${f(230 + w - 20)}Q${f(230 + w)} ${y - 13} ${f(230 + w)} ${y}Z" fill="${['#8a4b12', '#a5601f', '#b9742c'][i]}" stroke="${INKT}" stroke-width="3"/>`; } }
  const c = u % 1; if (t < .92 && c < .6) s += `<path d="M224 ${f(80)}H236V${f(290 - Math.floor(u) * 13)}H224Z" fill="#a5601f"/>`; s += `<path d="M170 34h76l14 40h-34l-10 -14h-46Z" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/>`;
  const hoog = 175 * (u / n); for (let i = 5; i >= 0; i--) { const a = i / 6 * hoog, b = Math.min(hoog, (i + 1) / 6 * hoog); s += `<path d="M${f(670 - (hoog - a) * 1.05)} ${f(294 - a)}L${f(670 - (hoog - b) * 1.05)} ${f(294 - b)}H${f(670 + (hoog - b) * 1.05)}L${f(670 + (hoog - a) * 1.05)} ${f(294 - a)}Z" fill="${i % 2 ? '#8f5648' : '#e2c27a'}" stroke="${INKT}" stroke-width="2.5"/>`; }
  s += `<g transform="translate(655 44) rotate(24)">${hand(0, 0)}</g>`; if (t < .92) for (let i = 0; i < 16; i++) { const v = (t * 16 + i / 16) % 1; s += stip(684 + (toeval(i, 1) - .5) * 26, 66 + v * (226 - hoog), 4.5, '#e2c27a'); }
  s += tekst(230, 342, 'stroop: breed en plat', { ...M, m: 26 }) + tekst(670, 342, 'zand en klei: steil', { ...M, m: 26 });
  return { svg: doek(s, 356), tekst: t < .5 ? 'Stroop loopt uit tot een platte plas. Zand blijft op een hoop liggen.' : t < .92 ? 'Steeds een laag erbij. De klei houdt het zand bij elkaar.' : 'Links een schildvulkaan, rechts een stratovulkaan. Zand is de as, klei is de taaie lava.' };
}
/* papier over een kaars: rij schroeiplekken */
function papier(t) {
  const n = 5, d = t * 430, x0 = 170 + d; let s = `<path d="M430 210V320H470V210Z" fill="#f0d9a0" stroke="${INKT}" stroke-width="4"/><path d="M400 324H500" stroke="#8a5a3c" stroke-width="12"/><path d="M450 ${f(142 - Math.sin(t * 100) * 4)}q26 34 0 60q-26 -26 0 -60Z" fill="#ffb02e" stroke="#e8552b" stroke-width="4"/>`;
  s = `<path d="M${f(x0 - 330)} 108L${f(x0 - 290)} 84H${f(x0 + 330)}L${f(x0 + 290)} 132H${f(x0 - 350)}Z" fill="#fffdf5" stroke="${INKT}" stroke-width="4"/>` + s; let laatst = 0;
  for (let i = 0; i < n; i++) { const t0 = .06 + i * .19, g = deel(t, t0, t0 + .08); if (g <= 0) continue; const x = 450 + (t - t0 - .04) * 430; if (t >= t0 + .04) { s += `<ellipse cx="${f(x)}" cy="110" rx="${f(27 * g)}" ry="${f(12 * g)}" fill="#6b3f22" opacity=".9"/><ellipse cx="${f(x)}" cy="110" rx="${f(14 * g)}" ry="${f(6 * g)}" fill="#2b1a10"/>`; laatst = i; } }
  s += zie(t > .8, tekst(450, 54, 'nieuw', { ...M, m: 25 }) + tekst(810, 54, 'oud', { ...M, m: 25 })) + pijl(610, 180, 100, 0) + tekst(660, 220, 'de plaat schuift', { ...M, m: 24 }) + tekst(385, 290, 'hotspot', { a: 'end', m: 25 });
  return { svg: doek(s), tekst: t < .25 ? 'De kaars staat stil. Het papier schuift erover.' : t < .8 ? 'Steeds komt er een nieuwe schroeiplek bij, precies boven de vlam.' : 'De kaars is de hotspot, het papier is de plaat, de plekken zijn de vulkanen. De oudste ligt het verst weg.' };
}
/* luchtbed met plank */
function luchtbed(t) {
  const leeg = deel(t, .3, .62), H = 118 * (1 - leeg * .84), y = 300 - H; let s = `<path d="M100 304H800" stroke="#8a919c" stroke-width="10"/>`, p = `M210 300V${f(y + 14)}`; for (let i = 0; i < 6; i++) p += `q40 ${f(-26 * (1 - leeg * .7))} 80 0`; s += `<path d="${p}V300Z" fill="#e8552b" stroke="${INKT}" stroke-width="4"/>`; for (let i = 1; i < 6; i++) s += `<path d="M${210 + i * 80} ${f(y + 16)}V298" stroke="#a83a1c" stroke-width="4"/>`;
  s += `<rect x="200" y="${f(y - 26)}" width="500" height="26" fill="#8a7a68" stroke="${INKT}" stroke-width="4"/>`; for (const x of [140, 760]) s += `<path d="M${x < 450 ? 60 : 706} 156H${x < 450 ? 194 : 840}V300H${x < 450 ? 60 : 706}Z" fill="#cbb79a" stroke="${INKT}" stroke-width="4"/>`; s += boom(330, y - 26, .8) + boom(560, y - 26, .8);
  if (t > .28 && t < .64) for (let i = 0; i < 8; i++) { const u = (t * 12 + i / 8) % 1; s += `<path d="M${f(696 + u * 30)} ${f(290 - u * 250)}q10 -10 0 -20" stroke="#e8552b" stroke-width="6" fill="none" opacity="${f(1 - u)}"/>`; }
  s += tekst(450, f(Math.max(284, y + 60)) > 290 ? 340 : y + 72, t < .3 ? 'volle magmakamer' : t < .6 ? 'loopt leeg' : 'leeg', { ...M, m: 26 }) + zie(t > .7, `<path d="M202 ${f(y - 30)}V156M698 ${f(y - 30)}V156" stroke="#b3261e" stroke-width="5" stroke-dasharray="9 7"/>` + tekst(450, 120, 'een grote laagte: caldera', { ...M, m: 27 }));
  return { svg: doek(s, 356), tekst: t < .3 ? 'Een plank ligt op een vol luchtbed. De plank is het dak van de vulkaan.' : t < .64 ? 'Het luchtbed loopt snel leeg: de uitbarsting.' : 'De plank zakt mee. Zo ontstaat een caldera: door instorten, niet door wegblazen.' };
}
/* berg zwelt op, trilt en ontsnapt gas */
function zwellen(t) {
  const m = deel(t, .06, .9), z = deel(t, .36, .7) * 34, tr = t > .1 && t < .36 ? Math.sin(t * 260) * 4 : 0, gas = deel(t, .68, .8); let s = `<g transform="translate(${f(tr)} 0)"><path d="M120 300Q300 ${f(262 - z)} 400 ${f(120 - z * .7)}H500Q600 ${f(262 - z)} 780 300V360H120Z" fill="#7d7672" stroke="${INKT}" stroke-width="4"/><path d="M120 300Q300 262 400 120H500Q600 262 780 300" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 8"/><path d="M438 360Q436 ${f(360 - m * 130)} 450 ${f(350 - m * 170)}Q464 ${f(360 - m * 130)} 462 360Z" fill="#e8552b" stroke="${INKT}" stroke-width="3"/></g>`;
  s += `<rect x="640" y="24" width="230" height="86" rx="8" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M650 67${[...Array(42)].map((_, i) => { const q = i / 41; return `L${650 + i * 5} ${f(67 + (q < t && q > .1 ? Math.sin(i * 2.7) * (q < .36 ? 30 : 11) : 0))}`; }).join('')}" fill="none" stroke="#b3261e" stroke-width="3.5"/>`;
  if (gas > 0) for (let i = 0; i < 7; i++) { const u = (t * 5 + i / 7) % 1; s += `<circle cx="${f(450 - u * 90 + Math.sin(i) * 12)}" cy="${f(96 - z * .7 - u * 70)}" r="${f(9 + u * 20)}" fill="#d9c84a" opacity="${f((.75 - .7 * u) * gas)}"/>`; }
  s += tekst(30, 60, '1. trillen', { m: 27, k: t > .1 ? '#b3261e' : '#8a919c' }) + tekst(30, 100, '2. zwellen', { m: 27, k: t > .36 ? '#b3261e' : '#8a919c' }) + tekst(30, 140, '3. gas', { m: 27, k: t > .68 ? '#b3261e' : '#8a919c' });
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .36 ? 'Magma breekt gesteente open. De meter laat kleine bevingen zien.' : t < .68 ? 'Er komt volume bij. De berg zwelt op tot boven de witte streepjes.' : 'Er ontsnapt meer gas. Drie signalen samen maken een uitbarsting waarschijnlijker, niet zeker.' };
}
/* gevaar en risico: leeg eiland en miljoenenstad */
function risico(t) {
  const u = deel(t, .25, .5); let s = `<path d="M0 270H430V360H0Z" fill="${WATER}"/><path d="M470 270H900V360H470Z" fill="#8fb46a"/><path d="M70 278L190 70H240L360 278Z" fill="#6f6a68" stroke="${INKT}" stroke-width="4"/><path d="M500 270L570 160H600L664 270Z" fill="#6f6a68" stroke="${INKT}" stroke-width="4"/><path d="M450 0V360" stroke="#8a919c" stroke-width="4"/>`;
  for (let i = 0; i < 12; i++) s += huisje(690 + (i % 6) * 36, 272 + Math.floor(i / 6) * 42, .72, ['#d9a583', '#e8d5b5', '#c98f86'][i % 3]);
  if (t > .22) for (const [x, y, g] of [[215, 70, 1.5], [585, 160, .8]]) for (let i = 0; i < 9; i++) { const v = (t * 5 + i / 9) % 1; s += `<circle cx="${f(x + (toeval(i, 1) - .5) * 90 * v * g + v * 40 * g)}" cy="${f(y - Math.sin(v * 2.2) * 62 * g)}" r="${f((9 + v * 18) * g)}" fill="${i % 3 ? '#8d8a88' : '#e8552b'}" opacity="${f((.9 - .7 * v) * u)}"/>`; }
  const balk = (x, y, n, w, k) => tekst(x, y, n, { m: 23 }) + `<rect x="${x + 86}" y="${y - 18}" width="100" height="20" fill="#fff" stroke="${INKT}" stroke-width="2.5"/><rect x="${x + 86}" y="${y - 18}" width="${f(w * deel(t, .55, .8))}" height="20" fill="${k}"/>`;
  s += zie(t > .5, balk(14, 306, 'gevaar', 95, '#6f6a68') + balk(14, 340, 'risico', 6, '#b3261e') + balk(484, 306 - 270, 'gevaar', 45, '#6f6a68') + balk(484, 340 - 270, 'risico', 95, '#b3261e')) + zie(t > .1, tekst(330, 40, 'geen mensen', { ...M, m: 24 })) + zie(t > .1, tekst(790, 212, 'miljoenenstad', { ...M, m: 24 }));
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .5 ? 'Links een grote vulkaan op een leeg eiland. Rechts een kleinere naast een miljoenenstad.' : 'Links is het gevaar groot, maar het risico klein. Rechts is het andersom, want er wonen veel mensen.' };
}
/* schip met ijsberg: nee. Cola: korset. Flank glijdt weg en de druk valt weg */
function flank(t) {
  const bol = deel(t, .05, .4) * 46, glij = deel(t, .44, .7), pang = deel(t, .6, .95); let s = `<path d="M0 310H900V360H0Z" fill="#8fb46a"/>`;
  s += `<path d="M150 310L400 90H470Q500 230 600 310Z" fill="#6f6a68" stroke="${INKT}" stroke-width="4"/><path d="M400 310Q404 210 440 170Q${f(480 + bol * .4)} 190 ${f(512 + bol * .5)} 310Z" fill="#e8552b" stroke="${INKT}" stroke-width="3"/>`;
  if (pang > 0) for (let i = 0; i < 24; i++) { const v = klem(pang * 1.5 - toeval(i, 1) * .5), h = (toeval(i, 2) - .35) * 1.1; if (v > 0) s += `<circle cx="${f(530 + Math.cos(h) * v * 330)}" cy="${f(205 - Math.sin(h) * v * 200)}" r="${f(10 + v * 30)}" fill="${i % 4 ? '#8d8a88' : '#e8552b'}" opacity="${f(1 - v * .55)}"/>`; }
  s += `<g transform="translate(${f(glij * 210)} ${f(glij * 96)}) rotate(${f(glij * 20)} 600 260)" opacity="${f(1 - deel(t, .78, .95) * .75)}"><path d="M470 90Q${f(610 + bol * 1.6)} ${f(170 - bol * .7)} 720 310H600Q500 230 470 90Z" fill="#8d8378" stroke="${INKT}" stroke-width="4"/></g>`;
  s += zie(t > .1 && t < .44, pijl(520, 205, 60, -14, '#ffd23f') + tekst(700, 150, 'flank bolt op', { m: 25 })) + zie(t > .74, tekst(690, 60, 'opzij!', { m: 32 }));
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .42 ? 'Magma drukt de flank wekenlang naar buiten.' : t < .66 ? 'Een aardbeving geeft de laatste duw. De flank glijdt weg.' : 'De druk op het magma valt meteen weg. De explosie gaat opzij in plaats van omhoog.' };
}
/* ketting van waarschuwen */
function schakels(t) {
  const N = ['meten', 'waarschuwen', 'begrijpen', 'handelen'], br = deel(t, .55, .7); let s = `<path d="M20 90H880" stroke="#8a5a3c" stroke-width="14"/>`;
  N.forEach((n, i) => { const y0 = 100 + i * 56, val = i >= 2 ? br * 40 + (br > .9 ? (t - .69) * 420 : 0) : 0, aan = t > .05 + i * .1, y = y0 + val; if (y < 380) s += `<rect x="${380}" y="${f(y)}" width="60" height="68" rx="28" fill="none" stroke="${aan ? (i === 1 && t > .48 ? '#b3261e' : '#4a5568') : '#c3cad3'}" stroke-width="15" ${i === 1 && br > .3 ? 'stroke-dasharray="150 60"' : ''}/>` + (aan ? tekst(470, y + 44, n, { m: 27, k: i === 1 && t > .48 ? '#b3261e' : INKT }) : ''); });
  s += zie(t > .75, tekst(700, 176, 'te zwak', { m: 27, k: '#b3261e' })) + tekst(40, 60, 'de keten', { m: 27 });
  return { svg: doek(s), tekst: t < .48 ? 'Meten, waarschuwen, begrijpen en in actie komen vormen samen een ketting.' : t < .72 ? 'Eén schakel is zwak: de waarschuwing komt niet goed aan.' : 'De hele ketting breekt. In Armero waren de metingen er wel, maar de mensen vertrokken niet.' };
}
/* aswolk dempt zonlicht */
function sluier(t) {
  const w = deel(t, .15, .6), n = Math.round(20 - w * 6); let s = `<rect width="900" height="360" fill="rgb(${Math.round(207 - w * 60)} ${Math.round(231 - w * 60)} ${Math.round(245 - w * 50)})"/><circle cx="120" cy="60" r="40" fill="#ffd23f" stroke="#e0a800" stroke-width="5"/><path d="M0 310H900V360H0Z" fill="#8fb46a"/><path d="M640 310L720 190H750L830 310Z" fill="#6f6a68" stroke="${INKT}" stroke-width="4"/>`;
  for (let i = 0; i < 26; i++) { const x = 735 - w * 760 * toeval(i, 1), o = klem(w * 2.2 - toeval(i, 1)); s += `<ellipse cx="${f(x)}" cy="${f(128 + toeval(i, 2) * 26)}" rx="48" ry="15" fill="#e3e6ea" opacity="${f(.7 * o)}"/>`; } if (t < .5) for (let i = 0; i < 6; i++) { const u = (t * 6 + i / 6) % 1; s += `<circle cx="735" cy="${f(186 - u * 50)}" r="${f(10 + u * 12)}" fill="#d5d8dc"/>`; }
  for (let i = 0; i < 6; i++) { const x = 170 + i * 74, stop = i < Math.round(w * 3); s += pijl(130 + i * 40, 104 + i * 2, x - 130 - i * 40, stop ? 24 : 190, stop ? '#e0a800' : '#ffb02e', 6); if (stop) s += pijl(x, 128, 34, -58, '#e0a800', 6); }
  for (let i = 0; i < 9; i++) s += `<path d="M${90 + i * 52} 312V${f(312 - 34 * (1 - w * .6))}" stroke="${w > .6 ? '#a8894a' : '#4f8f3d'}" stroke-width="7"/><ellipse cx="${90 + i * 52}" cy="${f(304 - 34 * (1 - w * .6))}" rx="7" ry="13" fill="${w > .6 ? '#a8894a' : '#e2c14e'}"/>`;
  s += tekst(450, 44, t < .15 ? 'gewone zomer' : w < .9 ? 'druppeltjes met zwavel, heel hoog' : 'minder zon: koude zomer, slechte oogst', { ...M, m: 27 });
  return { svg: doek(s), tekst: t < .2 ? 'De Tambora barst uit. Zwavel komt hoog in de lucht.' : t < .62 ? 'Er vormt zich een sluier van druppeltjes over de aarde.' : 'De sluier kaatst een deel van het zonlicht terug. Gewassen groeien slecht. (In het echt ging het om een paar graden of minder; het beeld is overdreven.)' };
}
export const BEELDSPRAAK = maak('vulkaan', { koffer: [koffer, 9000, 'Een volle koffer die je niet meer dichtdrukt'], kralen: [kralen, 9000, 'Losse knikkers en kralenkettingen op een helling'], pannen: [pannen, 12000, 'Een pan water en een pan havermout koken'], bouwen: [bouwen, 12000, 'Stroop en zand vormen elk een berg'], papier: [papier, 12000, 'Een vel papier schuift over een kaars'], luchtbed: [luchtbed, 10000, 'Een luchtbed met een plank loopt leeg'], zwellen: [zwellen, 12000, 'Een vulkaan trilt, zwelt op en laat gas ontsnappen'], risico: [risico, 11000, 'Een vulkaan op een leeg eiland en een vulkaan naast een stad'], flank: [flank, 11000, 'De flank van een vulkaan glijdt weg'], schakels: [schakels, 11000, 'Een ketting met een zwakke schakel'], sluier: [sluier, 11000, 'Een sluier in de lucht houdt zonlicht tegen'] });
