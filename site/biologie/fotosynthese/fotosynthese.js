import { belletjes, fotosynthese } from './model.js';
import { bladDeeltjes, korrelDeeltjes, pauzeknop, symbool } from './deeltjes.js';
import { getal, grafiek, reeks, svg } from '../biologie-proeven/beeld.js';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.js';
import '../../gedeeld/uitleghulp.js';
import '../hulpbeeld.js';
import './hulpbeelden.js';
import './uitleghulp.js';

// Eén decimaal: twee decimalen zou schijnprecisie zijn voor een lesmodel.
const rond = n => Math.round(n * 10) / 10;

const assen = {
  licht: { min:0, max:1600, tikken:[0,400,800,1200,1600], label:'Licht (µmol fotonen/m²/s)' },
  co2: { min:0, max:1500, tikken:[0,300,600,900,1200,1500], label:'CO₂ (ppm)' },
  temperatuur: { min:5, max:50, tikken:[5,15,25,35,45,50], label:'Bladtemperatuur (°C)' }
};
const begin = () => ({
  zicht:'proef', zoom:'plant',
  // Belletjesproef (basis)
  afstand:15, bicarbonaat:'veel', water:20, lamp:'aan',
  // Blad, reactie en verbranding (basis)
  huidmondje:'open', dag:'dag', letters:false, verberg:null,
  // Responscurve (verdieping havo/vwo)
  licht:600, co2:420, temperatuur:25, as:'licht', referentie:null
});
const zichten = {
  proef:'Belletjesproef met waterpest',
  blad:'Blad en huidmondjes',
  reactie:'De reactie in woorden',
  vergelijk:'Fotosynthese en verbranding',
  grafiek:'Verdieping: grafiek (havo/vwo)',
  korrel:'Verdieping: bladgroenkorrel',
  foto:'Microscoopfoto’s · waterpest en huidmondjes',
  zoom:'Van plant naar bladgroenkorrel'
};
const bicarbonaatNaam = { geen:'geen', weinig:'een beetje', veel:'veel' };

/* ---------- Beelden ---------- */

function pijl(x1, y1, x2, y2, kleur, dik = 4) {
  const hoek = Math.atan2(y2 - y1, x2 - x1);
  const p = (a, r) => `${(x2 - r * Math.cos(hoek + a)).toFixed(1)},${(y2 - r * Math.sin(hoek + a)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${kleur}" stroke-width="${dik}" fill="none"/>
    <path d="M${x2} ${y2}L${p(0.45, 14)}L${p(-0.45, 14)}Z" fill="${kleur}"/>`;
}

function belletjesBeeld(s) {
  const b = belletjes(s);
  const voor = 290 - s.afstand * 4; // voorkant van de lamp: 4 px per cm tot de wand van het bekerglas (x = 290)
  // Hoe meer belletjes per minuut, hoe meer belletjes er tegelijk in het water stijgen (alleen onder het wateroppervlak).
  const aantal = b.perMinuut > 0 ? Math.ceil(b.perMinuut / 12) : 0;
  const bellen = Array.from({ length: aantal }, (_, i) => {
    const y = 174;
    const x = 344 + Math.sin(i * 2.4) * 9;
    const duur = 60 * aantal / b.perMinuut;
    return `<g transform="translate(${x} ${y})"><circle r="${2.5 + i % 3}" fill="url(#bel)" stroke="#40728a" stroke-width=".8" class="foto-bel" style="--duur:${duur}s;--fase:${-duur * i / aantal}s;--rust-y:${-i * 43 / aantal}px"/></g>`;
  }).join('');
  const blaadjes = Array.from({length:10}, (_, i) => {
    const x = 354 + 9 * Math.sin(i * .49), y = 278 - 6.1 * i;
    return [-155,-90,-24,24,155].map((r,j) => `<g transform="translate(${x} ${y}) rotate(${r + i % 3 * 8}) scale(${.65+j*.09})"><path d="M0 0Q9-6 28-2Q17 5 0 0Z" fill="url(#elodea)" stroke="#3b6734" stroke-width=".55"/><path d="M1 0Q14-1 24-2" stroke="#aad58a" stroke-width=".7" fill="none"/></g>`).join('');
  }).join('');
  const stralen = s.lamp === 'uit' ? '' : [-22, -8, 6, 20].map(dy =>
    `<path d="M${voor + 4} ${170 + dy}L${Math.max(voor + 14, 286)} ${170 + dy * 1.4}" stroke="#c98a00" stroke-width="3" stroke-dasharray="6 6"/>`).join('');
  const liniaal = `<path d="M90 300H290" stroke="#16233b"/>` + Array.from({ length: 11 }, (_, i) => {
    const x = 290 - i * 20;
    return `<path d="M${x} 300V${i % 2 ? 306 : 310}" stroke="#16233b"/>${i % 2 ? '' : `<text x="${x}" y="326" text-anchor="middle" font-size="14">${i * 5}</text>`}`;
  }).join('');
  const temp = Math.max(0, Math.min(1, (s.water - 5) / 35));
  return {
    beeld: svg(`Belletjesproef. Een lamp staat ${s.lamp === 'uit' ? 'uit' : `op ${s.afstand} cm`} van een stengel waterpest in een bekerglas met water van ${s.water} °C. Er stijgen bij benadering ${b.perMinuut} gasbelletjes per minuut op. Realistische illustratie met schematische meetwaarden.`, `
      <defs>
      <linearGradient id="glas"><stop stop-color="#b2d8de"/><stop offset=".08" stop-color="#fff"/><stop offset=".26" stop-color="#f3fbfb"/><stop offset=".86" stop-color="#d1e8eb"/><stop offset=".97" stop-color="#fff"/><stop offset="1" stop-color="#a8cdd5"/></linearGradient>
      <linearGradient id="water" x2="0" y2="100%"><stop stop-color="#b2d9e3" stop-opacity=".53"/><stop offset="1" stop-color="#73aeba" stop-opacity=".56"/></linearGradient>
      <linearGradient id="metaal" x2="0" y2="100%"><stop stop-color="#30454e"/><stop offset=".3" stop-color="#778d96"/><stop offset=".43" stop-color="#50636b"/><stop offset="1" stop-color="#24363d"/></linearGradient>
      <linearGradient id="elodea" x2="0" y2="100%"><stop stop-color="#87af61"/><stop offset=".44" stop-color="#577f39"/><stop offset="1" stop-color="#255037"/></linearGradient>
      <radialGradient id="bel" cx=".28" cy=".2"><stop stop-color="#fff"/><stop offset="1" stop-color="#bddfe9" stop-opacity=".26"/></radialGradient>
      <clipPath id="belgebied"><rect x="299" y="125" width="98" height="52"/></clipPath>
      </defs>
      <rect width="560" height="345" rx="12" fill="#f1f5f8"/>
      <path d="M0 284H560V345H0Z" fill="#dbe4e6"/>
      <ellipse cx="371" cy="292" rx="97" ry="7" fill="#9eb1b9" opacity=".48"/>
      <g transform="translate(${voor - 47},0)" data-lamp-voor="${voor}">
        <path d="M14 179V283M3 290H40" stroke="#35434b" stroke-width="5" stroke-linecap="round"/>
        <path d="M6 156L45 146V183L6 174Z" fill="url(#metaal)" stroke="#30414b"/>
        <image href="beelden/lab-lamp.webp" x="0" y="145" width="47" height="148" preserveAspectRatio="none"/>
        <ellipse cx="46" cy="164" rx="1.8" ry="16" fill="${s.lamp === 'uit' ? '#9daaad' : '#ffdf8c'}" opacity="${s.lamp === 'uit' ? '.32' : '.86'}"/>
      </g>
      ${stralen}
      <path d="M290 91Q346 80 403 88V278Q402 291 346 294Q292 292 290 281V105L280 96Z" fill="url(#glas)" stroke="#547c87" stroke-width="2"/>
      <path d="M294 124Q347 114 399 124V277Q399 287 346 290Q301 287 294 278Z" fill="url(#water)"/>
      <ellipse cx="346" cy="124" rx="52" ry="8" fill="#d9f1f4" fill-opacity=".72" stroke="#6597a6"/>
      <path d="M354 285C360 258 370 234 347 218" stroke="#3d6936" stroke-width="3.3" fill="none"/>
      ${blaadjes}
      <path d="M299 105V276M395 111V275M302 284Q346 297 392 283" fill="none" stroke="#fff" opacity=".82" stroke-width="3"/>
      <ellipse cx="346" cy="94" rx="57" ry="8" fill="none" stroke="#739da6"/>
      <image href="beelden/waterpest-bekerglas.webp" x="273.6" y="84" width="140" height="210" preserveAspectRatio="none"/>
      <g clip-path="url(#belgebied)">${bellen}</g>
      <path d="M390 89V252" stroke="#57717c" stroke-width="10" stroke-linecap="round"/>
      <path d="M390 89V252" stroke="#f8fcfb" stroke-width="8" stroke-linecap="round"/>
      <path d="M390 251V${240 - 133 * temp}" stroke="#aa302b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="390" cy="253" r="4" fill="#aa302b"/>
      ${Array.from({length:8},(_,i)=>`<path d="M392 ${100+i*19}h4" stroke="#42565c" stroke-width=".8"/>`).join('')}
      ${liniaal}<text x="190" y="343" text-anchor="middle" font-size="14">afstand lamp tot bekerglas (cm)</text>
      <g font-size="17">
        <text x="300" y="30" font-weight="700">${b.perMinuut} belletjes per minuut</text>
        <text x="300" y="52">Water ${s.water} °C · ${bicarbonaatNaam[s.bicarbonaat]} CO₂ erbij</text>
        <text x="20" y="30" font-weight="700">Lamp ${s.lamp === 'uit' ? 'uit' : `${s.afstand} cm`}</text>
        
      </g>`, 560, 345),
    tekst: s.lamp === 'uit'
      ? 'De lamp is uit. Zonder licht is er geen fotosynthese, dus er komen geen belletjes zuurstof.'
      : 'Gasbelletjes ontstaan door de fotosynthese; het aantal per minuut is een grove maat voor de snelheid. De lamp en het bekerglas met waterpest zijn AI-illustraties.',
    waarden: [['Belletjes per minuut', String(b.perMinuut)], ['Afstand lamp', s.lamp === 'uit' ? 'lamp uit' : `${s.afstand} cm`],
      ['Watertemperatuur', `${s.water} °C`], ['Extra CO₂', bicarbonaatNaam[s.bicarbonaat]]]
  };
}

