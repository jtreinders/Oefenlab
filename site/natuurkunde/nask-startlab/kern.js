/* kern.js – leerstof, eigenschappen en vragen van Starten met NaSk. Geen DOM. */
export const schud=(a,r=Math.random)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
export const ONDERDELEN=[
  {id:'vak',titel:'Biologie, natuurkunde of scheikunde?',desc:'Kijk wat je precies onderzoekt.',ex:'hoe ontstaat geluid? → natuurkunde'},
  {id:'materiaal',titel:'Voorwerp, stof en materiaal',desc:'Waarvan is iets gemaakt, en waarom?',ex:'raam → van glas → want doorzichtig'},
  {id:'verandering',titel:'Dezelfde stof of een nieuwe stof?',desc:'Smelten is iets anders dan roesten.',ex:'ijs smelt → het blijft water'},
];
/* de route na dit lab; opslag = sleutel waarin het lab zelf de voortgang bewaart */
export const ROUTE=[
  {titel:'Veilig werken',tekst:'Gevaren, glaswerk en de gasbrander',pad:'../veilig-werken/index.html',opslag:'veilig-werken-voortgang'},
  {titel:'Meten',tekst:'Meetinstrumenten aflezen',pad:'../meetinstrumenten/index.html',opslag:'meetinstrumenten-voortgang'},
  {titel:'Onderzoeken',tekst:'Van vraag tot conclusie',pad:'../onderzoeken/index.html',opslag:'onderzoeken-voortgang'},
];

/* ---------- 1. welk vak? ---------- foto = id in de afbeeldingencatalogus */
export const VAKKEN=[['bio','Biologie','levende natuur'],['nat','Natuurkunde','licht, geluid, kracht, warmte en stroom'],['schei','Scheikunde','stoffen en nieuwe stoffen']];
export const vaknaam=id=>VAKKEN.find(v=>v[0]===id)[1];
export const FOTOS=[
  {id:'smartphone',foto:'smartphone-bellen',titel:'Bellen',alt:'Een jongen belt met een smartphone.',vragen:[
    ['bio','Hoe vangt het oor geluid op?','Een oor is een orgaan van een levend mens.'],
    ['nat','Hoe maakt de telefoon geluid?','Geluid hoort bij natuurkunde.'],
    ['schei','Welke nieuwe stoffen ontstaan in de batterij?','Er ontstaan nieuwe stoffen.']]},
  {id:'fiets',foto:'fietsband-oppompen',titel:'Band oppompen',alt:'Iemand pompt een fietsband op.',vragen:[
    ['bio','Waarom gaat je hart sneller kloppen als je pompt?','Je hart is een orgaan van een levend mens.'],
    ['nat','Hoe groot is de druk van de lucht in de band?','Druk hoort bij natuurkunde.'],
    ['schei','Van welke stoffen maak je rubber?','Je maakt een nieuwe stof uit andere stoffen.']]},
  {id:'ketting',foto:'roestende-fietsketting',titel:'Oude ketting',alt:'Een roestige fietsketting.',vragen:[
    ['nat','Hoe groot is de kracht op de ketting?','Krachten horen bij natuurkunde.'],
    ['schei','Hoe ontstaat roest op de ketting?','Roest is een nieuwe stof.']]},
  {id:'lamp',foto:'brandende-lamp-stroomkring',titel:'Lampje',alt:'Een lampje brandt op een batterij.',vragen:[
    ['bio','Hoe reageert je oog op fel licht?','Je oog is een orgaan van een levend mens.'],
    ['nat','Hoe loopt de stroom door de draden?','Elektriciteit hoort bij natuurkunde.'],
    ['schei','Welke stoffen reageren met elkaar in de batterij?','Als stoffen reageren, ontstaan er nieuwe stoffen.']]},
  {id:'plant',foto:'plant-groeit-naar-licht',titel:'Plant bij het raam',alt:'Een plant groeit naar het licht van het raam.',vragen:[
    ['bio','Waarom groeit de plant naar het raam toe?','Groeien doet alleen levende natuur.'],
    ['nat','Hoeveel licht gaat er door het raam?','Licht hoort bij natuurkunde.']]},
  {id:'hond',foto:'hond-ademhaling',titel:'Hijgende hond',alt:'Een hond hijgt met open bek.',vragen:[
    ['bio','Hoe werken de longen van de hond?','Ademen doet alleen levende natuur.'],
    ['nat','Hoe hard klinkt het blaffen van de hond?','Je meet geluid. Dat hoort bij natuurkunde.']]},
  {id:'regenboog',foto:'regenboog-lichtbreking',titel:'Regenboog',alt:'Een regenboog boven een weiland.',vragen:[
    ['bio','Welke dieren leven er in de sloot?','Dieren zijn levende natuur.'],
    ['nat','Hoe ontstaan de kleuren van de regenboog?','De vraag gaat over licht.']]},
  {id:'auto',foto:'auto-uitlaatgas',titel:'Uitlaatgas',alt:'Er komt gas uit de uitlaat van een auto.',vragen:[
    ['bio','Wat doet uitlaatgas met je longen?','Longen zijn organen van een levend mens.'],
    ['nat','Hoe snel rijdt de auto?','Snelheid hoort bij natuurkunde.'],
    ['schei','Welke stoffen ontstaan als benzine verbrandt?','Bij verbranden ontstaan nieuwe stoffen.']]},
  {id:'bel',foto:'bel-rinkelt',titel:'Schoolbel',alt:'Een koperkleurige bel rinkelt.',vragen:[
    ['nat','Hoe ontstaat geluid als de hamer de bel raakt?','Trillingen en geluid horen bij natuurkunde.'],
    ['schei','Waardoor wordt de glimmende bel na jaren dof?','Het metaal reageert met stoffen uit de lucht. Er ontstaat een nieuw laagje.']]},
  {id:'halter',foto:'hefboom-onderarm-halter',titel:'Halter optillen',alt:'Iemand tilt een halter op.',vragen:[
    ['bio','Hoe trekt een spier samen?','Een spier is een deel van een levend lichaam.'],
    ['nat','Hoeveel kracht kost het om de halter op te tillen?','Krachten horen bij natuurkunde.']]},
];
export const MATFOTO={id:'materialen',foto:'materialen-overzicht',titel:'Vier materialen',alt:'Voorwerpen van hout, glas, metaal en kunststof.'};
export const foto=id=>id==='materialen'?MATFOTO:FOTOS.find(f=>f.id===id);

