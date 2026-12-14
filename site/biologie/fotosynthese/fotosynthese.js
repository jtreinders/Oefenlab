import { belletjes, fotosynthese } from './model.js';
import { getal, grafiek, reeks, svg } from '../biologie-proeven/beeld.js';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.js';

// Eén decimaal: twee decimalen zou schijnprecisie zijn voor een lesmodel.
const rond = n => Math.round(n * 10) / 10;

const assen = {
  licht: { min:0, max:1600, tikken:[0,400,800,1200,1600], label:'Licht (µmol fotonen/m²/s)' },
  co2: { min:0, max:1500, tikken:[0,300,600,900,1200,1500], label:'CO₂ (ppm)' },
  temperatuur: { min:5, max:50, tikken:[5,15,25,35,45,50], label:'Bladtemperatuur (°C)' }
};
const begin = () => ({
  zicht:'proef',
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
  foto:'Microscoopfoto · waterpest'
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
  const aantal = Math.min(12, Math.round(b.perMinuut / 3.5));
  const bellen = Array.from({ length: aantal }, (_, i) => {
    const y = 212 - i * 7.5;
    const x = 348 + (i % 2 ? 7 : -6);
    return `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#ffffff" stroke="#2c5d86" stroke-width="2"/>`;
  }).join('');
  const stralen = s.lamp === 'uit' ? '' : [-22, -8, 6, 20].map(dy =>
    `<path d="M${voor + 4} ${170 + dy}L${Math.max(voor + 14, 286)} ${170 + dy * 1.4}" stroke="#c98a00" stroke-width="3" stroke-dasharray="6 6"/>`).join('');
  const liniaal = `<path d="M90 300H290" stroke="#16233b"/>` + Array.from({ length: 11 }, (_, i) => {
    const x = 290 - i * 20;
    return `<path d="M${x} 300V${i % 2 ? 306 : 310}" stroke="#16233b"/>${i % 2 ? '' : `<text x="${x}" y="326" text-anchor="middle" font-size="14">${i * 5}</text>`}`;
  }).join('');
  const temp = Math.max(0, Math.min(1, (s.water - 5) / 35));
  return {
    beeld: svg(`Belletjesproef. Een lamp staat ${s.lamp === 'uit' ? 'uit' : `op ${s.afstand} cm`} van een stengel waterpest in een bekerglas met water van ${s.water} °C. Er stijgen ${b.perMinuut} belletjes zuurstof per minuut op.`, `
      <rect width="560" height="340" rx="12" fill="#f1f5f8"/>
      <g transform="translate(${voor - 82},0)">
        <path d="M30 120h34l18 30v40l-18 30H30Z" fill="${s.lamp === 'uit' ? '#9aa5b5' : '#f5c542'}" stroke="#16233b" stroke-width="3"/>
        <rect x="0" y="150" width="30" height="40" rx="4" fill="#55647e"/>
        <path d="M15 190V292M-5 292h40" stroke="#55647e" stroke-width="6"/>
      </g>
      ${stralen}
      <rect x="290" y="90" width="150" height="205" rx="10" fill="#dcecf7" stroke="#294a8d" stroke-width="3"/>
      <path d="M292 120H438" stroke="#294a8d" stroke-width="2"/>
      <path d="M352 285C342 255 360 235 345 222M352 285C362 260 340 248 354 230" stroke="#2f7a3c" stroke-width="5" fill="none"/>
      ${[0,1,2,3,4,5].map(i => `<ellipse cx="${i % 2 ? 362 : 337}" cy="${276 - i * 10}" rx="12" ry="4" fill="#3f9a4a" transform="rotate(${i % 2 ? -25 : 25} ${i % 2 ? 362 : 337} ${276 - i * 10})"/>`).join('')}
      ${bellen}
      <rect x="455" y="100" width="14" height="190" rx="7" fill="#fff" stroke="#16233b" stroke-width="2"/>
      <rect x="458" y="${282 - 170 * temp}" width="8" height="${8 + 170 * temp}" rx="4" fill="#b3261e"/>
      ${liniaal}<text x="190" y="343" text-anchor="middle" font-size="14">afstand lamp tot bekerglas (cm)</text>
      <g font-size="17">
        <text x="300" y="30" font-weight="700">${b.perMinuut} belletjes per minuut</text>
        <text x="300" y="52">Water ${s.water} °C · ${bicarbonaatNaam[s.bicarbonaat]} CO₂ erbij</text>
        <text x="20" y="30" font-weight="700">Lamp ${s.lamp === 'uit' ? 'uit' : `${s.afstand} cm`}</text>
        <text x="380" y="262">waterpest</text>
      </g>`, 560, 345),
    tekst: s.lamp === 'uit'
      ? 'De lamp is uit. Zonder licht is er geen fotosynthese, dus er komen geen belletjes zuurstof.'
      : 'Elk belletje is vooral zuurstof uit de fotosynthese. Tel de belletjes per minuut: dat is een maat voor hoe snel de plant werkt.',
    waarden: [['Belletjes per minuut', String(b.perMinuut)], ['Afstand lamp', s.lamp === 'uit' ? 'lamp uit' : `${s.afstand} cm`],
      ['Watertemperatuur', `${s.water} °C`], ['Extra CO₂', bicarbonaatNaam[s.bicarbonaat]]]
  };
}

function bladBeeld(s) {
  const open = s.huidmondje === 'open';
  const dag = s.dag === 'dag';
  const cellen = Array.from({ length: 6 }, (_, i) => {
    const x = 26 + i * 52;
    const korrels = [0,1,2,3,4].map(j => `<ellipse cx="${x + 13 + (j % 2) * 16}" cy="${108 + j * 12}" rx="6" ry="4" fill="#2f7a3c"/>`).join('');
    return `<rect x="${x}" y="95" width="44" height="72" rx="10" fill="#d6efc7" stroke="#31594a" stroke-width="2"/>${korrels}`;
  }).join('');
  const spons = [[48,195],[100,220],[150,190],[205,222],[310,226],[318,188]].map(([x, y]) =>
    `<ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="#e6f4dc" stroke="#31594a" stroke-width="2"/>
     <ellipse cx="${x - 6}" cy="${y}" rx="5" ry="3.5" fill="#2f7a3c"/><ellipse cx="${x + 8}" cy="${y - 3}" rx="5" ry="3.5" fill="#2f7a3c"/>`).join('');
  const sluitcel = open
    ? '<path d="M162 252q-18 12 0 24q8-12 0-24ZM198 252q18 12 0 24q-8-12 0-24Z" fill="#9ccc86" stroke="#31594a" stroke-width="2"/>'
    : '<path d="M162 252q-14 12 0 24q20-12 0-24ZM198 252q14 12 0 24q-20-12 0-24Z" fill="#9ccc86" stroke="#31594a" stroke-width="2"/>';
  const [inGas, uitGas] = dag ? ['CO₂', 'O₂'] : ['O₂', 'CO₂'];
  const gassen = !open ? '' : `${pijl(125, 330, 166, 284, dag ? '#294a8d' : '#a23f57')}${pijl(194, 284, 235, 330, dag ? '#a23f57' : '#294a8d')}
       <text x="118" y="337" text-anchor="end" font-weight="700">${inGas} erin</text><text x="242" y="337" font-weight="700">${uitGas} eruit</text>`;
  const L = (letter, x, y, naam, lijn) => `<path d="${lijn}" stroke="#55647e" stroke-width="1.5" fill="none"/>` + (s.letters
    ? `<circle cx="${x + 12}" cy="${y - 6}" r="13" fill="#16233b"/><text x="${x + 12}" y="${y}" text-anchor="middle" class="licht" font-weight="700">${letter}</text>`
    : `<text x="${x}" y="${y}">${naam}</text>`);
  const label = s.letters
    ? 'Doorsnede van een blad met vijf letters: A tot en met E.'
    : `Doorsnede van een blad met opperhuid, palissadecellen, sponsachtig weefsel, een nerf en een huidmondje dat ${open ? 'open' : 'dicht'} is.`;
  return {
    beeld: svg(label, `
      <rect width="560" height="345" rx="12" fill="#f1f5f8"/>
      <rect x="20" y="70" width="320" height="22" rx="6" fill="#eef7e8" stroke="#31594a" stroke-width="2"/>
      ${cellen}${spons}
      <circle cx="258" cy="196" r="20" fill="#cfe0f1" stroke="#294a8d" stroke-width="3"/>
      <path d="M242 196h32" stroke="#294a8d" stroke-width="2"/>
      <rect x="20" y="240" width="130" height="22" rx="6" fill="#eef7e8" stroke="#31594a" stroke-width="2"/>
      <rect x="210" y="240" width="130" height="22" rx="6" fill="#eef7e8" stroke="#31594a" stroke-width="2"/>
      ${sluitcel}${gassen}
      <circle cx="30" cy="30" r="10" fill="${dag ? '#f5c542' : '#55647e'}" stroke="#16233b" stroke-width="2"/>
      <text x="48" y="36" font-weight="700">${dag ? 'Overdag: licht' : '’s Nachts: donker'}</text>
      <g font-size="16">
        ${L('A', 362, 86, 'Opperhuid', 'M342 81H358')}
        ${L('B', 362, 136, 'Palissadecellen', 'M332 131H358')}
        ${L('C', 362, 186, 'Sponsachtig weefsel', 'M342 181H358')}
        ${L('E', 362, 228, 'Nerf (houtvat)', 'M278 205L358 223')}
        ${L('D', 362, 290, `Huidmondje (${open ? 'open' : 'dicht'})`, 'M206 268L358 285')}
      </g>`, 560, 345),
    tekst: !open
      ? 'De sluitcellen hebben het huidmondje dichtgedaan. Er gaat bijna geen gas meer in of uit, en er verdampt minder water.'
      : dag
        ? 'Overdag gaat CO₂ via het open huidmondje het blad in. De zuurstof van de fotosynthese gaat eruit. Water komt via de nerf.'
        : '’s Nachts is er geen fotosynthese. De cellen verbranden glucose: zuurstof gaat erin en CO₂ gaat eruit.'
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
        <text x="20" y="262" font-weight="700">Grondstoffen</text><text x="540" y="262" text-anchor="end" font-weight="700">Producten</text>
        <text x="280" y="300" text-anchor="middle">Glucose is een suiker: brandstof, bouwstof of opslag als zetmeel.</text>
      </g>`, 560, 330),
    tekst: v ? 'Welke stof hoort op de plek van het vraagteken?'
      : 'Links staan de grondstoffen, rechts de producten. Licht levert de energie. Bladgroen vangt het licht op.'
  };
}

function vergelijkBeeld(s) {
  const dag = s.dag === 'dag';
  const uit = '#55647e';
  return {
    beeld: svg(`Fotosynthese en verbranding naast elkaar, ${dag ? 'overdag' : '’s nachts'}. ${dag ? 'Beide processen lopen; fotosynthese gaat sneller.' : 'Alleen verbranding loopt.'}`, `
      <rect width="560" height="340" rx="12" fill="#f1f5f8"/>
      <g font-size="16">
        <text x="20" y="34" font-weight="700">${dag ? 'Overdag (licht)' : '’s Nachts (donker)'}</text>
        <rect x="14" y="52" width="532" height="112" rx="10" fill="${dag ? '#e4f3ea' : '#ffffff'}" stroke="${dag ? '#17703f' : uit}" stroke-width="2" ${dag ? '' : 'stroke-dasharray="7 6"'}/>
        <text x="28" y="78" font-weight="700" ${dag ? '' : `fill="${uit}"`}>Fotosynthese ${dag ? '· loopt, alleen in licht' : '· staat stil: geen licht'}</text>
        <text x="28" y="108" ${dag ? '' : `fill="${uit}"`}>koolstofdioxide + water → glucose + zuurstof</text>
        <text x="28" y="134" ${dag ? '' : `fill="${uit}"`}>Alleen in groene delen met bladgroen.</text>
        <rect x="14" y="178" width="532" height="112" rx="10" fill="#fbf1da" stroke="#8a5a00" stroke-width="2"/>
        <text x="28" y="204" font-weight="700">Verbranding (dissimilatie) · loopt altijd</text>
        <text x="28" y="234">glucose + zuurstof → koolstofdioxide + water + energie</text>
        <text x="28" y="260">In alle levende cellen, dag en nacht.</text>
        <text x="20" y="320" font-weight="700">${dag ? 'Netto: de plant neemt CO₂ op en geeft zuurstof af.' : 'Netto: de plant neemt zuurstof op en geeft CO₂ af.'}</text>
      </g>`, 560, 340),
    tekst: dag
      ? 'Overdag lopen beide processen. De fotosynthese gaat sneller dan de verbranding, dus er komt netto zuurstof vrij.'
      : '’s Nachts is er geen licht. De plant verbrandt glucose voor energie, net als een dier.'
  };
}

function bladgroenkorrel(s) {
  const stapels = [[206,113,5],[275,148,4],[349,100,6],[393,150,4],[184,171,4],[311,194,5]];
  const grana = stapels.map(([x,y,n]) => Array.from({length:n}, (_,i) =>
    `<rect x="${x-19}" y="${y + 6*i}" width="38" height="6" rx="3" fill="url(#schijf)" stroke="#284c35" stroke-width="1"/>`).join('')).join('');
  return svg('Sterk uitvergrote chloroplast met dubbel membraan, stroma en stapels thylakoïden.', `
    <defs><radialGradient id="stroma"><stop stop-color="#f6ffd8"/><stop offset="1" stop-color="#8ec77f"/></radialGradient>
      <linearGradient id="schijf" x2="0" y2="1"><stop stop-color="#7bad5a"/><stop offset="1" stop-color="#356742"/></linearGradient></defs>
    <rect width="560" height="330" rx="12" fill="#ecf4e9"/>
    <path d="M105 150C126 59 342 27 443 80C533 127 413 225 287 250C181 271 80 248 105 150Z" fill="#b9dda5" stroke="#31594a" stroke-width="5"/>
    <path d="M115 154C136 72 339 42 435 90C510 126 411 216 284 239C186 259 91 236 115 154Z" fill="url(#stroma)" stroke="#448167" stroke-width="3"/>
    <path d="M210 130Q238 141 275 161T351 117Q366 120 395 160M185 184Q246 175 272 161M275 165L311 210" fill="none" stroke="#57934f" stroke-width="6"/>
    ${grana}
    <path d="M47 48L78 72L68 76L109 115" stroke="#966203" stroke-width="${2 + 6 * s.licht / 1600}" fill="none"/>
    <path d="M110 115l-16 -5 10 -10Z" fill="#966203"/>
    <path d="M460 40L398 56M46 224L142 213M469 261L335 208" stroke="#314c49" fill="none" stroke-width="2"/>
    <g font-size="18"><text x="34" y="35">Licht</text><text x="532" y="33" text-anchor="end">Dubbel membraan</text>
      <text x="25" y="244">Stroma</text><text x="531" y="285" text-anchor="end">Stapel thylakoïden</text>
      <text x="280" y="307" text-anchor="middle" font-weight="700">Bladgroenkorrel</text></g>
  `,560,330);
}

function beeld(s) {
  if (s.zicht === 'proef') return belletjesBeeld(s);
  if (s.zicht === 'blad') return bladBeeld(s);
  if (s.zicht === 'reactie') return reactieBeeld(s);
  if (s.zicht === 'vergelijk') return vergelijkBeeld(s);
  if (s.zicht === 'foto') return {
    beeld:'<img src="../cellen/beelden/veld-waterpest.webp" alt="Microscoopfoto van de groene bladgroenkorrels in meerdere waterpestcellen.">',
    tekst:'Bladgroenkorrels in waterpest, 400× vergroot. M. Aderholt, CC BY 4.0.'
  };
  const resultaat = fotosynthese(s);
  const waarden = [['Bruto',getal(rond(resultaat.bruto))],['Ademhaling',getal(rond(resultaat.ademhaling))],
    ['Netto',getal(rond(resultaat.netto))],['Beperkend voor bruto',resultaat.beperkend.join(' / ')]];
  const tekst = 'Snelheden in µmol CO₂/m²/s. Netto = bruto − celademhaling.';
  if (s.zicht === 'korrel') return { beeld:bladgroenkorrel(s), waarden,
    tekst:'Bladgroen (chlorofyl) in de thylakoïden vangt licht op. In het stroma gebruikt de plant CO₂ om glucose te maken. ' + tekst };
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
  proef:'<p>Voorspel eerst: wat gebeurt er als je de lamp dichterbij zet? Test het. Verander daarna maar één ding tegelijk: de lamp, de extra CO₂ of de temperatuur van het water. Zet de lamp ook eens uit.</p>',
  blad:'<p>Zoek de laag met de meeste bladgroenkorrels. Doe het huidmondje dicht. Wat kan er dan niet meer het blad in? Vergelijk overdag en ’s nachts.</p>',
  reactie:'<p>Zeg de reactie hardop: koolstofdioxide plus water geeft glucose plus zuurstof. Waar komt elke stof vandaan, en waar gaat hij heen?</p>',
  vergelijk:'<p>Vergelijk de twee reacties. Wat valt je op aan de stoffen links en rechts? Wissel tussen overdag en ’s nachts.</p>',
  grafiek:'<p>Bewaar de netto curve bij 420 ppm CO₂. Zet CO₂ lager en vergelijk bij weinig en bij veel licht. Kies daarna Temperatuur op de grafiekas. Zoek waar netto opname overgaat in afgifte.</p>',
  korrel:'<p>Bekijk waar het bladgroen zit: in de stapels thylakoïden. Verander de lichtsterkte en kijk naar de lichtpijl.</p>',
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
  ['Gassen overdag','Het is overdag en het huidmondje is open. Welke gassen gaan erin en eruit?',
    ['CO₂ gaat erin, zuurstof gaat eruit','Zuurstof gaat erin, CO₂ gaat eruit','Water gaat erin, glucose gaat eruit'],0,
    'Welk gas heeft de plant nodig voor fotosynthese?','Overdag is CO₂ nodig voor fotosynthese. De zuurstof die ontstaat, gaat eruit.',{zicht:'blad',dag:'dag'},
    {feedback:[null,'Dat gebeurt ’s nachts, als er alleen verbranding is.','Water komt via de wortels en de houtvaten. Glucose blijft in de plant.']}],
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

startProef({
  id:'fotosyntheselab', begin, beeld, proef:'Hoe maakt een plant voedsel?',
  instructie:s => s.zicht === 'grafiek' || s.zicht === 'korrel'
    ? 'Dit is verdieping voor havo en vwo. Verander licht, CO₂ en temperatuur. Onderzoek met de grafiek waar meer of minder CO₂ wordt opgenomen.'
    : 'Kies een weergave. Begin met de belletjesproef en onderzoek wat een plant nodig heeft.',
  tip:'Begin met de belletjesproef. Elk belletje is vooral zuurstof. Bij de grafiek (verdieping) markeert de stippellijn je instelling; een referentiecurve bewaart je drie instellingen.',
  doel:'Leer wat een plant nodig heeft voor fotosynthese en wat hij maakt.',
  onderzoek:s => onderzoek[s.zicht] ?? onderzoek.proef,
  bediening,
  instelling:(s, sleutel) => (sleutel === 'zicht' ? 'opnieuw' : undefined),
  behoud:s => ({ zicht:s.zicht }),
  actie(s, actie) {
    if (actie === 'referentie') s.referentie = { licht:s.licht, co2:s.co2, temperatuur:s.temperatuur };
    else s.referentie = null;
  },
  lessen:[
    {naam:'Wat heeft een plant nodig?',stappen:[
      ['Een plant maakt zelf voedsel','<p>Een plant eet niet. Hij maakt zelf voedsel in zijn bladeren. Dat heet <strong>fotosynthese</strong>.</p><p>De reactie in woorden: <strong>koolstofdioxide + water → glucose + zuurstof</strong>. Daarvoor zijn licht en bladgroen nodig.</p>',{zicht:'reactie'}],
      ['Waar komen de stoffen vandaan?','<p>Koolstofdioxide (CO₂) komt uit de lucht. Water komt uit de bodem, via de wortels en de <strong>houtvaten</strong> in de nerven.</p><p>Licht komt van de zon. <strong>Bladgroen</strong> zit in de bladgroenkorrels en vangt het licht op.</p>',{zicht:'blad'}],
      ['Huidmondjes','<p>Aan de onderkant van een blad zitten kleine openingen: <strong>huidmondjes</strong>. Twee sluitcellen maken ze open of dicht.</p><p>Door een open huidmondje gaat CO₂ erin en zuurstof eruit. Er verdampt ook water.</p>',{zicht:'blad',dag:'dag'}],
      ['Dicht bij droogte','<p>Is het heet en droog? Dan doet de plant zijn huidmondjes dicht. Zo verdampt er minder water.</p><p>Maar dan komt er ook minder CO₂ in. De fotosynthese gaat dus langzamer.</p>',{zicht:'blad',huidmondje:'dicht'}],
      ['Wat doet de plant met glucose?','<p>Glucose is een suiker. De plant haalt er <strong>energie</strong> uit, maakt er <strong>bouwstoffen</strong> van, zoals celwanden, en slaat het op als <strong>zetmeel</strong>.</p><p>Van kleine stoffen grotere stoffen maken heet <strong>assimilatie</strong>. Fotosynthese is daar een voorbeeld van.</p>',{zicht:'reactie'}]
    ]},
    {naam:'De belletjesproef met waterpest',stappen:[
      ['De opstelling','<p><strong>Waterpest</strong> is een waterplant. Je zet een stengel in een bekerglas met water, met een lamp ernaast.</p><p>Uit de stengel komen belletjes. Die zijn vooral <strong>zuurstof</strong>. Je telt hoeveel belletjes er per minuut komen.</p>',{zicht:'proef'}],
      ['Lamp dichterbij','<p>Zet je de lamp dichterbij, dan krijgt de plant meer licht. Er komen meer belletjes.</p><p>Heel dichtbij helpt het niet meer: dan remt iets anders, bijvoorbeeld te weinig CO₂.</p>',{zicht:'proef',afstand:10}],
      ['Meer CO₂','<p>Los je <strong>natriumwaterstofcarbonaat</strong> op in het water, dan komt er meer CO₂ in. De plant kan dan sneller werken.</p>',{zicht:'proef',afstand:10,bicarbonaat:'veel'}],
      ['Lamp uit','<p>Zonder licht is er geen fotosynthese. Er komen geen belletjes meer.</p>',{zicht:'proef',lamp:'uit'}],
      ['Eerlijk onderzoek','<p>Verander maar <strong>één ding</strong> tegelijk. Wil je het effect van licht weten? Houd de temperatuur en de hoeveelheid CO₂ dan gelijk.</p><p>Let op: een gloeilamp maakt het water ook warm. Zet er een bak water tussen of gebruik een ledlamp.</p>',{zicht:'proef',afstand:25}]
    ]},
    {naam:'Fotosynthese en verbranding',stappen:[
      ['Verbranding','<p>Elke levende cel heeft energie nodig. Die haalt de cel uit glucose. Dat heet <strong>verbranding</strong> of <strong>dissimilatie</strong>: grote stoffen worden afgebroken.</p><p><strong>glucose + zuurstof → koolstofdioxide + water + energie</strong></p>',{zicht:'vergelijk',dag:'dag'}],
      ['Overdag','<p>Overdag lopen beide processen. De fotosynthese gaat sneller dan de verbranding.</p><p>Daarom neemt een plant overdag netto CO₂ op en geeft hij zuurstof af.</p>',{zicht:'blad',dag:'dag'}],
      ['’s Nachts','<p>’s Nachts is er geen licht en dus geen fotosynthese. De verbranding gaat door.</p><p>Dan neemt de plant zuurstof op en geeft hij CO₂ af, net als een dier.</p>',{zicht:'vergelijk',dag:'nacht'}]
    ]},
    {naam:'Verdieping (havo/vwo): licht vangen',stappen:[
      ['De bladgroenkorrel','<p>In de <strong>chloroplast</strong> (bladgroenkorrel) zit bladgroen, of chlorofyl. Het vangt licht op in de membranen van de thylakoïden: platte zakjes die op stapels liggen.</p>',{zicht:'korrel'}],
      ['Van lichtenergie naar suikers','<p>De lichtreacties in de thylakoïden leveren energie aan de reacties die <strong>CO₂ vastleggen</strong> in het stroma. Zo ontstaat glucose. De zuurstof die vrijkomt, komt uit water.</p>',{zicht:'korrel',licht:1100}],
      ['Bruto en netto','<p>Cellen gebruiken glucose en geven CO₂ af. Dat gaat ook in het donker door. De <strong>netto opname</strong> is de bruto vastlegging min de afgifte door celademhaling.</p>',{zicht:'grafiek',licht:0}]
    ]},
    {naam:'Verdieping (havo/vwo): een grafiek lezen',stappen:[
      ['Licht wordt beperkend','<p>Volg de curve vanaf weinig licht. Extra licht helpt eerst. Op het vlakke deel is een andere factor <strong>beperkend</strong>: die remt de snelheid.</p>',{zicht:'grafiek',licht:100,co2:420}],
      ['CO₂ verschuift het plafond','<p>Bij veel licht kan de plant met meer CO₂ meer vastleggen. Bij weinig licht liggen de netto curves op elkaar.</p>',{zicht:'grafiek',licht:1400,co2:1000,referentie:{licht:1400,co2:420,temperatuur:25}}],
      ['Temperatuur en compensatiepunt','<p>Bij een lage of hoge temperatuur is de bruto snelheid lager. De celademhaling neemt in dit bereik toe met temperatuur. Bij het <strong>compensatiepunt</strong> is netto nul.</p>',{zicht:'grafiek',as:'temperatuur',temperatuur:37,licht:1000,co2:900}]
    ]}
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
});
