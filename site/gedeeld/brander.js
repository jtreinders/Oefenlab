/* =====================================================================
   brander.js – de gasbrander van Oefenlab (akkoord JT, 2-11-2026)
   Eén tekening voor alle labs: voet, gaskraan met slang, luchtschijf en brandertop,
   met een vlam die meeverandert met de luchtschijf en de gaskraan.

   Gebruik (ES-module):
     import {branderSVG, maakBrander, branderToestand} from '../gedeeld/brander.js';

     // 1. Stilstaand plaatje (bijvoorbeeld onder een reageerbuis):
     el.innerHTML = branderSVG({lucht:.5, gas:1, labels:false});
     // of als deel van een eigen SVG: branderSVG({..., los:true, x:150, y:200, schaal:.5})
     //   geeft dan een <g> zonder <svg> eromheen; (x, y) is het midden van de voet onderaan.

     // 2. Bewegende brander (vlam flakkert, roet stijgt op, lucht stroomt naar binnen):
     const b = maakBrander(document.querySelector('#beeld'), {lucht:0, gas:1, labels:true});
     b.zet({lucht:.8});            // luchtschijf verder open
     b.zet({gas:0});               // gaskraan dicht: geen vlam
     b.stop();                     // animatie stoppen (bij wisselen van tab)

     branderToestand(lucht, gas)   // {soort:'uit'|'geel'|'blauw'|'ruisend', kort, uitleg}

   lucht: 0 = luchtschijf dicht … 1 = helemaal open.  gas: 0 = kraan dicht … 1 = helemaal open.
   Gele vlam = te weinig zuurstof: onvolledige verbranding, gloeiende roetdeeltjes.
   Blauwe vlam = genoeg zuurstof: volledige verbranding. Ruisend = veel lucht, heetste vlam.
   Beweging volgt OefenlabAnimatie (pauzeknop) als die er is, en staat stil bij prefers-reduced-motion.
   ===================================================================== */

import {tecluLijf} from './teclu-beeld.js';

const INK = '#1d211c';
let NR = 0; // unieke id's voor verlopen, ook met meer branders op één pagina

