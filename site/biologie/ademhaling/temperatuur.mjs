import { streef, warmtebalans, temperatuurStap } from './temperatuur-model.mjs';
import { getal, grafiek, svg } from '../biologie-proeven/beeld.mjs';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.mjs';

const begin = () => ({ omgeving:23, inspanning:0, vocht:50, reeks:[streef], zicht:'lichaam' });
const kern = s => s.reeks.at(-1);
const meetStop = s => s.reeks.length > 60 || kern(s) <= 34 || kern(s) >= 40;

function lichaam(b) {
  const wijder = 6 + 13*b.warm - 3*b.koud;
  const zweet = b.warm > 0.02 ? `<path d="M383 105q-18-14 0-35q18 21 0 35ZM409 105q-10-10 0-23q10 13 0 23Z" fill="#6ba6c8" stroke="#1b5b79" stroke-width="2"/>` : '';
  const spier = b.koud > 0.02 ? '<path d="M75 199l-7 11 8 8-8 12 7 11M199 191l7 11-8 8 8 12-7 11" fill="none" stroke="#73551f" stroke-width="3"/>' : '';
  return svg('Schema van hypothalamus, spieren en huid. Het detail toont zweetklier en regelbare bloedtoevoer naar de huid.', `
    <defs><linearGradient id="huid" x2="0.9" y2="1"><stop stop-color="#f8ddd0"/><stop offset="1" stop-color="#d79c84"/></linearGradient>
      <linearGradient id="dermis" x2="0" y2="1"><stop stop-color="#f1c098"/><stop offset="1" stop-color="#f8e5bb"/></linearGradient>
      <marker id="signaal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5Z" fill="#215f55"/></marker></defs>
    <rect width="560" height="340" rx="12" fill="#f3f5ef"/>
    <path d="M173 115c-1 16-9 22-4 36l27 10c17 10 27 47 35 81l13 51h-37l-23-73-1 92H90l2-92-25 73H29l15-56c10-36 17-62 35-75l27-11c5-7 3-27-2-42-9-24 0-50 17-61 16-11 38-9 50 0 13 9 15 21 15 35l12 15-12 8c0 11-4 16-13 9Z" fill="url(#huid)" stroke="#88584e" stroke-width="2.6"/>
    <path d="M112 92c-6-14 0-31 13-38 9-5 24-5 35 1 11 6 16 15 13 24-4 13-15 17-23 21l-7 15c-10-5-11-16-16-18-7 0-11-1-15-5Z" fill="#b68eae" stroke="#71476f" stroke-width="2"/>
    <path d="M118 66q8 1 7 9m9-16q9 7 3 14m13-12q-3 13 7 15m-34 7q8 6 13-4m9-4q-3 7 3 13" fill="none" stroke="#90628e" stroke-width="2"/>
    <circle cx="146" cy="93" r="5" fill="#215f55" stroke="white" stroke-width="2"/>
    <path d="M146 93L92 23H22" stroke="#215f55" fill="none" stroke-width="2"/>
    <text x="20" y="21" font-size="16" font-weight="700">Hypothalamus</text>
    <path d="M147 104Q150 136 139 162L87 194" fill="none" stroke="#215f55" stroke-dasharray="4 4" stroke-width="2" marker-end="url(#signaal)"/>
    <path d="M110 174q-18 17-20 42q19-7 25-35m47-8q18 17 20 42q-19-7-25-35" fill="#bd796b" stroke="#9c574c" stroke-width="2"/>
    ${spier}
    <text x="135" y="267" text-anchor="middle" font-size="17">Spieren</text>
    <path d="M170 112Q264 107 327 152" fill="none" stroke="#215f55" stroke-dasharray="4 4" stroke-width="2" marker-end="url(#signaal)"/>
    <rect x="294" y="113" width="247" height="178" rx="14" fill="url(#dermis)" stroke="#9b6254" stroke-width="2"/>
    <path d="M295 134q30 10 58 0t59 0t60 0t68 0v-10q0-10-12-10H306q-12 0-12 12Z" fill="#d78d74" stroke="#9b6254"/>
    <path d="M383 115v52q29 23 0 28q-26-3-18 17t36 5q18-17-2-26" fill="none" stroke="#325a87" stroke-width="4" stroke-linecap="round"/>
    ${zweet}
    <path d="M314 261C358 263 357 236 396 238S461 255 522 247" fill="none" stroke="#aa514f" stroke-width="${wijder}" stroke-linecap="round"/>
    <path d="M415 239q15-24 35-27q25-4 28 13" fill="none" stroke="#aa514f" stroke-width="3"/>
    <text x="312" y="166" font-size="17">Huid</text><text x="526" y="183" font-size="16" text-anchor="end">Zweetklier</text>
    <path d="M457 186L405 198" stroke="#384550"/><text x="523" y="279" font-size="16" text-anchor="end">Huidbloedvat</text>
    <text x="277" y="324" text-anchor="middle" font-size="16">Zenuwsignalen sturen huid en spieren aan</text>
  `,560,340);
}

