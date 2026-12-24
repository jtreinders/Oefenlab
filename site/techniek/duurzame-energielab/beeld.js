import { H2_LHV, STORE, storage, wind } from './model.js';
import { fmt } from './lessen.js';
import { PEM } from '../../scheikunde/elektrochemielab/energiebronnen.js';

const C = { ink: '#18334e', sun: '#a66300', dc: '#005a9e', water: '#00788a', hot: '#ad4825',
  hydrogen: '#6844a1', gray: '#66778a', green: '#277344', proton: '#b3266b', loss: '#a1344b' };

const defs = `<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#e0eef4"/></linearGradient>
  <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#f2f7fa"/><stop offset=".37" stop-color="#a8bdcd"/><stop offset=".54" stop-color="#ebf2f7"/><stop offset="1" stop-color="#839daf"/></linearGradient>
  <linearGradient id="cell" x2="1" y2="1"><stop stop-color="#3484c0"/><stop offset=".55" stop-color="#124771"/><stop offset="1" stop-color="#112643"/></linearGradient>
  <linearGradient id="liquid" x2="0" y2="1"><stop stop-color="#8bdded"/><stop offset="1" stop-color="#4f9dbe"/></linearGradient>
  <linearGradient id="heat-warm" x2="0" y2="1"><stop stop-color="#df7140"/><stop offset="1" stop-color="#f3b27a"/></linearGradient>
  <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#cfdee8" stroke-opacity=".6"/></pattern>
  <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#517492" stroke-width="2" opacity=".5"/></pattern>
</defs>`;
const svg = (label, inside, h = 340) => `<svg class="technical" viewBox="0 0 640 ${h}" role="img" aria-label="${label}">
  ${defs}<rect width="640" height="${h}" rx="14" fill="url(#sky)"/>
  <rect x="1" y="1" width="638" height="${h - 2}" rx="14" fill="url(#grid)" opacity=".55"/>${inside}</svg>`;
const label = (x, y, text, anchor = 'start', color = C.ink) =>
  `<text class="diagram-label" x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${text}</text>`;
const note = (x, y, text, anchor = 'start') =>
  `<text class="diagram-note" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
const line = (d, color = C.ink, width = 2) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
function flow(d, color, strength, reverse = false, width = 5) {
  const size = strength ? width : 2;
  const direction = reverse ? 'reverse' : 'normal';
  const base = line(d, strength ? color : '#9aabb7', size);
  return `${base}${strength ? `<path class="stream" d="${d}" fill="none" stroke="#fff" stroke-opacity=".85"
    stroke-width="${Math.max(1.7, width * .42)}" stroke-dasharray="4 14" stroke-linecap="round"
    style="animation-direction:${direction};animation-duration:${Math.max(.4, 1.65 - strength)}s"/>` : ''}`;
}
const rect = (x, y, w, h, fill, r = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>`;
const machine = (x, y, w, h, title, sub = '') => `${rect(x, y, w, h, 'url(#metal)', 8)}
  ${rect(x + 7, y + 7, w - 14, h - 14, '#f6fbfd', 4)}
  ${label(x + w / 2, y + (sub ? h / 2 - 4 : h / 2 + 6), title, 'middle')}
  ${sub ? note(x + w / 2, y + h / 2 + 18, sub, 'middle') : ''}`;
const ribbon = (x, y, width, text, color = C.ink) => `<rect x="${x}" y="${y}" width="${width}" height="31" rx="6" fill="white" fill-opacity=".92"/>
  ${label(x + width / 2, y + 21, text, 'middle', color)}`;

// Klein dak rechtsboven: hellingshoek en richting (K/PIE/5.2).
function roofInset(p) {
  if (p._zonderDak) return '';
  const tilt = p.tilt ?? 35;
  const b = tilt * Math.PI / 180, x0 = 470, y0 = 92, len = 70;
  const x1 = x0 + len * Math.cos(b), y1 = y0 - len * Math.sin(b);
  const naam = { zuid: 'zuid', zuidoost: 'zuidoost', zuidwest: 'zuidwest', oost: 'oost', west: 'west', noordoost: 'noordoost', noordwest: 'noordwest', noord: 'noord' }[p.facing ?? 'zuid'];
  return `<g aria-hidden="true">${line(`M${x0} ${y0}H${x0 + 80}`, C.ink, 1.5)}${line(`M${x0} ${y0}L${x1.toFixed(1)} ${y1.toFixed(1)}`, C.dc, 6)}
    <path d="M${x0 + 26} ${y0}A26 26 0 0 0 ${(x0 + 26 * Math.cos(b)).toFixed(1)} ${(y0 - 26 * Math.sin(b)).toFixed(1)}" fill="none" stroke="${C.sun}" stroke-width="2"/>
    ${label(x0 + 84, y0 - 4, `${tilt}°`)}${label(x0, 116, `Dak · ${naam}`)}</g>`;
}