function ruimtelijkBeeld(bestand, alt, uitleg) {
  return `<details class="foto-ruimtelijk"><summary>Bekijk een ruimtelijke illustratie</summary><figure><img src="beelden/${bestand}" alt="${alt}" loading="lazy"><figcaption>${uitleg} · AI-illustratie, geen microscoopfoto.</figcaption></figure></details>`;
}
function bladBeeld(s) {
  const open = s.huidmondje === 'open';
  const dag = s.dag === 'dag';
  const cellen = Array.from({ length: 6 }, (_, i) => {
    const x = 26 + i * 52;
    const korrels = Array.from({length:9},(_,j) => {
      const cx = x + (j%2 ? 31 : 10) + Math.sin(j*3+i)*2, cy=103+Math.floor(j/2)*13+(j%2?5:0);
      return `<ellipse cx="${cx}" cy="${cy}" rx="5.7" ry="3.7" fill="url(#chlorokorrel)" stroke="#266337" stroke-width=".55"/><path d="M${cx-3} ${cy-1}q3-2 6 0" fill="none" stroke="#cce68f" stroke-width=".8" opacity=".8"/>`;
    }).join('');
    return `<path d="M${x+4} 96Q${x+22} 88 ${x+40} 96Q${x+47} 107 ${x+41} 151Q${x+36} 167 ${x+20} 169Q${x+1} 166 ${x+2} 149Q${x-4} 109 ${x+4} 96Z" fill="url(#palis)" stroke="#497252" stroke-width="1.5"/><path d="M${x+12} 103Q${x+8} 119 ${x+12} 142" stroke="#fff" opacity=".65" fill="none" stroke-width="3"/>${korrels}`;
  }).join('');
  const spons = [[48,195],[100,220],[150,190],[205,222],[310,226],[318,188]].map(([x, y]) =>
    `<path d="M${x-25} ${y}q-1-12 13-13q12 4 22-2q18-1 16 11q-5 8-1 13q-4 9-17 3q-10-4-16 0q-17 1-17-12Z" fill="url(#spons)" stroke="#588664" stroke-width="1.5"/>
     <ellipse cx="${x - 6}" cy="${y}" rx="5" ry="3.5" fill="#397e40" stroke="#266337" stroke-width=".6"/><ellipse cx="${x + 8}" cy="${y - 3}" rx="5" ry="3.5" fill="#397e40" stroke="#266337" stroke-width=".6"/>`).join('');
  const huid = (start,n) => Array.from({length:n},(_,i) => {
    const x=start+i*28;
    return `<path d="M${x} 241q14-6 28 0v19q-14 7-28 0Z" fill="url(#huid)" stroke="#648271"/>`;
  }).join('');
  const sluitcel = open
    ? '<path d="M169 243Q151 254 166 271Q175 277 178 269Q169 255 178 244Z M191 243Q209 254 194 271Q185 277 182 269Q191 255 182 244Z" fill="url(#sluit)" stroke="#31594a" stroke-width="1.6"/>'
    : '<path d="M168 242Q153 252 162 268Q170 278 180 272V244Q175 240 168 242Z M192 242Q207 252 198 268Q190 278 180 272V244Q185 240 192 242Z" fill="url(#sluit)" stroke="#31594a" stroke-width="1.6"/>';
  const [inGas, uitGas] = dag ? ['CO₂', 'O₂'] : ['O₂', 'CO₂'];
  const gassen = !open ? '' : `${pijl(125, 330, 166, 284, dag ? '#294a8d' : '#a23f57')}${pijl(194, 284, 235, 330, dag ? '#a23f57' : '#294a8d')}
       ${symbool(dag ? 'co2' : 'o2', 34, 331)}<text x="118" y="337" text-anchor="end" font-weight="700">${inGas} erin</text>
       ${symbool(dag ? 'o2' : 'co2', 252, 331)}<text x="266" y="337" font-weight="700">${uitGas} eruit</text>
       ${dag ? `${symbool('water', 392, 331)}<text x="406" y="337" font-weight="700">water uit de nerf</text>` : ''}`;
  const L = (letter, x, y, naam, lijn) => `<path d="${lijn}" stroke="#55647e" stroke-width="1.5" fill="none"/>` + (s.letters
    ? `<circle cx="${x + 12}" cy="${y - 6}" r="13" fill="#16233b"/><text x="${x + 12}" y="${y}" text-anchor="middle" class="licht" font-weight="700">${letter}</text>`
    : `<text x="${x}" y="${y}">${naam}</text>`);
  const label = s.letters
    ? 'Doorsnede van een blad met vijf letters: A tot en met E.'
    : `Doorsnede van een blad met opperhuid, palissadecellen, sponsachtig weefsel, een nerf en een huidmondje dat ${open ? 'open' : 'dicht'} is.`;
  return {
    beeld: svg(label, `
      <defs>
      <linearGradient id="palis" x2="100%" y2="100%"><stop stop-color="#f0f9cb"/><stop offset=".58" stop-color="#afcc83"/><stop offset="1" stop-color="#74a772"/></linearGradient>
      <radialGradient id="chlorokorrel" cx=".3" cy=".28"><stop stop-color="#92c55c"/><stop offset=".65" stop-color="#477f3a"/><stop offset="1" stop-color="#205b30"/></radialGradient>
      <radialGradient id="spons"><stop stop-color="#e2f1bb"/><stop offset="1" stop-color="#9dc391"/></radialGradient>
      <linearGradient id="huid" x2="0" y2="100%"><stop stop-color="#f9fff3"/><stop offset=".58" stop-color="#dfe8b7"/><stop offset="1" stop-color="#abca9c"/></linearGradient>
      <linearGradient id="sluit"><stop stop-color="#9ac776"/><stop offset=".5" stop-color="#e2ec9c"/><stop offset="1" stop-color="#79a466"/></linearGradient>
      </defs>
      <rect width="560" height="345" rx="12" fill="#f1f5f8"/>
      <path d="M20 93H340V241H20Z" fill="#e1eddf" opacity=".65"/>
      <path d="M20 68Q145 61 340 67V74Q154 69 20 76Z" fill="#688f59"/>
      ${Array.from({length:13},(_,i)=>`<path d="M${20+i*24.6} 73q12-4 24.6 0v17q-13 7-24.6 0Z" fill="url(#huid)" stroke="#648271"/>`).join('')}
      ${cellen}${spons}
      <ellipse cx="259" cy="199" rx="27" ry="32" fill="#dad5ad" stroke="#667957" stroke-width="2"/>
      <path d="M237 199Q259 189 281 199" fill="none" stroke="#84977b" stroke-width="1.5"/>
      ${[[247,185,5],[258,180,7],[270,187,6],[255,192,4],[266,195,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#b2d8e6" stroke="#447c94" stroke-width="1.7"/>`).join('')}
      ${[[247,206],[256,204],[268,205],[274,210],[249,215],[260,214],[267,220],[258,223]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#caa8c2" stroke="#855579" stroke-width="1"/>`).join('')}
      ${huid(20,5)}${huid(200,5)}
      ${sluitcel}${gassen}${bladDeeltjes(open, dag)}
      <circle cx="30" cy="30" r="10" fill="${dag ? '#f5c542' : '#55647e'}" stroke="#16233b" stroke-width="2"/>
      <text x="48" y="36" font-weight="700">${dag ? 'Overdag: genoeg licht' : '’s Nachts: donker'}</text>
      <g font-size="15">
        ${L('A', 362, 86, 'Opperhuid', 'M342 81H358')}
        ${L('B', 362, 136, 'Palissadecellen', 'M332 131H358')}
        ${L('C', 362, 186, 'Sponsachtig weefsel', 'M342 181H358')}
        ${L('E', 362, 228, 'Nerf (hout- en bastvaten)', 'M280 197L358 223')}
        ${L('D', 362, 290, `Huidmondje (${open ? 'open' : 'dicht'})`, 'M196 265L358 285')}
      </g>`, 560, 345) + pauzeknop() + (s.letters ? '' : ruimtelijkBeeld('blad-ruimtelijk.webp', 'Ruimtelijke doorsnede van een blad met de verschillende weefsels.', 'Palissadeweefsel, sponsweefsel met luchtruimten, vaatbundel en opperhuid')),
    tekst: !open
      ? 'De sluitcellen hebben het huidmondje dichtgedaan. Er gaat bijna geen gas meer in of uit, en er verdampt minder water.'
      : dag
        ? 'Bij genoeg licht neemt het blad netto CO₂ op en geeft het netto zuurstof af. De celademhaling gaat door. De deeltjes gaan door de luchtruimten tussen de cellen. Water komt via de nerf.'
        : '’s Nachts is er geen fotosynthese. De cellen verbranden glucose: zuurstof gaat erin en CO₂ gaat eruit. Veel planten sluiten hun huidmondjes dan grotendeels.'
  };
}

function vak(x, y, b, tekst, kleur, verborgen = false) {
  return `<rect x="${x}" y="${y}" width="${b}" height="44" rx="10" fill="${verborgen ? '#ffffff' : kleur}" stroke="#16233b" stroke-width="2" ${verborgen ? 'stroke-dasharray="6 5"' : ''}/>
    <text x="${x + b / 2}" y="${y + 28}" text-anchor="middle" font-weight="700">${verborgen ? '?' : tekst}</text>`;
}

function reactieBeeld(s) {
  const v = s.verberg;
  return {
    beeld: svg(v ? 'De reactie van fotosynthese in woorden. Eén stof is vervangen door een vraagteken.'
      : 'De reactie van fotosynthese: koolstofdioxide plus water geeft glucose plus zuurstof, met licht en bladgroen boven de pijl.', `
      <rect width="560" height="330" rx="12" fill="#f1f5f8"/>
      <g font-size="16">
        <text x="280" y="34" text-anchor="middle" font-weight="700">Fotosynthese</text>
        ${vak(14, 120, 128, 'koolstofdioxide', '#dbe6f7', v === 'koolstofdioxide')}
        <text x="152" y="148" font-size="24">+</text>
        ${vak(170, 120, 70, 'water', '#dbe6f7', v === 'water')}
        ${pijl(250, 142, 330, 142, '#16233b', 3)}
        <text x="290" y="96" text-anchor="middle" font-weight="700">${v === 'licht' ? '?' : 'licht'}</text>
        <text x="290" y="116" text-anchor="middle">${v === 'bladgroen' ? '?' : 'bladgroen'}</text>
        ${vak(340, 120, 86, 'glucose', '#e4f3ea', v === 'glucose')}
        <text x="432" y="148" font-size="24">+</text>
        ${vak(452, 120, 94, 'zuurstof', '#e4f3ea', v === 'zuurstof')}
        ${[['koolstofdioxide',78,'uit de lucht,','via huidmondjes'],['water',205,'uit de bodem,','via wortels'],
          ['glucose',383,'blijft in','de plant'],['zuurstof',499,'naar de lucht,','via huidmondjes']]
          .filter(([stof]) => stof !== v)
          .map(([,x,a,b]) => `<text x="${x}" y="196" text-anchor="middle">${a}</text><text x="${x}" y="216" text-anchor="middle">${b}</text>`).join('')}
        <path d="M14 238H240M340 238H546" stroke="#8ba4ad" stroke-width="2"/>
        <text x="127" y="262" text-anchor="middle" font-weight="700">Grondstoffen</text><text x="443" y="262" text-anchor="middle" font-weight="700">Producten</text>
        <text x="280" y="300" text-anchor="middle">Glucose is een suiker: brandstof, bouwstof of opslag als zetmeel.</text>
      </g>`, 560, 330),
    tekst: v ? 'Welke stof hoort op de plek van het vraagteken?'
      : 'Links staan de grondstoffen, rechts de producten. Licht levert de energie. Bladgroen vangt het licht op.'
  };
}

// Uitsluitend een didactisch telvoorbeeld voor de uitleg; geen gemeten O₂-snelheden.
// De bestaande regeling van licht, CO₂, temperatuur en scores blijft apart.
function zuurstofBalansBeeld(s) {
  const gemaakt = s.balansGelijk ? 2 : s.dag === 'dag' ? 6 : 0;
  const verbruikt = 2;
  const netto = gemaakt - verbruikt;
  const moment = s.balansGelijk ? 'Weinig licht (even snel)' : s.dag === 'dag' ? 'Genoeg licht' : 'Donker';
  const richting = netto > 0 ? `${netto} naar buiten` : netto < 0 ? `${-netto} naar binnen` : 'Geen netto opname of afgifte';
  const lijn = (y, waarde, kleur) => {
    // Eén denk-eenheid heeft steeds dezelfde pijllengte; nul heeft geen pijlpunt.
    const begin = 18, einde = begin + 54 * Math.abs(waarde);
    return `<path d="M18 ${y}H342" stroke="#d5dfe6" stroke-width="10" stroke-linecap="round"/>${waarde === 0 ? '' : pijl(waarde > 0 ? begin : einde, y, waarde > 0 ? einde : begin, y, kleur, 8)}`;
  };
  const uitwisseling = netto > 0 ? 'Netto gaat zuurstof uit het blad en CO₂ erin.' : netto < 0 ? 'Netto gaat zuurstof het blad in en CO₂ eruit.' : 'In dit voorbeeld is er geen netto gaswisseling van O₂ of CO₂, terwijl beide processen doorgaan.';
  return {
    beeld: svg(`${moment}. In dezelfde tijd maakt fotosynthese ${gemaakt} denk-eenheden zuurstof; verbranding gebruikt ${verbruikt}. Netto ${richting}.`, `
      <rect x="1" y="1" width="358" height="239" rx="8" fill="#f1f5f8" stroke="#d5dfe6"/>
      <g font-size="16">
        <text x="18" y="23" font-weight="700">${moment} · zuurstof (O₂)</text>
        <text x="18" y="43" font-size="13">Voorbeeld in een gelijke tijd, geen meting</text>
        <text x="18" y="70" font-weight="700">Gemaakt door fotosynthese: ${gemaakt}</text>
        ${lijn(88, gemaakt, '#17703f')}
        <text x="18" y="121" font-weight="700">Verbruikt door verbranding: ${verbruikt}</text>
        ${lijn(139, -verbruikt, '#8a5a00')}
        <path d="M18 160H342" stroke="#a8b6c0"/>
        <text x="18" y="182" font-weight="700">Netto: ${gemaakt} − ${verbruikt} = ${String(netto).replace('-', '−')}</text>
        ${lijn(201, netto, '#294a8d')}
        <text x="18" y="226" font-weight="700">${richting}</text>
      </g>`, 360, 241),
    tekst: uitwisseling
  };
}

function vergelijkBeeld(s) {
  if (s.toonBalans) return zuurstofBalansBeeld(s);
  const dag = s.dag === 'dag';
  const uit = '#55647e';
  return {
    beeld: svg(`Fotosynthese en verbranding naast elkaar, ${dag ? 'overdag bij genoeg licht' : '’s nachts'}. ${dag ? 'Beide processen lopen; fotosynthese gaat sneller.' : 'Alleen verbranding loopt.'}`, `
      <rect width="560" height="340" rx="12" fill="#f1f5f8"/>
      <g font-size="16">
        <text x="20" y="34" font-weight="700">${dag ? 'Overdag (genoeg licht)' : '’s Nachts (donker)'}</text>
        <rect x="14" y="52" width="532" height="112" rx="12" fill="${dag ? '#e4f3ea' : '#ffffff'}" stroke="${dag ? '#17703f' : uit}" stroke-width="2" ${dag ? '' : 'stroke-dasharray="7 6"'}/>
        <g transform="translate(513 77)" fill="none" stroke="${dag ? '#176650' : uit}" stroke-width="2"><circle r="9"/><path d="${dag ? 'M-4 0l3 3 6-7' : 'M-3 -3l6 6m0-6l-6 6'}"/></g>
        <text x="28" y="78" font-weight="700" ${dag ? '' : `fill="${uit}"`}>Fotosynthese ${dag ? '· loopt, alleen in licht' : '· staat stil: geen licht'}</text>
        <text x="28" y="108" ${dag ? '' : `fill="${uit}"`}>koolstofdioxide + water → glucose + zuurstof</text>
        <text x="28" y="134" ${dag ? '' : `fill="${uit}"`}>Alleen in groene delen met bladgroen.</text>
        <rect x="14" y="178" width="532" height="112" rx="10" fill="#fbf1da" stroke="#8a5a00" stroke-width="2"/>
        <g transform="translate(513 203)" fill="none" stroke="#8a5a00" stroke-width="2"><circle r="9"/><path d="M-4 0l3 3 6-7"/></g>
        <text x="28" y="204" font-weight="700">Verbranding (dissimilatie) · loopt altijd</text>
        <text x="28" y="234">glucose + zuurstof → koolstofdioxide + water + energie</text>
        <text x="28" y="260">In alle levende cellen, dag en nacht.</text>
        <text x="20" y="320" font-weight="700">${dag ? 'Netto: de plant neemt CO₂ op en geeft zuurstof af.' : 'Netto: de plant neemt zuurstof op en geeft CO₂ af.'}</text>
      </g>`, 560, 340),
    tekst: dag
      ? 'Overdag lopen beide processen. Bij genoeg licht gaat de fotosynthese sneller dan de celademhaling. Bij weinig licht kan het blad juist netto zuurstof opnemen.'
      : '’s Nachts is er geen licht. De plant verbrandt glucose voor energie, net als een dier.'
  };
}

function bladgroenkorrel(s) {
  const stapels = [[206,113,5],[275,148,4],[349,100,6],[393,150,4],[184,171,4],[311,194,5]];
  const grana = stapels.map(([x,y,n]) => Array.from({length:n}, (_,i) => {
    const k=y+7*(n-i-1);
    return `<path d="M${x-22} ${k}a22 6 0 0 0 44 0v5a22 6 0 0 1-44 0Z" fill="url(#schijf)" stroke="#275740" stroke-width=".8"/><ellipse cx="${x}" cy="${k}" rx="22" ry="6" fill="url(#schijftop)" stroke="#377343" stroke-width=".9"/><path d="M${x-14} ${k-2}q14-5 29 0" fill="none" stroke="#e1ed9e" stroke-opacity=".55"/>`;
  }).join('')).join('');
  return svg('Sterk uitvergrote chloroplast met dubbel membraan, stroma en stapels thylakoïden die door lamellen verbonden zijn.', `
    <defs><radialGradient id="stroma" cx=".40" cy=".35"><stop stop-color="#f8f6c9"/><stop offset=".68" stop-color="#b3d58c"/><stop offset="1" stop-color="#79ad6f"/></radialGradient>
      <linearGradient id="schijf" x2="0" y2="100%"><stop stop-color="#8cbf59"/><stop offset=".52" stop-color="#5a983f"/><stop offset="1" stop-color="#28593b"/></linearGradient>
      <linearGradient id="schijftop" x2="100%" y2="100%"><stop stop-color="#c1df76"/><stop offset="1" stop-color="#629943"/></linearGradient>
      <linearGradient id="membraan" x2="100%" y2="100%"><stop stop-color="#c0d897"/><stop offset=".55" stop-color="#e6efb3"/><stop offset="1" stop-color="#589168"/></linearGradient></defs>
    <rect width="560" height="330" rx="12" fill="#ecf4e9"/>
    <path d="M105 150C126 59 342 27 443 80C533 127 413 225 287 250C181 271 80 248 105 150Z" fill="url(#membraan)" stroke="#31594a" stroke-width="3.5"/>
    <path d="M115 154C136 72 339 42 435 90C510 126 411 216 284 239C186 259 91 236 115 154Z" fill="url(#stroma)" stroke="#448167" stroke-width="2.7"/>
    <path d="M124 148C160 79 286 56 396 74M132 221Q187 259 290 232" fill="none" stroke="#eef8b9" stroke-width="2" opacity=".8"/>
    ${Array.from({length:34},(_,i)=>`<circle cx="${143+(i*37)%270}" cy="${103+(i*29)%109}" r="${.8+(i%3)*.35}" fill="#59854b" opacity=".24"/>`).join('')}
    <path d="M209 128Q240 133 275 161T351 117Q366 121 395 160M185 184Q246 175 272 161M275 165L311 210" fill="none" stroke="#4c803f" stroke-width="8"/>
    <path d="M209 126Q240 131 275 159T351 115Q366 119 395 158M185 182Q246 173 272 159M275 163L311 208" fill="none" stroke="#a9c967" stroke-width="3"/>
    ${grana}
    ${korrelDeeltjes(s)}
    ${s.licht > 0 ? `<path d="M47 48L78 72L68 76L109 115" stroke="#966203" stroke-width="${2 + 6 * s.licht / 1600}" fill="none"/>
    <path d="M110 115l-16 -5 10 -10Z" fill="#966203"/>` : ''}
    <path d="M460 40L417 70M46 224L142 213M469 261L335 208" stroke="#314c49" fill="none" stroke-width="2"/>
    <g font-size="18"><text x="34" y="35">${s.licht > 0 ? 'Licht' : 'Geen licht'}</text><text x="532" y="33" text-anchor="end">Dubbel membraan</text>
      <text x="25" y="244">Stroma</text><text x="531" y="285" text-anchor="end">Stapel thylakoïden</text>
      <text x="531" y="318" text-anchor="end" font-weight="700">Bladgroenkorrel</text></g>
  `,560,330);
}

const zoomStappen = {
  plant: ['1. De hele plant','plant-ruimtelijk.webp','Een bloeiende plant met wortels onder de grond, stengel, bladeren en bloem.',
    'Wortels nemen water en mineralen op. De stengel vervoert water naar de bladeren. In de bladeren gebeurt vooral de fotosynthese; de bloem is belangrijk voor de voortplanting.'],
  blad: ['2. In het blad','blad-ruimtelijk.webp','Doorsnede van een groen blad met palissadeweefsel, sponsweefsel en een huidmondje.',
    'Koolstofdioxide gaat door de huidmondjes naar de cellen in het blad. Water komt via de houtvaten in de nerven.'],
  huidmondje: ['3. Een huidmondje','../cellen/beelden/veld-huidmondjes.webp','Microscoopfoto van huidmondjes tussen opperhuidcellen van Tradescantia.',
    'Via het gaatje tussen twee sluitcellen kan koolstofdioxide naar binnen. De sluitcellen regelen de opening.'],
  cel: ['4. In een bladcel','bladcel-ruimtelijk.webp','Ruimtelijk model van een bladcel, met veel groene chloroplasten rond de vacuole.',
    'In het cytoplasma van de bladcel liggen veel bladgroenkorrels. De celwand geeft stevigheid; de grote vacuole bevat water en opgeloste stoffen.'],
  korrel: ['5. In de bladgroenkorrel','chloroplast-ruimtelijk.webp','Ruimtelijk model van een chloroplast met grana en verbindende lamellen.',
    'In de membranen van de thylakoïden zit chlorofyl. Het vangt lichtenergie op; die energie helpt de plant koolstofdioxide vast te leggen.'],
  licht: ['6. Waarom is een blad groen?',null,null,
    'Chlorofyl absorbeert vooral blauw en rood licht. Een deel van het groene licht wordt teruggekaatst of doorgelaten. Groen licht kan ook deels bijdragen aan fotosynthese.']
};
function zoomBeeld(s) {
  const [titel,bestand,alt,tekst] = zoomStappen[s.zoom] || zoomStappen.plant;
  if (!bestand) return {beeld:svg(titel, `
    <rect width="560" height="340" rx="12" fill="#f1f5f8"/>
    <text x="280" y="31" text-anchor="middle" font-size="21" font-weight="700">Waarom is een blad groen?</text>
    <image href="beelden/chloroplast-ruimtelijk.webp" x="160" y="88" width="240" height="158"/>
    ${pijl(60,76,180,137,'#245bb4',5)}
    ${pijl(57,220,180,185,'#ad342e',5)}
    ${pijl(390,139,505,67,'#1b8746',5)}
    <g font-size="17"><text x="20" y="65" fill="#245bb4" font-weight="700">Blauw licht</text>
    <text x="21" y="245" fill="#ad342e" font-weight="700">Rood licht</text>
    <text x="535" y="53" text-anchor="end" fill="#176544" font-weight="700">Groen licht</text>
    <text x="280" y="272" text-anchor="middle">Blauw en rood: relatief sterke absorptie</text>
    <text x="280" y="299" text-anchor="middle">Groen: deels teruggekaatst of doorgelaten</text>
    <text x="280" y="325" text-anchor="middle" font-size="14">Schematische voorstelling, geen meting.</text></g>`,560,340),tekst};
  return {beeld:`<figure class="foto-zoom"><h3>${titel}</h3><img src="${bestand.startsWith('../') ? bestand : 'beelden/'+bestand}" alt="${alt}"><figcaption>${s.zoom==='huidmondje'?'<a href="https://commons.wikimedia.org/wiki/File:Stomata_of_Tradescantia_spathacea_leaves.jpg">Trương Minh Khải</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · uitsnede, verkleind, WebP':'Ruimtelijke AI-illustratie'}</figcaption></figure>`,tekst};
}

function beeld(s) {
  if (s.zicht === 'zoom') return zoomBeeld(s);
  if (s.zicht === 'proef') return belletjesBeeld(s);
  if (s.zicht === 'blad') return bladBeeld(s);
  if (s.zicht === 'reactie') return reactieBeeld(s);
  if (s.zicht === 'vergelijk') return vergelijkBeeld(s);
  if (s.zicht === 'foto') return {
    beeld:`<div class="foto-microscoop">
      <figure><img src="../cellen/beelden/veld-waterpest.webp" alt="Plantencellen van waterpest met groene bladgroenkorrels."><figcaption>Waterpest, 400× · <a href="https://commons.wikimedia.org/wiki/File:Turgid_Elodea_Cells_under_400X_Magnification.jpg">M. Aderholt</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · uitgesneden, WebP</figcaption></figure>
      <figure><img src="../cellen/beelden/veld-huidmondjes.webp" alt="Huidmondjes tussen opperhuidcellen van Tradescantia, van bovenaf gezien."><figcaption>Huidmondjes van Tradescantia · <a href="https://commons.wikimedia.org/wiki/File:Stomata_of_Tradescantia_spathacea_leaves.jpg">Trương Minh Khải</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · uitgesneden, verkleind, WebP</figcaption></figure>
      </div>`,
    tekst:'Links: bladgroenkorrels in waterpestcellen. Rechts: huidmondjes in de opperhuid van een andere plant.'
  };
  const resultaat = fotosynthese(s);
  const waarden = [['Bruto',getal(rond(resultaat.bruto))],['Ademhaling',getal(rond(resultaat.ademhaling))],
    ['Netto',getal(rond(resultaat.netto))],['Beperkend voor bruto',resultaat.beperkend.join(' / ')]];
  const tekst = 'Snelheden in µmol CO₂/m²/s. Netto = bruto − celademhaling.';
  if (s.zicht === 'korrel') return { beeld:bladgroenkorrel(s) + pauzeknop() + ruimtelijkBeeld('chloroplast-ruimtelijk.webp', 'Ruimtelijke doorsnede van een chloroplast met stapels thylakoïden en verbindende lamellen.', 'Dubbel membraan, stroma, grana en lamellen'), waarden,
    tekst:(resultaat.bruto < .05 ? 'Zonder licht staat de fotosynthese stil. ' : 'Bladgroen (chlorofyl) in de thylakoïden vangt licht op. Daar wordt water gesplitst en komt zuurstof vrij. De energie (gele flitsen) gaat naar het stroma. Daar maakt de plant van zes CO₂ één glucose. ') + tekst };
  const x = assen[s.as];
  const serie = (instellingen, soort) => reeks(x.min,x.max,120,v => fotosynthese({ ...instellingen,[s.as]:v })[soort]);
  const reeksen = [{ naam:'Bruto',punten:serie(s,'bruto') },{ naam:'Netto',punten:serie(s,'netto') }];
  if (s.referentie) reeksen.push({ naam:'Netto referentie',punten:serie(s.referentie,'netto') });
  const rijen = [...new Set([...x.tikken,s[s.as]])].sort((a,b) => a-b).map(v => {
    const waarde = fotosynthese({ ...s,[s.as]:v });
    const rij = [v,rond(waarde.bruto),rond(waarde.netto)];
    if (s.referentie) rij.push(rond(fotosynthese({ ...s.referentie,[s.as]:v }).netto));
    return rij;
  });
  return { ...grafiek({naam:'Responscurve voor fotosynthese',x,y:{min:-16,max:30,tikken:[-10,0,10,20,30],label:'Snelheid (µmol CO₂/m²/s)'},
    reeksen, markering:[s[s.as],resultaat.bruto,resultaat.netto],rijen }), tekst, waarden };
}

/* ---------- Bediening per weergave ---------- */

function bediening(s) {
  const kies = `<div class="pick">${keuze('Kies een weergave','zicht',zichten,s.zicht)}</div>`;
  const begin = knop('beginwaarden','Beginwaarden');
  if (s.zicht === 'zoom') return kies + keuze('Zoomniveau','zoom',Object.fromEntries(Object.entries(zoomStappen).map(([k,v])=>[k,v[0]])),s.zoom || 'plant');
  if (s.zicht === 'proef') return `${kies}<div class="proef-instellingen">
      ${schuif(s,'afstand','Afstand van de lamp','cm',5,50,1)}
      ${keuze('Lamp','lamp',{aan:'Aan',uit:'Uit'},s.lamp)}
      ${keuze('Natriumwaterstofcarbonaat (extra CO₂)','bicarbonaat',{geen:'Geen',weinig:'Een beetje',veel:'Veel'},s.bicarbonaat)}
      ${schuif(s,'water','Temperatuur van het water','°C',5,40,1)}</div>
    <div class="actions">${begin}</div>`;
  if (s.zicht === 'blad') return `${kies}<div class="proef-instellingen">
      ${keuze('Huidmondje','huidmondje',{open:'Open',dicht:'Dicht'},s.huidmondje)}
      ${keuze('Moment','dag',{dag:'Overdag',nacht:'’s Nachts'},s.dag)}</div>
    <div class="actions">${begin}</div>`;
  if (s.zicht === 'vergelijk') return `${kies}<div class="proef-instellingen">
      ${keuze('Moment','dag',{dag:'Overdag',nacht:'’s Nachts'},s.dag)}</div>`;
  if (s.zicht === 'grafiek') return `${kies}<div class="proef-instellingen">${keuze('Factor op de horizontale as','as',{licht:'Licht',co2:'CO₂',temperatuur:'Temperatuur'},s.as)}
      ${schuif(s,'licht','Lichtintensiteit','µmol fotonen/m²/s',0,1600,20)}
      ${schuif(s,'co2','CO₂-concentratie','ppm',0,1500,20)}
      ${schuif(s,'temperatuur','Bladtemperatuur','°C',5,50,1)}</div>
    <div class="actions">${knop('referentie','Bewaar netto curve',true)} ${knop('wis','Wis referentie')} ${begin}</div>`;
  if (s.zicht === 'korrel') return `${kies}<div class="proef-instellingen">
      ${schuif(s,'licht','Lichtintensiteit','µmol fotonen/m²/s',0,1600,20)}</div>`;
  return kies;
}

const onderzoek = {
  zoom:'<p>Volg de route van plant naar blad, bladcel en bladgroenkorrel. Bekijk daarna waarom een blad groen lijkt.</p><p><a href="https://www.youtube.com/watch?v=RUq-OmqVArk" target="_blank" rel="noopener noreferrer">Bekijk de lesvideo van Jan Tiemen Reinders (YouTube, 6 min)</a>.</p>',
  proef:'<p>Voorspel eerst: wat gebeurt er als je de lamp dichterbij zet? Test het. Verander daarna maar één ding tegelijk: de lamp, de extra CO₂ of de temperatuur van het water. Zet de lamp ook eens uit.</p>',
  blad:'<p>Zoek de laag met de meeste bladgroenkorrels. Doe het huidmondje dicht. Wat kan er dan niet meer het blad in? Vergelijk overdag en ’s nachts.</p>',
  reactie:'<p>Zeg de reactie hardop: koolstofdioxide plus water geeft glucose plus zuurstof. Waar komt elke stof vandaan, en waar gaat hij heen?</p>',
  vergelijk:'<p>Vergelijk de twee reacties. Wat valt je op aan de stoffen links en rechts? Wissel tussen overdag en ’s nachts.</p>',
  grafiek:'<p>Bewaar de netto curve bij 420 ppm CO₂. Zet CO₂ lager en vergelijk bij weinig en bij veel licht. Kies daarna Temperatuur op de grafiekas. Zoek waar netto opname overgaat in afgifte.</p>',
  korrel:'<p>Bekijk waar het bladgroen zit: in de stapels thylakoïden. Verander de lichtsterkte. Wat gebeurt er met het tempo van de deeltjes?</p>',
  foto:'<p>Zoek de groene bolletjes in de cellen. Dat zijn de bladgroenkorrels. Waar zitten ze in de cel?</p>'
};

/* ---------- Oefenen ---------- */

// Antwoorden voor de afleesvraag komen uit hetzelfde model als het beeld.
const ver = belletjes({ afstand:40, bicarbonaat:'veel', water:20, lamp:'aan' }).perMinuut;
const dicht = belletjes({ afstand:15, bicarbonaat:'veel', water:20, lamp:'aan' }).perMinuut;

// [titel, vraag, antwoorden, goed, hint, uitleg bij goed, beeld, {feedback per antwoord, vooraf}]
const routeBlad = [
  ['Wat maakt een plant?','Bij fotosynthese maakt een plant zelf voedsel. Welke stoffen maakt de plant?',
    ['Glucose en zuurstof','Koolstofdioxide en water','Licht en bladgroen'],0,
    'Kijk naar de stoffen rechts van de pijl. Die ontstaan.','De plant maakt glucose (een suiker) en zuurstof.',{zicht:'reactie'},
    {feedback:[null,'Koolstofdioxide en water zijn de grondstoffen. Die gebruikt de plant juist op.','Licht en bladgroen zijn nodig, maar de plant maakt ze niet bij deze reactie.']}],
  ['Vul de reactie aan','Kijk naar het beeld. Welke stof hoort op de plek van het vraagteken?',
    ['Water','Zuurstof','Zetmeel'],0,
    'Een plant neemt deze stof op met zijn wortels.','Koolstofdioxide + water → glucose + zuurstof.',{zicht:'reactie',verberg:'water'},
    {feedback:[null,'Zuurstof staat al rechts. Die stof ontstaat, het is geen grondstof.','Zetmeel maakt de plant later van glucose. Het is geen grondstof.'],vooraf:true}],
  ['Licht en bladgroen','Licht en bladgroen staan boven de pijl, niet links. Waarom?',
    ['Ze zijn nodig, maar het zijn geen grondstoffen','Ze ontstaan bij de reactie','Ze zijn eigenlijk niet nodig'],0,
    'Licht levert energie. Wordt bladgroen opgebruikt?','Licht levert de energie en bladgroen vangt het licht op. Ze worden geen glucose.',{zicht:'reactie'},
    {feedback:[null,'Wat ontstaat, staat rechts van de pijl: glucose en zuurstof.','Zonder licht en bladgroen is er geen fotosynthese. Ze zijn dus wel nodig.']}],
  ['Waar zit bladgroen?','In welk deel van een plantencel zit het bladgroen?',
    ['In de bladgroenkorrels','In de celwand','In de celkern'],0,
    'Kijk naar de groene bolletjes op de microscoopfoto.','Bladgroen zit in de bladgroenkorrels. Daar gebeurt de fotosynthese.',{zicht:'foto'},
    {feedback:[null,'De celwand geeft stevigheid. Hij is niet groen.','De celkern regelt de cel. Daar zit geen bladgroen.']}],
  ['Wijs het huidmondje aan','Kijk naar de doorsnede van het blad. Welke letter wijst een huidmondje aan?',
    ['D','A','E'],0,
    'Een huidmondje is een opening tussen twee sluitcellen, meestal aan de onderkant.','D is het huidmondje: een opening in de onderkant van het blad.',{zicht:'blad',letters:true},
    {feedback:[null,'A is de opperhuid aan de bovenkant. Huidmondjes zitten vooral aan de onderkant.','E is een nerf met een houtvat. Dat brengt water, het is geen opening.'],vooraf:true}],
  ['Waar gebeurt de meeste fotosynthese?','Kijk weer naar de letters. In welke laag zitten de meeste bladgroenkorrels?',
    ['B','C','A'],0,
    'Zoek de laag met de meeste groene stipjes, vlak onder de bovenkant.','B zijn de palissadecellen. Ze liggen dicht bij het licht en zitten vol bladgroenkorrels.',{zicht:'blad',letters:true},
    {feedback:[null,'C is het sponsachtige weefsel. Daar zitten minder bladgroenkorrels en veel lucht.','A is de opperhuid. Die is doorzichtig, zodat het licht erdoor kan.'],vooraf:true}],
  ['Gassen overdag','Het blad krijgt genoeg licht en het huidmondje is open. Welke gassen gaan netto erin en eruit?',
    ['CO₂ gaat erin, zuurstof gaat eruit','Zuurstof gaat erin, CO₂ gaat eruit','Water gaat erin, glucose gaat eruit'],0,
    'Welk gas heeft de plant nodig voor fotosynthese?','Bij genoeg licht gebruikt het blad meer CO₂ voor fotosynthese dan de celademhaling afgeeft. Er ontstaat dan netto zuurstof.',{zicht:'blad',dag:'dag'},
    {feedback:[null,'Dat gebeurt bij te weinig licht om de celademhaling te compenseren, bijvoorbeeld ’s nachts.','Water komt via de wortels en de houtvaten. Glucose blijft in de plant.']}],
  ['Water in het blad','Hoe komt water in de cellen van het blad?',
    ['Via de wortels en de houtvaten in de nerven','Via de huidmondjes uit de lucht','De bladgroenkorrels maken water'],0,
    'Water komt uit de bodem.','De wortels nemen water op. Houtvaten brengen het via de stengel en de nerven naar het blad.',{zicht:'blad'},
    {feedback:[null,'Door de huidmondjes gaan gassen. Er verdampt juist water uit het blad.','Bladgroenkorrels gebruiken water. Ze maken het niet.']}],
  ['Huidmondjes dicht','Het is heet en droog. De plant doet zijn huidmondjes dicht. Voorspel: wat gebeurt er met de fotosynthese?',
    ['Die gaat langzamer: er komt minder CO₂ in het blad','Die gaat sneller: er is meer zon','Er verandert niets: water komt toch via de wortels'],0,
    'Welke grondstof komt via de huidmondjes binnen?','Met dichte huidmondjes komt er bijna geen CO₂ meer in. Dan gaat de fotosynthese langzamer.',{zicht:'blad',huidmondje:'dicht'},
    {feedback:[null,'Meer zon helpt alleen als de plant genoeg CO₂ krijgt.','Water is niet het probleem hier. Denk aan de andere grondstof.']}],
  ['Waarom dicht?','Waarom doet een plant zijn huidmondjes dicht als het droog is?',
    ['Zo verdampt er minder water','Zo komt er meer zuurstof binnen','Zo maakt hij meer glucose'],0,
    'Wat verliest een plant door de open huidmondjes?','Door open huidmondjes verdampt water. Dicht = minder waterverlies.',{zicht:'blad',huidmondje:'dicht'},
    {feedback:[null,'Met dichte huidmondjes komt er juist geen gas meer in.','Er komt minder CO₂ binnen, dus de plant maakt juist minder glucose.']}],
  ['Wat doet de plant met glucose?','De plant heeft glucose gemaakt. Wat doet hij ermee?',
    ['Energie halen, bouwstoffen maken en opslaan als zetmeel','Alleen opslaan als zetmeel','Hij geeft de glucose af aan de lucht'],0,
    'Een plant moet leven, groeien en voorraad maken.','Glucose is brandstof, bouwstof (bijvoorbeeld voor celwanden) en wordt opgeslagen als zetmeel.',{zicht:'reactie'},
    {feedback:[null,'Opslaan klopt, maar de plant gebruikt glucose ook voor energie en om te groeien.','Glucose blijft in de plant. Zuurstof gaat naar de lucht.']}],
  ['Plant in een donkere kast','Een plant staat twee weken in een donkere kast. Hij groeit niet meer. Waarom?',
    ['Zonder licht is er geen fotosynthese, dus geen nieuwe glucose','In het donker is er geen CO₂','Zonder licht kan hij geen water opnemen'],0,
    'Wat staat er boven de pijl van de reactie?','Licht is nodig voor fotosynthese. Zonder licht maakt de plant geen glucose meer om van te groeien.',{zicht:'vergelijk',dag:'nacht'},
    {feedback:[null,'Er is genoeg CO₂ in de kast. Er ontbreekt iets anders.','Water opnemen gaat ook in het donker.']}],
  ['Fotosynthese is assimilatie','Assimilatie betekent: van kleine, eenvoudige stoffen grotere stoffen maken. Waarom is fotosynthese assimilatie?',
    ['De plant maakt van CO₂ en water de grotere stof glucose','De plant breekt glucose af','De plant neemt zuurstof op'],0,
    'Kijk wat links en rechts van de pijl staat. Wat is groter?','Van kleine stoffen (CO₂ en water) maakt de plant glucose. Dat is opbouwen: assimilatie.',{zicht:'reactie'},
    {feedback:[null,'Afbreken is dissimilatie, zoals verbranding.','Zuurstof opnemen hoort bij verbranding, niet bij fotosynthese.']}]
];

const routeProef = [
  ['Wat zijn de belletjes?','Een stengel waterpest staat in water onder een lamp. Er stijgen belletjes op. Wat zit er vooral in?',
    ['Zuurstof','Koolstofdioxide','Waterdamp'],0,
    'Welk gas maakt de plant bij fotosynthese?','De belletjes zijn vooral zuurstof uit de fotosynthese.',{zicht:'proef'},
    {feedback:[null,'CO₂ neemt de plant juist op voor fotosynthese.','Het water kookt niet. Waterdamp ontstaat hier niet.'],vooraf:true}],
  ['Voorspel: lamp dichterbij','De lamp staat op 30 cm. Je zet hem op 15 cm. Wat gebeurt er met het aantal belletjes?',
    ['Meer belletjes','Minder belletjes','Evenveel belletjes'],0,
    'Dichterbij betekent meer licht op de plant.','Meer licht: de plant werkt sneller en maakt meer zuurstof.',{zicht:'proef',afstand:15},
    {feedback:[null,'Dichterbij krijgt de plant juist meer licht.','Licht is hier de factor die je verandert. Die heeft effect.']}],
  ['Lees de teller af','De lamp staat op 40 cm. Lees in het beeld af: hoeveel belletjes per minuut?',
    [String(ver),String(dicht),'0'],0,
    'Het getal staat bovenaan in het beeld.',`Je leest ${ver} belletjes per minuut af.`,{zicht:'proef',afstand:40},
    {feedback:[null,'Dat is het aantal bij 15 cm. Kijk goed naar het beeld bij 40 cm.','Bij 0 belletjes is de lamp uit. Hier brandt hij.'],vooraf:true}],
  ['Reken per minuut','Je telt 45 belletjes in 3 minuten. Hoeveel belletjes per minuut is dat?',
    ['15','48','135'],0,
    'Per minuut = totaal ÷ aantal minuten.','45 ÷ 3 = 15 belletjes per minuut.',null,
    {feedback:[null,'Je telde 3 erbij op. Deel het totaal door het aantal minuten.','Je vermenigvuldigde. Deel 45 door 3.']}],
  ['Lamp uit','Je doet de lamp uit. Voorspel: wat zie je na een tijdje?',
    ['Er komen geen belletjes meer','Evenveel belletjes','Meer belletjes'],0,
    'Wat heeft de plant nodig voor fotosynthese?','Zonder licht is er geen fotosynthese, dus geen zuurstofbelletjes.',{zicht:'proef',lamp:'uit'},
    {feedback:[null,'Licht is nodig voor fotosynthese. Zonder licht verandert er dus wel iets.','Zonder licht kan de plant geen zuurstof maken.']}],
  ['Extra CO₂','Je lost natriumwaterstofcarbonaat op in het water. Daardoor komt er meer CO₂ in het water. De lamp staat dichtbij. Wat verwacht je?',
    ['Meer belletjes','Minder belletjes','Geen belletjes meer'],0,
    'CO₂ is een grondstof van fotosynthese.','Met meer CO₂ kan de plant sneller fotosynthese doen. Er komen meer belletjes.',{zicht:'proef',afstand:10,bicarbonaat:'veel'},
    {feedback:[null,'CO₂ is een grondstof. Meer grondstof remt de plant niet.','De lamp brandt nog. Er is dus nog steeds fotosynthese.']}],
  ['Eerlijk onderzoek','Je wilt weten wat de afstand van de lamp doet. Wat moet je gelijk houden?',
    ['De temperatuur van het water en de hoeveelheid CO₂','Alleen de afstand van de lamp','Niets: verander alles tegelijk'],0,
    'Je verandert maar één ding tegelijk.','Je verandert alleen de afstand. De rest houd je gelijk. Dan weet je wat het effect is.',null,
    {feedback:[null,'De afstand is juist wat je verandert. Al het andere houd je gelijk.','Als je alles verandert, weet je niet wat het effect veroorzaakt.']}],
  ['De lamp wordt warm','Een gloeilamp maakt het water ook warmer. Waarom is dat lastig in deze proef?',
    ['Je weet dan niet of de belletjes door licht of door warmte komen','Warm water bevat helemaal geen zuurstof','Waterpest kan niet tegen licht'],0,
    'Hoeveel dingen veranderen er nu tegelijk?','Licht én temperatuur veranderen. Zet daarom een bak water tussen lamp en plant, of gebruik een ledlamp.',null,
    {feedback:[null,'Warm water bevat minder opgeloste zuurstof, maar niet niets. Dat is hier niet het probleem.','Waterpest heeft licht juist nodig.']}],
  ['Voorspel: warm water','Het water was 20 °C. Je maakt het 40 °C. Wat gebeurt er met het aantal belletjes?',
    ['Minder belletjes: het is te warm voor de plant','Steeds meer: warmer is altijd beter','Precies evenveel'],0,
    'Een plant heeft een temperatuur waarbij hij het best werkt.','Boven die beste temperatuur gaat de fotosynthese langzamer. Er komen minder belletjes.',{zicht:'proef',water:40},
    {feedback:[null,'Tot een bepaalde temperatuur helpt warmte. Daarboven gaat het juist slechter.','Temperatuur heeft wel effect op de snelheid.']}],
  ['Verbranding','Welke reactie is verbranding (dissimilatie)?',
    ['glucose + zuurstof → koolstofdioxide + water + energie','koolstofdioxide + water → glucose + zuurstof','glucose → zetmeel'],0,
    'Bij verbranding komt energie vrij uit glucose.','Bij verbranding breekt een cel glucose af met zuurstof. Er komt energie vrij.',{zicht:'vergelijk',dag:'dag'},
    {feedback:[null,'Dat is fotosynthese: daarbij maakt de plant juist glucose.','Zo slaat een plant glucose op. Er komt dan geen energie vrij.']}],
  ['Wanneer verbranding?','Wanneer is er verbranding in een plant?',
    ['Dag en nacht, in alle levende cellen','Alleen ’s nachts','Alleen in de bladeren'],0,
    'Heeft een plantencel altijd energie nodig?','Elke levende cel heeft altijd energie nodig. Verbranding gaat dus dag en nacht door.',{zicht:'vergelijk',dag:'nacht'},
    {feedback:[null,'Overdag gaat verbranding ook door. Je merkt het niet, omdat de fotosynthese dan sneller gaat.','Ook cellen in wortels en stengels hebben energie nodig.']}],
  ['’s Nachts','Welke gassen wisselt een plant ’s nachts uit?',
    ['Hij neemt zuurstof op en geeft CO₂ af','Hij neemt CO₂ op en geeft zuurstof af','Hij wisselt geen gassen uit'],0,
    '’s Nachts is er alleen verbranding.','’s Nachts is er alleen verbranding: zuurstof erin, CO₂ eruit.',{zicht:'blad',dag:'nacht'},
    {feedback:[null,'Dat gebeurt overdag, door de fotosynthese.','Verbranding gaat altijd door. Daarvoor is gaswisseling nodig.']}],
  ['Vergelijk de reacties','Wat is waar over fotosynthese en verbranding?',
    ['De producten van de ene zijn de grondstoffen van de andere','Bij allebei komt zuurstof vrij','Voor allebei is licht nodig'],0,
    'Leg de twee reacties naast elkaar.','Fotosynthese maakt glucose en zuurstof. Verbranding gebruikt precies die stoffen.',{zicht:'vergelijk',dag:'dag'},
    {feedback:[null,'Bij verbranding wordt zuurstof juist gebruikt.','Verbranding gaat ook in het donker door.']}]
];

const routeVerdieping = [
  ['Waar vangt een plant licht op?','Welke structuur in de chloroplast bevat chlorofyl?', ['Het stroma','Thylakoïdmembranen','De celwand'],1,
    'Denk aan de membranen in de groene stapeltjes.','In de thylakoïdmembranen zit chlorofyl voor de lichtreacties.',{zicht:'korrel'},
    {feedback:['In het stroma wordt CO₂ vastgelegd. Het chlorofyl zit ergens anders.',null,'De celwand ligt buiten de chloroplast.']}],
  ['Wat gebeurt er in het donker?','Een gezond blad ligt een korte tijd in het donker.', ['Netto geeft het CO₂ af','Netto is de opname positief','Bruto en netto zijn allebei nul'],0,
    'De cellen blijven ademen.','Bruto is nul. Celademhaling geeft CO₂ af, dus netto is negatief.',{zicht:'grafiek',licht:0},
    {feedback:[null,'Zonder licht is er geen vastlegging. Netto kan dan niet positief zijn.','Bruto is nul, maar de celademhaling gaat door. Netto is dus negatief.']}],
  ['Bereken netto','Bruto is 15 en celademhaling is 3 µmol CO₂/m²/s. Wat is netto?', ['18','5','12'],2,
    'De celademhaling geeft koolstofdioxide af.','Netto is 15 − 3 = 12 µmol CO₂/m²/s.',null,
    {feedback:['Je telde op. Celademhaling gaat er juist af.','Je deelde. Netto = bruto − celademhaling.',null]}],
  ['De curve vlakt af','Je geeft meer licht. Bij veel licht blijft bruto gelijk. Welk onderzoek past hierbij?', ['Dezelfde hoeveelheid licht opnieuw proberen','Verander alleen CO₂ en vergelijk de twee lichtcurves','Verander licht, CO₂ en temperatuur tegelijk'],1,
    'Verander één factor naast de factor op de horizontale as.','Als het plateau stijgt bij meer CO₂, was CO₂ daar beperkend.',{zicht:'grafiek',licht:1400,co2:1000,referentie:{licht:1400,co2:420,temperatuur:25}},
    {feedback:['Herhalen geeft dezelfde uitkomst. Je leert niets over een andere factor.',null,'Als alles tegelijk verandert, weet je niet welke factor het effect gaf.']}],
  ['Een blad opwarmen','Een blad is al 42 °C. Bruto daalt bij verdere opwarming, terwijl ademhaling toeneemt.', ['Netto daalt','Netto blijft gelijk','Netto stijgt'],0,
    'Netto is bruto min ademhaling.','Minder vastlegging én meer afgifte verlagen netto.',{zicht:'grafiek',as:'temperatuur',temperatuur:42,licht:1000,co2:900},
    {feedback:[null,'Bruto daalt en ademhaling stijgt. Netto moet dus veranderen.','Netto = bruto − ademhaling. Beide veranderingen maken netto kleiner.']}],
  ['Netto nul','Wat betekent het snijpunt van de netto curve met de nullijn?', ['Alle reacties stoppen','Alleen lichtreacties stoppen','Vastlegging en afgifte van CO₂ zijn even groot'],2,
    'Netto nul vertelt iets over de balans.','Celademhaling en bruto vastlegging kunnen allebei doorgaan. Dit is het compensatiepunt.',{zicht:'grafiek',licht:20},
    {feedback:['De cellen leven nog en ademen. Er stopt niets.','De lichtreacties lopen bij dit licht nog gewoon.',null]}],
  ['Bereken bruto','Netto is 9 en celademhaling is 3 µmol CO₂/m²/s. Wat is bruto?', ['12','6','27'],0,
    'Bruto = netto + celademhaling.','Bruto = 9 + 3 = 12 µmol CO₂/m²/s.',null,
    {feedback:[null,'Je trok af. Bruto is groter dan netto: tel de ademhaling erbij.','Je vermenigvuldigde. Tel netto en ademhaling op.']}],
  ['Welke factor remt?','Licht 1400 µmol/m²/s, CO₂ 150 ppm en 25 °C. Voorspel: welke factor is beperkend?', ['CO₂','Licht','Temperatuur'],0,
    'Welke waarde is ver onder de normale buitenlucht (ongeveer 420 ppm)?','Bij zo weinig CO₂ en veel licht is CO₂ beperkend.',{zicht:'grafiek',as:'co2',licht:1400,co2:150,temperatuur:25},
    {feedback:[null,'1400 is veel licht. Meer licht helpt hier nauwelijks.','25 °C ligt dicht bij het optimum.']}],
  ['CO₂ in de kas','Een tuinder verhoogt CO₂ in de kas tot 1000 ppm. Wanneer heeft dat het meeste effect?', ['Bij veel licht','Bij weinig licht','’s Nachts'],0,
    'Bij weinig licht is licht zelf de beperkende factor.','Extra CO₂ helpt alleen als CO₂ beperkend is. Dat is bij veel licht.',{zicht:'grafiek',licht:1400,co2:1000,referentie:{licht:1400,co2:420,temperatuur:25}},
    {feedback:[null,'Bij weinig licht liggen de curves op elkaar: licht remt dan, niet CO₂.','’s Nachts is er geen fotosynthese. Extra CO₂ helpt dan niets.']}],
  ['Compensatiepunt en warmte','Bij een hogere temperatuur gaat de celademhaling sneller. Wat gebeurt er met het lichtcompensatiepunt?', ['Het schuift naar meer licht','Het schuift naar minder licht','Het blijft gelijk'],0,
    'Bij het compensatiepunt is bruto even groot als de ademhaling.','Meer ademhaling vraagt meer bruto om netto nul te halen. Daarvoor is meer licht nodig.',{zicht:'grafiek',temperatuur:35,licht:60},
    {feedback:[null,'Bij meer ademhaling heb je juist meer vastlegging nodig om quitte te spelen.','De ademhaling verandert. Dan verandert het punt waar netto nul is ook.']}],
  ['Te warm','Waarom daalt bruto boven ongeveer 30 °C?', ['Enzymen werken minder goed bij een te hoge temperatuur','Er is te weinig licht','De plant maakt te veel glucose'],0,
    'Welke eiwitten versnellen de reacties in de chloroplast?','Enzymen zoals rubisco werken minder goed als het te warm is. Ook gaan huidmondjes vaak dicht.',{zicht:'grafiek',as:'temperatuur',temperatuur:40,licht:1000,co2:900},
    {feedback:[null,'Licht staat hier vast. Alleen de temperatuur verandert.','Glucose remt de bruto snelheid hier niet. Denk aan de eiwitten in de cel.']}],
  ['Bruto of netto meten?','In de belletjesproef tel je zuurstofbelletjes. Meet je dan bruto of netto fotosynthese?', ['Netto: de plant gebruikt zelf ook zuurstof','Bruto: alle zuurstof komt naar buiten','Alleen de celademhaling'],0,
    'Wat doet de plant zelf met een deel van de zuurstof?','De plant verbruikt zelf zuurstof bij de celademhaling. Je meet dus wat overblijft: netto.',{zicht:'proef'},
    {feedback:[null,'Een deel van de zuurstof gebruikt de plant zelf. Dat komt niet naar buiten.','Celademhaling verbruikt zuurstof. De belletjes ontstaan door fotosynthese.']}]
];

const lab = {
  id:'fotosyntheselab', begin, beeld, proef:'Hoe maakt een plant voedsel?',
  instructie:s => s.zicht === 'grafiek' || s.zicht === 'korrel'
    ? 'Dit is verdieping voor havo en vwo. Verander licht, CO₂ en temperatuur. Onderzoek met de grafiek waar meer of minder CO₂ wordt opgenomen.'
    : 'Kies een weergave. Begin met de belletjesproef en onderzoek wat een plant nodig heeft.',
  tip:'Begin met de belletjesproef. Elk belletje is vooral zuurstof. Bij de grafiek (verdieping) markeert de stippellijn je instelling; een referentiecurve bewaart je drie instellingen.',
  doel:'Leer wat een plant nodig heeft voor fotosynthese en wat hij maakt.',
  onderzoek:s => onderzoek[s.zicht] ?? onderzoek.proef,
  bediening,
  instelling:(s, sleutel) => (sleutel === 'zicht' ? 'opnieuw' : undefined),
  behoud:s => ({ zicht:s.zicht, zoom:s.zoom }),
  actie(s, actie) {
    if (actie === 'referentie') s.referentie = { licht:s.licht, co2:s.co2, temperatuur:s.temperatuur };
    else s.referentie = null;
  },
  lessen:[
    {naam:'Wat heeft een plant nodig?',stappen:[
      ['Een plant maakt zelf voedsel','<p>Een plant eet niet. Hij maakt zelf voedsel in zijn bladeren. Dat heet <strong>fotosynthese</strong>.</p><p>De reactie in woorden: <strong>koolstofdioxide + water → glucose + zuurstof</strong>. Daarvoor zijn licht en bladgroen nodig.</p>',{zicht:'reactie'},'eigen-voedsel'],
      ['Waar komen de stoffen vandaan?','<p>Koolstofdioxide (CO₂) komt uit de lucht. Water komt uit de bodem, via de wortels en de <strong>houtvaten</strong> in de nerven.</p><p>Licht komt van de zon. <strong>Bladgroen</strong> zit in de bladgroenkorrels en vangt het licht op.</p>',{zicht:'blad'},'herkomst'],
      ['Huidmondjes','<p>Aan de onderkant van een blad zitten kleine openingen: <strong>huidmondjes</strong>. Twee sluitcellen maken ze open of dicht.</p><p>Bij genoeg licht gaat er netto CO₂ naar binnen en zuurstof naar buiten. Er verdampt ook water door open huidmondjes.</p>',{zicht:'blad',dag:'dag'},'huidmondjes'],
      ['Dicht bij droogte','<p>Is het heet en droog? Dan doet de plant zijn huidmondjes dicht. Zo verdampt er minder water.</p><p>Maar dan komt er ook minder CO₂ in. De fotosynthese gaat dus langzamer.</p>',{zicht:'blad',huidmondje:'dicht'},'droogte'],
      ['Wat doet de plant met glucose?','<p>Glucose is een suiker. De plant haalt er <strong>energie</strong> uit, maakt er <strong>bouwstoffen</strong> van, zoals celwanden, en slaat het op als <strong>zetmeel</strong>.</p><p>Van kleine stoffen grotere stoffen maken heet <strong>assimilatie</strong>. Fotosynthese is daar een voorbeeld van.</p>',{zicht:'reactie'},'glucose']
    ]},
    {naam:'De belletjesproef met waterpest',stappen:[
      ['De opstelling','<p><strong>Waterpest</strong> is een waterplant. Je zet een stengel in een bekerglas met water, met een lamp ernaast.</p><p>Uit de stengel komen belletjes. Die zijn vooral <strong>zuurstof</strong>. Je telt hoeveel belletjes er per minuut komen.</p>',{zicht:'proef'},'opstelling'],
      ['Lamp dichterbij','<p>Zet je de lamp dichterbij, dan krijgt de plant meer licht. Er komen meer belletjes.</p><p>Heel dichtbij helpt het niet meer: dan remt iets anders, bijvoorbeeld te weinig CO₂.</p>',{zicht:'proef',afstand:10},'lamp-dichterbij'],
      ['Meer CO₂','<p>Los je <strong>natriumwaterstofcarbonaat</strong> op in het water, dan komt er meer CO₂ in. De plant kan dan sneller werken.</p>',{zicht:'proef',afstand:10,bicarbonaat:'veel'},'meer-co2'],
      ['Lamp uit','<p>Zonder licht is er geen fotosynthese. Er komen geen belletjes meer.</p>',{zicht:'proef',lamp:'uit'},'lamp-uit'],
      ['Eerlijk onderzoek','<p>Verander maar <strong>één ding</strong> tegelijk. Wil je het effect van licht weten? Houd de temperatuur en de hoeveelheid CO₂ dan gelijk.</p><p>Let op: een gloeilamp maakt het water ook warm. Zet er een bak water tussen of gebruik een ledlamp.</p>',{zicht:'proef',afstand:25},'eerlijk']
    ]},
    {naam:'Fotosynthese en verbranding',stappen:[
      ['Verbranding','<p>Elke levende cel heeft energie nodig. Die haalt de cel uit glucose. Dat heet <strong>verbranding</strong> of <strong>dissimilatie</strong>: grote stoffen worden afgebroken.</p><p><strong>glucose + zuurstof → koolstofdioxide + water + energie</strong></p>',{zicht:'vergelijk',dag:'dag'},'verbranding'],
      ['Overdag','<p>Overdag lopen beide processen: fotosynthese maakt zuurstof en verbranding verbruikt zuurstof.</p><p><strong>Netto betekent het verschil.</strong> Lees in het voorbeeld hoeveel zuurstof er in dezelfde tijd gemaakt en gebruikt wordt: 6 − 2 = 4 eenheden over. Die gaan netto naar buiten; CO₂ gaat netto naar binnen.</p><p>Bij zwak licht kan de richting ook omkeren.</p>',{zicht:'vergelijk',dag:'dag',toonBalans:true},'overdag'],
      ['’s Nachts','<p>’s Nachts is er geen licht en dus geen fotosynthese. De verbranding gaat door.</p><p>Kijk naar de pijlen: 0 gemaakt en 2 gebruikt. De plant neemt netto 2 eenheden zuurstof op uit de lucht en geeft CO₂ af.</p>',{zicht:'vergelijk',dag:'nacht',toonBalans:true},'nacht'],
      ['Evenveel gemaakt als verbruikt','<p>Bij een bepaalde zwakke lichtsterkte kan fotosynthese even snel gaan als verbranding. In dit voorbeeld wordt 2 eenheden zuurstof gemaakt én verbruikt.</p><details class="foto-ruimtelijk"><summary>Controleer: netto nul. Stoppen beide processen?</summary><p><strong>Antwoord: nee. Netto is 0.</strong> Beide processen gaan door. De plant gebruikt precies de zuurstof die hij maakt. Netto = gemaakt − verbruikt = 2 − 2 = 0. Ook voor CO₂ houden beide stromen elkaar in dit voorbeeld in evenwicht. Dit heet het compensatiepunt.</p></details>',{zicht:'vergelijk',dag:'dag',toonBalans:true,balansGelijk:true},'evenveel']
    ]},
    {naam:'Verdieping (havo/vwo): licht vangen',stappen:[
      ['De bladgroenkorrel','<p>In de <strong>chloroplast</strong> (bladgroenkorrel) zit bladgroen, of chlorofyl. Het vangt licht op in de membranen van de thylakoïden: platte zakjes die op stapels liggen.</p>',{zicht:'korrel'},'korrel'],
      ['Van lichtenergie naar suikers','<p>De lichtreacties in de thylakoïden leveren energie aan de reacties die <strong>CO₂ vastleggen</strong> in het stroma. Zo ontstaat glucose. De zuurstof die vrijkomt, komt uit water.</p>',{zicht:'korrel',licht:1100},'naar-suikers'],
      ['Bruto en netto','<p>Cellen gebruiken glucose en geven CO₂ af. Dat gaat ook in het donker door. De <strong>netto opname</strong> is de bruto vastlegging min de afgifte door celademhaling.</p>',{zicht:'grafiek',licht:0},'bruto-netto']
    ]},
    {naam:'Verdieping (havo/vwo): een grafiek lezen',stappen:[
      ['Licht wordt beperkend','<p>Volg de curve vanaf weinig licht. Extra licht helpt eerst. Op het vlakke deel is een andere factor <strong>beperkend</strong>: die remt de snelheid.</p>',{zicht:'grafiek',licht:100,co2:420},'licht-beperkend'],
      ['CO₂ verschuift het plafond','<p>Bij veel licht kan de plant met meer CO₂ meer vastleggen. Bij weinig licht liggen de netto curves op elkaar.</p>',{zicht:'grafiek',licht:1400,co2:1000,referentie:{licht:1400,co2:420,temperatuur:25}},'co2-plafond'],
      ['Temperatuur en compensatiepunt','<p>Bij een lage of hoge temperatuur is de bruto snelheid lager. De celademhaling neemt in dit bereik toe met temperatuur. Bij het <strong>compensatiepunt</strong> is netto nul.</p>',{zicht:'grafiek',as:'temperatuur',temperatuur:37,licht:1000,co2:900},'temperatuur']
    ]}
    ,{naam:'Van plant naar bladgroenkorrel',stappen:Object.entries(zoomStappen).map(([zoom,[titel,,,tekst]])=>[titel,`<p>${tekst}</p>${zoom==='plant'?'<p><a href="https://www.youtube.com/watch?v=RUq-OmqVArk" target="_blank" rel="noopener noreferrer">Bekijk de bijbehorende lesvideo (YouTube)</a>.</p>':''}`,{zicht:'zoom',zoom},`zoom-${zoom}`])}
  ],
  routes:[
    { naam:'Fotosynthese en het blad', doel:'De reactie in woorden, bladgroen en huidmondjes. Basisstof vmbo.', vragen:routeBlad },
    { naam:'Belletjesproef en verbranding', doel:'Proeven met waterpest en het verschil met verbranding. Basisstof vmbo.', vragen:routeProef },
    { naam:'Verdieping: beperkende factoren', doel:'Bruto, netto en responscurves voor havo en vwo.', vragen:routeVerdieping }
  ],
  docent:`<p><strong>Opbouw.</strong> Basisstof eerst (vmbo BI/K/4 stofwisseling: fotosynthese en verbranding; BI/K/6 bladeren met huidmondjes), daarna verdieping voor havo/vwo over bruto, netto en beperkende factoren. De verdieping past bij vwo O1.2 (beperkende factor); de havo-syllabus noemt beperkende factoren niet bij fotosynthese.
    Oefenen heeft drie onderdelen van 12 of 13 vragen; beheerst = 80 % in één keer goed. De leerling kiest de beginhulp; de hulp past zich daarna aan.</p>
    <p><strong>Model.</strong> Representatief blad, geen gewaskalibratie. Bruto is 28 maal de kleinste van licht/(licht+240), CO₂/(CO₂+300) en een temperatuurcurve rond 27 °C. Bij bijna gelijke capaciteiten verschijnen meerdere factoren. De gekozen minimumregel maakt de overgang scherp. In echte bladeren werken factoren samen en veranderen huidmondjes, waterbeschikbaarheid en fotorespiratie mee. Ademhaling komt uit een illustratieve Q₁₀-benadering. CO₂ in het model is aangeboden CO₂ en geen meting in het blad.</p>
    <p><strong>Belletjesproef.</strong> Hetzelfde model: licht ∝ 1/afstand² (maximaal vanaf 10 cm), natriumwaterstofcarbonaat geen/beetje/veel = 150/420/1200 ppm, watertemperatuur = bladtemperatuur, belletjes per minuut ≈ 2 × netto. De aantallen zijn illustratief. In de klas: gebruik een ledlamp of een waterfilter tegen opwarming en laat de plant eerst een paar minuten wennen. De belletjes zijn niet zuiver zuurstof en hun grootte verschilt; tellen is dus een grove maat.</p>
    <p>Bronnen: <a href="https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-biologie-vmbo">syllabus biologie vmbo</a>,
    <a href="https://examenblad.nl/2025/vwo/documenten/syllabus-biologie-vwo">syllabus biologie vwo</a>,
    <a href="https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis">OpenStax · Overview of Photosynthesis</a>,
    <a href="https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis">Light-Dependent Reactions</a>,
    <a href="https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules">Using Light Energy to Make Organic Molecules</a>,
    <a href="https://eduqas.co.uk/media/0lnpwtm2/factors-affecting-photosynthesis.pdf">Eduqas · Factors affecting photosynthesis (practicum met waterpest)</a> en
    <a href="https://www.sciencebuddies.org/teacher-resources/lesson-plans/bubbling-plants-experiment-to-quantify-photosynthesis">Science Buddies · Bubbling plants</a>.
    Microscoopfoto <a href="https://commons.wikimedia.org/wiki/File:Turgid_Elodea_Cells_under_400X_Magnification.jpg">M. Aderholt</a>,
    <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, bestaande uitsnede uit Cellen.</p>`
};
startProef(lab);
// Hulpknoppen onder de uitlegstappen; de id van een stap is het vierde veld (uitleghulp.js).
globalThis.koppelFotosyntheseHulp?.(lab.lessen);