function energieBeeld(b) {
  const omgeving = Math.max(0,-b.droog);
  const droog = Math.max(0,b.droog);
  const toevoeging = b.productie + omgeving;
  const afvoer = droog + b.verdamping;
  const schaal = 382 / Math.max(200,toevoeging,afvoer);
  const stroom = (x,y,w,kleur) => `<rect x="${x}" y="${y}" width="${w*schaal}" height="28" fill="${kleur}" rx="3"/>`;
  return svg('Energiebalans met balken voor warmte die erbij komt en warmte die weggaat. Het verschil is de warmteopslag.',`
    <rect width="560" height="340" rx="12" fill="#f3f5ef"/>
    <g font-size="18"><text x="42" y="45" font-size="21" font-weight="700">Warmtebalans in watt</text>
      <text x="42" y="86">Erbij · ${getal(toevoeging)} W</text>
      <text x="42" y="158">Eraf · ${getal(afvoer)} W</text>
      ${stroom(42,95,b.productie,'#984a49')}${stroom(42+b.productie*schaal,95,omgeving,'#975d2e')}
      ${stroom(42,167,droog,'#47677d')}${stroom(42+droog*schaal,167,b.verdamping,'#337b76')}
      <text x="42" y="231" font-size="21" font-weight="700">Verschil · ${getal(b.opslag)} W</text>
      <text x="42" y="266">Erbij = productie + opname uit de omgeving</text>
      <text x="42" y="298">Eraf = droge warmteafgifte + verdamping</text></g>
  `,560,340);
}

function beeld(s) {
  const T = kern(s);
  const balans = warmtebalans(T,s);
  const richting = balans.opslag > 2 ? 'De kern warmt op.' : balans.opslag < -2 ? 'De kern koelt af.' : 'De kern blijft bijna gelijk.';
  const reactie = balans.warm > 0.02 ? 'De huidvaten verwijden en de zweetproductie neemt toe.' :
    balans.koud > 0.02 ? 'De huidvaten vernauwen en de spieren kunnen gaan rillen.' : 'De kerntemperatuur ligt dicht bij de streefwaarde.';
  const waarden = [
    ['Kerntemperatuur',`${getal(T)} °C`], ['Verstreken',`${s.reeks.length-1} min`],
    ['Warmteproductie',`${getal(balans.productie)} W`], ['Waarvan rillen',`${getal(balans.rillen)} W`],
    ['Droge warmteafgifte',`${getal(balans.droog)} W`], ['Afvoer door verdamping',`${getal(balans.verdamping)} W`],
    ['Warmteopslag',`${getal(balans.opslag)} W`]
  ];
  const tekst = `${richting} ${reactie}${balans.droog < 0 ? ' Droge warmteafgifte is negatief: de omgeving levert warmte.' : ''}
    ${meetStop(s) ? ' De meetreeks is gestopt bij 60 minuten of bij de grens van 34–40 °C. Kies Opnieuw voor een volgende proef.' : ''}`;
  if (s.zicht === 'lichaam') return { beeld:lichaam(balans), waarden, tekst };
  if (s.zicht === 'balans') return { beeld:energieBeeld(balans), waarden, tekst };
  const max = Math.min(60, Math.max(10, Math.ceil((s.reeks.length-1)/10)*10));
  const minT = Math.min(36,Math.floor(Math.min(...s.reeks)));
  const maxT = Math.max(38,Math.ceil(Math.max(...s.reeks)));
  const reeksen = [{ naam:'Kerntemperatuur', punten:s.reeks.map((t,i) => [i,t]) },
    { naam:'Streefwaarde',punten:[[0,streef],[max,streef]] }];
  return { ...grafiek({naam:'Kerntemperatuur tijdens de proef', x:{min:0,max,tikken:[0,max/2,max],label:'Tijd (min)'},
    y:{min:minT,max:maxT,tikken:[minT,37,maxT],label:'Temperatuur (°C)'}, reeksen,
    rijen:s.reeks.map((t,i)=>[i,t,streef]) }), tekst, waarden };
}