function solarImage(p, r) {
  const shade = p.shade / 100 * 388;
  const warmth = Math.max(0, p.temperature - 20) / 65;
  return svg('Doorsnede met lichtstralen, zonnecellen, schaduw en de materiaallagen van een paneel', `
    <circle cx="82" cy="68" r="31" fill="#ffd46a" stroke="${C.sun}" stroke-width="3"/>
    ${label(127, 74, 'Instraling')}
    <g transform="translate(81 123) skewX(-23)">
      ${rect(39, 5, 394, 113, 'url(#metal)', 4)}
      ${rect(42, 0, 388, 108, 'url(#cell)', 3)}
      ${Array.from({ length: 10 }, (_, i) => line(`M${42 + i * 38.8} 1v106`, '#90c0e0', 1.3)).join('')}
      ${[20, 38, 58, 76, 96].map(y => line(`M43 ${y}h385`, '#90c0e0', y === 58 ? 3 : .8)).join('')}
      <rect x="${430 - shade}" width="${shade}" height="108" fill="#101426" opacity=".86"/>
      <rect x="${430 - shade}" width="${shade}" height="108" fill="url(#hatch)"/>
    </g>
    ${[155, 227, 299, 371, 443].map((x, i) => i * 77 + 38 < 388 - shade
      ? flow(`M${x} 94l-17 42`, C.sun, p.sun / 1200, false, 5) : '').join('')}
    ${[0, 1, 2, 3].map(i => rect(83, 242 + i * 10, 359, 10, ['#c5e8f4', '#205681', '#a8daec', '#b6c8d3'][i], 0)).join('')}
    ${line('M442 247h20l12 -13 M442 260h22 M442 277h20l12 15', C.ink, 1.5)}
    ${label(478, 236, 'Dekglas')}${label(478, 266, 'Zonnecellen')}${label(478, 299, 'Achterplaat')}
    ${flow('M315 258v48H109', C.dc, r.power / 2500)}
    ${label(83, 327, 'Elektrische uitvoer', 'start', C.dc)}
    ${r.conversionLoss > 0 ? flow('M490 193q22 -16 0 -29t0 -29', C.hot, .2 + warmth) : ''}
    ${p.shade ? label(556, 125, 'Schaduw', 'end') : ''}
    ${roofInset(p)}
  `);
}