/* ---------- 2. voorwerp, stof en materiaal ---------- */
export const EIGENSCHAPPEN={warmte:'geleidt warmte goed',isoleert:'geleidt warmte slecht',stroom:'geleidt stroom heel goed',geenstroom:'geleidt geen stroom',hitte:'kan tegen de hitte van een kookplaat',buigt:'buigt makkelijk als het dun is',heel:'breekt niet snel',door:'je kunt erdoorheen kijken'};
export const MATERIALEN=[
  {id:'glas',naam:'glas',e:['isoleert','geenstroom','door']},
  {id:'aluminium',naam:'aluminium',e:['warmte','stroom','hitte','buigt','heel']},
  {id:'hout',naam:'hout',e:['isoleert','geenstroom','heel']},
  {id:'koper',naam:'koper',e:['warmte','stroom','hitte','buigt','heel']},
  {id:'kunststof',naam:'kunststof',e:['isoleert','geenstroom','buigt','heel','door']},
  {id:'staal',naam:'staal',e:['warmte','hitte','heel']},
];
export const materiaal=id=>MATERIALEN.find(m=>m.id===id);
export const ONDERDEEL=[
  {id:'bodem',voorwerp:'pan',naam:'de bodem van een pan',nodig:['hitte','warmte']},
  {id:'handvat',voorwerp:'pan',naam:'het handvat van een pan',nodig:['isoleert','heel']},
  {id:'kern',voorwerp:'snoer',naam:'de binnenkant van een snoer',nodig:['stroom','buigt']},
  {id:'mantel',voorwerp:'snoer',naam:'de buitenkant van een snoer',nodig:['geenstroom','buigt']},
  {id:'ruit',voorwerp:'raam',naam:'de ruit van een raam',nodig:['door']},
];
export const deel=id=>ONDERDEEL.find(o=>o.id===id);
export const past=(d,m)=>deel(d).nodig.every(e=>materiaal(m).e.includes(e));
export const passend=d=>MATERIALEN.filter(m=>past(d,m.id)).map(m=>m.naam);
const opsom=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' en '+a.at(-1);
export const som=opsom;
/* wat er misgaat bij een materiaal dat niet past: de eerste eigenschap die ontbreekt */
const MIS={warmte:'De warmte komt niet goed bij je eten.',isoleert:'Het handvat wordt heet. Je brandt je hand.',stroom:'De stroom gaat er niet goed genoeg door.',geenstroom:'De stroom kan bij je hand komen. Dat is gevaarlijk.',hitte:'Het kan niet tegen de hitte.',buigt:'Het snoer buigt niet. Het breekt of blijft stijf.',heel:'Het breekt als de pan valt.',door:'Je kunt niet naar buiten kijken.'};
export const watGaatMis=(d,m)=>{const e=deel(d).nodig.find(x=>!materiaal(m).e.includes(x));return e?MIS[e]:'';};
export const ZINNEN=[
  ['Het raam is van glas.','raam','glas','doorzichtig'],['De lepel is van staal.','lepel','staal','sterk'],['De stoel is van hout.','stoel','hout','stevig'],
  ['De waterleiding is van koper.','waterleiding','koper','goed te buigen'],['De emmer is van kunststof.','emmer','kunststof','licht'],['De fiets is van aluminium.','fiets','aluminium','licht'],
];

