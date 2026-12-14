import { streef, warmtebalans, temperatuurStap } from './temperatuur-model.js';
import { getal, grafiek, svg } from '../biologie-proeven/beeld.js';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.js';

const begin = () => ({ niveau:'basis', situatie:'normaal', omgeving:23, inspanning:0, vocht:50, vet:'gemiddeld', kleding:'zomer', reeks:[streef], zicht:'lichaam' });
// Situaties voor de basislaag: omgevingstemperatuur (°C) en extra warmte door inspanning (W).
const situaties = { koud:[5,0], normaal:[23,0], warm:[35,0], sporten:[20,300] };
const situatieNamen = { koud:'Koud: 5 °C, stilzitten', normaal:'Normaal: 23 °C, stilzitten', warm:'Warm: 35 °C, stilzitten', sporten:'Sporten bij 20 °C' };
const vetNamen = { dun:'Dun', gemiddeld:'Gemiddeld', dik:'Dik' };
const kledingNamen = { geen:'Geen (zwemkleding)', zomer:'Zomerkleding', winter:'Winterjas en muts' };
const kern = s => s.reeks.at(-1);
const meetStop = s => s.reeks.length > 60 || kern(s) <= 34 || kern(s) >= 40;

function lichaam(b, s = {}) {
  const wijder = 6 + 13*b.warm - 3*b.koud;
  const zweet = b.warm > 0.02 ? `<path d="M383 105q-18-14 0-35q18 21 0 35ZM409 105q-10-10 0-23q10 13 0 23Z" fill="#6ba6c8" stroke="#1b5b79" stroke-width="2"/>` : '';
  // Spieren in de armen; bij rillen trillen ze (korte streepjes ernaast).
  const spieren = `<ellipse cx="70" cy="222" rx="9" ry="25" transform="rotate(24 70 222)" fill="#bd796b" stroke="#9c574c" stroke-width="2"/>
    <ellipse cx="208" cy="226" rx="9" ry="25" transform="rotate(-20 208 226)" fill="#bd796b" stroke="#9c574c" stroke-width="2"/>`;
  const tril = b.koud > 0.02 ? '<path d="M45 200l-7 5 7 5-7 5M90 236l7 5-7 5 7 5M186 200l-7 5 7 5-7 5M232 230l7 5-7 5 7 5" fill="none" stroke="#73551f" stroke-width="3"/>' : '';
  const kippenvel = b.koud > 0.02 ? '<path d="M318 131q5-9 10 0M352 133q5-9 10 0M430 131q5-9 10 0M470 133q5-9 10 0M506 131q5-9 10 0" fill="#d78d74" stroke="#9b6254" stroke-width="2"/>' : '';
  const vetDikte = { dun: 10, gemiddeld: 20, dik: 30 }[s.vet || 'gemiddeld'];
  const kleding = s.kleding || 'zomer';
  const kleur = { zomer: '#6d97bf', winter: '#4c5d74' }[kleding];
  const lijf = 'M173 115c-1 16-9 22-4 36l27 10c17 10 27 47 35 81l13 51h-37l-23-73-1 92H90l2-92-25 73H29l15-56c10-36 17-62 35-75l27-11c5-7 3-27-2-42-9-24 0-50 17-61 16-11 38-9 50 0 13 9 15 21 15 35l12 15-12 8c0 11-4 16-13 9Z';
  const kleren = kleur ? `<clipPath id="kleren">${kleding === 'winter' ? '<rect x="20" y="152" width="240" height="200"/>' :
    '<rect x="30" y="152" width="220" height="62"/><rect x="88" y="152" width="100" height="200"/>'}</clipPath>
    <path d="${lijf}" clip-path="url(#kleren)" fill="${kleur}" fill-opacity=".82" stroke="#33465b" stroke-width="2"/>` : '';
  return svg('Schema met de hypothalamus als klein gebied in de hersenen, spieren in de armen en een uitvergrote huid met zweetklier, huidbloedvat en vetlaag.', `
    <defs><linearGradient id="huid" x2="0.9" y2="1"><stop stop-color="#f8ddd0"/><stop offset="1" stop-color="#d79c84"/></linearGradient>
      <linearGradient id="dermis" x2="0" y2="1"><stop stop-color="#f1c098"/><stop offset="1" stop-color="#f8e5bb"/></linearGradient>
      <marker id="signaal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5Z" fill="#215f55"/></marker></defs>
    <rect width="560" height="340" rx="12" fill="#f3f5ef"/>
    <path d="${lijf}" fill="url(#huid)" stroke="#88584e" stroke-width="2.6"/>
    ${kleren}
    <path d="M112 92c-6-14 0-31 13-38 9-5 24-5 35 1 11 6 16 15 13 24-4 13-15 17-23 21l-7 15c-10-5-11-16-16-18-7 0-11-1-15-5Z" fill="#eedfe2" stroke="#9a8790" stroke-width="2"/>
    <path d="M118 66q8 1 7 9m9-16q9 7 3 14m13-12q-3 13 7 15m-34 7q8 6 13-4m9-4q-3 7 3 13" fill="none" stroke="#b7a3ab" stroke-width="2"/>
    <ellipse cx="146" cy="94" rx="8" ry="6" fill="#7b3f8c" stroke="white" stroke-width="1.5"/>
    <path d="M140 90L92 23H22" stroke="#215f55" fill="none" stroke-width="2"/>
    <text x="20" y="21" font-size="16" font-weight="700">Hypothalamus</text>
    <path d="M146 104Q150 136 128 162L86 198" fill="none" stroke="#215f55" stroke-dasharray="4 4" stroke-width="2" marker-end="url(#signaal)"/>
    ${spieren}${tril}
    <text x="14" y="160" font-size="17">Spieren</text><path d="M44 166L62 198" stroke="#384550"/>
    <path d="M170 112Q264 107 327 152" fill="none" stroke="#215f55" stroke-dasharray="4 4" stroke-width="2" marker-end="url(#signaal)"/>
    <rect x="294" y="113" width="247" height="178" rx="14" fill="url(#dermis)" stroke="#9b6254" stroke-width="2"/>
    <path d="M295 ${291-vetDikte}H540V277q0 14-14 14H308q-14 0-14-14Z" fill="#f6dc7a" stroke="#b89332"/>
    <path d="M295 134q30 10 58 0t59 0t60 0t68 0v-10q0-10-12-10H306q-12 0-12 12Z" fill="#d78d74" stroke="#9b6254"/>
    ${kippenvel}
    <path d="M383 115v52q29 23 0 28q-26-3-18 17t36 5q18-17-2-26" fill="none" stroke="#325a87" stroke-width="4" stroke-linecap="round"/>
    ${zweet}
    <path d="M314 ${251-vetDikte*0.4}C358 ${253-vetDikte*0.4} 357 ${226-vetDikte*0.4} 396 ${228-vetDikte*0.4}S461 ${245-vetDikte*0.4} 522 ${237-vetDikte*0.4}" fill="none" stroke="#aa514f" stroke-width="${wijder}" stroke-linecap="round"/>
    <text x="312" y="166" font-size="17">Huid</text><text x="526" y="183" font-size="16" text-anchor="end">Zweetklier</text>
    <path d="M457 186L405 198" stroke="#384550"/><text x="526" y="${265-vetDikte*0.4}" font-size="16" text-anchor="end">Huidbloedvat</text>
    <text x="306" y="${287 - Math.max(0, vetDikte - 18) / 2}" font-size="14">Vetlaag</text>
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
    balans.koud > 0.02 ? 'De huidvaten vernauwen, je krijgt kippenvel en de spieren gaan rillen.' : 'De kerntemperatuur ligt dicht bij de streefwaarde.';
  const basis = s.niveau !== 'verdieping';
  const woord = (x, veel, beetje, niet) => x > 0.35 ? veel : x > 0.02 ? beetje : niet;
  const waarden = basis ? [
    ['Kerntemperatuur',`${getal(T)} °C`], ['Verstreken',`${s.reeks.length-1} min`],
    ['Huidvaten', woord(balans.warm,'wijd','iets wijder', woord(balans.koud,'smal','iets smaller','normaal'))],
    ['Zweten', woord(balans.warm,'veel','een beetje','nee')], ['Rillen', woord(balans.koud,'sterk','een beetje','nee')],
    ['Kern', balans.opslag > 2 ? 'warmt op' : balans.opslag < -2 ? 'koelt af' : 'blijft gelijk'],
  ] : [
    ['Kerntemperatuur',`${getal(T)} °C`], ['Verstreken',`${s.reeks.length-1} min`],
    ['Warmteproductie',`${getal(balans.productie)} W`], ['Waarvan rillen',`${getal(balans.rillen)} W`],
    ['Droge warmteafgifte',`${getal(balans.droog)} W`], ['Afvoer door verdamping',`${getal(balans.verdamping)} W`],
    ['Warmteopslag',`${getal(balans.opslag)} W`]
  ];
  const tekst = `${richting} ${reactie}${!basis && balans.droog < 0 ? ' Droge warmteafgifte is negatief: de omgeving levert warmte.' : ''}
    ${meetStop(s) ? ' De meetreeks is gestopt bij 60 minuten of bij de grens van 34–40 °C. Kies Opnieuw voor een volgende proef.' : ''}`;
  if (s.zicht === 'lichaam' || (basis && s.zicht === 'balans')) return { beeld:lichaam(balans, s), waarden, tekst };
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

const vraag = (titel, context, opties, juist, hint, verklaring, instellingen, feedback, vooraf = true) =>
  [titel, context, opties, juist, hint, verklaring, instellingen, { feedback, vooraf }];
const koud = (min, extra = {}) => verloop({ situatie:'koud', omgeving:5, kleding:'geen', ...extra }, min);
const sport = (min, extra = {}) => verloop({ situatie:'sporten', omgeving:20, inspanning:300, ...extra }, min);
const vwo = { niveau:'verdieping' };

const routeBasis = [
  vraag('Normale temperatuur','Hoe warm is de kern van je lichaam normaal ongeveer?',['37 °C','20 °C','42 °C'],0,
    'Kijk naar de streefwaarde bij Kerntemperatuur.','De kern van je lichaam is ongeveer 37 °C.',{},
    [null,'20 °C is kamertemperatuur. Je lichaam is veel warmer.','Bij 42 °C ben je levensgevaarlijk ziek. Normaal is het ongeveer 37 °C.']),
  vraag('Het regelcentrum','Kijk naar het beeld. Welk klein gebied in de hersenen regelt je temperatuur?',['De hypothalamus','De longen','Een zweetklier'],0,
    'Zoek het paarse vlekje in de hersenen.','De hypothalamus is een klein gebied onder in de hersenen. Het regelt je temperatuur.',{},
    [null,'De longen zitten in je borst. Ze zorgen voor zuurstof, niet voor de regeling van je temperatuur.','Een zweetklier zit in de huid. Die krijgt juist een opdracht van de hersenen.']),
  vraag('Rillen in de kou','Je staat zonder jas in de kou. Kijk naar het beeld. Wat doen je spieren?',['Ze rillen en maken zo extra warmte','Ze ontspannen helemaal','Ze maken zweet'],0,
    'Kijk naar de streepjes bij de spieren in de armen.','Bij rillen trekken je spieren snel samen. Daarbij komt warmte vrij.',koud(8),
    [null,'Ontspannen spieren maken weinig warmte. In de kou gaan ze juist trillen.','Zweet komt uit zweetklieren in de huid. En zweten koelt je juist af.']),
  vraag('Huidvaten in de kou','Je hebt het koud. Kijk naar het huidbloedvat. Wat gebeurt ermee?',['Het wordt smaller','Het wordt wijder','Het blijft precies gelijk'],0,
    'Vergelijk de dikte van de rode lijn met het beeld bij 23 °C.','Smallere vaten brengen minder warm bloed naar de huid. Zo verlies je minder warmte.',koud(8),
    [null,'Wijdere vaten brengen meer warm bloed naar de huid. Dan verlies je juist meer warmte.','Je lichaam regelt de doorbloeding van de huid. Kijk nog eens naar de rode lijn.']),
  vraag('Zweten bij sporten','Je sport. Hoe raak je de extra warmte kwijt?',['Je zweet. Als het zweet verdampt, koelt je huid af.','Je gaat rillen','Je huidvaten worden smaller'],0,
    'Kijk naar de druppels bij de zweetklier.','Verdampen kost warmte. Die warmte komt uit je huid. Zo koel je af.',sport(10),
    [null,'Rillen maakt juist extra warmte. Dat doe je in de kou.','Smallere vaten houden warmte binnen. Bij sporten worden ze juist wijder.']),
  vraag('Een rood hoofd','Na het sporten heb je een rood hoofd. Hoe komt dat?',['Je huidvaten zijn wijd: er stroomt meer bloed door je huid','Je hebt het eigenlijk koud','Je zweet is rood geworden'],0,
    'Kijk naar het huidbloedvat in het beeld.','Wijde huidvaten voeren veel warm bloed naar de huid. Daar geeft het warmte af. Je ziet er rood uit.',sport(12),
    [null,'In de kou worden je vaten juist smaller en word je eerder bleek.','Zweet is kleurloos. De rode kleur komt van bloed.']),
  vraag('De vetlaag','Kijk naar de gele laag onder in de huid. Wat doet die vetlaag?',['Vet isoleert: je verliest minder warmte','Vet maakt zweet','Vet maakt je bloed warmer'],0,
    'Denk aan een walrus of een zeehond in koud water.','Vet geleidt warmte slecht. Een dikke vetlaag houdt warmte binnen.',{vet:'dik'},
    [null,'Zweet komt uit zweetklieren, niet uit vet.','Vet verwarmt het bloed niet. Het houdt de warmte van je lichaam vast.']),
  vraag('Een winterjas','Het is 5 °C. Wat doet een winterjas?',['Je verliest minder warmte en koelt minder snel af','De jas maakt zelf warmte','Met een jas ga je meer rillen'],0,
    'Een jas is net als vet een laag die warmte tegenhoudt.','Een jas isoleert. De warmte van je lichaam blijft beter binnen.',koud(15,{kleding:'winter'}),
    [null,'Een jas maakt geen warmte. Hij houdt de warmte van je lichaam vast.','Met een jas verlies je minder warmte. Je hoeft dan juist minder te rillen.']),
  vraag('Warm weer','Het is 35 °C en je zit stil. Wat zie je in het beeld?',['Je zweet en je huidvaten zijn wijd','Je rilt en hebt kippenvel','Er verandert niets aan je huid'],0,
    'Kijk naar de zweetklier en naar het huidbloedvat.','Ook zonder sporten moet je warmte kwijt als het heet is. Je zweet en je huidvaten worden wijd.',verloop({situatie:'warm',omgeving:35},15),
    [null,'Rillen en kippenvel horen bij kou. Het is hier juist warm.','Kijk goed: er zijn zweetdruppels en het bloedvat is dikker.']),
  vraag('Koudbloedig','Een hagedis wordt warm in de zon en koud in de schaduw. Hoe heet zo’n dier?',['Koudbloedig (wisselwarm)','Warmbloedig','Een zoogdier'],0,
    'Houdt de hagedis zelf zijn temperatuur gelijk?','Een koudbloedig dier heeft ongeveer de temperatuur van zijn omgeving. Mensen zijn warmbloedig.',null,
    [null,'Een warmbloedig dier houdt zijn temperatuur zelf gelijk, zoals jij. Een hagedis doet dat niet.','Zoogdieren zijn juist warmbloedig. Een hagedis is een reptiel.'],false),
];

const routeKring = [
  vraag('Wat merkt de kou op?','Welke onderdelen merken op dat het koud of warm is?',['Warmte- en koudezintuigen (receptoren) in huid en lichaam','De spieren','De zweetklieren'],0,
    'Wat werkt als een thermometer in je lichaam?','Receptoren meten de temperatuur en geven dat door via zenuwen.',null,
    [null,'Spieren voeren een opdracht uit. Ze meten de temperatuur niet.','Zweetklieren voeren een opdracht uit. Ze meten niets.'],false),
  vraag('Het signaal','Een receptor in je huid merkt kou op. Waar gaat het signaal eerst naartoe?',['Via zenuwen naar de hypothalamus','Direct naar de zweetklier','Naar de longen'],0,
    'Eerst moet iemand beslissen wat er moet gebeuren.','De hypothalamus vergelijkt de temperatuur met 37 °C en stuurt daarna opdrachten.',{},
    [null,'De zweetklier krijgt pas later een opdracht, en bij kou juist geen opdracht om te zweten.','De longen hebben niets met deze regeling te maken.']),
  vraag('De opdracht','Kijk naar het beeld. Hoe komen de opdrachten van de hypothalamus bij huid en spieren?',['Via zenuwen','Via het zweet','Via de lucht die je inademt'],0,
    'Lees de tekst onder het schema.','Zenuwen voeren de signalen snel naar huid en spieren.',{},
    [null,'Zweet is een gevolg van de opdracht, geen boodschapper.','Inademen brengt zuurstof binnen, geen opdrachten.']),
  vraag('Volgorde bij kou','Welke volgorde van de regelkring klopt bij kou?',[
      'Kou → receptoren → hypothalamus → rillen en smalle huidvaten → kern weer 37 °C',
      'Kou → hypothalamus → receptoren → zweten → kern weer 37 °C',
      'Kou → rillen → receptoren → hypothalamus → kern daalt verder'],0,
    'Eerst meten, dan beslissen, dan reageren.','Receptor → regelcentrum → uitvoerende organen → temperatuur terug naar 37 °C.',koud(10),
    [null,'Eerst meten de receptoren, daarna beslist de hypothalamus. En bij kou ga je niet zweten.','Rillen is een reactie op een opdracht. Die komt pas na de hypothalamus. En de kern moet juist terug naar 37 °C.']),
  vraag('Volgorde bij warmte','Welke volgorde van de regelkring klopt bij warmte?',[
      'Warmte → hypothalamus → rillen → kern stijgt verder',
      'Warmte → receptoren → hypothalamus → zweten en wijde huidvaten → kern weer 37 °C',
      'Warmte → zweten → receptoren → kern stijgt verder'],1,
    'Eerst meten, dan beslissen, dan reageren.','Bij warmte zorgen zweten en wijde huidvaten dat de kern terug gaat naar 37 °C.',sport(10),
    ['Rillen maakt warmte. Bij warmte is dat precies verkeerd. En eerst meten de receptoren.',null,'Zweten komt pas na de opdracht van de hypothalamus. En de kern moet juist terug naar 37 °C.']),
  vraag('Negatieve terugkoppeling','Welke keten laat negatieve terugkoppeling zien?',[
      'Kern koelt af → zweten → kern koelt verder af','Kern warmt op → rillen → kern warmt verder op','Kern koelt af → rillen → de daling stopt'],2,
    'Werkt de reactie de verandering tegen of versterkt ze die?','Rillen maakt warmte en werkt de afkoeling tegen. Dat is negatieve terugkoppeling.',koud(35,{zicht:'grafiek'}),
    ['Zweten bij afkoeling versterkt de afkoeling. Dat is geen regeling naar 37 °C.','Rillen bij opwarming versterkt de opwarming. Dat werkt de verandering niet tegen.',null]),
  vraag('Waarom negatief?','Waarom heet deze regeling negatieve terugkoppeling?',['De reactie werkt de verandering tegen','De reactie is slecht voor je','De reactie versterkt de verandering'],0,
    'Negatief betekent hier niet slecht.','Negatief betekent: de reactie gaat tegen de verandering in. Zo blijft de temperatuur stabiel.',null,
    [null,'Negatief betekent hier tegenwerken. De regeling is juist gezond.','Versterken heet positieve terugkoppeling.'],false),
  vraag('Als de kern weer warm is','Je kern is weer bijna 37 °C. Wat gebeurt er dan met het rillen?',['Het neemt af en stopt','Het wordt sterker','Het gaat altijd door'],0,
    'De receptoren meten dat de kou voorbij is.','Is de temperatuur weer goed, dan stopt de opdracht om te rillen.',null,
    [null,'Sterker rillen zou je te warm maken. De regelkring remt juist af.','Rillen kost veel energie. Het stopt als het niet meer nodig is.'],false),
];

const routeBalans = [
  vraag('Waarom vernauwen huidvaten?','Je kern koelt af. Wat is het effect van vasoconstrictie?',['De huid geeft meer warmte af','De huid krijgt minder warm bloed','Je spieren maken geen warmte meer'],1,
    'Minder bloed stroomt naar de huid.','De warmtestroom naar de huid neemt af en je verliest minder warmte.',koud(15,vwo),
    ['Vernauwen remt juist de warmteafgifte. Kijk naar de droge warmteafgifte.',null,'Vasoconstrictie gaat over bloedvaten. De spieren kunnen intussen gaan rillen.']),
  vraag('Rillen in watt','Wat dragen onwillekeurige spiercontracties bij aan de warmtebalans?',['Ze verhogen de verdamping','Ze halen warmte uit de omgeving','Ze verhogen de warmteproductie'],2,
    'Kijk naar de meting Waarvan rillen.','Actieve spieren zetten meer energie om. Een deel komt vrij als warmte.',koud(18,vwo),
    ['Verdamping hoort bij zweten. Rillen doet daar niets aan.','Warmte uit de omgeving komt alleen als het buiten warmer is dan je lichaam.',null]),
  vraag('Vochtige lucht','Waarom koelt zweten minder goed in vochtige lucht?',['Minder zweet kan verdampen','Zweet stopt zodra de lucht vochtig is','Vochtige lucht stopt de bloedsomloop in de huid'],0,
    'Zweet koelt pas als het verdampt.','In vochtige lucht verdampt minder zweet. Dan wordt er minder warmte afgevoerd.',verloop({...vwo,omgeving:38,inspanning:300,vocht:95,zicht:'balans'},20),
    [null,'Je blijft zweten, maar het zweet druppelt eraf in plaats van te verdampen.','De doorbloeding gaat gewoon door. Het gaat om de verdamping.']),
  vraag('Bereken de opslag','Productie 300 W, droge afgifte 80 W, verdamping 150 W. Hoeveel warmte blijft per seconde achter?',['230 J','70 J','530 J'],1,
    'Trek beide afvoerstromen van de productie af.','300 − 80 − 150 = 70 W: 70 joule per seconde.',null,
    ['Je hebt alleen de droge afgifte afgetrokken. Trek ook de verdamping af.',null,'Je hebt opgeteld. Afgifte en verdamping gaan eraf.'],false),
  vraag('Negatieve droge afgifte','Het is 45 °C. Kijk naar de balans. Waarom is de droge warmteafgifte negatief?',['De omgeving is warmer dan het lichaam en levert warmte','Je zweet niet meer','De huidvaten zijn dicht'],0,
    'Vergelijk 45 °C met de kerntemperatuur.','Warmte stroomt van warm naar koud. Bij 45 °C stroomt warmte de huid in.',verloop({...vwo,omgeving:45,zicht:'balans'},3),
    [null,'Je zweet juist veel. Kijk naar de verdamping.','De huidvaten zijn bij hitte juist wijd.']),
  vraag('Opslag en kern','De warmteopslag is +50 W. Wat doet de kerntemperatuur?',['Die stijgt','Die daalt','Die blijft gelijk'],0,
    'Positieve opslag: er komt meer bij dan eraf gaat.','Bij positieve warmteopslag neemt de kerntemperatuur toe.',null,
    [null,'Dalen hoort bij een negatieve opslag.','Alleen bij een opslag van 0 W blijft de temperatuur gelijk.'],false),
  vraag('Hoeveel graden?','Opslag 245 W gedurende 1000 s. De warmtecapaciteit van het lichaam is 245 kJ per °C. Hoeveel stijgt de kern?',['1 °C','0,1 °C','10 °C'],0,
    'Bereken eerst de energie: W × s = J.','245 W × 1000 s = 245 kJ. Dat is precies 1 °C.',null,
    [null,'Controleer de omrekening: 245 W × 1000 s = 245.000 J = 245 kJ.','245 kJ is één keer de warmtecapaciteit, niet tien keer.'],false),
  vraag('Winterjas in watt','Bij 5 °C trek je een winterjas aan. Welke stroom wordt kleiner?',['De droge warmteafgifte','De warmteproductie door inspanning','De verdamping'],0,
    'De jas zit tussen je huid en de koude lucht.','Kleding isoleert. De droge warmteafgifte naar de omgeving wordt kleiner.',verloop({...vwo,omgeving:5,kleding:'winter',zicht:'balans'},5),
    [null,'Inspanning stel je zelf in. Een jas verandert die niet.','Bij kou zweet je nauwelijks. De verdamping was al klein.']),
  vraag('Sporten en evenwicht','Je sport met 300 W extra warmte bij 20 °C. Waarom stijgt de kern eerst en vlakt de lijn daarna af?',['Zweten en wijde huidvaten voeren steeds meer warmte af','De spieren stoppen met warmte maken','De omgeving wordt warmer'],0,
    'Kijk hoe de afvoer verandert als de kern warmer wordt.','Hoe warmer de kern, hoe meer de regelkring afvoert. Zo ontstaat een nieuw evenwicht.',sport(30,{...vwo,zicht:'grafiek'}),
    [null,'Zolang je sport, maken je spieren warmte.','De omgevingstemperatuur blijft in deze proef 20 °C.']),
];

startProef({
  id:'temperatuurregeling', begin, beeld, proef:'Warmte en kou onderzoeken',
  doel:'Verklaar hoe het lichaam een verandering in temperatuur tegenwerkt.',
  instructie:s => s.niveau === 'verdieping'
    ? 'Verander omgeving, inspanning, luchtvochtigheid, vet of kleding en laat de tijd lopen. Eén stap duurt één minuut.'
    : 'Kies een situatie, een vetlaag en kleding. Laat de tijd lopen en kijk wat je lichaam doet. Eén stap duurt één minuut.',
  tip:'In de basis zie je wat je lichaam doet. Kies Verdieping (havo/vwo) voor de warmtebalans in watt (joule per seconde). Bij positieve warmteopslag neemt de kerntemperatuur toe.',
  onderzoek:s => s.niveau === 'verdieping'
    ? '<p>Stel 32 °C en 300 W inspanningswarmte in. Bekijk de kerntemperatuur na tien minuten bij 30% luchtvochtigheid. Kies Opnieuw en herhaal bij 90%. Welke stroom verandert het meest?</p>'
    : '<p>Kies Koud en geen kleding. Laat tien minuten lopen. Kies Opnieuw en probeer het met een winterjas en een dikke vetlaag. Wat verandert er aan rillen en aan de kerntemperatuur?</p>',
  bediening:s=>`<div class="pick">${keuze('Niveau','niveau',{basis:'Basis: wat doet je lichaam?',verdieping:'Verdieping (havo/vwo): warmtebalans in watt'},s.niveau)}
    ${keuze('Kies een weergave','zicht',s.niveau === 'verdieping'
      ? {lichaam:'Regeling en huid',balans:'Warmtebalans',grafiek:'Grafiek van kerntemperatuur'}
      : {lichaam:'Regeling en huid',grafiek:'Grafiek van kerntemperatuur'},s.zicht)}</div>
    <div class="proef-instellingen">${s.niveau === 'verdieping'
      ? `${schuif(s,'omgeving','Omgevingstemperatuur','°C',0,45,1)}
      ${schuif(s,'inspanning','Extra warmte door inspanning','W',0,450,10)}
      ${schuif(s,'vocht','Relatieve luchtvochtigheid','%',10,100,5)}`
      : keuze('Situatie','situatie',situatieNamen,s.situatie)}
      ${keuze('Vetlaag onder de huid','vet',vetNamen,s.vet)}
      ${keuze('Kleding','kleding',kledingNamen,s.kleding)}</div>
    <div class="actions">${knop('stap','Eén minuut',true)} ${knop('afspelen','Speel af')} ${knop('reset','Opnieuw')}</div>`,
  instelling(s, sleutel) {
    if (sleutel === 'situatie') {
      [s.omgeving, s.inspanning] = situaties[s.situatie];
      s.reeks = [streef];
      return 'opnieuw';
    }
    if (sleutel === 'niveau') {
      if (s.niveau !== 'verdieping' && s.zicht === 'balans') s.zicht = 'lichaam';
      return 'opnieuw';
    }
  },
  klaar:meetStop,
  actie(s, actie) {
    if (actie === 'reset') s.reeks = [streef];
    else s.reeks.push(temperatuurStap(kern(s),s));
  },
  lessen:[
    {naam:'Warm blijven en afkoelen (basis)',stappen:[
      ['Je lichaam is 37 °C','<p>De kern van je lichaam is ongeveer 37 °C. Een klein gebied onder in je hersenen houdt dat zo: de <strong>hypothalamus</strong>. In het beeld is dat het paarse vlekje.</p>',{}],
      ['In de kou','<p>Je huidvaten worden smaller. Er gaat minder warm bloed naar je huid. Je krijgt kippenvel en je spieren gaan <strong>rillen</strong>. Rillen maakt warmte.</p>',koud(8)],
      ['Vet en kleding','<p>Een <strong>vetlaag</strong> onder je huid isoleert: je verliest minder warmte. Kleding doet hetzelfde. Kijk naar de dikke gele laag en de winterjas.</p>',koud(8,{vet:'dik',kleding:'winter'})],
      ['Bij warmte en sporten','<p>Je huidvaten worden wijder. Er gaat meer bloed naar je huid: je krijgt een rood hoofd. Je <strong>zweet</strong>. Als het zweet verdampt, koelt je huid af.</p>',sport(12)]
    ]},
    {naam:'Van kou naar herstel (havo/vwo)',stappen:[
      ['De hypothalamus vergelijkt','<p>Warmte- en koudereceptoren geven informatie door. De <strong>hypothalamus</strong> in de hersenen coördineert de temperatuurregeling. In dit voorbeeld is de streefwaarde 37 °C.</p>',{...vwo,omgeving:5}],
      ['Vasoconstrictie en rillen','<p>Bij afkoeling vernauwen kleine bloedvaten die de huid van bloed voorzien. Er gaat minder warmte naar de huid. Samentrekkende spieren maken extra warmte.</p>',verloop({...vwo,omgeving:5},16)],
      ['Negatieve terugkoppeling','<p>De reacties werken de oorspronkelijke afkoeling tegen. Als de kern weer opwarmt, nemen ze af. Zolang het buiten koud blijft, kan de kern onder de streefwaarde stabiliseren.</p>',verloop({...vwo,omgeving:5,zicht:'grafiek'},40)]
    ]},
    {naam:'Inspanning in warme lucht (havo/vwo)',stappen:[
      ['Warmteproductie stijgt','<p>Werkende spieren zetten energie om. Een deel komt vrij als warmte. Maakt het lichaam meer warmte dan het afgeeft, dan neemt de <strong>kerntemperatuur</strong> toe.</p>',verloop({...vwo,omgeving:32,inspanning:280,zicht:'balans'},5)],
      ['Vasodilatatie en zweten','<p>Kleine bloedvaten verwijden en voeren meer warmte naar de huid. Verdamping van zweet kost energie. Die energie komt onder meer uit je huid.</p>',verloop({...vwo,omgeving:32,inspanning:280,vocht:30},20)],
      ['Vocht remt verdamping','<p>In vochtige lucht kan minder zweet verdampen. Bij veel inspanning kan de warmteopslag positief blijven, ook als je zweet en de huidvaten verwijd zijn.</p>',verloop({...vwo,omgeving:38,inspanning:300,vocht:95,zicht:'grafiek'},38)]
    ]}
  ],
  routes:[
    { naam:'Warm en koud', doel:'Zweten, doorbloeding, rillen, vet en kleding. Basisstof vmbo.', vragen:routeBasis },
    { naam:'De regelkring', doel:'Receptor, hypothalamus, reactie en negatieve terugkoppeling.', vragen:routeKring },
    { naam:'Verdieping: de warmtebalans', doel:'Rekenen en redeneren met watt voor havo en vwo.', vragen:routeBalans }
  ],
  docent:`<p><strong>Opbouw.</strong> De basis (standaard) toont wat het lichaam doet, zonder watt: doorbloeding, zweten, rillen, vet en kleding (vmbo BI/K/11: de rol van doorbloeding, vet en zweten bij de temperatuurregeling). Kies <em>Verdieping</em> voor de warmtebalans in watt (havo/vwo, homeostase en negatieve terugkoppeling). Oefenen heeft drie onderdelen: Warm en koud (10 vragen), De regelkring (8) en Verdieping: de warmtebalans (9). Elk fout antwoord krijgt eigen feedback; beheerst = 80 % in één keer goed.</p>
    <p><strong>Model.</strong> Een enkel warmtecompartiment voor een volwassene met 245 kJ/°C warmtecapaciteit. Warmteopslag = productie − droge afgifte − verdamping. De droge term combineert straling en convectie in één coëfficiënt, beïnvloed door huiddoorbloeding en isolatie. Vet en kleding werken als extra warmteweerstand (relatieve waarden; gemiddeld vet met zomerkleding is de oude instelling). Kleding remt in het model de verdamping niet. Stralingswarmte van de zon, huidtemperatuur en individuele verschillen worden niet afzonderlijk berekend. Luchtvochtigheid werkt via een vereenvoudigde verdampingsterm. Parameters en stopgrenzen zijn gekozen voor lesproeven.</p>
    <p>Bronnen <a href="https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-biologie-vmbo">syllabus biologie vmbo</a>, <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis">OpenStax · Homeostasis</a> en
    <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance">Energy and Heat Balance</a>.</p>`
});