function pvPanel(x, y, shaded, on, name) {
  const width = 150;
  return `${rect(x, y, width, 72, 'url(#metal)', 5)}
     ${[0, 1, 2].map(i => `${rect(x + 7 + i * 46, y + 8, 44, 54, 'url(#cell)', 0)}
       ${line(`M${x + 29 + i * 46} ${y + 10}v50 M${x + 9 + i * 46} ${y + 29}h40 M${x + 9 + i * 46} ${y + 44}h40`, '#91bdd8', 1)}`).join('')}
     <rect x="${x + 7}" y="${y + 8}" width="44" height="54" fill="#101426" opacity="${shaded / 100 * .9}"/>
     ${line(`M${x + 6} ${y + 48}h137`, on ? C.sun : '#98b3c5', 2)}
     ${name ? note(x + width / 2, y - 10, name, 'middle') : ''}`;
}
function pvImage(p, r) {
  const parallel = p.wiring === 'parallel';
  const live = r.currents[0] / 14;
  const second = (parallel ? r.currents[1] : r.currents[0]) / 14;
  return svg('Circuitdoorsnede met twee PV-panelen, bypasspad, werkpuntregeling en omvormer', `
    ${parallel
      ? flow('M172 260H85V98H125', C.dc, live) + flow('M85 191H125', C.dc, second)
        + flow('M275 98H324V231', C.dc, live) + flow('M275 191H324', C.dc, second)
      : flow('M172 260H85V98H125M275 98H300V144H108V191H125M275 191H324V231', C.dc, live)}
    ${flow('M332 261H365V251H395', C.dc, Math.max(live, second))}
    ${pvPanel(125, 62, p.shade, r.diode, 'Paneel 1')}
    ${pvPanel(125, 155, 0, false)}
    ${note(398, 192, 'Paneel 2')}
    ${p.bypass === 'aan' ? flow('M131 110v28h47v-28', C.sun, r.diode ? live : 0, false, 5)
      + `<path d="M148 130l10 8 -10 8zM159 130v16" fill="#fff5c7" stroke="${C.ink}" stroke-width="1.5"/>` : ''}
    ${line('M179 138H393', '#647f97', 1.5)}
    ${label(398, 143, p.bypass === 'aan' ? (r.diode ? 'Bypass geleidt' : 'Bypass in rust') : 'Bypass uit')}
    ${machine(172, 231, 160, 62, p.tracking === 'mppt' ? 'MPPT' : 'Vaste spanning', 'DC-werkpunt')}
    ${machine(395, 210, 150, 83, 'Omvormer', 'DC → AC')}
    ${flow('M545 251h69', C.green, r.ac / 800)}
    ${note(611, 230, 'AC', 'end')}
    ${r.clipping > 0 ? ribbon(390, 168, 160, 'AC begrensd', C.loss) : ''}
    ${note(55, 318, parallel ? 'Parallel: gelijke spanning' : 'Serie: gelijke stroom')}
  `);
}
function windImage(p, r) {
  // Zijaanzicht: de rotor staat dwars op de wind, dus de bladen zie je van opzij als smalle staven.
  // Draaien = een blad wordt korter en langer (cosinus); drie bladen 120° uit fase.
  const blade = '<path d="M205 145 L203 44 Q209 34 215 44 L215 145Z" fill="url(#metal)" stroke="#18334e" stroke-width="2"/>';
  const turn = r.rpm ? Math.max(1.6, 90 / r.rpm) : 0;
  const side = (phase, still) => `<g class="${turn ? 'rotor-zij' : ''}" style="transform-origin:210px 145px;transform:scaleY(${still});${turn ? `animation-duration:${turn}s;animation-delay:${-phase * turn}s` : ''}">${blade}</g>`;
  // Tandwiel van opzij: de tanden schuiven langs. Beide wielen hebben aan de rand dezelfde snelheid, dus het kleine draait vaker rond.
  const tandwiel = (x, y, straal, breed, terug) => `<rect x="${x - breed / 2}" y="${y - straal}" width="${breed}" height="${2 * straal}" rx="2" fill="#dce7ee" stroke="${C.ink}" stroke-width="2"/>
    <path class="${turn ? 'stream' : ''}" d="M${x} ${y - straal + 1}V${y + straal - 1}" stroke="#4f6a80" stroke-width="${breed - 3}" stroke-dasharray="2.5 3.5" fill="none" style="animation-duration:${turn / 3}s;animation-direction:${terug ? 'reverse' : 'normal'}"/>`;
  const polen = `<rect x="450" y="152" width="80" height="34" fill="#c23b33"/><path class="${turn ? 'stream' : ''}" d="M490 152V186" stroke="#2e7d4f" stroke-width="80" stroke-dasharray="9 9" fill="none" style="animation-duration:${turn / 3}s"/><rect x="450" y="152" width="80" height="34" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  return svg('Zijaanzicht in doorsnede van windrotor, gondel, tandwielkast, generator en verstelbare bladhoek', `
    <path d="M477 170h33l18 140h-68z" fill="url(#metal)" stroke="${C.ink}" stroke-width="2"/>
    <ellipse cx="210" cy="145" rx="9" ry="109" fill="#c5e4f2" fill-opacity=".4" stroke="#7397af" stroke-width="2" stroke-dasharray="6 6"/>
    ${[89, 140, 191].map(y => flow(`M32 ${y}h62`, C.water, p.speed / 30)).join('')}
    ${label(30, 55, 'Wind')}
    ${rect(310, 92, 275, 118, 'url(#metal)', 24)}
    ${rect(320, 102, 255, 98, '#eff7fa', 15)}
    ${line('M208 145H398', C.ink, 15)}${line('M208 145H398', '#b9c9d6', 9)}
    ${flow('M218 145H360', C.sun, r.shaft / r.rated)}
    ${line('M370 169H548', C.ink, 7)}${line('M370 169H548', '#dbe6ee', 3)}
    ${side(0, 1)}${side(1 / 3, -0.5)}${side(2 / 3, -0.5)}
    <path d="M214 128 Q184 132 182 145 Q184 158 214 162Z" fill="url(#metal)" stroke="${C.ink}" stroke-width="2"/>
    ${tandwiel(384, 145, 19, 16)}${tandwiel(384, 169, 5, 16, true)}
    ${rect(444, 136, 92, 13, '#e6b48c', 3)}${rect(444, 189, 92, 9, '#e6b48c', 3)}
    ${[452, 465, 478, 491, 504, 517, 529].map(x => line(`M${x} 138v9M${x} 191v5`, C.hot, 3)).join('')}
    ${polen}
    <circle cx="590" cy="266" r="38" fill="#e8eff4" stroke="${C.ink}" stroke-width="2"/>
    ${[0, 120, 240].map(h => `<rect x="582" y="230" width="16" height="13" rx="3" fill="#e6b48c" stroke="${C.hot}" stroke-width="2" transform="rotate(${h} 590 266)"/>`).join('')}
    <g class="${turn ? 'rotor' : ''}" style="transform-origin:590px 266px;animation-duration:${turn / 2}s"><path d="M584 266V247h12v19z" fill="#c23b33"/><path d="M584 266v19h12V266z" fill="#2e7d4f"/>
      <text x="590" y="261" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">N</text><text x="590" y="280" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">Z</text></g>
    ${note(630, 224, 'Van voren', 'end')}
    ${flow('M538 142h22v63h-66v103', C.dc, r.power / r.rated)}
    ${line('M384 125V74M490 136V74', C.ink, 1.5)}
    ${label(372, 63, 'Tandwielkast', 'middle')}${label(506, 63, 'Generator', 'middle')}
    <circle cx="122" cy="284" r="34" fill="white" stroke="${C.ink}" stroke-width="2"/>
    ${line('M92 284h60', '#7691a0', 1.5)}
    <ellipse cx="122" cy="284" rx="28" ry="6" transform="rotate(${-r.bladeAngle} 122 284)" fill="#b9dbe8" stroke="${C.ink}" stroke-width="2"/>
    ${label(170, 286, p._verberg ? 'Bladhoek' : `Bladhoek ${fmt(r.bladeAngle, 1)}°`)}
    ${note(330, 124, 'traag')}${note(404, 162, 'snel')}
    ${label(472, 330, r.state, 'middle')}
  `);
}
function electroImage(p, r) {
  const speed = p.current / 160;
  return svg('Doorsnede van een PEM-cel met water aan de positieve anode, zuurstof links, waterstof rechts en elektronen via de voeding', `
    ${rect(160, 105, 320, 168, 'url(#metal)', 12)}
    ${rect(178, 122, 284, 133, '#eaf3f9', 4)}
    ${rect(196, 128, 45, 122, 'url(#liquid)', 3)}
    ${rect(241, 127, 25, 124, 'url(#hatch)', 0)}
    ${rect(266, 127, 11, 124, '#c77945', 0)}
    ${rect(277, 127, 86, 124, '#e9cffa', 0)}
    ${rect(363, 127, 11, 124, '#c77945', 0)}
    ${rect(374, 127, 25, 124, 'url(#hatch)', 0)}
    ${rect(399, 128, 44, 122, '#dfe9ff', 3)}
    ${flow('M56 232H218V173', C.water, speed, false, 8)}
    ${flow('M218 175V144H94', C.green, speed * p.faradaic / 100, false, 7)}
    ${flow('M386 195H422V144H555', C.hydrogen, speed * p.faradaic / 100, false, 8)}
    ${[156, 188, 220].map(y => flow(`M273 ${y}h94`, C.proton, speed, false, 4)).join('')}
    ${flow('M253 126V54H387V126', C.dc, speed)}
    ${machine(258, 24, 124, 56, 'Voeding')}
    ${label(55, 258, 'Water')}${label(53, 134, 'O₂', 'start', C.green)}${label(552, 134, 'H₂', 'start', C.hydrogen)}
    ${label(238, 99, '+')}${label(398, 99, '−')}
    ${label(320, 182, 'H⁺', 'middle', C.proton)}${note(437, 57, 'e⁻ buitenom')}
    ${[253, 320, 387].map(x => line(`M${x} 251v40`, C.ink, 1.5)).join('')}
    ${note(233, 313, 'Anode (+)', 'end')}${note(320, 313, 'PEM', 'middle')}${note(406, 313, 'Kathode (−)')}
  `);
}
function storageImage(p, r) {
  const active = r.stored / 420;
  const charging = p.phase === 'laden';
  const releasing = p.phase === 'ontladen';
  const duringCharge = charging ? r.charged / 420 : 0;
  const duringRelease = releasing ? r.useful / 420 : 0;
  const phaseLabel = charging ? 'Laden' : releasing ? 'Ontladen' : 'Bewaren';
  const common = `${ribbon(28, 27, 204, r.spec.label)}${note(614, 50, phaseLabel, 'end')}`;
  if (p.technology === 'pomp') {
    // Laden: pompen, bovenbekken stijgt en onderbekken daalt. Ontladen: andersom. Bewaren: de waaier staat stil.
    const boven = charging ? 'peil-op' : releasing ? 'peil-neer' : '', onder = charging ? 'peil-neer' : releasing ? 'peil-op' : '';
    const kracht = charging ? duringCharge : duringRelease;
    return svg('Hoogteprofiel met bovenbekken, persleiding, omkeerbare machine en onderbekken', `${common}
      <path d="M27 169h50l37-59h210l26 42 46 99h216v59H27z" fill="#c9dbcd" stroke="${C.ink}" stroke-width="2"/>
      <clipPath id="boven"><path d="M118 122h194l-16 43H136z"/></clipPath><clipPath id="onder"><path d="M424 246h166l-12 50H434z"/></clipPath>
      <path d="M118 122h194l-16 43H136zM424 246h166l-12 50H434z" fill="#f4f8fa"/>
      <g clip-path="url(#boven)"><rect class="${boven}" x="110" y="129" width="210" height="60" fill="url(#liquid)" stroke="${C.water}" stroke-width="2"/></g>
      <g clip-path="url(#onder)"><rect class="${onder}" x="414" y="254" width="186" height="70" fill="url(#liquid)" stroke="${C.water}" stroke-width="2"/></g>
      <path d="M118 122l18 43h160l16 -43M424 246l10 50h144l12 -50" fill="none" stroke="${C.ink}" stroke-width="2.5"/>
      ${flow('M443 284H366L270 156H179', C.water, charging ? duringCharge : duringRelease, releasing, 10)}
      <circle cx="336" cy="244" r="34" fill="url(#metal)" stroke="${C.ink}" stroke-width="2.5"/><circle cx="336" cy="244" r="27" fill="#d9eef5" stroke="${C.ink}" stroke-width="1.5"/>
      <g class="${kracht ? 'rotor' : ''}" style="transform-origin:336px 244px;animation-duration:2.4s;animation-direction:${releasing ? 'reverse' : 'normal'}">${[0, 60, 120, 180, 240, 300].map(h => `<path d="M336 236q12 -4 10 -17" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" transform="rotate(${h} 336 244)"/>`).join('')}<circle cx="336" cy="244" r="8" fill="${C.ink}"/></g>
      ${label(292, 222, charging ? 'Pomp' : releasing ? 'Turbine' : 'Pomp / turbine', 'end')}${note(292, 242, charging ? 'gebruikt stroom' : releasing ? 'levert stroom' : 'staat stil', 'end')}
      ${line('M534 127v111M525 127h18M525 238h18', C.ink, 2)}
      ${label(545, 190, `${fmt(p.head)} m`)}
      ${note(178, 101, 'Bovenbekken')}${note(479, 328, 'Onderbekken')}
    `);
  }
  if (p.technology === 'warmte') {
    return svg('Geïsoleerd warmtevat met temperatuurzones, elektrische verwarmingsspiraal en warmwaterleiding', `${common}
      ${rect(234, 84, 184, 203, 'url(#hatch)', 32)}${rect(248, 96, 156, 179, '#8cc3dd', 23)}
      <clipPath id="vat"><rect x="249" y="97" width="154" height="177" rx="22"/></clipPath>
      <g clip-path="url(#vat)"><rect class="${charging && duringCharge ? 'laag-op' : releasing && duringRelease ? 'laag-weg' : ''}" x="248" y="96" width="156" height="146" fill="url(#heat-warm)"/></g>
      ${charging && duringCharge ? [276, 326, 376].map((x, i) => flow(`M${x} 214V${128 + i % 2 * 12}`, C.hot, .3, false, 3)).join('') : ''}
      ${flow('M583 262H372', C.dc, duringRelease, false, 8)}
      ${label(582, 292, 'Koud water in', 'end', C.dc)}
      ${flow('M49 228H265q13 -24 27 0t27 0t27 0t27 0', C.dc, duringCharge, false, 6)}
      ${flow('M326 122V78H517V132H583', C.hot, duringRelease, false, 8)}
      ${line('M410 196h64', C.ink, 1.5)}
      ${label(480, 202, 'Isolatie')}${label(55, 212, 'Stroom in')}
      ${label(582, 158, 'Warmte uit', 'end', C.hot)}
      ${label(324, 196, `ΔT ${fmt(p.temperatureLift)} °C`, 'middle')}
      ${p.phase === 'bewaren' && r.idleLoss > 0 ? flow('M415 150q12 -10 24 0t24 0t24 0', C.hot, Math.min(1, r.idleLoss / 70)) : ''}
    `);
  }
  if (p.technology === 'waterstof') {
    return svg('Opslagketen met elektrolyser, compressor, waterstoftank en brandstofcel', `${common}
      ${flow('M20 169h31', C.dc, duringCharge, false, 8)}
      ${flow('M179 169h20m114 0h49', C.hydrogen, duringCharge, false, 8)}
      ${flow('M438 169h23', C.hydrogen, duringRelease, false, 8)}
      ${flow('M587 169h32', C.dc, duringRelease, false, 8)}
      ${machine(49, 132, 130, 77, 'Elektrolyser', 'Stroom → H₂')}
      ${machine(193, 139, 120, 63, 'Compressor')}
      ${rect(350, 103, 91, 154, 'url(#metal)', 42)}
      ${rect(360, 113, 71, 134, '#f8f5fd', 33)}
      ${Array.from({ length: Math.round(Math.min(1, (charging ? r.charged : r.stored) / 313) * 34) }, (_, i) => { const x = 372 + (i * 0.618034 % 1) * 47, y = 126 + (i * 0.754878 % 1) * 108; return `<g fill="#b79be3" stroke="${C.hydrogen}"><circle cx="${x - 3.4}" cy="${y}" r="3.8"/><circle cx="${x + 3.4}" cy="${y}" r="3.8"/></g>`; }).join('')}
      ${label(395, 98, 'H₂', 'middle', C.hydrogen)}${p._verberg ? '' : note(395, 276, `${fmt(charging ? r.charged / H2_LHV : r.stored / H2_LHV, 1)} kg`, 'middle')}
      ${machine(461, 132, 130, 77, 'Brandstofcel', 'H₂ → stroom')}
      ${note(33, 241, 'Elektriciteit in')}${note(610, 241, 'Elektriciteit uit', 'end')}
      ${flow('M253 202v76', C.hot, duringCharge)}${flow('M525 210v68', C.hot, duringRelease)}
      ${label(323, 302, 'Omzettingsverliezen', 'middle', C.hot)}
    `);
  }
  // Positieve ionen gaan bij laden van + naar −, bij ontladen terug. De platen staan om en om, dus de richting wisselt per spleet.
  const kracht = charging || releasing ? active : 0;
  const ionen = [[299, 274, 160], [316, 342, 182], [385, 360, 204]].map(([plus, min, y]) => {
    const [van, naar] = releasing ? [min, plus] : [plus, min], s = Math.sign(naar - van);
    return flow(`M${van} ${y}H${naar - s * 5}`, C.water, kracht, false, 4) +
      (kracht ? `<path d="M${naar} ${y}l${-9 * s} -6v12z" fill="${C.water}"/>` : '');
  });
  return svg('Accudoorsnede met plaatpakketten, separator, elektrolyt, lader en elektrische uitvoer', `${common}
    ${flow('M26 156h34m105 0h46v-46h40', C.dc, duringCharge, false, 6)}
    ${flow('M402 110h54v97h137', C.dc, duringRelease, false, 6)}
    ${machine(54, 123, 108, 63, 'Lader')}
    ${rect(229, 106, 192, 159, 'url(#metal)', 13)}
    ${rect(241, 120, 168, 132, '#e7f2ef', 7)}
    ${[260, 302, 345, 388].map((x, i) => rect(x, 131, 11, 107, i % 2 ? '#6c9cc1' : '#c98762', 2)).join('')}
    ${[284, 327, 370].map(x => rect(x, 134, 5, 101, 'url(#hatch)', 0)).join('')}
    ${[260, 302, 345, 388].map((x, i) => label(x + 5, 99, i % 2 ? '+' : '−', 'middle')).join('')}
    ${ionen.join('')}
    ${label(430, 262, 'Positieve ionen')}${note(430, 282, charging ? 'van + naar −' : releasing ? 'van − naar +' : 'geen stroom')}
    ${line('M425 257L390 228', C.ink, 1.5)}
    ${line('M327 244v39h-97', C.ink, 1.5)}
    ${label(226, 290, 'Separator', 'end')}${label(593, 196, 'Elektriciteit uit', 'end')}
  `);
}
function systemImage(p, r) {
  const row = r.rows[p.hour];
  const activity = row.generation / 30;
  return svg('Lokale energiestromen van zon en wind naar verbruik, opslag en ongebruikte productie', `
    ${ribbon(27, 21, 112, `${String(p.hour).padStart(2, '0')}:00`)}
    ${flow('M172 94H234V149H278', C.sun, row.sun / 22, false, 3 + Math.min(8, row.sun))}
    ${flow('M172 200H234V149H278', C.water, row.turbine / 16, false, 3 + Math.min(8, row.turbine))}
    ${flow('M362 149H464', C.dc, (row.demand - row.shortage) / 14, false, 3 + Math.min(9, row.demand - row.shortage))}
    ${flow('M322 182V253', row.discharge ? C.hydrogen : C.green, (row.charge + row.discharge) / 12,
      !!row.discharge, 3 + Math.min(8, row.charge + row.discharge))}
    ${flow('M323 118V90H450', C.hot, row.excess / 12, false, 3 + Math.min(8, row.excess))}
    ${machine(36, 67, 136, 58, 'Zon', `${fmt(row.sun, 1)} kW`)}
    ${machine(36, 171, 136, 60, 'Wind', `${fmt(row.turbine, 1)} kW`)}
    ${machine(278, 120, 85, 60, 'Stroom')}
    ${machine(464, 116, 144, 67, 'Verbruik', `${fmt(row.demand - row.shortage, 1)} kW geleverd`)}
    ${machine(220, 248, 204, 67, STORE[p.technology].label, `${fmt(row.soc, 1)} kWh in voorraad`)}
    ${ribbon(452, 73, 158, 'Ongebruikt', row.excess ? C.hot : C.gray)}
    ${row.shortage > 0 ? ribbon(453, 192, 157, `${fmt(row.shortage, 1)} kW tekort`, C.loss) : ''}
    ${note(334, 223, row.charge ? 'Laden' : row.discharge ? 'Ontladen' : 'Rust')}
    ${activity ? '<circle cx="234" cy="149" r="5" fill="#315c7d"/>' : ''}
  `);
}

export const drawings = { zonnepanelen: solarImage, 'pv-installaties': pvImage, windenergie: windImage,
  elektrolyse: electroImage, energieopslag: storageImage, energiesysteem: systemImage };

function reverseReaction(reaction) {
  return reaction.split(' → ').reverse().join(' → ');
}
export const reactions = [
  ['Anode (+)', reverseReaction(PEM.cathode.label)],
  ['Kathode (−)', reverseReaction(PEM.anode.label)],
  ['Samen', reverseReaction(PEM.total)],
];

export function metrics(id, p, r) {
  switch (id) {
    case 'zonnepanelen': return [['Elektrisch vermogen', r.power, 'W'], ['Opbrengst', r.energy, 'kWh'],
      ['Celrendement', r.eta * 100, '%'], ['Licht op het hele vlak', r.incident, 'W'],
      ['Piekvermogen', r.peak, 'kWp'], ['Richtingsfactor', r.factor * 100, '%', 0], ['Jaaropbrengst', r.yearly, 'kWh', 0]];
    case 'pv-installaties': return [['AC-uitvoer', r.ac, 'W'], ['Werkspanning', r.work.x, 'V'],
      ['Totale stroom', r.work.current, 'A'], ['DC-vermogen', r.work.power, 'W'], ['MPP-spanning', r.peak.x, 'V'],
      ['Niet benut door vast werkpunt', r.mismatch, 'W']];
    case 'windenergie': return [['Elektrisch vermogen', r.power, 'kW'], ['Windvermogen', r.available, 'kW'],
      ['Rotoroppervlak', r.area, 'm²'], ['Rendement wind → stroom', r.efficiency * 100, '%'],
      ['Astempo rotor', r.rpm, 'omw/min'], ['Werkelijke bladhoek', r.bladeAngle, '°']];
    case 'elektrolyse': return [['Geproduceerde H₂', r.hydrogen, 'kg', 3], ['Energieverbruik', r.energy, 'kWh'],
      ['Elektrisch vermogen in', r.input, 'kW'], ['Rendement op onderwaarde', r.eta * 100, '%'],
      ['Celspanning', r.cellVoltage, 'V'], ['Productie van H₂', r.hydrogenRate, 'kg/h', 3],
      ['O₂ geproduceerd', r.oxygen, 'kg', 3], ['Water omgezet', r.water, 'kg', 3]];
    case 'energieopslag': return [['Nuttige ' + r.spec.output, r.useful, 'kWh'], ['Ketenrendement', r.eta * 100, '%'],
      ['Voorraad na wachten', r.stored, 'kWh'], ...(r.waterVolume === null ? [] : [['Watervolume bij laden', r.waterVolume, 'm³']]),
      ...(r.hydrogen === null ? [] : [['H₂-massa', r.hydrogen, 'kg', 3]])];
    case 'energiesysteem': return [['Etmaalproductie', r.total.generation, 'kWh'], ['Geleverd aan verbruik', r.delivered, 'kWh'],
      ['Etmaalvraag', r.total.demand, 'kWh'], ['Niet geleverd', r.total.shortage, 'kWh'],
      ['Ongebruikte productie', r.total.excess, 'kWh'], ['Verliezen opslag', r.total.idleLoss + r.total.conversionLoss, 'kWh'],
      ['Beginvoorraad', r.start, 'kWh'], ['Eindvoorraad', r.end, 'kWh']];
  }
}

export function lossData(id, p, r) {
  switch (id) {
    case 'zonnepanelen': return ['W', [['Elektrisch', r.power, C.dc], ['Schaduw', r.shadeLoss, C.gray], ['Overige straling / warmte', r.conversionLoss, C.hot]]];
    case 'pv-installaties': return ['W', [['AC-uitvoer', r.ac, C.dc], ['Omvormerverlies', r.inverterLoss, C.hot],
      ['AC-begrenzing', r.clipping, C.loss], ['Onbenut werkpunt', r.mismatch, C.gray]]];
    case 'windenergie': return ['kW', [['Elektrisch', r.power, C.dc], ['Resterend in de lucht / rotorverlies', r.available - r.shaft, C.gray],
      ['Generatorverlies', r.shaft - r.power, C.hot]]];
    case 'elektrolyse': return ['kWh', [['Chemisch in H₂', r.hydrogenPower * p.hours, C.hydrogen], ['Voedingsverlies', r.sourceLoss * p.hours, C.hot],
      ['Overige invoer stack', r.stackLoss * p.hours, C.loss]]];
    case 'energieopslag': return ['kWh', [['Nuttige ' + r.spec.output, r.useful, r.spec.output === 'warmte' ? C.sun : C.dc],
      ['Laadverlies', r.chargeLoss, C.hot], ['Bewaarverlies', r.idleLoss, C.gray], ['Ontlaadverlies', r.dischargeLoss, C.loss]]];
    case 'energiesysteem': return ['kWh', [['Geleverd', r.delivered, C.dc], ['Ongebruikt', r.total.excess, C.gray],
      ['Eindvoorraad', r.end, C.green], ['Bewaarverlies', r.total.idleLoss, C.hot], ['Omzettingsverlies', r.total.conversionLoss, C.loss]]];
  }
}

function niceMax(value) {
  if (value <= 0) return 1;
  const scale = 10 ** Math.floor(Math.log10(value));
  return ([1, 2, 2.5, 5, 10].find(factor => value <= factor * scale) || 10) * scale;
}

function plot({ title, xLabel, yLabel, xmax, series, marker, band, fixedMax }) {
  const ymax = niceMax(fixedMax ?? Math.max(...series.flatMap(s => s.points.map(pt => pt[1])), marker?.[1] ?? 0));
  const x = n => 75 + n * 530 / xmax;
  const y = n => 264 - n * 216 / ymax;
  const coords = ([a, b]) => `${x(a).toFixed(2)} ${y(b).toFixed(2)}`;
  return `${svg(title, `
    <rect x="75" y="48" width="530" height="216" fill="#fff"/>
    ${band === undefined ? '' : `<rect x="${x(band)}" y="48" width="${x(1) - x(0)}" height="216" fill="#dfecf7"/>`}
    ${Array.from({ length: 5 }, (_, i) => {
      const t = i / 4;
      return `${line(`M75 ${y(t * ymax)}H605`, '#d3e0e9', 1)}
        ${note(65, y(t * ymax) + 5, fmt(t * ymax, 3), 'end')}
        ${note(x(t * xmax), 287, fmt(t * xmax, 1), 'middle')}`;
    }).join('')}
    ${line('M75 48v216h530', C.ink, 2)}
    ${label(75, 35, yLabel)}${label(605, 319, xLabel, 'end')}
    ${series.map(s => `<path d="M${s.points.map(coords).join('L')}" fill="none" stroke="${s.color}" stroke-width="3"
      stroke-dasharray="${s.dash || 'none'}" stroke-linejoin="round"/>`).join('')}
    ${marker ? `<circle cx="${x(marker[0])}" cy="${y(marker[1])}" r="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/>` : ''}
  `)}<ul class="curve-key">${series.map(s => `<li><i style="--key:${s.color}"></i>${s.name}</li>`).join('')}
    ${marker ? '<li>○ Actueel meetpunt</li>' : ''}${band === undefined ? '' : '<li>▧ Gekozen uur</li>'}</ul>`;
}
const series = (name, color, points, dash) => ({ name, color, points, dash });

export function chart(id, p, r, view) {
  if (id === 'zonnepanelen') {
    const end = Math.max(1, p.hours);
    return plot({ title: 'Opgewekte energie bij constant vermogen', xLabel: 'Tijd (h)', yLabel: 'Energie (kWh)', xmax: end,
      series: [series('Opbrengst', C.dc, [[0, 0], [end, r.power * end / 1000]])], marker: [p.hours, r.energy] });
  }
  if (id === 'pv-installaties') {
    const power = view !== 'IV-curve';
    const key = power ? 'power' : 'current';
    const xmax = Math.max(1, r.open, r.work.x);
    return plot({ title: power ? 'Vermogen als functie van DC-spanning' : 'Stroom als functie van DC-spanning',
      xLabel: 'Spanning (V)', yLabel: power ? 'Vermogen (W)' : 'Stroom (A)', xmax,
      series: [series(power ? 'P–V-curve' : 'I–V-curve', C.dc, [...r.curve.map(pt => [pt.x, pt[key]]), [xmax, 0]])],
      marker: [r.work.x, r.work[key]] });
  }
  if (id === 'windenergie') {
    const speeds = [...Array.from({ length: 121 }, (_, i) => i / 4), 2.9999, 24.9999].sort((a, b) => a - b);
    const curve = speeds.map(speed => [speed, wind({ ...p, speed }).power]);
    return plot({ title: 'Windturbinecurve met start, nominaal vermogen en veiligheidsstop',
      xLabel: 'Wind (m/s)', yLabel: 'Elektrisch vermogen (kW)', xmax: 30,
      series: [series('Elektrisch vermogen', C.dc, curve), series('Nominale grens', C.gray, [[0, r.rated], [30, r.rated]], '6 5')],
      marker: [p.speed, r.power] });
  }
  if (id === 'elektrolyse') {
    const end = Math.max(p.hours, 1);
    const mass = view === 'H₂-productie';
    const rate = mass ? r.hydrogenRate : r.input;
    return plot({ title: mass ? 'Geproduceerde waterstof tijdens bedrijf' : 'Cumulatief energiegebruik tijdens bedrijf',
      xLabel: 'Tijd (h)', yLabel: mass ? 'H₂ (kg)' : 'Elektrische energie (kWh)', xmax: end,
      series: [series(mass ? 'Waterstof' : 'Verbruik', mass ? C.hydrogen : C.dc, [[0, 0], [end, rate * end]])],
      marker: [p.hours, rate * p.hours] });
  }
  if (id === 'energieopslag') {
    const end = Math.max(24, p.hours);
    const lines = Object.entries(STORE).map(([technology, spec], i) => series(spec.label + ' → ' + spec.output,
      [C.dc, C.hydrogen, C.hot, C.green][i], Array.from({ length: 61 }, (_, j) => {
        const hours = end * j / 60;
        return [hours, storage({ ...p, technology, hours }).useful];
      }), spec.output === 'warmte' ? '8 6' : ''));
    return plot({ title: 'Hoeveel energie is na wachten bruikbaar per opslagroute?', xLabel: 'Wachttijd (h)',
      yLabel: 'Nuttige uitvoer (kWh)', xmax: end, series: lines, marker: [p.hours, r.useful] });
  }
  const step = key => r.rows.flatMap(row => [[row.hour, row[key]], [row.hour + 1, row[key]]]);
  if (view === 'Voorraad') {
    return plot({ title: 'Opslagvoorraad aan de uurgrenzen', xLabel: 'Uur', yLabel: 'Voorraad (kWh)', xmax: 24,
      series: [series('Voorraad', C.green, [[0, r.start], ...r.rows.map(row => [row.hour + 1, row.soc])]),
        series('Capaciteit', C.gray, [[0, p.capacity], [24, p.capacity]], '6 5')], band: p.hour });
  }
  return plot({ title: 'Lokaal uurvermogen van productie, verbruik, overschot en tekort', xLabel: 'Uur', yLabel: 'Vermogen (kW)', xmax: 24,
    series: [series('Productie', C.green, step('generation')), series('Vraag', C.dc, step('demand')),
      series('Ongebruikt', C.hot, step('excess'), '8 5'), series('Tekort', C.loss, step('shortage'), '3 5')], band: p.hour });
}
