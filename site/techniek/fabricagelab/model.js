import {begrens, fase} from '../productietechniek/les.js';

export const cyclus = ['Plastificeren','Inspuiten','Nadruk','Afkoelen','Openen','Uitwerpen'];
const kunststoffen = {PP:{smelt:210,matrijs:40,koel:12,krimp:1.55}, ABS:{smelt:245,matrijs:60,koel:17,krimp:.75}, PA:{smelt:265,matrijs:80,koel:22,krimp:1.35}};

export function spuitgieten(p,t) {
  const materiaal = kunststoffen[p.materiaal];
  const duur = [3,2,2,p.koel/4,1.5,1.5];
  const moment = fase(t,duur.reduce((a,b)=>a+b,0))*duur.reduce((a,b)=>a+b,0);
  let index=0, rest=moment;
  while (rest>=duur[index] && index<duur.length-1) rest-=duur[index++];
  const voortgang = rest/duur[index];
  const maximaleVulling = begrens(.98 + (p.druk-70)/140 + (p.smelt-materiaal.smelt)/160 + (p.matrijs-materiaal.matrijs)/200);
  const lucht = p.ontluchting==='Beperkt' && p.druk>=55;
  const krimp = materiaal.krimp * (1 + Math.max(0, materiaal.koel-p.koel)/materiaal.koel) * (1 + Math.max(0,70-p.druk)/100);
  const vulling = maximaleVulling * (index===0 ? 0 : index===1 ? voortgang : 1);
  return {index, voortgang, maximaleVulling,vulling,lucht,krimp,open:index===4?voortgang:index===5?1:0,
    fouten:[maximaleVulling<.995?'Onvolledige vulling':'', lucht?'Luchtinsluiting':'',krimp>2?'Krimp verhoogd':''].filter(Boolean).join(' · ') || 'Geen signaal in dit model'};
}

export const profielen = ['Rond','Buis','Vierkant','U-profiel'];
export function extrusie(p,t) {
  const afmeting= p.profiel==='Buis' ? 350 : p.profiel==='U-profiel' ? 440 : p.profiel==='Vierkant' ? 625 : Math.PI*12.5**2;
  const snelheid = 1000*p.debiet/afmeting;
  const tijd=t%10;
  return {snelheid,afmeting,uitloop:begrens(snelheid*tijd/120),fase:tijd,metaal:p.methode==='Metaalextrusie'};
}

export const gietmethoden = ['Zandgieten','Drukgieten','Verlorenwasgieten'];
const legeringen = {Aluminium:{liquidus:625,solidus:570,krimp:5},Brons:{liquidus:1000,solidus:875,krimp:6},Zink:{liquidus:420,solidus:385,krimp:4}};
export function gietTemperatuur(p,seconden) {
  const data = legeringen[p.materiaal];
  const constant = p.methode==='Drukgieten'?13:p.methode==='Verlorenwasgieten'?30:42;
  return 25+(data.liquidus+p.oververhitting-25)*Math.exp(-seconden/constant);
}
export function gieten(p,t) {
  const tijd = fase(t,14)*14;
  const koel = Math.max(0,tijd-3)*4;
  const temperatuur = gietTemperatuur(p,koel);
  const data=legeringen[p.materiaal];
  const vast = begrens((data.liquidus-temperatuur)/(data.liquidus-data.solidus));
  return {tijd,koel,temperatuur,vast,vulling:begrens(tijd/3),krimp:data.krimp*vast*(p.voeding==='Aanwezig'?.26:1),
    lucht:p.ontluchting==='Beperkt' && tijd>=2.8};
}

export function smeden(p,t) {
  const voortgang = begrens(fase(t,9)*2);
  const hoogte = 54-p.vervorming*voortgang*.42;
  const breedte = 85*54/hoogte;
  const gesloten=p.methode==='Gesloten matrijs';
  const vloei = (1250-p.temperatuur)/950 * (p.vervorming/40) * (gesloten?1.2:1);
  return {voortgang,hoogte,breedte,vloei,gesloten};
}

export function walsen(p,t) {
  const profiel = p.vorm==='Profiel';
  const breedte = profiel?40:60;
  const lengte = 100*p.invoer/p.spleet;
  const reductie = 100*(1-p.spleet/p.invoer);
  return {lengte,breedte,reductie,volume:breedte*p.invoer*100,voortgang:fase(t,9),warm:p.proces==='Warmwalsen'};
}