/* ---------- 3. veranderingen ---------- */
export const VERANDERINGEN=[
  {id:'smelten',naam:'IJs smelt',nieuw:false,begin:'vast water (ijs)',eind:'vloeibaar water',waarom:'IJs en water zijn dezelfde stof. Alleen de vorm is anders: vast of vloeibaar.'},
  {id:'bevriezen',naam:'Water bevriest',nieuw:false,begin:'vloeibaar water',eind:'vast water (ijs)',waarom:'Het water wordt vast. De deeltjes blijven waterdeeltjes.'},
  {id:'verdampen',naam:'Water verdampt',nieuw:false,begin:'vloeibaar water',eind:'waterdamp (onzichtbaar)',waarom:'Waterdamp is ook water, maar dan als gas. Je ziet het niet meer, maar het is er nog.'},
  {id:'breken',naam:'Een plank breekt',nieuw:false,begin:'één plank',eind:'twee stukken hout',waarom:'Alleen de vorm verandert. Het blijft hout.'},
  {id:'oplossen',naam:'Suiker lost op in water',nieuw:false,begin:'suiker en water',eind:'suikerwater',waarom:'De suikerdeeltjes verspreiden zich tussen de waterdeeltjes. Je proeft de suiker nog.'},
  {id:'verbranden',naam:'Hout verbrandt',nieuw:true,begin:'hout en zuurstof',eind:'as, koolstofdioxide en waterdamp',waarom:'Het hout is weg. Er zijn andere stoffen ontstaan, zoals as en koolstofdioxide.'},
  {id:'roesten',naam:'Een spijker roest',nieuw:true,begin:'ijzer, zuurstof en water',eind:'roest',waarom:'IJzer, zuurstof en water vormen samen een nieuwe stof: roest.'},
  {id:'bruisen',naam:'Een bruistablet bruist',nieuw:true,begin:'bruistablet en water',eind:'onder andere koolstofdioxide',waarom:'In de belletjes zit koolstofdioxide. Dat gas was er eerst nog niet.'},
];
export const verandering=id=>VERANDERINGEN.find(v=>v.id===id);
export const JA_NEE=[['zelfde','Het blijft dezelfde stof'],['nieuw','Er ontstaan nieuwe stoffen']];

