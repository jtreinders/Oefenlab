import {les, choice as k, range as s, metric as m} from '../productietechniek/les.js';
import * as model from './model.js';
import * as beeld from './beeld.js';
import {verbindingModule} from './verbinden.js';
import {warmteModule} from './warmtebehandeling.js';
import {straalmodule,snijbrander,plasma} from './straalsnijden.js';
import {vragen} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';

const definitie = [
  {id:'spuitgieten',title:'Spuitgieten',summary:'Volg granulaat door de verwarmde cilinder tot een uitgeworpen product.',
    inputs:[k('materiaal','Kunststof',['PP','ABS','PA']),s('matrijs','Matrijstemperatuur','°C',45,20,110),s('smelt','Smelttemperatuur','°C',220,170,300),
      s('druk','Vereenvoudigde inspuitdruk','rel. eenheden',78,25,100),s('koel','Koeltijd','s',16,4,36),k('ontluchting','Ontluchting',['Vrij','Beperkt'])],
    model:model.spuitgieten,draw:beeld.spuit,
    metrics:r=>[m('Fase',model.cyclus[r.index]),m('Vulling',100*r.vulling,'%'),m('Krimpindicatie',r.krimp,'%'),m('Foutsignalen',r.fouten)],
    stapIds:['spuit-plastificeren','spuit-inspuiten','spuit-nadruk','spuit-afkoelen','spuit-openen','spuit-uitwerpen'],
    steps:[['Plastificeren','Granulaat valt uit de trechter. De transportschroef draait en brengt de kunststof naar voren. Verwarming en afschuiving maken het materiaal vloeibaar.',2],
      ['Inspuiten','De schroef beweegt axiaal naar voren en drukt smelt door de spuitmond in de gesloten matrijs.',4],
      ['Nadruk','De machine houdt druk aan zolang de aanspuiting nog open is. Zo kan extra materiaal een deel van de krimp compenseren.',6],
      ['Afkoelen','Het koelmiddel voert warmte af. Verschillende polymeren krimpen verschillend bij afkoelen.',9],
      ['Openen','De matrijs opent nadat het product voldoende vormvast is. Te vroeg openen kan vervorming geven.',11.7],
      ['Uitwerpen','Pennen duwen het afgekoelde product uit de geopende matrijs. Denk aan doppen, behuizingen en tandwielen.',13.1]]},
  {id:'extrusie',title:'Extrusie',summary:'Maak een doorlopend profiel met een schroefextruder of metaalpers.',
    inputs:[k('methode','Proces',['Kunststofextrusie','Metaalextrusie']),k('profiel','Profiel',model.profielen),s('debiet','Volumedebiet','cm³/s',12,3,28)],
    model:model.extrusie,draw:beeld.extrusie,metrics:r=>[m('Profieloppervlak',r.afmeting,'mm²'),m('Uitloopsnelheid',r.snelheid,'mm/s')],
    stapIds:['extrusie-kunststof','extrusie-metaal','extrusie-profiel'],
    steps:[['Kunststof','De schroef transporteert thermoplast. Verwarming en wrijving maken de kunststof vervormbaar.',3],
      ['Metaal','Een stempel perst een billet door de matrijs. De pers levert mechanisch vermogen voor de plastische vervorming.',4,null,{methode:'Metaalextrusie'}],
      ['Profiel','De matrijs geeft het profiel zijn doorsnede. Een buis heeft een holte. Een profiel uit extrusie heeft een grotendeels constante doorsnede in de lengte.',7,null,{profiel:'Buis'}]]},
  {id:'metaalgieten',title:'Metaalgieten',summary:'Vergelijk gietvormen en koppel de doorsnede aan het temperatuurverloop.',
    overlays:['Doorsnede','Afkoeling'],inputs:[k('methode','Proces',model.gietmethoden),k('materiaal','Legering',['Aluminium','Brons','Zink']),
      s('oververhitting','Boven liquidus','°C',65,20,150),k('ontluchting','Ontluchting',['Vrij','Beperkt']),k('voeding','Opkomer',['Aanwezig','Afwezig'])],
    model:model.gieten,draw:beeld.gieten,metrics:r=>[m('Vulling',r.vulling*100,'%'),m('Modeltemperatuur',r.temperatuur,'°C'),m('Vaste fractie',r.vast*100,'%'),m('Krimpindicatie',r.krimp,'%'),m('Gasbel',r.lucht?'Zichtbaar':'Geen indicatie')],
    stapIds:['giet-vullen','giet-wasmodel','giet-stollen','giet-krimp'],
    steps:[['Vullen','Gesmolten metaal stroomt door de kanalen van een zand- of keramische vorm. Bij drukgieten stuwt een plunjer het metaal in een metalen matrijs.',2],
      ['Wasmodel','Bij verlorenwasgieten ontstaat een keramische schaal rond een wasmodel. De was wordt vooraf verwijderd.',2,null,{methode:'Verlorenwasgieten'}],
      ['Stollen','De vorm voert warmte af. Onder de liquidus begint deze legering te stollen. De grafiek gebruikt één gemiddelde temperatuur.',6,'Afkoeling'],
      ['Krimp','Een opkomer kan vloeibaar metaal bijleveren. Ontluchting helpt gas uit de holte weg te voeren. Pomphuizen en beelden zijn voorbeelden van gietstukken.',9]]},
  {id:'smeden',title:'Smeden',summary:'Vervorm een verwarmd werkstuk en volg de materiaalstroming.',
    inputs:[k('methode','Matrijs',['Open matrijs','Gesloten matrijs']),s('temperatuur','Modeltemperatuur','°C',960,650,1200),
      s('vervorming','Vervorming','rel. eenheden',43,10,85)],
    model:model.smeden,draw:beeld.smeden,metrics:r=>[m('Hoogte in doorsnede',r.hoogte,'mm'),m('Breedte bij gelijke diepte',r.breedte,'mm'),m('Relatieve vervormingsweerstand',r.vloei,'',2)],
    stapIds:['smeed-open','smeed-gesloten','smeed-temperatuur'],
    steps:[['Open matrijs','De pers drukt het werkstuk tussen gereedschappen. De hoogte neemt af en materiaal vloeit zijwaarts.',3],
      ['Gesloten matrijs','De holte stuurt de materiaalstroom naar de productvorm. Bij sommige gereedschappen loopt overtollig metaal in een braam.',4,null,{methode:'Gesloten matrijs'}],
      ['Temperatuur','Bij veel metalen verlaagt verwarmen de vloeispanning. De pers levert arbeid om het materiaal blijvend te vervormen. Krukassen zijn een toepassing.',6]]},
  {id:'walsen',title:'Walsen',summary:'Verander de rolopening en bereken uitlooplengte bij volumebehoud.',
    inputs:[k('proces','Proces',['Warmwalsen','Koudwalsen']),k('vorm','Vorm',['Plaat','Profiel']),s('invoer','Invoerdikte','mm',20,16,30),
      s('spleet','Rolopening','mm',12,5,16)],
    model:model.walsen,draw:beeld.walsen,metrics:r=>[m('Reductie',r.reductie,'%'),m('Uitlooplengte',r.lengte,'mm'),m('Behoud van volume',r.volume / 1000,'cm³'),
      m('Structuureffect',r.warm?'Rekristallisatie mogelijk':'Verlengde korrels en versteviging mogelijk')],
    stapIds:['wals-invoer','wals-lengte','wals-structuur'],
    steps:[['Invoer','Twee rollen grijpen de plaat door wrijving en draaien tegengesteld. Hun aandrijving levert het vervormingswerk.',2],
      ['Dikte en lengte','Bij gelijke breedte betekent minder dikte meer lengte. Bij profielwalsen vormt de groef in de rol geleidelijk de doorsnede.',4,null,{vorm:'Profiel'}],
      ['Materiaalstructuur','Bij koudwalsen kunnen korrels verlengen en kan het metaal verstevigen. Bij warmwalsen kan rekristallisatie optreden. Denk aan plaat, band of rails.',6,null,{proces:'Koudwalsen'}]]},
  {id:'plaatbewerking',title:'Plaatbewerking',summary:'Vorm of scheid plaat en wissel tussen doorsnede en bovenaanzicht.',
    overlays:['Doorsnede','Bovenaanzicht'],inputs:[k('methode','Proces',model.plaatmethoden),k('materiaal','Materiaal',['Staal','Aluminiumlegering']),
      s('dikte','Plaatdikte','mm',2,1,6),s('radius','Binnenradius','mm',3,1,15),s('hoek','Buighoek','°',90,20,135)],
    model:model.plaat,draw:beeld.plaat,metrics:r=>[m('Hoek op dit moment',r.vormt?r.hoek:'—','°'),m('Terugvering (model)',r.vormt?r.terug:'—','°'),m('Grenzingsradius (model)',r.vormt?r.min:'—','mm'),
      m('Scheursignaal',r.vormt?(r.risico?'Binnenradius te klein':'Geen signaal'):'—')],
    stapIds:['plaat-buigen','plaat-terugvering','plaat-dieptrekken','plaat-ponsen'],
    steps:[['Buigen en kanten','De stempel duwt plaat in de matrijs. De buitenvezels rekken, de binnenvezels worden korter. Een te krappe radius vergroot de kans op scheuren.',3],
      ['Terugvering','Na loslaten veert het elastische deel van de vervorming terug. De blijvende hoek hangt af van materiaal en geometrie.',7],
      ['Dieptrekken','Een stempel trekt plaat in een matrijs. Bij een beker moet materiaal uit de rand kunnen instromen.',4,null,{methode:'Dieptrekken'}],
      ['Ponsen en knippen','De pers levert kracht om plaat af te schuiven. Ponsen geeft een gat, knippen scheidt plaat langs een lijn. Denk aan kasten, beugels en bekers.',4,'Bovenaanzicht',{methode:'Ponsen'}]]},
  {id:'fdm',title:'3D-printen met FDM',summary:'Volg de printkop en onderzoek laagdikte, infill, oriëntatie en steunen.',
    overlays:['Doorsnede','Infill'],inputs:[s('laag','Laagdikte','mm',.2,.08,.36,.02),s('infill','Infill','%',25,0,100,5),
      k('orientatie','Oriëntatie',['Liggend','Staand']),s('snelheid','Printsnelheid','mm/s',50,15,120,5),s('nozzle','Nozzle','mm',.4,.4,.8,.1),k('steun','Steunen',['Aan','Uit'])],
    model:model.fdm,draw:beeld.fdm,metrics:r=>[m('Voltooide lagen',`${r.boven} / ${r.lagen}`),m('Modelprinttijd',r.seconden/60,'min'),m('Materiaalvolume',r.volume/1000,'cm³'),
      m('Treksterkte-index (voorbeeld)',r.index,'/ 100'),m('Belastingsrichting',r.staand?'Meer belasting dwars op lagen in dit voorbeeld':'Meer belasting in het laagvlak in dit voorbeeld')],
    stapIds:['fdm-spoor','fdm-raster','fdm-orientatie'],
    steps:[['Van filament naar spoor','De extruder voert thermoplast aan. Het hotend smelt het filament. De nozzle legt een spoor op het bed of de vorige laag.',3],
      ['Laag en raster','De laagdikte bepaalt hoeveel lagen nodig zijn. Infill is het raster binnen de buitenwand. Een dichter raster vraagt materiaal en tijd.',6,'Infill'],
      ['Oriëntatie en steunen','Een overhang kan steunen vragen. Trek langs de lange as. Dwars op de lagen nemen we als voorbeeld 60% van de sterkte in het laagvlak. De wand telt voor 40 punten, de invulling voor maximaal 60. Dit zijn fictieve verhoudingen. Verwarming en motoren gebruiken elektrische energie.',7,null,{orientatie:'Staand'}]]},
  {id:'sla-sls',title:'3D-printen met SLA en SLS',summary:'Vergelijk filament, lichtuithardende hars en een selectief verwarmd poederbed.',
    inputs:[k('proces','Proces',['FDM','SLA','SLS'],'SLA')],model:model.laagproces,draw:beeld.laagproces,
    metrics:r=>[m('Materiaal',r.materiaal),m('Nauwkeurigheid (relatief)',r.nauw),m('Oppervlak',r.kwaliteit),m('Ondersteuning',r.steun),m('Toepassing',r.gebruik)],
    stapIds:['print-filament','print-hars','print-poeder','print-kiezen'],
    steps:[['Filament','FDM legt een baan gesmolten thermoplast neer. De laagstructuur is vaak zichtbaar.',4,null,{proces:'FDM'}],
      ['Fotopolymerisatie','Bij SLA hardt licht de vloeibare hars selectief uit. Het platform verplaatst na elke laag.',4,null,{proces:'SLA'}],
      ['Selectieve sintering','Een laser verwarmt geselecteerde zones in een poederlaag. Het omliggende poeder ondersteunt het deel. De rol brengt nieuw poeder aan.',4,null,{proces:'SLS'}],
      ['Kiezen','Hars kan fijne details geven. Poederprocessen zijn bruikbaar voor functionele series. De relatieve vergelijking hangt in de praktijk af van machine en nabewerking.',7]]},
  {id:'productiemethode',title:'Productiemethode kiezen',summary:'Stel producteisen in en vergelijk geschikte methoden op één prioriteit.',
    inputs:[k('materiaal','Materiaal',['Kunststof','Metaal','Hars']), k('vorm','Productvorm',['Complex','Massief','Prismatisch','Lang profiel','Plaat']),
      s('aantal','Aantal producten','stuks',100,1,5000),k('nauw','Nauwkeurigheid',model.eisen),k('glad','Oppervlakte-eis',model.eisen),
      k('prioriteit','Rangschik op',['Kosten','Productietijd','Materiaalverlies']),k('eigen','Jouw keuze',model.methodes.map(m=>m.naam),'FDM'),s('stijfheid','Gewicht stijfheid (rest voor laag gewicht)','',3,0,5)],
    model:model.keuze,draw:beeld.keuze,speed:()=>0,metrics:(r,p)=>{
      const beste=r.find(m=>m.geldig);
      const gekozen=r.find(m=>m.gekozen);
      return [...model.matrix(p).map(x=>m(x.naam+' (materiaalkeuze)',x.score,'/ 25',0)),m('Jouw keuze',gekozen.naam),m('Voldoet aan de eisen',gekozen.geldig?'Ja':'Nee'),
        m('Voorbereiding',gekozen.setup,'€',2),m('Kosten per stuk',gekozen.stuk,'€',2),m('Seriekosten',gekozen.kosten,'€',2),
        m('Productietijd',gekozen.productietijd,'min'),m('Materiaalverlies',gekozen.verlies,'%'),
        m('Beste binnen de gekozen prioriteit',beste?.naam??'Geen methode voldoet')];
    },
    stapIds:['methode-filteren','methode-kosten','methode-afwegen'],
    steps:[['Filteren','Materiaal, vorm, maat en oppervlak bepalen welke methoden in aanmerking komen. Een doorlopend profiel past bij extrusie.',0],
      ['Kosten berekenen','De seriekosten zijn de vaste voorbereiding plus aantal × stukprijs. Bij een grotere serie tellen de vaste kosten per product minder zwaar mee.',0,null,{aantal:2000}],
      ['Afwegen','Verdeel vijf punten over stijfheid en lichtheid. Vermenigvuldig de gewichten met de fictieve scores voor metaal (5, 1), kunststof (2, 5) en hars (3, 2). Kies het materiaal daarna zelf en controleer de maakbaarheid. Een andere prioriteit kan een andere eerste keuze geven. De waarden zijn fictieve onderwijswaarden. Praktijkkosten hangen ook af van uitval, nabewerking en machinebezetting.',0,null,{prioriteit:'Materiaalverlies'}]]}
];

export const modules=definitie.map(item=>les(item,vragen[item.id]));
// Proeven uit sessie 22: straalsnijden en verbinden staan vóór FDM.
modules.splice(modules.findIndex(module=>module.id==='fdm'),0,straalmodule,snijbrander,plasma,verbindingModule,warmteModule);
// Oefenen op het model (zie ../oefenen/LEESMIJ.md).
modules.forEach(module=>{module.oefenen=oefenvragen[module.id]??module.oefenen;});

const onderzoek = {
  "fdm": {
    vraag: "Wat doet het percentage invulling met de hoeveelheid printmateriaal?",
    invoer: "infill", uitvoer: "Materiaalvolume", punten: [0, 20, 40, 60, 80],
    constant: "Print hetzelfde liggende onderdeel met dezelfde laagdikte, buitenwand en nozzle.",
    tijd: 6, weergave: "Infill"
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
