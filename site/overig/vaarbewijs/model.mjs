/* Origineel oefenmateriaal, geen CBR-vragen. Bronverantwoording in README. */
import {extraOnderwerpen,extraVragen} from './verdieping.mjs';
export const bronnen = {
  rpr:'https://puc.overheid.nl/nsi/doc/PUC_804225_14/20261201/',
  doelen: 'https://zoek.officielebekendmakingen.nl/stcrt-2019-71361.html',
  regels: 'https://www.rijkswaterstaat.nl/water/wetten-regels-en-vergunningen/scheepvaart/scheepvaartverkeerswet',
  veilig: 'https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/veilig-varen',
  snel: 'https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/snelvaren',
  voorbereiding: 'https://www.rijkswaterstaat.nl/water/scheepvaart/pleziervaart/voorbereid-varen',
  sluis: 'https://www.rijkswaterstaat.nl/nieuws/archief/2024/05/tips-voor-veilig-varen-tijdens-drukte-rond-hemelvaart',
  gebied: 'https://wetten.overheid.nl/BWBR0025958/2026-09-23#Hoofdstuk7_Paragraaf2_Artikel7.11',
  bpr: 'https://wetten.overheid.nl/BWBR0003628/2026-06-17',
  bprtekst: 'https://wetten.overheid.nl/BWBR0003628/2026-06-17',
  vaarplicht:'https://wetten.overheid.nl/BWBR0025631/2025-06-01#Hoofdstuk3_Paragraaf2_Artikel16',
  alcohol:'https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/scheepvaart-en-havens/wat-zijn-de-regels-voor-alcoholgebruik-op-het-water',
  bpr2026:'https://zoek.officielebekendmakingen.nl/stb-2026-143.html'
};
const basisOnderwerpen = [
  {id:'regels', code:'A1', examen:1, titel:'Regels en vaargebied', uitleg:'Controleer voor vertrek welk reglement op je vaarwater geldt. Het BPR geldt op veel Nederlandse binnenwateren; niet overal. Een gewone recreatieve motorboot korter dan 15 meter die door zijn eigen motor sneller dan 20 km/u door het water kan varen, valt onder de vaarbewijsplicht. Het gaat om wat de boot kan halen, niet alleen hoe hard je op dit moment vaart. Vaar nuchter en voorkom gevaarlijke situaties.', hint:'Kijk niet alleen naar je vaarsnelheid. Welk water en welk type boot zijn het?', bron:'vaarplicht'},
  {id:'lichten',code:'A2',examen:1,titel:'Navigatieverlichting',uitleg:'De boeg is de voorkant, het hek de achterkant. Kijk in de eigen vaarrichting: bakboord is links en stuurboord rechts. De gewone boordlichten zijn rood aan bakboord en groen aan stuurboord. Een toplicht is wit en is zichtbaar over 225°. Het witte heklicht beslaat 135°. Elk boordlicht beslaat 112,5°. Dit zijn de lichtsectoren, niet voor elk schip een verplichte combinatie. Kleine schepen kunnen onder voorwaarden andere toegestane verlichting voeren.',hint:'Bekijk het schip vanuit zijn eigen vaarrichting. Rood hoort links, groen rechts.',bron:'bprtekst'},
  {id:'ontmoeten',code:'A3',examen:1,titel:'Tegemoetkomende schepen',uitleg:'In deze oefensituaties geldt de hoofdregel van het BPR (artikel 6.04), zonder bijzondere aanwijzingen, engte of afwijkende gebiedsregels. Twee boten naderen elkaar op tegengestelde koersen met gevaar voor aanvaring en volgen geen van beide de stuurboordzijde van het vaarwater. Twee kleine motorboten wijken beide uit naar hun eigen stuurboordzijde. Een klein motorschip geeft een klein zeilschip of een klein roeischip ruimte. Een roeischip geeft een klein zeilschip ruimte. Een klein schip wijkt voor een groot schip. Voorkom altijd een aanvaring, ook als je volgens de regels voorrang hebt.',hint:'Kijk eerst of de voorwaarden van de hoofdregel gelden. Gebruik daarna pas het onderscheid groot, motor, spierkracht en zeil.',bron:'bprtekst'},
  {id:'tekens',code:'A4',examen:1,titel:'Verkeerstekens en seinen',uitleg:'Op het water kom je geboden, verboden en aanwijzingen tegen. Bij een beweegbare brug met alleen één vast rood licht is doorvaren verboden. Andere lichtcombinaties kunnen andere regels hebben; volg altijd verkeersaanwijzingen. Bij groen mag je in de aangegeven richting doorvaren als dit veilig is. Een lange geluidstoot duurt ongeveer vier seconden; een korte ongeveer één. Een reeks zeer korte stoten bestaat uit minstens zes. Dit is alleen de basis; bijzondere seinen en combinaties komen later.',hint:'Lees alle tekens samen. Bij een rood licht mag je niet op eigen initiatief doorvaren.',bron:'bprtekst'},
  {id:'veilig',code:'B',examen:1,titel:'Veiligheid aan boord',uitleg:'Controleer vóór vertrek of iedereen een passend reddingsvest heeft en weet hoe het werkt. Een dodemanskoord is een voorziening die de motor stopt als de bestuurder aan het koord trekt wanneer hij overboord valt. Snelle motorboten moeten in beginsel een technische stopvoorziening hebben; voor gesloten binnenbesturing geldt een uitzondering. Bevestig het volgens de handleiding voordat je wegvaart.',hint:'Denk eerst aan de mensen aan boord en hoe het vaartuig veilig stopt.',bron:'veilig'},
  {id:'ruimte',code:'C',examen:1,titel:'Diepte, bruggen en weer',uitleg:'Een boot heeft water onder de kiel en ruimte boven het hoogste vaste punt nodig. Vergelijk je actuele diepgang met de waterdiepte en je doorvaarthoogte met de beschikbare hoogte. Gebruik metingen voor hetzelfde moment en referentievlak. Bekijk daarnaast het weer en de vaarweginformatie.',hint:'Trek de diepgang van de waterdiepte af, of de boothoogte van de beschikbare brughoogte.',bron:'voorbereiding'},
  {id:'manoeuvre',code:'D',examen:1,titel:'Manoeuvreren en schutten',uitleg:'Een boot reageert niet onmiddellijk op veranderingen van de voortstuwing. Houd ruimte over, verminder ruim van tevoren vaart en let op wind en stroom. Tijdens het schutten verandert het waterniveau: laat de lijnen meebewegen en volg aanwijzingen van de sluisbediening.',hint:'Bedenk waar het schip heen beweegt en of de afstand tot de oever of het waterniveau verandert.',bron:'sluis'},
  {id:'ruim',code:'E',examen:2,titel:'Regels op ruim water',uitleg:'Voor onder meer het IJsselmeer en de Waddenzee is bij een vaarbewijsplichtig schip Klein Vaarbewijs II nodig. De reglementen kunnen variëren per gebied. Oefen eerst het onderscheid tussen vaargebieden; de specifieke uitwijkregels volgen in de uitbreiding.',hint:'Een ruimer vaargebied vraagt andere kennis dan een gewoon kanaal. Controleer het toepasselijke reglement.',bron:'gebied'},
  {id:'navigatie',code:'F',examen:2,titel:'Koers, vaart en afdrift',uitleg:'Een koers meet je vanaf het ware noorden met de klok mee. Noord = 000°, oost = 090°, zuid = 180° en west = 270°. De snelheid door het water en de stroom vormen samen de snelheid over de grond. In dit model is de koers waar, dus kompasafwijkingen zijn niet inbegrepen.',hint:'Tel de stroomvector bij de bewegingsvector door het water op. Staat de stroom mee of tegen?',bron:'doelen'}
];
export const onderwerpen=[...basisOnderwerpen.slice(0,4),...extraOnderwerpen,...basisOnderwerpen.slice(4)];
/* Geïdealiseerde sectoren met halfopen grenzen; kijkrichting gemeten vanaf de boeg. */
export function lichtSector(hoek){
  const a=(hoek%360+360)%360;
  return {bakboord:a===0||a>=247.5,stuurboord:a<112.5,top:a<112.5||a>=247.5,hek:a>=112.5&&a<247.5};
}
export function ontmoeten(a,b){
  if(a==='groot'||b==='groot')return a==='groot'&&b==='groot'?'niet-model':a==='groot'?'b':'a';
  if(a===b)return a==='motor'||a==='spier'?'beide':'niet-model';
  const orde={motor:0,spier:1,zeil:2};
  return orde[a]<orde[b]?'a':'b';
}
export const marge=(ruimte,boot)=>Math.round((ruimte-boot)*100)/100;
export function vector(koers,vaart,stroomrichting,stroom){
  const rad=a=>a*Math.PI/180;
  const x=vaart*Math.sin(rad(koers))+stroom*Math.sin(rad(stroomrichting));
  const y=vaart*Math.cos(rad(koers))+stroom*Math.cos(rad(stroomrichting));
  const snelheid=Math.hypot(x,y);
  return {x,y,snelheid,koers:snelheid<1e-8?null:(Math.atan2(x,y)*180/Math.PI+360)%360};
}
export function snelheidOverGrond(vaart,stroom,mee){return vaart+(mee?stroom:-stroom);}
export const nl=(n,d=1)=>Number(n).toLocaleString('nl-NL',{maximumFractionDigits:d});
const q=(onderwerp,tekst,opties,goed,feedback,beeld)=>({onderwerp,tekst,opties,goed,feedback,beeld});
const keuzes=(waarde,eenheid=' m')=>[waarde,waarde+1,waarde/2].map(n=>nl(n,2)+eenheid);
export function vragen(id){
  const r=[];
  if(id==='regels') {
    for(const [lengte,snel] of [[6,30],[8,22],[12,24]]) {
      r.push(q(id,`Een motorboot is ${lengte} m lang en kan met eigen motor ${snel} km/u door het water varen. Het is een gewone recreatieboot; geen bijzondere uitzondering. Je vaart rustig op een Nederlands kanaal. Waarom is toch een vaarbewijs nodig?`,['Omdat de boot sneller dan 20 km/u kan varen.','Omdat je op een kanaal vaart.','Alleen zodra je tijdens het varen sneller dan 20 km/u gaat.'],0,'De maximale haalbare snelheid is hier doorslaggevend, niet de gekozen vaarsnelheid.',{type:'regels',lengte,snel}));
    }
    r.push(q(id,'Je hebt alcohol gedronken en wilt varen. Wat is de veilige keuze?',['Laat een nuchtere bevoegde schipper varen of blijf liggen.','Vaar extra snel om eerder aan te komen.','Vaar door zolang er geen controle is.'],0,'Vaar nuchter. Alcohol vermindert je reactievermogen.',{type:'regels'}));
    for(const plek of ['een onbekend kanaal','een rivier','een nieuw vaargebied']) r.push(q(id,`Je gaat varen op ${plek}. Hoe controleer je de toepasselijke vaarregels?`,['Zoek het geldende reglement en de lokale aanwijzingen op.','Neem aan dat alle vaarregels overal gelijk zijn.','Gebruik altijd alleen de regels voor varen op zee.'],0,'Reglementen kunnen per vaargebied verschillen. Controleer de route vooraf.',{type:'regels'}));
  }
  if(id==='lichten'){
    const base=[
      ['Een schip voert een rood boordlicht. Welke zijde is rood?',['Bakboord','Stuurboord','Hek'],0,'Bakboord is links als je in de vaarrichting kijkt.',{type:'lichtquiz',lamp:'rood'}],
      ['Een schip voert een groen boordlicht. Welke zijde is groen?',['Bakboord','Stuurboord','Hek'],1,'Stuurboord is rechts als je in de vaarrichting kijkt.',{type:'lichtquiz',lamp:'groen'}],
      ['Over welke hoek schijnt één normaal boordlicht?',['112,5°','135°','225°'],0,'Een boordlicht beslaat 112,5°. De twee boordlichten samen beslaan 225°.',{type:'lichtquiz',lamp:'rood'}],
      ['Over welke hoek schijnt een toplicht?',['225°','135°','360°'],0,'Het witte toplicht bestrijkt 225°, vanaf recht vooruit aan beide zijden.',{type:'lichtquiz',lamp:'wit'}],
      ['Over welke hoek schijnt een heklicht?',['135°','112,5°','225°'],0,'Het witte heklicht bestrijkt 135° rond de achterzijde.',{type:'lichtquiz',lamp:'wit'}],
      ['Wat betekent rondom schijnend licht?',['Het is over 360° zichtbaar.','Het is alleen recht achteruit zichtbaar.','Het is alleen aan bakboord zichtbaar.'],0,'Rondom schijnend betekent over alle richtingen rondom het schip.',{type:'lichtquiz',lamp:'wit'}],
      ['Je kijkt vanuit je eigen schip recht naar voren. Aan welke kant zit bakboord?',['Links','Rechts','Achter'],0,'De benamingen bakboord en stuurboord zijn altijd vanuit het schip zelf.',{type:'regels'}],
      ['Een klein zeilschip vaart overdag met zeil én draaiende motor die het voortbeweegt. Welk dagteken hoort daarbij?',['Een zwarte kegel met de punt omlaag.','Een zwarte kegel met de punt omhoog.','Een rode vlag op de mast.'],0,'BPR art. 3.13 schrijft hier de omgekeerde zwarte kegel voor.',{type:'regels'}]
    ];for(const v of base)r.push(q(id,...v));
  }
  if(id==='ontmoeten'){
    const namen={motor:'kleine motorboot',spier:'kleine roeiboot',zeil:'klein zeilschip',groot:'groot motorschip'};
    for(const [a,b] of [['motor','motor'],['motor','zeil'],['zeil','motor'],['spier','zeil'],['motor','spier'],['zeil','groot']]){
      const res=ontmoeten(a,b),opties=['Schip A moet voorrang verlenen.','Schip B moet voorrang verlenen.','Beide wijken naar eigen stuurboord uit.'];
      r.push(q(id,`Op een BPR-vaarwater waarop artikel 6.04 geldt (dus niet de bedoelde delen van Geldersche IJssel en Maas) naderen twee schepen op tegengestelde koers met gevaar voor aanvaring. Geen bijzondere regel, aanwijzing of engte; geen van beide volgt de stuurboordzijde. A is een ${namen[a]}, B is een ${namen[b]}. Wie moet uitwijken of voorrang verlenen?`,opties,['a','b','beide'].indexOf(res),res==='beide'?'Twee kleine motorschepen wijken hier beide naar eigen stuurboord uit.':`Schip ${res.toUpperCase()} moet tijdig ruimte geven. Dit volgt uit BPR artikel 6.04; voorkom altijd aanvaring.`,{type:'ontmoeten',a,b,res}));
    }
  }
  if(id==='tekens'){
    const v=[
      ['Bij een beweegbare brug brandt alleen een rood doorvaartlicht. Er zijn geen aanvullende aanwijzingen. Mag je doorvaren?',['Nee, doorvaren is verboden.','Ja, als de brug al open is.','Ja, als je klein genoeg bent.'],0,'Het rode doorvaartlicht betekent dat je niet mag doorvaren.',{type:'teken',teken:'rood'}],
      ['Bij een beweegbare brug brandt uitsluitend groen. Wat geeft het teken aan?',['Doorvaren in deze richting is toegestaan.','Je moet achteruitvaren.','Je mag alleen aanmeren.'],0,'Groen staat voor toegestane doorvaart; controleer ook of die veilig is.',{type:'teken',teken:'groen'}],
      ['Er staat een maximumsnelheid van 6 km/u op een gebodsbord. Hoe snel mag je maximaal varen?',['6 km/u','6 knopen','20 km/u'],0,'De aangegeven limiet is in km/u, niet knopen.',{type:'teken',teken:'max',getal:6}],
      ['Een lange geluidstoot duurt ongeveer hoe lang?',['4 seconden','1 seconde','Een kwart seconde'],0,'De duur van een lange stoot is ongeveer vier seconden.',{type:'teken',teken:'lang'}],
      ['Een korte geluidstoot duurt ongeveer hoe lang?',['1 seconde','4 seconden','8 seconden'],0,'De duur van een korte stoot is ongeveer één seconde.',{type:'teken',teken:'kort'}],
      ['Uit hoeveel zeer korte stoten bestaat een reeks minimaal?',['6','2','3'],0,'De betreffende reeks bestaat uit ten minste zes zeer korte stoten.',{type:'teken',teken:'reeks'}]
    ];for(const x of v)r.push(q(id,...x));
  }
  if(id==='veilig') {
    for(const aantal of [2,3,4]) r.push(q(id,`Er gaan ${aantal} mensen mee in je open recreatieboot. Wat controleer je vóór vertrek?`,['Voor iedereen een passend reddingsvest en kennis van het gebruik.','Eén groot reddingsvest voor de hele bemanning.','Alleen of de bestuurder een reddingsvest heeft.'],0,'Zorg dat alle opvarenden een geschikt reddingsmiddel kunnen gebruiken.',{type:'veilig',aantal}));
    for(const vaartuig of ['snelle motorboot','snelle open motorboot','waterscooter']) r.push(q(id,`Wat doet het dodemanskoord van een ${vaartuig} als de bestuurder overboord valt?`,['Het stopt de motor.','Het stuurt terug naar de bestuurder.','Het vergroot de motorvaart.'],0,'Het automatische stoppen van de motor is de functie van het dodemanskoord.',{type:'veilig',koord:true}));
  }
  if(id==='ruimte') {
    for(const [ruimte,boot] of [[2.4,1.3],[2.8,1.4],[2.1,1.6]]) {
      const m=marge(ruimte,boot);
      r.push(q(id,`De actuele waterdiepte is ${nl(ruimte)} m. De diepgang is ${nl(boot)} m. Hoeveel vrije ruimte blijft theoretisch onder de kiel over?`,[...keuzes(m),nl(ruimte+boot)+' m'],0,`Waterdiepte − diepgang = ${nl(ruimte)} − ${nl(boot)} = ${nl(m,2)} m. Dit is geen veiligheidsmarge of toestemming om door te varen.`,{type:'diepte',ruimte,boot}));
    }
    for(const [ruimte,boot] of [[4.7,3.2],[3.3,2.1],[4.4,3.9]]) {
      const m=marge(ruimte,boot);
      r.push(q(id,`De actuele vrije doorvaarthoogte van de brug is ${nl(ruimte)} m. Het hoogste vaste punt van je boot is ${nl(boot)} m boven de waterlijn. Hoeveel ruimte blijft theoretisch over?`,[...keuzes(m),nl(ruimte+boot)+' m'],0,`Brughoogte − boothoogte = ${nl(ruimte)} − ${nl(boot)} = ${nl(m,2)} m. Houd in werkelijkheid extra ruimte over en controleer actuele gegevens.`,{type:'brug',ruimte,boot}));
    }
  }
  if(id==='manoeuvre') {
    for(const [van,naar] of [[1,2],[2,1],[1,3],[3,1]]) r.push(q(id,`In een sluis verandert het waterpeil van ${van} m naar ${naar} m. Hoe handel je met de lijn tijdens het schutten?`,['Laat de lijn meebewegen volgens de aanwijzingen van de bediening.','Zet de lijn onbeweeglijk vast zonder toezicht.','Houd de lijn vast zodat de boot op dezelfde hoogte blijft.'],0,'De boot beweegt verticaal met het water. Laat de lijn vieren of haal aan wanneer dat nodig is; volg de bediening.',{type:'sluis',van,naar}));
    for(const vaart of [5,8]) r.push(q(id,`Je vaart ${vaart} km/u en nadert een aanlegplaats. Waarom begin je ruim op tijd snelheid te verminderen?`,['De boot heeft tijd en afstand nodig om vaart te verliezen.','Zonder aandrijving stopt een boot altijd onmiddellijk.','De boot versnelt automatisch wanneer je de aandrijving vermindert.'],0,'Waterstroming, wind en de traagheid beïnvloeden de verplaatsing. Dit model geeft geen echte stopafstand.',{type:'stop',vaart}));
  }
  if(id==='ruim'){
    for(const plek of ['IJsselmeer','Waddenzee','Markermeer buiten de Gouwzee','Oosterschelde']) r.push(q(id,`Je vaart met een vaarbewijsplichtige recreatieboot waarvoor een klein vaarbewijs volstaat. Je gaat varen op ${plek}. Welk vaarbewijs moet dit ruime water omvatten?`,['Klein Vaarbewijs II','Alleen Klein Vaarbewijs I','Geen vaarbewijs, omdat het ruim water is'],0,'Klein Vaarbewijs II omvat ook deze ruime binnenwateren.',{type:'ruim',plek}));
    for(const plek of ['Westerschelde','Eemsmonding']) r.push(q(id,`Je plant een route op de ${plek}. Welke voorbereiding is nodig?`,['Controleer ook de speciale regels van dit vaargebied.','Ga ervan uit dat uitsluitend de gewone kanaalregels gelden.','Controleer de regels pas na aankomst.'],0,'Voor deze vaargebieden bestaan specifieke reglementen. De volledige regels komen in een vervolgronde.',{type:'ruim',plek}));
  }
  if(id==='navigatie'){
    for(const [naam,koers] of [['noord',0],['oost',90],['zuid',180],['west',270]]) r.push(q(id,`Welke ware koers hoort bij exact ${naam} varen?`,['000°','090°','180°','270°'],koers/90,'Koershoeken beginnen in het noorden en lopen met de klok mee.',{type:'kompas',koers}));
    for(const [vaart,stroom,mee] of [[6,2,true],[5,1,false],[8,2,false],[7,2,true]]) {
      const uit=snelheidOverGrond(vaart,stroom,mee);
      r.push(q(id,`Je vaart ${vaart} knopen door het water. Er staat ${stroom} knopen stroom precies ${mee?'mee':'tegen'}. Hoe groot is je snelheid over de grond?`,[nl(uit)+' kn',nl(vaart+(mee?-stroom:stroom))+' kn',nl(vaart)+' kn'],0,`Bij stroom ${mee?'mee tel je op.':'tegen trek je af.'} De snelheid over de grond is ${uit} knopen.`,{type:'vector',vaart,stroom,koers:0,stroomrichting:mee?0:180}));
    }
  }
  return r.length?r:extraVragen(id);
}
export function shuffle(a,random=Math.random){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function ronde(id,random=Math.random){
  const bank=id==='mix'?onderwerpen.flatMap(t=>vragen(t.id)):vragen(id);
  return shuffle(bank,random).slice(0,6).map(v=>{
    const opties=shuffle(v.opties.map((tekst,i)=>({tekst,goed:i===v.goed})),random);
    return {...v,opties:opties.map(o=>o.tekst),goed:opties.findIndex(o=>o.goed)};
  });
}
export function afbouw(s,goed,streak){
  if(!goed)return {s:Math.max(0,s-1),streak:0};
  const n=streak+1;return s<2&&n>=(s===0?2:3)?{s:s+1,streak:0}:{s,streak:n};
}