/* ---------- vragen ---------- zelfde vorm als in de andere labs: het goede antwoord heeft v=0 */
const keuze=(titel,opties,hint,waarom,tip,r,vast=false)=>{const o=opties.map((t,v)=>({v,t}));return {soort:'keuze',titel,goed:0,opties:vast?o:schud(o,r),hint,waarom,tip};};
/* opties in vaste volgorde, met goed = positie */
const rij=(titel,opties,goed,hint,waarom,tip)=>({soort:'keuze',titel,goed,opties:opties.map((t,v)=>({v,t})),hint,waarom,tip});
const SOORTVRAAG={bio:'Iets dat leeft',nat:'Licht, geluid, kracht, warmte of stroom',schei:'Het ontstaan van stoffen'};
export function vragenVoor(ond,r=Math.random){
  if(ond==='mix')return ONDERDELEN.flatMap(o=>vragenVoor(o.id,r));
  if(ond==='vak')return [
    ...FOTOS.map(f=>{const [v,vraag,w]=schud(f.vragen,r)[0],i=VAKKEN.findIndex(x=>x[0]===v);
      return {id:'f-'+f.id,soort:'f-'+f.id,ond,label:'vak',tag:'welk vak?',vraag:'Je onderzoekt:',groot:vraag,beeld:{k:'foto',id:f.id},kort:vaknaam(v),stappen:[
        rij('Waar gaat deze vraag over?',VAKKEN.map(x=>SOORTVRAAG[x[0]]),i,'Kijk naar de vraag, niet naar de hele foto.',w,'Lees de vraag nog een keer.'),
        rij('Welk vak past hierbij?',VAKKEN.map(x=>x[1]),i,'Biologie gaat over levende natuur. Scheikunde gaat over nieuwe stoffen.',`${vaknaam(v)} gaat over ${VAKKEN[i][2]}.`,'Gebruik je antwoord van stap 1.')]};}),
    ...FOTOS.filter(f=>f.vragen.length===3).map(f=>{const [v]=schud(f.vragen,r)[0],goed=f.vragen.find(x=>x[0]===v);
      return {id:'k-'+f.id,soort:'k-'+f.id,ond,label:'vraag',tag:'kies de vraag',vraag:'Bekijk de foto.',groot:`Welke vraag hoort bij ${vaknaam(v).toLowerCase()}?`,beeld:{k:'foto',id:f.id},kort:`${vaknaam(v)}: ${goed[1]}`,stappen:[
        keuze('Kies de vraag',[goed[1],...f.vragen.filter(x=>x[0]!==v).map(x=>x[1])],`${vaknaam(v)} gaat over ${VAKKEN.find(x=>x[0]===v)[2]}.`,goed[2],'Die vraag past bij een ander vak.',r)]};}),
  ];
  if(ond==='materiaal')return [
    ...ZINNEN.map(([z,v,m,e],i)=>({id:'z-'+i,soort:'z-'+i,ond,label:'zin',tag:'voorwerp of materiaal',vraag:'Lees de zin.',groot:`“${z}”`,beeld:{k:'foto',id:'materialen'},kort:`Voorwerp: ${v}. Materiaal: ${m}.`,stappen:[
      keuze('Wat is het voorwerp?',[v,m,e],'Een voorwerp is een ding. Je kunt het pakken of aanwijzen.',`Een ${v} is een ding.`,'Dat is geen ding.',r),
      keuze('Wat is het materiaal?',[m,v,e],'Een materiaal is de stof waarvan je iets maakt.',`Het voorwerp is gemaakt van ${m}.`,'Let op het woordje “van”.',r)]})),
    ...ONDERDEEL.map(d=>{const goed=schud(passend(d.id),r)[0],mis=schud(MATERIALEN.filter(m=>!past(d.id,m.id)),r).slice(0,2),e=d.nodig[0],fout=schud(Object.keys(EIGENSCHAPPEN).filter(x=>!d.nodig.includes(x)),r).slice(0,2);
      return {id:'d-'+d.id,soort:'d-'+d.id,ond,label:'kies',tag:'kies een materiaal',vraag:'Je maakt:',groot:d.naam,beeld:{k:'product',d:d.id},na:{k:'product',d:d.id,m:MATERIALEN.find(m=>m.naam===goed).id},kort:`${goed}: ${d.nodig.map(x=>EIGENSCHAPPEN[x]).join(' en ')}`,stappen:[
        keuze('Wat moet het materiaal kunnen?',[EIGENSCHAPPEN[e],...fout.map(x=>EIGENSCHAPPEN[x])].map(t=>t[0].toUpperCase()+t.slice(1)),'Bedenk waar dit onderdeel voor dient.',`Voor ${d.naam} is dit nodig: ${EIGENSCHAPPEN[e]}.`,'Dat is hier niet het belangrijkst.',r),
        keuze('Welk materiaal past?',[goed,...mis.map(m=>m.naam)],`Zoek een materiaal dat dit heeft: ${d.nodig.map(x=>EIGENSCHAPPEN[x]).join(' en ')}.`,`Dit past hier: ${opsom(passend(d.id))}.`,'Dat materiaal past hier niet.',r)]};}),
    {id:'w-twee',soort:'w-twee',ond,label:'kies',tag:'denkvraag',vraag:'Een pan heeft een bodem van staal en een handvat van kunststof.',groot:'Waarom is niet de hele pan van staal?',beeld:{k:'product',d:'handvat',m:'kunststof'},kort:'Elk onderdeel heeft een eigen taak',stappen:[
      keuze('Kies de beste reden',['Een stalen handvat wordt te heet','Staal breekt te snel','Een voorwerp mag niet uit één materiaal bestaan'],'Waar houd je de pan vast?','Staal geleidt warmte goed. Dat is fijn voor de bodem, maar niet voor je hand.','Dat klopt niet.',r)]},
  ];
  if(ond==='verandering')return [
    ...VERANDERINGEN.map(v=>({id:'v-'+v.id,soort:'v-'+v.id,ond,label:v.nieuw?'nieuw':'zelfde',tag:'zelfde of nieuw?',vraag:'Bekijk het begin.',groot:v.naam,beeld:{k:'verandering',id:v.id,p:0},na:{k:'verandering',id:v.id,p:1},kort:v.nieuw?`${v.naam}: er ontstaan nieuwe stoffen`:`${v.naam}: het blijft dezelfde stof`,stappen:[
      rij('Wat gebeurt er met de stof?',JA_NEE.map(x=>x[1]),+v.nieuw,'Is de stof van het begin er nog? Dan is het dezelfde stof.',v.waarom,v.nieuw?'De stof van het begin is aan het eind (deels) weg.':'De stof van het begin is er nog.'),
      rij('Hoe noem je zo’n verandering?',['Natuurkundig','Scheikundig'],+v.nieuw,'Scheikundig: er ontstaan nieuwe stoffen.',v.nieuw?'Er ontstaan nieuwe stoffen. Dat is een scheikundige verandering.':'De stof blijft hetzelfde. Dat is een natuurkundige verandering.','Gebruik je antwoord van stap 1.')]})),
    {id:'w-wolk',soort:'w-wolk',ond,label:'denk',tag:'denkvraag',vraag:'Boven een pan kokend water zie je een witte wolk.',groot:'Wat zie je?',beeld:{k:'verandering',id:'verdampen',p:.6},kort:'De witte wolk is vloeibaar water: heel kleine druppels',stappen:[
      keuze('Kies het goede antwoord',['Heel kleine druppels vloeibaar water','Waterdamp, want dat is wit','Een nieuwe stof: rook'],'Waterdamp is een gas. Kun je dat gas zien?','Waterdamp is onzichtbaar. In de koudere lucht wordt het weer vloeibaar: je ziet kleine druppels.','Denk aan wat je wel en niet kunt zien.',r)]},
    {id:'w-kleur',soort:'w-kleur',ond,label:'denk',tag:'denkvraag',vraag:'Je verft een witte muur blauw.',groot:'Is er een nieuwe stof ontstaan, omdat de kleur anders is?',beeld:{k:'woorden'},kort:'Een andere kleur is nog geen bewijs voor een nieuwe stof',stappen:[
      keuze('Kies het goede antwoord',['Nee, de verf zit er als laagje overheen','Ja, een andere kleur is altijd een nieuwe stof','Ja, de muur is nu van verf'],'Wat zit er onder de verf?','De muur is nog hetzelfde. Alleen een andere kleur bewijst dus niets.','Let op het woord “altijd”. En denk aan wat eronder zit.',r)]},
  ];
  return [];
}
export const ROUND_LEN=6,MASTER=5;
export function maakRonde(ond,r=Math.random){
  if(ond==='mix')return schud(ONDERDELEN.flatMap(o=>schud(vragenVoor(o.id,r),r).slice(0,2)),r);
  const alle=schud(vragenVoor(ond,r),r),uit=[],soort=new Set(),label={};
  for(const max of [3,6])for(const q of alle){if(uit.length>=ROUND_LEN)break;if(soort.has(q.soort)||(label[q.label]||0)>=max)continue;uit.push(q);soort.add(q.soort);label[q.label]=(label[q.label]||0)+1;}
  return schud(uit,r);
}
export const klopt=(s,a)=>a===s.goed;