const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const glad = (a, b, x) => { const t = klem((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function branderToestand(lucht = .5, gas = 1) {
  if (gas <= .02) return {soort: 'uit', kort: 'geen vlam', uitleg: 'De gasregelknop is dicht. Er stroomt geen gas, dus er is geen vlam.'};
  if (lucht < .25) return {soort: 'geel', kort: 'gele vlam', uitleg: 'De luchtschijf is dicht. Er komt te weinig zuurstof bij het gas. De verbranding is onvolledig: in de gele vlam gloeien roetdeeltjes.'};
  if (lucht < .7) return {soort: 'blauw', kort: 'blauwe vlam', uitleg: 'De luchtschijf is half open. Er komt genoeg zuurstof bij het gas. De verbranding is volledig: een rustige blauwe vlam.'};
  return {soort: 'ruisend', kort: 'ruisende blauwe vlam', uitleg: 'De luchtschijf is ver open. Er komt veel zuurstof bij het gas. Je hoort de vlam ruisen. Dit is de heetste vlam.'};
}

/* vorm van een vlam: druppel met de punt omhoog; (cx, voet) = midden onderaan */
function vlamPad(cx, voet, b, h, zw = 0) {
  const l = cx - b / 2, r = cx + b / 2, top = voet - h;
  return `M${l.toFixed(1)} ${voet}` +
    `C${(l - b * .25).toFixed(1)} ${(voet - h * .32).toFixed(1)} ${(cx - b * .32 + zw * .5).toFixed(1)} ${(voet - h * .78).toFixed(1)} ${(cx + zw).toFixed(1)} ${top.toFixed(1)}` +
    `C${(cx + b * .32 + zw * .5).toFixed(1)} ${(voet - h * .78).toFixed(1)} ${(r + b * .25).toFixed(1)} ${(voet - h * .32).toFixed(1)} ${r.toFixed(1)} ${voet}Z`;
}

/* de vlam als losse laag, zodat de animatie alleen deze laag opnieuw tekent */
function vlamSVG(id, lucht, gas, t = 0, beweeg = false) {
  if (gas <= .02) return '';
  const g = .45 + .55 * klem(gas);
  const geel = 1 - glad(.08, .32, lucht);          // aandeel gele (lichtgevende) vlam
  const kern = glad(.25, .85, lucht);              // duidelijkheid van de binnenkegel
  const fl = beweeg ? (1 - lucht) : 0;             // gele vlam flakkert, blauwe staat strak
  const zw = fl * (Math.sin(t * 7.3) * 3 + Math.sin(t * 13.1) * 1.6);
  const hk = 1 + fl * (Math.sin(t * 9.7) * .05 + Math.sin(t * 4.1) * .03);
  const voet = 150;
  const H = g * (128 - 62 * lucht) * hk, B = 26 + 4 * lucht;
  let s = '';
  // buitenvlam blauw (bij elke stand een beetje: onderin is de vlam altijd blauw)
  s += `<path d="${vlamPad(100, voet, B, H * (.55 + .45 * (1 - geel)), zw * .4)}" fill="url(#bl${id})" opacity="${(.35 + .4 * (1 - geel)).toFixed(2)}"/>`;
  // gele, lichtgevende vlam
  if (geel > .02) s += `<path d="${vlamPad(100, voet - 6, B * .92, H, zw)}" fill="url(#ge${id})" opacity="${geel.toFixed(2)}"/>` +
    `<path d="${vlamPad(100, voet - 14, B * .5, H * .62, zw * .8)}" fill="#fff4c2" opacity="${(geel * .8).toFixed(2)}"/>`;
  // binnenkegel: koud gas dat nog niet verbrand is; bij veel lucht klein en scherp
  if (kern > .02) { const hk2 = g * (46 - 18 * lucht); s += `<path d="${vlamPad(100, voet, B * .62, hk2)}" fill="url(#kb${id})" stroke="#2c5fc4" stroke-width="${(.4 + kern * .8).toFixed(2)}" opacity="${(.25 + .75 * kern).toFixed(2)}"/>`; }
  // roet: zwarte deeltjes die boven een gele vlam opstijgen (onvolledige verbranding)
  if (geel > .4) { const n = 7; for (let k = 0; k < n; k++) {
      const f = ((t * .35 + k / n) % 1), x = 100 + zw * .6 + Math.sin(k * 2.3 + t * 2) * (4 + f * 9), y = voet - H - 2 - f * 46;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.3 + f * 1.2).toFixed(1)}" fill="#3b3b3b" opacity="${((geel - .4) / .6 * (1 - f) * .9).toFixed(2)}"/>`; } }
  return s;
}

/* lucht die door het gat in de luchtschijf naar binnen stroomt */
function luchtSVG(lucht, t = 0) {
  if (lucht < .05) return '';
  let s = ''; const n = 3;
  for (let k = 0; k < n; k++) { const f = ((t * .9 + k / n) % 1);
    for (const kant of [-1, 1]) { const x0 = 100 + kant * (44 - f * 26), y = 281 + (k - 1) * 4;
      s += `<path d="M${x0.toFixed(1)} ${y} l${(-kant * 7).toFixed(1)} 0 m${(kant * 3).toFixed(1)} -3 l${(-kant * 3).toFixed(1)} 3 l${(kant * 3).toFixed(1)} 3" fill="none" stroke="#4d8fe0" stroke-width="1.6" stroke-linecap="round" opacity="${(lucht * (1 - f) * .9).toFixed(2)}"/>`; } }
  return s;
}

function lijfSVG(id, lucht, gas, labels) {
  const lbl = (x1, y1, x2, y2, t, anchor = 'start') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#65707a" stroke-width="1"/>` +
    `<text x="${x2 + (anchor === 'start' ? 4 : -4)}" y="${y2 + 4}" font-size="11" text-anchor="${anchor}" fill="var(--ink,${INK})" font-family="Atkinson Hyperlegible, system-ui, sans-serif">${t}</text>`;
  return tecluLijf({lucht,gas}) + (labels
    ? lbl(113,153,141,148,'brandermond') + lbl(109,196,143,194,'schoorsteen')
      + lbl(122,257,156,246,'schouw') + lbl(98,282,56,266,'luchtinlaat','end')
      + lbl(68,289,46,285,'luchtschijf','end') + lbl(69,308,46,311,'gasregelknop','end')
      + lbl(144,305,156,289,'gasinlaat') + lbl(181,320,191,341,'gasslang')
      + lbl(49,340,36,340,'voet','end')
    : '');
}

function defsSVG(id) {
  return `<defs>
    <linearGradient id="me${id}" x1="0" x2="1"><stop offset="0" stop-color="#8e99a6"/><stop offset=".35" stop-color="#e9edf1"/><stop offset=".6" stop-color="#c3cbd4"/><stop offset="1" stop-color="#7d8894"/></linearGradient>
    <linearGradient id="ge${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb347"/><stop offset=".45" stop-color="#ffd25a"/><stop offset=".85" stop-color="#ff9a2e"/><stop offset="1" stop-color="#f06a1a"/></linearGradient>
    <linearGradient id="bl${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3f7ff0"/><stop offset="1" stop-color="#9fc4ff"/></linearGradient>
    <linearGradient id="kb${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c5fc4"/><stop offset="1" stop-color="#7fb2ff"/></linearGradient>
  </defs>`;
}

const ARIA = (lucht, gas) => { const z = branderToestand(lucht, gas); return `Gasbrander: ${z.kort}. ${z.uitleg}`; };

/* stilstaand plaatje. los:true geeft een <g> voor in een eigen SVG; (x, y) = midden onderaan de voet */
export function branderSVG({lucht = .5, gas = 1, labels = false, los = false, x = 100, y = 350, schaal = 1} = {}) {
  const id = 'b' + (++NR);
  const inhoud = defsSVG(id) + `<g>${vlamSVG(id, lucht, gas)}</g>` + lijfSVG(id, lucht, gas, labels);
  if (los) return `<g transform="translate(${x - 100 * schaal} ${y - 350 * schaal}) scale(${schaal})" role="img" aria-label="${ARIA(lucht, gas)}">${inhoud}</g>`;
  return `<svg viewBox="${labels ? '-65 0 334' : '34 0 168'} 360" role="img" aria-label="${ARIA(lucht, gas)}" style="max-width:100%;height:auto;display:block">${inhoud}</svg>`;
}

/* bewegende brander in een element */
export function maakBrander(host, {lucht = .5, gas = 1, labels = false} = {}) {
  const id = 'b' + (++NR), st = {lucht, gas, labels};
  host.innerHTML = `<svg viewBox="${labels ? '-65 0 334' : '34 0 168'} 360" role="img" style="max-width:100%;height:auto;display:block">${defsSVG(id)}<g class="vlam"></g><g class="lucht"></g><g class="lijf"></g></svg>`;
  const svg = host.firstElementChild, gV = svg.querySelector('.vlam'), gL = svg.querySelector('.lucht'), gB = svg.querySelector('.lijf');
  const A = () => window.OefenlabAnimatie;
  const stil = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const nu = () => (A() && A().now ? A().now() : performance.now()) / 1000;
  let raf = null, actief = true;
  const teken = (t, beweeg) => { gV.innerHTML = vlamSVG(id, st.lucht, st.gas, t, beweeg); gL.innerHTML = st.gas > .02 && beweeg ? luchtSVG(st.lucht, t) : ''; };
  const lijf = () => { gB.innerHTML = lijfSVG(id, st.lucht, st.gas, st.labels); svg.setAttribute('aria-label', ARIA(st.lucht, st.gas));
    svg.setAttribute('viewBox', `${st.labels ? '-65 0 334' : '34 0 168'} 360`); };
  const lus = () => { if (!actief) return; const beweeg = !stil() && !(A() && A().paused) && !document.hidden; teken(nu(), beweeg);
    raf = (A() && A().frame) ? A().frame(lus) : requestAnimationFrame(lus); };
  lijf(); lus();
  return {
    svg,
    zet(o) { Object.assign(st, o); lijf(); teken(nu(), false); },
    toestand: () => branderToestand(st.lucht, st.gas),
    stop() { actief = false; if (raf) { if (A() && A().cancelFrame) A().cancelFrame(raf); else cancelAnimationFrame(raf); } },
  };
}