function verloop(situatie, minuten) {
  const toestand = { ...begin(), ...situatie };
  for (let i=0; i<minuten && !meetStop(toestand); i++) {
    toestand.reeks.push(temperatuurStap(kern(toestand),toestand));
  }
  return toestand;
}

startProef({
  id:'temperatuurregeling', begin, beeld, proef:'De warmtebalans onderzoeken',
  doel:'Verklaar hoe het lichaam een verandering in temperatuur tegenwerkt.',
  instructie:'Verander omgeving, inspanning of luchtvochtigheid en laat de tijd lopen. Eén stap duurt in de proef één minuut.',
  tip:'Warmteproductie en -afgifte staan in watt (joule per seconde). Bij positieve warmteopslag neemt de kerntemperatuur toe. Bij negatieve opslag neemt die af.',
  onderzoek:'<p>Stel 32 °C en 300 W inspanningswarmte in. Bekijk de kerntemperatuur na tien minuten bij 30% luchtvochtigheid. Kies Opnieuw en herhaal bij 90%. Welke stroom verandert het meest?</p>',
  bediening:s=>`<div class="pick">${keuze('Kies een weergave','zicht',{lichaam:'Regeling en huid',balans:'Warmtebalans',grafiek:'Grafiek van kerntemperatuur'},s.zicht)}</div>
    <div class="proef-instellingen">${schuif(s,'omgeving','Omgevingstemperatuur','°C',0,45,1)}
      ${schuif(s,'inspanning','Extra warmte door inspanning','W',0,450,10)}
      ${schuif(s,'vocht','Relatieve luchtvochtigheid','%',10,100,5)}</div>
    <div class="actions">${knop('stap','Eén minuut',true)} ${knop('afspelen','Speel af')} ${knop('reset','Opnieuw')}</div>`,
  klaar:meetStop,
  actie(s, actie) {
    if (actie === 'reset') s.reeks = [streef];
    else s.reeks.push(temperatuurStap(kern(s),s));
  },
  lessen:[
    {naam:'Van kou naar herstel',stappen:[
      ['De hypothalamus vergelijkt','<p>Warmte- en koudereceptoren geven informatie door. De <strong>hypothalamus</strong> in de hersenen coördineert de temperatuurregeling. In dit voorbeeld is de streefwaarde 37 °C.</p>',{omgeving:5}],
      ['Vasoconstrictie en rillen','<p>Bij afkoeling vernauwen kleine bloedvaten die de huid van bloed voorzien. Er gaat minder warmte naar de huid. Samentrekkende spieren maken extra warmte.</p>',verloop({omgeving:5},16)],
      ['Negatieve terugkoppeling','<p>De reacties werken de oorspronkelijke afkoeling tegen. Als de kern weer opwarmt, nemen ze af. Zolang het buiten koud blijft, kan de kern onder de streefwaarde stabiliseren.</p>',verloop({omgeving:5,zicht:'grafiek'},40)]
    ]},
    {naam:'Inspanning in warme lucht',stappen:[
      ['Warmteproductie stijgt','<p>Werkende spieren zetten energie om. Een deel komt vrij als warmte. Maakt het lichaam meer warmte dan het afgeeft, dan neemt de <strong>kerntemperatuur</strong> toe.</p>',verloop({omgeving:32,inspanning:280,zicht:'balans'},5)],
      ['Vasodilatatie en zweten','<p>Kleine bloedvaten verwijden en voeren meer warmte naar de huid. Verdamping van zweet kost energie. Die energie komt onder meer uit je huid.</p>',verloop({omgeving:32,inspanning:280,vocht:30},20)],
      ['Vocht remt verdamping','<p>In vochtige lucht kan minder zweet verdampen. Bij veel inspanning kan de warmteopslag positief blijven, ook als je zweet en de huidvaten verwijd zijn.</p>',verloop({omgeving:38,inspanning:300,vocht:95,zicht:'grafiek'},38)]
    ]}
  ],
  vragen:[
    ['Waar vindt de regeling plaats?','Welk gebied coördineert de lichaamstemperatuur?', ['De hypothalamus','De longblaasjes','Een zweetklier'],0,'Zoek het regelcentrum in de hersenen.','De hypothalamus verwerkt signalen van onder meer temperatuurreceptoren.',{}],
    ['Waarom vernauwen huidvaten?','Je kern koelt af. Wat is het effect van vasoconstrictie?', ['De huid geeft meer warmte af','De huid krijgt minder warm bloed','Je spieren maken geen warmte meer'],1,'Minder bloed stroomt naar de huid.','De warmtestroom naar de huid neemt af en je verliest minder warmte.',verloop({omgeving:5},15)],
    ['Rillen in de kou','Wat dragen onwillekeurige spiercontracties bij?', ['Ze verhogen de verdamping','Ze halen warmte uit de omgeving','Ze verhogen de warmteproductie'],2,'Actieve spieren zetten meer energie om.','Een deel van die energie komt vrij als warmte.',verloop({omgeving:5},18)],
    ['Zweten bij hoge luchtvochtigheid','Waarom koelt zweten onder vochtige omstandigheden minder goed?', ['Minder zweet kan verdampen','Zweet stopt zodra de lucht vochtig is','Vochtige lucht stopt de bloedsomloop in de huid'],0,'De overgang van vloeistof naar damp vraagt energie.','Zweet koelt vooral als het verdampt.',verloop({omgeving:38,inspanning:300,vocht:95},20)],
    ['Bereken de opslag','Productie 300 W, droge afgifte 80 W, verdamping 150 W. Hoeveel warmte blijft per seconde achter?', ['230 J','70 J','530 J'],1,'Trek beide afvoerstromen van de productie af.','300 − 80 − 150 = 70 W, of 70 joule per seconde.'],
    ['Van afkoeling naar herstel','Welke keten laat negatieve terugkoppeling zien?', ['Kern koelt af → zweten → kern koelt verder af','Kern warmt op → rillen → kern warmt verder op','Kern koelt af → rillen → warmteproductie dempt de daling'],2,'Volg of de reactie de verandering versterkt of tegenwerkt.','Rillen verhoogt de warmteproductie en werkt afkoeling tegen.',verloop({omgeving:5,zicht:'grafiek'},35)]
  ],
  docent:`<p>Havo/vwo en verdieping bij Ademhaling. Een enkel warmtecompartiment voor een volwassene met 245 kJ/°C warmtecapaciteit. Warmteopslag = productie − droge afgifte − verdamping. De droge term combineert straling en convectie in één coëfficiënt, beïnvloed door huiddoorbloeding. Kleding, stralingswarmte van de zon, huidtemperatuur en individuele verschillen worden niet afzonderlijk berekend. Luchtvochtigheid werkt via een vereenvoudigde verdampingsterm. Parameters en stopgrenzen zijn gekozen voor lesproeven.</p>
    <p>Bronnen <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis">OpenStax · Homeostasis</a> en
    <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance">Energy and Heat Balance</a>.</p>`
});