export const plaatmethoden = ['Plaatbuigen','Kanten','Dieptrekken','Ponsen','Knippen'];
export function plaat(p,t) {
  const tijd = fase(t,8)*8;
  const belasting = tijd<3?tijd/3:tijd<5?1:(8-tijd)/3;
  const min = p.dikte*(p.materiaal==='Staal'?1:1.6);
  const terug = 6*p.radius/(p.radius+p.dikte) * (p.materiaal==='Staal'?1:1.3);
  const vormt = plaatmethoden.indexOf(p.methode)<3;
  const hoek = Math.min(1,tijd/3)*p.hoek- (tijd>5?terug*(1-belasting):0);
  return {tijd,belasting,min,hoek,terug,vormt,risico:vormt&&p.radius<min,gereed:tijd>=3};
}

export function fdm(p,t) {
  const staand=p.orientatie==='Staand';
  const hoogte=staand?30:18;
  const lagen=Math.ceil(hoogte/p.laag);
  const omtrek=staand?84:120;
  const raster=(staand?800:1260)/p.nozzle*p.infill/100;
  const steun=p.steun==='Aan'?(staand?95:32):0;
  const pad=omtrek*2+raster+steun;
  const seconden=lagen*pad/p.snelheid;
  const volume=lagen*pad*p.nozzle*hoogte/lagen;
  const voort=begrens(t/(5+12*seconden/(seconden+450)));
  // Fictieve trekproef langs de lange as, met dezelfde buitenwand.
  const index=(staand?.6:1)*(40+.6*p.infill);
  return {index,hoogte,lagen,pad,seconden,volume,voort,boven:Math.floor(voort*lagen),staand,steun,padfase:(voort*lagen)%1};
}

export const vergelijking = {
  FDM:{materiaal:'Thermoplastisch filament',nauw:'Laag tot middel',kwaliteit:'Zichtbare laagribbels',gebruik:'Prototypes en mallen',steun:'Opgebouwde steunen'},
  SLA:{materiaal:'Vloeibare fotopolymeerhars',nauw:'Fijne details',kwaliteit:'Glad',gebruik:'Detailmodellen en matrijspatronen',steun:'Opgebouwde steunen'},
  SLS:{materiaal:'Polymeerpoeder',nauw:'Middel tot hoog',kwaliteit:'Fijnkorrelig',gebruik:'Functionele onderdelen en kleine series',steun:'Omliggend poeder'}
};
export function laagproces(p,t) {
  return {...vergelijking[p.proces],voortgang:fase(t,10),lagen:Math.floor(fase(t,10)*20)};
}

export const methodes = [
  {naam:'Verspanen',materialen:['Metaal','Kunststof'],vormen:['Massief','Prismatisch','Complex'],maat:3,glad:3,setup:95,stuk:8,minuten:9,verlies:34},
  {naam:'Spuitgieten',materialen:['Kunststof'],vormen:['Massief','Complex'],maat:2,glad:3,setup:3800,stuk:.65,minuten:.5,verlies:5},
  {naam:'Extrusie',materialen:['Metaal','Kunststof'],vormen:['Lang profiel'],maat:2,glad:2,setup:900,stuk:1.3,minuten:1,verlies:7},
  {naam:'Zandgieten',materialen:['Metaal'],vormen:['Massief','Complex'],maat:1,glad:1,setup:310,stuk:5,minuten:7,verlies:24},
  {naam:'FDM',materialen:['Kunststof'],vormen:['Massief','Prismatisch','Complex','Lang profiel'],maat:1,glad:1,setup:15,stuk:5,minuten:32,verlies:8},
  {naam:'Plaatbewerking',materialen:['Metaal'],vormen:['Plaat'],maat:2,glad:2,setup:160,stuk:2.5,minuten:3,verlies:18},
  {naam:'SLA',materialen:['Hars'],vormen:['Massief','Prismatisch','Complex'],maat:3,glad:3,setup:40,stuk:9,minuten:20,verlies:12}
];
export const eisen = ['Normaal','Hoog','Zeer hoog'];
export function keuze(p) {
  return methodes.map(m=>({...m,
    geldig:m.materialen.includes(p.materiaal)&&m.vormen.includes(p.vorm)&&m.maat>eisen.indexOf(p.nauw)&&m.glad>eisen.indexOf(p.glad),
    gekozen:m.naam===p.eigen, kosten:m.setup+p.aantal*m.stuk,productietijd:p.aantal*m.minuten
  })).sort((a,b)=>Number(b.geldig)-Number(a.geldig) ||
    ({Kosten:a.kosten-b.kosten,'Productietijd':a.productietijd-b.productietijd,'Materiaalverlies':a.verlies-b.verlies}[p.prioriteit]));
}

// Voorbeeldscores van drie offertes op een schaal van één tot vijf.
export function matrix(p){
  const gewicht=p.stijfheid??3;
  return [['Metaal',5,1],['Kunststof',2,5],['Hars',3,2]].map(([naam,stijf,licht])=>
    ({naam,score:gewicht*stijf+(5-gewicht)*licht}));
}
