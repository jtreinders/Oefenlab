import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import * as model from './model.js';
import * as beeld from './beeld.js';
import {vermoeiingModule} from './vermoeiing.js';
import {conditieModule} from './conditie.js';
import {actuatorModule} from './actuator.js';
import {oefenvragen} from './oefenvragen.js';

const hoek = t => model.radialen((t % 8) * 45);
const hoeken = functie => Array.from({length:73},(_,i)=>[i*5,functie(model.radialen(i*5))]);
const toerental = (std,min,max) => r('rpm','Ingaand toerental','omw/min',std,min,max,50);
const grafieken = ['Doorsnede','Grafiek'];
function praktijkfoto({file, width, height, alt, caption, author, source, license, licenseUrl}) {
  return `<span class="mechanisme-foto">
    <img src="beelden/${file}" width="${width}" height="${height}" alt="${alt}" decoding="async">
    <span>${caption}<br><small><a href="${source}">${author}</a> ·
      <a href="${licenseUrl}">${license}</a> · verkleind.</small></span>
  </span>`;
}

const modules = [
  les({
    id:'lager',title:'Kogellager en smering',
    summary:'Volg de kogels tussen de ringen. Zoek in het trillingssignaal naar een put in de buitenring.',
    overlays:grafieken,speed:()=>0.035,
    inputs:[toerental(900,300,1500),r('kracht','Radiale kracht','N',1200,400,2400,100),
      r('olie','Viscositeit bij bedrijf','mm²/s',32,8,80,2),k('loopbaan','Loopbaan',['Onbeschadigd','Put in de buitenring'])],
    model:(p,t)=>{
      const venster=0.25,tijd=t%venster,start=t-tijd;
      return {...model.lager(t,p),tijd,venster,
        reeks:Array.from({length:241},(_,i)=>[i*venster/240,model.lager(start+i*venster/240,p).signaal])};
    },
    metrics:s=>[m('Relatieve smeerfilm',s.film,'',2),m('Relatief trillingssignaal',s.signaal,'',2),m('Kogelpassage buitenring',s.passageHz,'Hz')],
    draw:beeld.lagerBeeld,
    stapIds:['lager-ringen','lager-smeerfilm','lager-put'],
    steps:[
      ['As en ringen','De binnenring draait mee met de as. De buitenring zit in de behuizing. De kooi houdt ruimte tussen de kogels. ' + praktijkfoto({
          "file": "open-kogellager.webp",
          "width": 900,
          "height": 879,
          "alt": "Open stalen kogellager. Tussen de binnenring en buitenring zijn de kogels te zien.",
          "caption": "De buitenring en de binnenring omsluiten de rij stalen kogels. De kooi houdt ze uit elkaar.",
          "author": "Solaris2006",
          "source": "https://commons.wikimedia.org/wiki/File:Ball_bearing.jpg",
          "license": "CC BY-SA 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }),0],
      ['Smeerfilm','De olie vormt een dunne film tussen kogel en loopbaan. Onderzoek hoe de film verandert bij hogere viscositeit.',0.06],
      ['Put in de loopbaan','Elke kogel die de put passeert, geeft een korte impuls. Meet de tijd tussen twee pieken en vergelijk met de passagefrequentie.',0.12,'Grafiek',{loopbaan:'Put in de buitenring'}],
    ]
  },`
Welke ring draait mee met de as?|Binnenring|Buitenring|Beide ringen|De buitenring zit vast in de behuizing.
Wat houdt de kogels gelijkmatig uit elkaar?|De kooi|De as|De sensorkabel|De kooi geleidt de kogels rond de as.
Welke olie geeft hier de dikkere film?|Olie met hogere viscositeit|Olie met lagere viscositeit|De viscositeit maakt niets uit|De hogere viscositeit verhoogt de relatieve filmdikte in het model.
Wat wijst hier op een put in de buitenring?|Een reeks smalle pieken|Een vlak signaal|Een lager gemeten toerental zonder pieken|De kogels raken op vaste tussenpozen dezelfde plek.
Wat gebeurt er met de passagefrequentie als het toerental verdubbelt?|Ze verdubbelt|Ze halveert|Ze blijft gelijk|De kooi draait evenredig sneller.
Wat helpt om een defect te onderscheiden van een hogere achtergrondtrilling?|De tijd tussen de pieken meten|Alleen de kleur van de as bekijken|Eén willekeurig meetpunt nemen|Een herhaalbare periode geeft informatie over de oorzaak.
Bereken de kogelpassagefrequentie bij 900 omw/min, acht kogels en een kooisnelheid van 0,39 maal de assnelheid.|#46.8|Hz|0.11|900 : 60 × 0,39 × 8.
`),
  les({
    id:'koppeling',title:'Droge plaatkoppeling',
    summary:'Bekijk hoe de wrijvingsplaat de uitgaande as laat versnellen en volg de warmte tijdens slip.',
    overlays:grafieken,speed:()=>0.4,
    inputs:[toerental(400,200,900),r('druk','Axiale drukkracht','N',900,300,1500,50),
      r('last','Tegenwerkend koppel','Nm',20,0,80,5),k('voering','Voering',['Droog','Met olie vervuild']),k('pedaal','Koppelingspedaal',['Los','Ingetrapt'])],
    model:(p,t)=>{
      const tijd=t%6;
      return {...model.koppeling(tijd,p),tijd,reeks:Array.from({length:61},(_,i)=>[i/10,model.koppeling(i/10,p).uitRpm])};
    },
    metrics:s=>[m('Maximaal wrijvingskoppel',s.capaciteit,'Nm'),m('Uitgaand toerental',s.uitRpm,'omw/min',0),
      m('Slipwarmte sinds begin',s.warmte,'J',0),m('Toestand',s.los?'Ontkoppeld':s.synchroon?'Gesynchroniseerd':'Slip')],
    draw:beeld.koppelingBeeld,
    stapIds:['koppeling-drukplaat','koppeling-slip','koppeling-los','koppeling-storing'],
    steps:[
      ['Drukplaat','De veren drukken de voering tegen het vliegwiel. De twee wrijvingsvlakken brengen koppel over.',0.05],
      ['Slip','Zolang de assen verschillend draaien, zet wrijving een deel van het vermogen om in warmte.',0.2],
      ['Ontkoppelen','Trap het pedaal in. De drukplaat wijkt terug en de wrijvingsplaat komt los van het vliegwiel. De ingaande as draait door; de uitgaande as krijgt geen aandrijving.',1,'Doorsnede',{pedaal:'Ingetrapt'}],
      ['Onderzoek een storing','Vergelijk bij dezelfde last droge en olieachtige voeringen. Zoek de laagste drukkracht waarbij de assen synchroon gaan lopen.',2,'Grafiek',{voering:'Met olie vervuild'}],
    ]
  },`
Welke plaat zit vast aan de uitgaande as?|De wrijvingsplaat|Het vliegwiel|De drukplaat|De naaf van de wrijvingsplaat grijpt op de as.
Wanneer ontstaat slipwarmte?|Bij koppeloverdracht met een toerentalverschil|Zodra de assen synchroon draaien|Zonder drukkracht of wrijving|Slipvermogen is het wrijvingskoppel maal het verschil in hoeksnelheid.
Wat verlaagt hier het maximaal overdraagbare koppel?|Olie op de voering|Grotere drukkracht|Dezelfde voering schoonmaken|Olie verlaagt de wrijvingscoëfficiënt van deze droge koppeling.
Wat gebeurt er als de last groter is dan het wrijvingskoppel?|De stilstaande uitgaande as versnelt niet|De as versnelt sneller|De koppeling synchroniseert onmiddellijk|Er is geen positief netto koppel beschikbaar.
Welke meting wijst op synchronisatie?|Ingaand en uitgaand toerental zijn gelijk|Er is al warmte ontstaan|De last is nul geworden|Het snelheidsverschil tussen de platen is dan nul.
Wat gebeurt er bij dezelfde last als je de drukkracht vergroot?|De voering kan meer koppel leveren|Het grensmoment daalt|Het grensmoment blijft gelijk|Het grensmoment is recht evenredig met de drukkracht.
Bereken het grensmoment bij 1000 N, μ = 0,34 en twee wrijvingsvlakken van effectieve straal 0,095 m.|#64.6|Nm|0.11|2 × μ × drukkracht × straal.
`),
  les({
    id:'vliegwiel',title:'Vliegwiel',
    summary:'Bekijk hoe een zwaarder vliegwiel energie opslaat en de variatie in toerental dempt.',
    overlays:grafieken,
    inputs:[toerental(450,350,750),r('traagheid','Traagheidsmoment','kg·m²',0.3,0.15,0.8,0.05),
      r('puls','Wisselkoppel','Nm',65,5,90,5),k('aandrijving','Aandrijving',['Regelmatig','Haperend'])],
    model:(p,t)=>{
      const h=hoek(t),s=model.vliegwiel(h,p);
      return {...s,hoek:h,reeks:hoeken(a=>model.vliegwiel(a,p).rpm)};
    },
    speed:(p,s)=>s.rpm/p.rpm,
    metrics:s=>[m('Toerental',s.rpm,'omw/min',0),m('Opgeslagen draai-energie',s.energie,'J',0),
      m('Verschil piek–dal',Math.max(...s.reeks.map(p=>p[1]))-Math.min(...s.reeks.map(p=>p[1])),'omw/min',0)],
    draw:beeld.vliegwielBeeld,
    stapIds:['vliegwiel-opslaan','vliegwiel-tempo','vliegwiel-puls'],
    steps:[
      ['Energie opslaan','Het vliegwiel slaat bewegingsenergie op als het draait. De rand zit ver van de as en draagt sterk bij aan het traagheidsmoment.',0],
      ['Versnellen en vertragen','Bij een overschot aan koppel versnelt het wiel. Bij een tekort vertraagt het wiel en levert het energie terug.',2.6,'Grafiek'],
      ['Onderzoek een aandrijfpuls','Kies haperende aandrijving. Zoek welk traagheidsmoment de kleinste variatie in toerental geeft.',5,'Grafiek',{aandrijving:'Haperend'}],
    ]
  },`
Welke energie slaat een vliegwiel op?|Bewegingsenergie|Chemische energie|Elektrische energie|Een ronddraaiende massa heeft kinetische energie.
Wat doet het vliegwiel bij een koppeltekort?|Het vertraagt en geeft energie af|Het versnelt en neemt energie op|Het maakt uit zichzelf nieuw vermogen|De kinetische energie neemt af.
Wat geeft bij dezelfde puls een kleinere toerentalvariatie?|Een groter traagheidsmoment|Een kleiner traagheidsmoment|Dezelfde energie bij stilstand|Een groter traagheidsmoment geeft minder verandering in hoeksnelheid.
Waarom zit veel massa vaak aan de rand?|Die massa telt door de grotere afstand sterker mee|Die massa maakt de straal kleiner|De as kan dan geen koppel leveren|Het traagheidsmoment bevat de afstand tot de as in het kwadraat.
Wat gebeurt er met E als de hoeksnelheid verdubbelt?|E wordt vier keer zo groot|E verdubbelt|E halveert|E = ½ I ω².
Welk gedrag toont de haperende aandrijving?|Een ongelijke toerentalgolf|Een constante snelheid|Een permanente energietoename iedere omwenteling|De extra wisselterm maakt de twee toppen verschillend.
Hoeveel draai-energie bevat een vliegwiel met I = 0,4 kg·m² bij ω = 40 rad/s?|#320|J|1|½ × 0,4 × 40².
`),
  les({
    id:'vierstang',title:'Vierstangenmechanisme',
    summary:'Verander de lengtes en onderzoek wanneer een draaiende kruk een schommel kan aandrijven.',
    overlays:grafieken,
    inputs:[r('kruk','Kruk','mm',45,20,90,5),r('stang','Koppelstang','mm',155,110,195,5),
      r('schommel','Schommel','mm',115,55,145,5)],
    model:(p,t)=>{
      const h=hoek(t);
      const reeks=hoeken(a=>model.vierstang(a,p).uit);
      return {...model.vierstang(h,p),hoek:h,reeks:reeks.every(([,y])=>y!==undefined)?reeks:[]};
    },
    metrics:s=>[m('Ingaande hoek',model.graden(s.hoek),'°',0),m('Uitgaande hoek',s.uit??'Buiten bereik',s.dicht?'°':''),
      m('Volledige omwenteling',s.reeks.length?'Mogelijk':'Geblokkeerd')],
    draw:beeld.vierstangBeeld,
    stapIds:['vierstang-schakels','vierstang-schommelen','vierstang-grens'],
    steps:[
      ['Vier schakels','De basis tussen beide vaste draaipunten is de vierde schakel. Kruk, koppelstang en schommel bewegen.',1],
      ['Van draaien naar schommelen','De kruk kan rond terwijl de uitgaande schommel heen en weer gaat. Vergelijk beide hoeken in de grafiek.',3,'Grafiek'],
      ['Onderzoek de grens','Maak de koppelstang en schommel kort. Onderzoek bij welke krukstanden de stangen elkaar niet meer kunnen raken.',4,'Doorsnede',{kruk:90,stang:110,schommel:55}],
    ]
  },`
Welke schakel blijft vast?|De basis|De koppelstang|De kruk|De basis houdt de twee vaste draaipunten op hun plaats.
Welk deel schommelt in de standaardopstelling?|De uitgaande stang|De hele basis|De kruk|De kruk kan rond, de uitgaande stang draait heen en weer.
Waar sluit de koppelstang aan?|Tussen de kruk en de schommel|Alleen op de basis|Op twee vaste punten|De koppelstang brengt de beweging over.
Waarom kan een krukstand buiten bereik zijn?|De twee draaicirkels raken elkaar niet|De stangen veranderen van massa|De basis draait rond|De uiteinden moeten één gemeenschappelijk punt kunnen bereiken.
Wat zie je bij een keerpunt in de schommelgrafiek?|Een top of dal|Alleen een verticale lijn|Een sprong van 180°|De helling wisselt van teken.
Wat verandert wanneer alleen de lengte van de kruk toeneemt?|Het pad van de krukpen krijgt een grotere straal|De vaste draaipunten gaan verder uit elkaar|De schommel verdwijnt|De krukpen volgt een cirkel om het vaste draaipunt.
Hoe ver liggen krukpen en uitgaand vast draaipunt uit elkaar als een kruk van 50 mm van de basis van 180 mm weg wijst?|#230|mm|0.5|Beide lengtes liggen in elkaars verlengde.
`),
  les({
    id:'cardan',title:'Cardankoppeling',
    summary:'Breng een draaiing over tussen twee assen die onder een hoek staan. Meet hoe gelijkmatig de uitgaande as draait.',
    overlays:grafieken,
    inputs:[toerental(400,200,900),r('knik','Hoek tussen de assen','°',25,0,45,1)],
    model:(p,t)=>{
      const h=hoek(t);
      return {...model.cardan(h,p.knik,p.rpm),hoek:h,reeks:hoeken(a=>model.cardan(a,p.knik,p.rpm).rpm)};
    },
    metrics:(s,p)=>[m('Ingaand toerental',p.rpm,'omw/min',0),m('Uitgaand toerental',s.rpm,'omw/min',0),
      m('Uitgaande hoek',(model.graden(s.uit)+360)%360,'°',0)],
    draw:beeld.cardanBeeld,
    stapIds:['cardan-kruisstuk','cardan-twee-keer','cardan-uitlijnfout'],
    steps:[
      ['Vorken en kruisstuk','Twee vorken scharnieren op het kruisstuk. Daardoor kan de uitgaande as onder een hoek staan. ' + praktijkfoto({
          "file": "cardan-vrachtwagen.webp",
          "width": 900,
          "height": 600,
          "alt": "Afgewinkelde cardankoppeling tussen twee assen van een vrachtwagen. De uiteinden van het kruisstuk zitten in de vorken.",
          "caption": "In de aandrijfas van deze vrachtwagen zit een cardankoppeling. Zoek de twee vorken en het kruisstuk ertussen.",
          "author": "Acroterion",
          "source": "https://commons.wikimedia.org/wiki/File:Universal_joint_MD1.jpg",
          "license": "CC BY-SA 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }),1],
      ['Twee versnellingen per ronde','Bij een knik verandert de uitgaande snelheid tweemaal per omwenteling, ook bij een vaste ingangssnelheid.',3,'Grafiek'],
      ['Onderzoek uitlijnfout','Vergelijk 0°, 15° en 40° knik. Bij welke instelling hebben de assen op elk moment hetzelfde toerental?',0,'Grafiek',{knik:40}],
    ]
  },`
Wat verbindt de vorken?|Het kruisstuk|Een riem|Een drukplaat|De vier tappen van het kruisstuk draaien in de vorken.
Wat gebeurt er bij 0° knik?|Beide assen draaien even snel|De uitgaande as staat stil|De uitgaande as draait achteruit|Zonder knik is de verhouding op elk moment 1.
Hoe vaak heeft de uitgaande snelheid een maximum per omwenteling?|Twee keer|Eén keer|Vier keer|Een enkele cardan geeft twee snelheidspieken.
Wat doet een grotere knik met het verschil tussen piek en dal?|Het verschil wordt groter|Het verschil wordt kleiner|Het verschil blijft gelijk|Bij een grotere knik wijkt de snelheid sterker van de ingang af.
Hoeveel volle rondes draait de uitgaande as per volle ingaande ronde?|Eén|Twee|Een halve|Gemiddeld over één omwenteling is de verhouding 1.
Wat kun je meten om een uitlijnfout op te merken?|Een wisseling van uitgaand toerental bij vaste ingang|Alleen het gemiddelde toerental|De kleur van een lager|De pieken en dalen zijn zichtbaar in een hoekgrafiek.
Bereken het minimum bij 400 omw/min en 30° knik. Gebruik nₘᵢₙ = nᵢₙ × cos(30°).|#346.41|omw/min|1|400 × 0,8660.
`),
  actuatorModule,
  conditieModule,
  vermoeiingModule,
];
for (const module of modules) {
  if (oefenvragen[module.id]) module.oefenen = oefenvragen[module.id];
}
export {modules};

const onderzoek = {
  "lager": {
    vraag: "Hoe verandert de relatieve smeerfilm als je olie met een andere viscositeit gebruikt?",
    invoer: "olie", uitvoer: "Relatieve smeerfilm", punten: [12, 24, 36, 48, 72],
    constant: "De as draait 900 omw/min, de lagerbelasting is 1200 N en de loopbaan is onbeschadigd.",
    tijd: 0.06, weergave: "Doorsnede"
  },
  "vliegwiel": {
    vraag: "Wat doet meer traagheid met het verschil tussen het hoogste en laagste toerental?",
    invoer: "traagheid", uitvoer: "Verschil piek–dal", punten: [0.15, 0.25, 0.4, 0.6, 0.8],
    constant: "Dezelfde aandrijving met gelijk gemiddeld toerental en gelijk wisselkoppel.",
    tijd: 2.6, weergave: "Grafiek"
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