/* ---------- Uitleg ---------- */
export const UITLEG={
  vak:[
    {id:'vak-nask',h:'Wat is NaSk?',p:'NaSk is <b>natuurkunde</b> en <b>scheikunde</b> samen. Je onderzoekt hoe dingen werken en waarvan ze gemaakt zijn.',b:{k:'vakken'}},
    {id:'vak-natuurkunde',h:'Natuurkunde',p:'Natuurkunde gaat over <b>licht, geluid, kracht, warmte en stroom</b>. Hoe loopt de stroom door dit lampje?',b:{k:'foto',id:'lamp'}},
    {id:'vak-scheikunde',h:'Scheikunde',p:'Scheikunde gaat over <b>stoffen</b>. Vooral over <b>nieuwe stoffen</b> die ontstaan. Hoe komt er roest op deze ketting?',b:{k:'foto',id:'ketting'}},
    {id:'vak-biologie',h:'Biologie',p:'Biologie gaat over <b>levende natuur</b>: mensen, dieren en planten. Dat is een ander vak. Waarom groeit de plant naar het raam?',b:{k:'foto',id:'plant'}},
    {id:'vak-drie-vakken',h:'Eén foto, drie vakken',p:'Bij één foto kun je vragen stellen voor elk vak. Kijk dus naar <b>de vraag</b>. Hoe werkt het oor? Biologie. Hoe maakt de telefoon geluid? Natuurkunde. Wat gebeurt er met de stoffen in de batterij? Scheikunde.',b:{k:'foto',id:'smartphone'}},
  ],
  materiaal:[
    {id:'materiaal-voorwerp',h:'Voorwerp en materiaal',p:'Een <b>voorwerp</b> is een ding, zoals een fles. Een <b>materiaal</b> is de stof waarvan je het maakt, zoals glas.',b:{k:'foto',id:'materialen'}},
    {id:'materiaal-eigenschap',h:'Een materiaal kan iets',p:'Elk materiaal heeft <b>eigenschappen</b>. Door glas kun je heen kijken. Daarom maak je er ruiten van.',b:{k:'product',d:'ruit',m:'glas'}},
    {id:'materiaal-kies',h:'Kies wat past',p:'De bodem van een pan moet warmte goed geleiden. <b>Staal</b> doet dat en kan tegen hitte.',b:{k:'product',d:'bodem',m:'staal'}},
    {id:'materiaal-meer-materialen',h:'Eén voorwerp, meer materialen',p:'Het handvat moet warmte juist <b>slecht</b> geleiden. Anders brand je je hand. Daarom is het van kunststof of hout.',b:{k:'product',d:'handvat',m:'hout'}},
  ],
  verandering:[
    {id:'verandering-zelfde-stof',h:'Het blijft dezelfde stof',p:'IJs smelt. Het wordt vloeibaar, maar het is nog steeds <b>water</b>.',b:{k:'verandering',id:'smelten',p:.55}},
    {id:'verandering-deeltjes',h:'Kijk naar de deeltjes',p:'In de cirkel zie je een <b>model</b>. De deeltjes zitten anders, maar het zijn <b>dezelfde</b> deeltjes. Dit heet een <b>natuurkundige verandering</b>.',b:{k:'verandering',id:'smelten',p:1}},
    {id:'verandering-nieuwe-stof',h:'Er ontstaan nieuwe stoffen',p:'Een spijker roest. Roest is <b>geen ijzer</b> meer. Het is een nieuwe stof. Dit heet een <b>scheikundige verandering</b>.',b:{k:'verandering',id:'roesten',p:1}},
    {id:'verandering-verdwenen',h:'Verdwenen?',p:'Water verdampt. Je ziet het niet meer, maar het is <b>niet weg</b>. Het zit als onzichtbare waterdamp in de lucht.',b:{k:'verandering',id:'verdampen',p:1}},
    {id:'verandering-beslis',h:'Zo beslis je',p:'Stel jezelf één vraag: <b>is de stof van het begin er nog?</b> Ja: natuurkundig. Nee: scheikundig.',b:{k:'woorden'}},
  ],
};
