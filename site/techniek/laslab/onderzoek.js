import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {fotoBlok} from './fotos.js';
import {c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const staal = 'url(#snede)';
const oppervlak = 142, bodem = 280;
const blauw = '#0e759c', rood = '#a91655', groen = '#29745a';
const proefstuk = () => r(85,oppervlak,470,bodem-oppervlak,staal,0);
const scheur = 'M304 142l9 23 -4 12 16 21 5 25';
const holte = () => pad('M256 197q20 -16 39 5q-7 17 -38 12Z','#f3f5f8','#283c50',1.8);
const buiten = ['Open oppervlaktescheur','Inwendige holte'];
const tijd = (t,periode) => t%periode;
const periodePT = 11;

export function penetrantModel(p,t) {
  const klok = tijd(t,periodePT);
  const open = p.fout===buiten[0];
  return {klok,open,
    film:begrens(klok*2)*begrens(4-klok), vulling:open?begrens((klok-.4)/2.4):0,
    ontwikkelaar:begrens(klok-4.5), indicatie:open?begrens((klok-5.3)/2.5):0};
}
function penetrant(p,s,t,v) {
  const boven = v.overlay==='Oppervlak';
  const veeg = s.klok>=3 && s.klok<4 ? r(100+420*(s.klok-3),oppervlak-25,45,24,'#edecdf',5) : '';
  if(boven) return werkvloer()+r(90,74,460,218,'url(#staal)',8)+
    (s.film?r(90,74,460,218,`rgba(182,29,79,${s.film*.42})`,8):'')+
    (s.ontwikkelaar?r(102,86,436,194,`rgba(255,255,255,${s.ontwikkelaar*.82})`,7):'')+
    (s.indicatie?lijn('M216 193l30 -7 33 8 37 -13 45 4',rood,4+10*s.indicatie):'')+
    text(s.indicatie?'Rode indicatie op het oppervlak':'Oppervlak vóór indicatie',320,320);
  // Spuitbussen en doek: rood is penetrant, wit is ontwikkelaar.
  const bus = (x,kleur,nevel)=>r(x,38,30,56,kleur,6)+r(x+8,27,14,11,'#526982',2)+(v.flow?repeat(14,i=>{const f=(t*2+i/14)%1;return c(x-3-f*(34+i%4*12),33+f*(96-i%3*7),1.8,nevel,'none');}):'');
  const spuit = s.klok<2.2 ? bus(238+s.klok*110,'#b61d4f','#b61d4f') : s.klok>4.4&&s.klok<5.6 ? bus(238+(s.klok-4.4)*190,'#f7f7f0','#aab3ad') : '';
  return werkvloer()+proefstuk()+spuit+
    (s.open?lijn(scheur,'#2c3b4e',6):holte())+
    (s.vulling?`<path d="${scheur}" pathLength="1" stroke="${rood}" stroke-width="3.3" fill="none" stroke-dasharray="${s.vulling} 1"/>`:'')+
    (s.film?r(146,oppervlak-7*s.film,350,7*s.film,`rgba(182,29,79,${s.film})`,1):'')+veeg+
    (s.ontwikkelaar?r(146,oppervlak-6*s.ontwikkelaar,350,6*s.ontwikkelaar,'#fbfcf4',1):'')+
    (s.indicatie?`<ellipse cx="305" cy="138" rx="${17*s.indicatie}" ry="${4*s.indicatie}" fill="${rood}"/>`:'')+
    metLabels([[s.klok<4?'Penetrantfilm':'Ontwikkelaar',500,103,450,138,'end'],
      [s.open?'Open scheur':'Gesloten holte',100,312,s.open?320:275,s.open?190:202],
      [s.indicatie?'Indicatie aan oppervlak':'Proefstuk',535,315,s.indicatie?306:480,s.indicatie?138:258,'end']]);
}
export const penetrantModule = les({
  id:'penetrant',title:'Penetrantonderzoek',summary:'Volg de vloeistof en ontdek waarom alleen een open fout een indicatie geeft.',
  overlays:['Doorsnede','Oppervlak'],inputs:[choice('fout','Voorbeeldfout',buiten)],
  model:penetrantModel,draw:penetrant,
  metrics:s=>[metric('Fase',s.klok<3?'Binnendringen':s.klok<4?'Oppervlak afnemen':s.klok<5.3?'Ontwikkelaar aanbrengen':'Indicatie beoordelen'),
    metric('Indicatie',s.indicatie?'Zichtbaar':'Geen zichtbare indicatie')],
  stapIds:['penetrant-capillair','penetrant-schoon','penetrant-ontwikkelaar','penetrant-beoordelen'],
  steps:[
    ['Capillaire werking','Penetrant bevochtigt de wand van een nauwe opening. Daardoor trekt de vloeistof de open scheur in.',2.5],
    ['Oppervlak afnemen','Overtollige vloeistof verdwijnt van het oppervlak. In de nauwe scheur blijft penetrant achter.',3.7],
    ['Ontwikkelaar','Een laag ontwikkelaar maakt terugkerend penetrant zichtbaar. Vergelijk met de gesloten holte.',7.5,'Doorsnede'],
    ['Beoordeling','Een indicatie is meestal breder dan de echte opening. Bij controle van bijvoorbeeld een gladde, niet-poreuze las gebruik je een goedgekeurde werkwijze en geschikte bescherming.',8.6,'Oppervlak']
  ]
},`
Waar kan penetrant naar binnen?|In een fout die open is aan het oppervlak|In elke inwendige holte|In dicht massief staal|Er moet een vloeistofroute vanaf het oppervlak zijn.
Wat haalt de veegstap weg?|Overtollige vloeistof op het oppervlak|De scheur|De ontwikkelaar na de opname|De vloeistof diep in de fout moet achterblijven om een indicatie te geven.
Wat maakt terugkerende vloeistof zichtbaar?|Ontwikkelaar|Een ultrasone meetkop|Een magnetisch veld|De ontwikkelaar zuigt penetrant op en draagt bij aan het contrast.
Waarom kan een smalle scheur penetrant opnemen?|Bevochtiging en capillaire werking|De plaat wordt vloeibaar|De scheur produceert zelf penetrant|Oppervlaktespanning en bevochtiging trekken vloeistof de nauwe opening in.
Welke fout vraagt een andere onderzoeksmethode?|Een volledig ingesloten porie|Een open scheur in glad staal|Een open scheur in glad aluminium|Penetrant heeft geen verbinding met een ingesloten porie.
Waarom is een poreus oppervlak problematisch?|Verspreide achtergrondindicaties kunnen de fout verhullen|De scheur sluit door magnetisme|Alle poriën zijn inwendig zichtbaar|Penetrant kan op veel plaatsen in oppervlakkige poriën achterblijven.
Mag je de indicatiebreedte lezen als scheurbreedte?|Nee, vloeistof spreidt in de ontwikkellaag|Ja, beide zijn altijd exact gelijk|Ja, maar alleen bij aluminium|De indicatie is een signaal van de opening. De uitgewaaierde vloeistof is geen maat voor de echte scheur.
Wat bewijst een negatief resultaat niet?|Dat het hele volume foutvrij is|Dat er geen zichtbare indicatie is|Dat het bovenaanzicht geen rode lijn geeft|De methode onderzoekt alleen fouten die aantoonbaar open zijn aan het oppervlak.
`);

const magnetischMateriaal=['Ferromagnetisch staal','Aluminium'];
export function magneetModel(p,t) {
  const ferromagnetisch = p.materiaal===magnetischMateriaal[0];
  const koppeling = ferromagnetisch ? Math.sin(p.hoek*Math.PI/180) : 0;
  const klok = tijd(t,9);
  return {ferromagnetisch,koppeling,klok, signaal:koppeling*begrens((klok-1)/4)};
}
function magneet(p,s,t,v) {
  if(v.overlay==='Veldrichting van boven') {
    const marker = `<path d="M360 176l-9 -6v12Z" fill="${groen}"/>`;
    return werkvloer()+r(126,65,387,222,'url(#staal)',9)+
      `<g transform="rotate(${90-p.hoek} 320 176)">${repeat(5,i=>lijn(`M180 ${106+i*35}h280`,groen,2))}
      ${marker}</g>`+lijn('M320 123l-3 20 4 22 -5 24 6 24 -2 17','#344659',4)+
      repeat(Math.round(s.signaal*28),i=>c(319+6*Math.sin(i*9.3),126+i*3.4,1.8,'#882755','none'))+
      text('Hoek tussen veld en scheur',320,318);
  }
  // De scheur is 45 px diep. De bovenste veldlijnen wijken naar buiten uit, de onderste buigen onder de scheur door.
  const flux = repeat(5,i=>{
    const yy = 149+i*15;
    const hoogte = s.koppeling*(i<2 ? 34-i*8 : -(196+(i-2)*9-yy));
    const d = `M131 ${yy}Q226 ${yy} 268 ${yy}C286 ${yy} 295 ${yy-hoogte} 320 ${yy-hoogte}S354 ${yy} 372 ${yy}H509`;
    return lijn(d,groen,1.5);
  });
  return werkvloer()+proefstuk()+
    lijn('M134 142V92Q134 62 164 62H476Q506 62 506 92V142','#283e50',35)+lijn('M134 142V92Q134 62 164 62H476Q506 62 506 92V142','#8ea2b3',30)+
    repeat(9,i=>lijn(`M${276+i*11} 46v32`,'#b06a35',6))+(v.flow&&s.ferromagnetisch?repeat(3,i=>c(276+((t*34+i*32)%92),62,3,'#fff','#b06a35')):'')+
    text('N',134,132)+text('Z',506,132)+
    (v.flow&&s.ferromagnetisch?flux:'')+lijn('M320 142l-3 12 6 14 -3 15','#273a50',4)+
    repeat(33,i=>{
      const f=begrens((s.klok-i*.09)/2.6);
      if(!v.flow || f===0)return '';
      const spreiding = 56*(1-f*s.koppeling);
      return c(320+Math.sin(i*2.39)*spreiding,140-3*Math.cos(i)-22*(1-f),1.7,'#85214c','none');
    })+
    metLabels([['Magnetische deeltjes',176,102,303,136],['Elektromagneet (juk)',36,34,170,62],
      [s.koppeling>.15?'Lekkend veld':'Zwak of geen lekveld',474,102,330,s.koppeling>.15?124:140,'end'],
      ['Oppervlaktescheur',90,320,322,156],['Proefstuk',551,320,469,220,'end']]);
}
export const magneetModule=les({
  id:'magnetisch',title:'Magnetisch onderzoek',summary:'Draai de veldrichting en zie wanneer deeltjes zich bij een scheur verzamelen.',
  overlays:['Doorsnede','Veldrichting van boven'],inputs:[choice('materiaal','Materiaal',magnetischMateriaal),
    range('hoek','Hoek tussen veld en scheur','°',90,0,90,5)],
  model:magneetModel,draw:magneet,
  metrics:s=>[metric('Lekveld in model',s.koppeling,'rel.',2),metric('Ophoping in model',s.signaal,'rel.',2)],
  stapIds:['magnetisch-veld','magnetisch-lekveld','magnetisch-richting','magnetisch-materiaal'],
  steps:[
    ['Veld in het werkstuk','Ferromagnetisch staal biedt een gunstige weg voor de magnetische flux. Het veld loopt tussen de polen door het staal.'+fotoBlok('juk'),2],
    ['Lekveld','Bij een oppervlaktescheur dwars op het veld wijken veldlijnen uit het materiaal. Deeltjes hopen zich daar op.'+fotoBlok('scheur'),5],
    ['Richting telt','Zet de hoek op nul. Dan loopt het veld langs de scheur en volgt in dit onderwijsmodel geen ophoping. Controle in meerdere richtingen helpt verschillende scheuren vinden.',6,'Veldrichting van boven',{hoek:0}],
    ['Materiaal telt','Aluminium is niet ferromagnetisch en geeft hier geen meetbare ophoping. Bij echte inspecties zijn een geschikte procedure en kennis van het materiaal nodig.',6,'Doorsnede',{materiaal:magnetischMateriaal[1]}]
  ]
},`
Welk getoond materiaal werkt voor deze proef?|Ferromagnetisch staal|Aluminium|Glas|In het ferromagnetische staal ontstaat een sterk veld binnen het werkstuk.
Welke deeltjes verraden de scheur?|Magnetische deeltjes die bij het lekveld ophopen|Gesmolten deeltjes onder de plaat|Ultrasone deeltjes in de meetkop|De deeltjes reageren op het magnetische lekveld boven de fout.
Waar ontstaat het lekveld?|Bij de onderbreking in het staal|In de detector achter de plaat|In een gasmengkamer|Flux wijkt uit omdat de scheur de gunstige route door staal onderbreekt.
Waar is de respons het sterkst?|Veld dwars op de scheur|Veld evenwijdig aan de scheur|Veldhoek heeft geen effect|Een dwarse scheur onderbreekt meer flux.
Waarom kun je in een tweede veldrichting meten?|Om scheuren met een andere oriëntatie aan te tonen|Om de plaat warmer te maken|Om de deeltjes op te lossen|Scheuren die bij de eerste richting weinig lekveld geven, kunnen bij de tweede duidelijk worden.
Welke methode past bij een open scheur in glad aluminium?|Penetrantonderzoek|Magnetisch deeltjesonderzoek|Geen enkele methode|Een penetrant gebruikt capillaire werking en heeft geen ferromagnetisch werkstuk nodig.
Waarom is de getoonde sinus geen indicatiekalibratie?|Scheurvorm, diepte en magnetisering ontbreken|De sinus meet de foutlengte direct|Alle magnetische materialen hebben dezelfde respons|De hoekregel toont alleen een kwalitatieve richtingsafhankelijkheid.
Is een passieve bol ver van het oppervlak met deze proef betrouwbaar aantoonbaar?|Nee, het lekveld aan het oppervlak kan te zwak zijn|Ja, diepte heeft geen invloed|Ja, als de bol van aluminium is|De respons is sterk voor fouten aan of vlak onder een geschikt oppervlak.
`);

const staalgeluid = 5.9; // mm per microseconde, longitudinale golf in voorbeeldstaal
const diepte = 48;
const periodeUT = 7;
const geluidstijd = 20;
export function echoModel(p,t) {
  const d = p.diepte;
  const bovenFout = Math.abs(p.positie-53)<=12 && p.fout==='Met defect';
  const pulstijd = geluidstijd*begrens((t%periodeUT)/5.5);
  const wandtijd = 2*diepte/staalgeluid;
  const fouttijd = 2*d/staalgeluid;
  const afgelegd = pulstijd*staalgeluid;
  return {d,bovenFout,pulstijd,wandtijd,fouttijd,afgelegd};
}
function piek(t,centrum,hoogte) {
  const dx = (t-centrum)/.53;
  return Math.abs(dx)<1?hoogte*(1-Math.abs(dx)):0;
}
function echo(p,s,t,v) {
  const werkstukY=84, schaal=2, x=108+p.positie*4.24;
  const wand=werkstukY+diepte*schaal;
  const foutY=werkstukY+s.d*schaal;
  const pulse = (afgelegd,grens,kleur) => {
    if(!v.flow||afgelegd<=0||afgelegd>2*grens)return '';
    const y = werkstukY+schaal*(grens-Math.abs(grens-afgelegd));
    const richting=afgelegd>grens?-1:1;
    return lijn(`M${x-13} ${y-richting*3}q13 ${richting*6} 26 0`,kleur,3.8);
  };
  const uiteinde = 89+s.pulstijd*23;
  const xGraf = tijd=>89+tijd*23;
  const yGraf = v=>305-v*62;
  const punten=Array.from({length:261},(_,i)=>i/13).filter(us=>us<=s.pulstijd);
  const signaal=punten.map(us=>`${xGraf(us)},${yGraf(piek(us,s.wandtijd,s.bovenFout?.44:.8)+(s.bovenFout?piek(us,s.fouttijd,.91):0))}`).join(' ');
  return werkvloer()+r(89,werkstukY,461,wand-werkstukY,staal,0)+
    (p.fout==='Met defect'?pad(`M282 ${foutY}q26 -4 101 0q-10 5-78 3Z`,'#384a61'):'')+
    r(x-17,52,34,32,'url(#gietwerk)',4)+r(x-14,75,28,8,'#7dc1c1',1)+
    lijn(`M${x} 39V${werkstukY+diepte*schaal}`, '#7794ae',.8)+
    pulse(s.afgelegd,diepte,blauw)+(s.bovenFout&&s.afgelegd>s.d?pulse(s.afgelegd,s.d,rood):'')+
    repeat(5,i=>lijn(`M${xGraf(i*5)} 226V306`,'#bccbd7',1)+text(i*5,xGraf(i*5),326))+
    lijn('M89 224V305H549','#445e71',1.6)+
    `<polyline points="${signaal}" fill="none" stroke="${blauw}" stroke-width="2.6"/>`+
    lijn(`M${uiteinde} 230V305`,'#ab5032',1.5)+text('Looptijd (µs)',556,344,'end')+
    text('Ontvangen echo',89,213,'start')+
    metLabels([['Meetkop',551,40,x,60,'end'],['Achterwand',548,196,483,wand,'end'],
      ...(p.fout==='Met defect'?[['Intern defect',89,192,282,foutY]]:[])]);
}
export const echoModule=les({
  id:'ultrasoon',title:'Ultrasoon onderzoek',summary:'Schuif de meetkop over de plaat. Volg de puls en kijk wanneer een echo binnenkomt.',
  overlays:['Doorsnede en live grafiek'],
  inputs:[choice('fout','Proefstuk',['Met defect','Zonder defect']),range('positie','Positie meetkop','%',53,6,94),
    range('diepte','Diepte foutvlak','mm',23,10,37)],
  model:echoModel,draw:echo,
  metrics:s=>[metric('Verstreken meettijd',s.pulstijd,'µs',2),
    metric('Foutecho ontvangen',s.bovenFout&&s.pulstijd>=s.fouttijd?`${s.fouttijd.toFixed(2).replace('.',',')} µs`:'—'),
    metric('Achterwandecho ontvangen',s.pulstijd>=s.wandtijd?`${s.wandtijd.toFixed(2).replace('.',',')} µs`:'—')],
  stapIds:['ultrasoon-puls','ultrasoon-echo','ultrasoon-achterwand','ultrasoon-grens'],
  steps:[
    ['Puls naar binnen','Een meetkop zendt een korte geluidspuls het staal in. In het model loopt het geluid recht onder de kop. De tijd in het beeld is sterk vertraagd.',1.4],
    ['Echo uit de fout','Een deel van het geluid keert terug bij het foutvlak. De grafiek toont de echo zodra de terugkerende puls de kop bereikt.',2.3],
    ['Echo uit de achterwand','De puls die doorgaat, kaatst terug bij de overgang van de plaat naar lucht. Deze echo kan zwakker zijn als eerder al geluid terugkaatste.',5],
    ['Positie en beperking','Schuif de kop naast de fout. Alleen de achterwand geeft hier een echo. Echte bundels hebben een breedte en de vorm en stand van een fout beïnvloeden de echo.',5,'Doorsnede en live grafiek',{positie:18}]
  ]
},`
Waar zet de meetkop een puls in?|In het proefstuk|In penetrant op de rand|In een detector achter de plaat|De puls loopt als geluid door het staal.
Welke echo komt eerder aan bij een fout boven de achterwand?|De foutecho|De achterwandecho|Beide altijd tegelijk|De fout ligt dichter bij de meetkop, dus de heen-en-terugweg is korter.
Wat gebeurt als de kop naast de getoonde fout staat?|De achterwandecho blijft over|Beide echo’s blijven gelijk|Er is alleen een foutecho|De rechte straal snijdt dan het foutvlak niet.
Waarom hoort een factor twee in de looptijdvergelijking?|De puls gaat heen en terug|Er zijn altijd twee holtes|Er zijn twee meetkoppen nodig|De volledige weglengte is tweemaal de diepte bij loodrechte inval.
Een echo arriveert na 8 µs. Welke diepte past bij c = 5,9 mm/µs?|23,6 mm|47,2 mm|1,36 mm|Vermenigvuldig de tijd met de geluidssnelheid en deel door twee.
Waarom kan de achterwandecho kleiner zijn met een fout in de straal?|Een deel van de energie is eerder teruggekaatst|Een fout maakt staal altijd dunner|De puls reist sneller|De doorgelaten puls bevat minder energie en levert een zwakkere achterwandecho.
Wat ontbreekt voor een realistische amplitudeberekening?|Onder meer bundelbreedte, demping en foutoriëntatie|Alleen de kleur van de plaat|Alleen het aantal grafieklijnen|Het model koppelt tijd aan geometrie. Echohoogten zijn voorbeelden.
Kun je twee echo’s op dezelfde looptijd automatisch als dezelfde fout beschouwen?|Nee, de koppositie en reflectoren bepalen de herkomst|Ja, looptijd identificeert de foutsoort|Ja, als het metaal staal is|De looptijd geeft een afstand binnen het model. Ze identificeert een reflector niet zelfstandig.
`);

const radiofouten=['Gasporie','Dichte insluiting','Intact'];
const radioX = i=>105+i*12;
export function radioModel(p,t) {
  const klok=t%8;
  const velden=Array.from({length:37},(_,i)=>{
    const afwijking = Math.max(0,1-((i-18)/3.3)**2);
    const exponent = 1.6 + (p.fout===radiofouten[0]?-.76:p.fout===radiofouten[1]?.83:0)*Math.sqrt(afwijking);
    return Math.exp(-exponent);
  });
  return {klok, velden, opbouw:begrens((klok-.8)/3.2)};
}
function radiografie(p,s,t,v) {
  const d=p.fout===radiofouten[0], ins=p.fout===radiofouten[1];
  const doorsnede= v.overlay==='Bron, werkstuk en detector';
  const grijs=k=>Math.round(235-225*begrens(k*2.1));
  const detector = repeat(s.velden.length,i=>{
    const waarde = grijs(s.velden[i]*s.opbouw);
    return `<rect x="${radioX(i)}" y="${doorsnede?263:96}" width="12.2" height="${doorsnede?18:153}" fill="rgb(${waarde} ${waarde} ${waarde})"/>`;
  });
  if(!doorsnede) return werkvloer()+r(95,85,464,174,'#273745',5)+detector+
    text('Conventionele filmweergave',320,292)+text('Donkerder betekent hier meer doorgelaten straling',320,318);
  return werkvloer()+r(87,130,467,64,staal,0)+
    (d?c(320,162,15,'#f1f5fb'):ins?pad('M308 150l23 3 2 17 -19 6 -9 -12Z','#3c4254'):'')+
    (v.flow&&s.klok>.4?repeat(15,i=>{
      const eind=105+i*31, waarde=s.velden[Math.min(36,Math.round((eind-105)/12))];
      const y=70+193*begrens((s.klok-.4)*2);
      const plek=hoogte=>`${320+(eind-320)*(hoogte-56)/(263-56)} ${hoogte}`;
      // Tot het werkstuk vol, daarna zo sterk als het staal op die plek doorlaat.
      return lijn(`M320 56L${plek(Math.min(y,130))}`,'#a98037',1.2)+
        (y>130?lijn(`M${plek(130)}L${plek(y)}`,`rgba(151,104,34,${Math.min(1,waarde*2.2)})`,1.5):'');
    }):'')+
    detector+r(292,31,56,25,'url(#gietwerk)',6)+
    metLabels([['Bron',407,38,343,44],['Werkstuk',83,112,106,138],
      ['Detector',91,309,151,275],[d?'Gasporie':ins?'Dichte insluiting':'Intact metaal',563,220,326,160,'end']]);
}
export const radioModule=les({
  id:'radiografisch',title:'Radiografisch onderzoek',summary:'Vergelijk drie virtuele filmbeelden en verklaar donkere en lichte zones.',
  overlays:['Bron, werkstuk en detector','Virtueel filmbeeld'],inputs:[choice('fout','Virtueel proefstuk',radiofouten)],
  model:radioModel,draw:radiografie,
  metrics:s=>[metric('Opname',s.opbouw>=1?'Gereed':'Wordt opgebouwd'),
    metric('Relatieve transmissie midden',s.velden[18],'',2),metric('Relatieve transmissie rand',s.velden[1],'',2)],
  stapIds:['radio-plaat','radio-porie','radio-insluiting','radio-grens'],
  steps:[
    ['Door de plaat','Het materiaal verzwakt de bundel. De detector bereikt op verschillende plekken een andere intensiteit.',3],
    ['Porie','Een holte neemt minder straling weg dan even dik massief staal. Op dit gesimuleerde filmbeeld wordt de plek donkerder.',5,'Virtueel filmbeeld'],
    ['Dichte insluiting','Een sterker absorberende insluiting geeft juist een lichtere plek in deze conventionele filmweergave. Beeldsoftware kan het contrast omkeren.',5,'Virtueel filmbeeld',{fout:radiofouten[1]}],
    ['Grenzen en veiligheid','Een plat beeld projecteert alle diepten op dezelfde detector. Dit is een virtuele opname. In de praktijk vereist ioniserende straling bevoegde professionals en afscherming.',5]
  ]
},`
Waar registreer je de doorgelaten straling?|Bij de detector|In de focuslens|In een bron vóór het werkstuk|De detector ligt achter het werkstuk in de bundel.
Hoe verschijnt een gasporie op het getoonde filmbeeld?|Donkerder|Altijd wit|Als een rode vloeistoflijn|De porie verzwakt minder. Meer doorgelaten straling maakt conventionele film donkerder.
Hoe ziet een homogeen intact proefstuk er in dit model uit?|Vrij gelijkmatig grijs|Iedere millimeter afwisselend zwart en wit|Altijd met een donkere porie|Dezelfde materiaaldikte geeft hier gelijke transmissie.
Waarom verschijnt de sterk absorberende insluiting lichter?|Op die plek bereikt minder straling de detector|De insluiting maakt licht|De detector ligt vóór het proefstuk|Minder doorgelaten straling geeft minder zwarting op conventionele film.
Waarom kan een dunne scheur moeilijk te zien zijn?|De projectierichting kan weinig dikteverschil langs de bundel geven|Dunne scheuren zorgen altijd voor totaal contrast|De detector meet alleen de temperatuur|Voor contrast is het verschil in verzwakking langs de zichtlijn van belang.
Geeft één projectie de diepte van een porie rechtstreeks?|Nee, diepten worden op hetzelfde beeldvlak geprojecteerd|Ja, donkerder is altijd dieper|Ja, de verticale beeldpositie is diepte|Een enkel beeld comprimeert informatie uit de diepte.
Waarom hoef je met echt digitaal beeld geen vast donkerteken te verwachten?|De weergave kan het contrast omkeren|Digitale detectoren meten alleen geluid|Alle echte poriën zijn wit|Controleer de schaal en gekozen beeldconventie vóór interpretatie.
Wat beschrijft de exponentiële regel in dit model?|Relatieve afname van een ideale bundel door materiaal|Exacte instellingen voor een echte opname|De sterkte van een lasnaad|Energieverdeling, strooiing, detectorrespons en meetopstelling zijn hier vereenvoudigd.
`);
