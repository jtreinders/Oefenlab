import {les, choice as k, range as s, metric as m} from '../productietechniek/les.js';

// De motor combineert uitleg anders met de laatste vrije proef van de leerling.
function proef(definitie,vragen){
  const standaard=Object.fromEntries(definitie.inputs.map(veld=>[veld.id,veld.value]));
  const steps=definitie.steps.map(([titel,tekst,t,weergave,invoer])=>
    [titel,tekst,t,weergave??definitie.overlays?.[0]??'Doorsnede',{...standaard,...invoer}]);
  const module=les({...definitie,steps},vragen);
  const uitleg=definitie.redenering;
  const metingen=module.metrics(module.model(standaard,0),standaard);
  module.oefenen={...module.oefenen,waarom:{}};
  for(const [invoer,reden] of Object.entries(uitleg)){
    for(const {name} of metingen){
      module.oefenen.waarom[invoer+':'+name]=reden+(name.startsWith('Verlies bij')
        ? ' Alleen reparaties, beurten en afkeur tellen hier als kosten. Minder werkcycli kunnen dus kosten besparen en tegelijk de levering verslechteren.'
        : '');
    }
  }
  return module;
}

const duur=60;
export function dienst(p,t){
  const minuut=Math.min(duur,Math.floor(t*2));
  let voorraad=10, levering=0, ontvangen=0, gestart=0, goed=0, fout=0, stil=0;
  let leeftijd=0, herstel=0, reden='', verkocht=0, tekort=0;
  const rij=[], historie=[];
  let afname=false;
  for(let i=0;i<=minuut;i++){
    if(i===levering && i>0){voorraad+=12; ontvangen+=12; levering=0;}
    afname=false;
    if(i && i%p.vraag===0){
      if(rij[0]?.klaar<=i){rij.shift(); verkocht++; afname=true;}
      else tekort++;
    }
    if(i){
      if(!herstel){
        if(leeftijd>=14){herstel=5; reden='Breuk';}
        else if(p.plan==='Preventief' && leeftijd>=p.interval){herstel=2; reden='Beurt';}
        else if(p.plan==='Predictief' && leeftijd>=11){herstel=2; reden='Trilling hoog';}
      }
      if(herstel){
        stil++; herstel--;
        if(!herstel) leeftijd=0;
      }else if(rij.length>=p.kaarten) reden='Geen kaart vrij';
      else if(!voorraad) reden='Geen materiaal';
      else{
        reden='Montage'; leeftijd++; voorraad--; gestart++;
        if(leeftijd===13){fout++; reden='Afkeur';}
        else {rij.push({start:i,klaar:i+1}); goed++;}
      }
    }
    if(!levering && voorraad<=p.punt) levering=i+p.levertijd;
    historie.push(voorraad);
  }
  return {afname,minuut,voorraad,levering,ontvangen,gestart,goed,fout,stil,reden,verkocht,tekort,rij,historie,
    fractie:minuut===duur?1:t*2-minuut,leeftijd};
}

const tekst=(x,y,z)=>`<text x="${x}" y="${y}" font-size="18" fill="#16344b">${z}</text>`;
const blok=(x,y,w,h,kleur)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${kleur}"/>`;
function lijn(p,r,t,v){
  const f=v.flow===false?1:r.fractie;
  const transport=Math.max(0,2*f-1);
  const schuif=Math.max(0,1-2*f);
  const slag=r.reden==='Montage'||r.reden==='Afkeur'?Math.sin(Math.PI*f):0;
  const schap=i=>505-34*i;
  const detail=v.overlay==='Onderhoud';
  return tekst(24,30,`Minuut ${r.minuut} van 60 · ${r.reden||'Start'}`)+
    tekst(24,70,'Magazijn')+tekst(175,70,'Pers')+tekst(350,70,'Kaartplaatsen')+tekst(548,70,'Klant')+
    blok(25,160,590,12,'#405465')+blok(153,84,86,20,'#406887')+blok(185,99,20,16+slag*21,'#537d99')+
    blok(165,112+slag*21,60,8,'#28435a')+
    Array.from({length:r.voorraad},(_,i)=>blok(28+i%5*21,143-19*Math.floor(i/5),18,16,'#ba701e')).join('')+
    Array.from({length:p.kaarten},(_,i)=>blok(schap(i),128,31,32,'#d3e2e8')).join('')+
    (r.afname&&schuif>0?blok(schap(0)+82*(1-schuif),141,28,19,'#007e75'):'')+
    (r.reden==='Afkeur'?blok(180-45*transport,141,28,19,'#b54825'):'')+
    r.rij.map((a,i)=>blok(a.start===r.minuut?180+(schap(i)-180)*transport:schap(i)-34*(r.afname?schuif:0),141,28,19,'#007e75')).join('')+
    tekst(24,200,r.levering?`12 stuks onderweg tot minuut ${r.levering}`:'Geen bestelling onderweg')+
    tekst(420,200,`Vrije kaarten ${p.kaarten-r.rij.length}`)+
    (detail?tekst(24,246,`Werkcycli sinds onderhoud · ${r.leeftijd} van 14`)+blok(24,264,560,16,'#d3e2e8')+
      blok(24,264,r.leeftijd*40,16,r.leeftijd>=11?'#b54825':'#007e75')+tekst(24,318,'Vanaf 11 trilling, bij 13 afkeur, na 14 breuk.'):
      tekst(24,232,'Grondstof in stuks · oranje lijn = bestelpunt')+
      blok(26,336-4*p.punt,570,2,'#ba701e')+
      `<polyline points="${r.historie.map((n,i)=>[26+i*9.5,336-n*4].join(',')).join(' ')}" fill="none" stroke="#126587" stroke-width="4"/>`+
      tekst(26,357,'0 min')+tekst(530,357,'60 min'));
}

export const kanban=proef({
  stapIds:['kaart-terug','bestelpunt','breuk','beurt'],oefenen:{tijd:30},id:'kanban',title:'Kanban en onderhoud',summary:'Lever op tijd met weinig voorraad. In 30 seconden doorloop je 60 productieminuten.',
  redenering:{
    vraag:'Meer tijd tussen klanten betekent minder afnames per dienst. Bij een vol rek wacht de pers tot een kaart vrijkomt.',
    punt:'Bij een hoger bestelpunt gaat de bestelling eerder weg. Alleen als daarmee een tekort verdwijnt, kan de pers extra cycli maken.',
    levertijd:'Zolang de bestelling onderweg is, moet de pers het doen met wat er nog ligt. Bij een lege voorraad wacht de pers.',
    plan:'Een beurt kost tijd, maar kan afkeur en een langere reparatie voorkomen. Het aantal werkcycli bepaalt of dat in deze dienst gebeurt.'
  },
  overlays:['Voorraad','Onderhoud'],
  inputs:[s('kaarten','Kanbankaarten','st.',3,1,6),s('vraag','Tijd tussen klanten','min',1,1,4),
    s('punt','Bestelpunt','st.',3,0,10),s('levertijd','Levertijd','min',6,1,10),
    k('plan','Onderhoud',['Correctief','Preventief','Predictief']),s('interval','Preventief interval','cycli',10,4,16)],
  model:dienst,draw:lijn,speed:(p,r)=>r.minuut<duur?1:0,
  metrics:r=>[m('Grondstof',r.voorraad,'st.',0),m('Ontvangen',r.ontvangen,'st.',0),m('Goed gemaakt',r.goed,'st.',0),
    m('Geleverd',r.verkocht,'st.',0),m('Gemiste vraag',r.tekort,'st.',0),m('Afkeur',r.fout,'st.',0),
    m('Beschikbaarheid',100*(1-r.stil/(r.minuut||1)),'%'),m('Stilstand',r.stil,'min',0),
    m('Verlies bij € 20/min onderhoud en € 8 per afkeur',20*r.stil+8*r.fout,'€',0),m('OEE bij 1 stuk/min',100*r.goed/(r.minuut||1),'%')],
  steps:[
    ['Kaart terug','Een klant neemt een groen product af. De kaart komt vrij en de pers mag aanvullen. Een vol rek stopt de pers.',5,'Voorraad',{vraag:3}],
    ['Bestelpunt','Bij of onder de grens vertrekt één bestelling van twaalf. Voor zes minuten levertijd en één stuk per minuut is drie stuks krap.',5,'Voorraad'],
    ['Oorzaak zoeken','Waarom valt de pers uit? Slijtage geeft eerst trillingen, daarna maatfouten en dan breuk. Controleer die volgorde vóór je de oorzaak aanwijst.',6.6,'Onderhoud',{punt:9}],
    ['Vergelijk','Reparatie duurt vijf minuten. Een geplande beurt duurt twee. Predictief onderhoud volgt hier een perfect trillingssignaal. Vergelijk goede stuks per dienst met de ideale zestig.',6,'Onderhoud',{plan:'Predictief',punt:9}]
  ]},`Wat geeft een kaart vrij?|Afname|Een volle bak|Een storing|De klant maakt een plaats vrij.
Waarom stopt de pers bij een vol rek?|Alle kaarten zijn bezet|De pers is kapot|Er is geen vraag meer mogelijk|Elk product houdt een kaart vast.
Welke aanpak wacht op breuk?|Correctief|Preventief|Predictief|Reparatie volgt op uitval.
Wat geeft vroeg een waarschuwing?|Trilling|Klantnummer|Bestelpunt|Trilling hangt hier samen met slijtage.
Hoeveel kost vijf minuten stilstand bij € 20 per minuut?|#100|€|0.01|Vermenigvuldig vijf met twintig.
Hoeveel stuks vraagt zes minuten verbruik bij één per minuut?|#6|st.|0.01|Vermenigvuldig verbruik per minuut met levertijd.
Wat is de beschikbaarheid bij zes minuten stilstand op zestig?|#90|%|0.01|54 van de 60 minuten beschikbaar.
Wat is de OEE bij 48 goede stuks en een ideaal van 60?|#80|%|0.01|Deel goede productie door ideale productie.`);

// Vaste pseudoaselecte reeks voor herhaalbare vergelijkingen, in honderdsten mm.
export function kaart(p,t){
  let seed=873, fouten=0;
  const trek=()=>((seed=seed*16807%2147483647)/2147483647);
  const punten=[];
  const grens=30/Math.sqrt(p.n);
  for(let i=0;i<Math.min(16,1+Math.floor(t));i++){
    let som=0;
    for(let j=0;j<p.n;j++){
      const maat=10*Math.sqrt(-2*Math.log(trek()))*Math.cos(2*Math.PI*trek())+Math.max(0,i-6)*p.drift;
      if(Math.abs(maat)>p.tol) fouten++;
      som+=maat;
    }
    punten.push(som/p.n);
  }
  return {punten,grens,fouten,alarm:punten.filter(x=>Math.abs(x)>grens).length,
    risico:p.ernst*p.kans*p.detectie};
}
function grafiek(p,r,t,v){
  if(v.overlay==='FMEA'){
    const balk=(y,naam,n)=>tekst(30,y,naam+' · '+n)+blok(30,y+14,n/2,24,'#087a76');
    return tekst(30,46,'FMEA · vergelijk twee faalwijzen')+balk(100,'Maatfout',r.risico)+balk(190,'Los deksel (8 × 4 × 3)',96)+
      tekst(30,278,'Hoogste score eerst onderzoeken.')+tekst(30,312,'Beoordeel ernstige gevolgen ook apart.');
  }
  const y=x=>172-2.6*x;
  const punten=r.punten.map((waarde,i)=>[70+35*i,y(waarde)]);
  return tekst(22,28,'Gemiddelde per groep · afwijking in 0,01 mm')+
    [-r.grens,0,r.grens].map(a=>blok(64,y(a),538,2,a?'#b54825':'#57778a')+tekst(4,y(a)+5,Number(a.toFixed(1)).toLocaleString('nl-NL'))).join('')+
    `<polyline points="${punten.join(' ')}" fill="none" stroke="#286187" stroke-width="3"/>`+
    punten.map(([x,cy],i)=>`<circle cx="${x}" cy="${cy}" r="7" fill="${Math.abs(r.punten[i])>r.grens?'#b54825':'#007e75'}"/>`).join('')+
    tekst(36,304,'Oranje grenzen · stabiel proces rond 20 mm')+
    tekst(36,340,`Groep ${punten.length} van 16 · ${r.alarm} signalen`);
}
export const kwaliteit=proef({
  resetOnInput:false,stapIds:['steekproef','grenzen','verloop','fmea'],oefenen:{tijd:15},id:'kwaliteit',title:'Steekproef en regelkaart',summary:'Beslis over een partij en onderzoek het risico op maatfouten.',
  redenering:{
    n:'Je meet zestien groepen. De groepsgrootte bepaalt het aantal metingen en de spreiding van de gemiddelden. De risicoscores staan daar los van.',
    tol:'De tolerantie bepaalt welke losse metingen meetellen als fout. Je meet nog steeds evenveel stuks.',
    drift:'De afwijking loopt vanaf groep acht op. Toets individuele maten aan de tolerantie en groepsgemiddelden aan de regelgrenzen.',
    ernst:'Het risicogetal is de ernst maal de scores voor optreden en missen.',
    kans:'Hoe vaker het probleem voorkomt, hoe hoger de score voor optreden in het product van de drie scores.',
    detectie:'Als inspectie fouten vaker mist, wordt de detectiescore hoger. Vermenigvuldig die met de ernst en de score voor optreden.'
  },
  overlays:['Regelkaart','FMEA'],
  inputs:[s('n','Stuks per groep','st.',4,2,8),s('tol','Tolerantie ±','0,01 mm',20,10,35),
    s('drift','Verloop na groep 7','0,01 mm/groep',3,0,4),s('max','Toegestane fouten','st.',2,0,12),
    s('ernst','Ernst','',7,1,10),s('kans','Hoe vaak','',5,1,10),s('detectie','Kans op missen (score)','',4,1,10)],
  model:kaart,draw:grafiek,
  metrics:(r,p)=>[m('Gecontroleerd',r.punten.length*p.n,'st.',0),m('Buiten tolerantie',r.fouten,'st.',0),
    m('Partij',r.punten.length<16?'Nog meten':r.fouten>p.max?'Weigeren':'Aanvaarden'),
    m('Regelgrens ±',r.grens/100,'mm',3),m('Signalen',r.alarm,'',0),m('Risicogetal maatfout',r.risico,'',0)],
  steps:[
    ['Steekproef','Meet zestien groepen. Tel losse stuks buiten de tolerantie. Weiger de partij als de telling hoger is dan toegestaan. Een steekproef kan fouten missen.',2],
    ['Procesbewaking','De regelkaart volgt groepsgemiddelden. Het stabiele referentieproces heeft een bekende spreiding van 0,10 mm en gemiddelde 20 mm. De grenzen liggen op drie keer 0,10 gedeeld door de wortel uit de groepsgrootte.',4,'Regelkaart',{drift:0}],
    ['Verloop','Vanaf groep acht loopt de maat op. Onderzoek een punt buiten de grenzen, ook als het product nog past.',14,'Regelkaart',{tol:35}],
    ['FMEA','Vermenigvuldig ernst, optreden en moeilijkheid van detectie op schalen van 1 tot 10. Betere inspectie verlaagt de laatste score, maar voorkomt de oorzaak zelf niet.',15,'FMEA']
  ]},`Wat toets je aan de tolerantie?|Eén stuk|De groepsgrootte|De levertijd|De productspecificatie geldt per stuk.
Wat stelt een punt voor?|Groepsgemiddelde|Grootste maat|Kleinste maat|Alle metingen in de groep tellen even zwaar.
Wat doe je bij drie fouten als twee mogen?|Weigeren|Aanvaarden|Grenzen verruimen|Drie overschrijdt de afspraak.
Welke score daalt door betere detectie?|Kans op missen|Ernst|Optreden|Inspectie ontdekt een fout eerder.
Hoeveel metingen bij 16 groepen van vier?|#64|st.|0.01|Elke groep telt vier metingen.
Wat is het risicogetal voor 7 × 5 × 4?|#140|punten|0.01|Vermenigvuldig de drie scores.
Hoe ver ligt de bovenste regelgrens van het gemiddelde bij σ = 0,1 en n = 4, dus 3σ/√n?|#0.15|mm|0.001|De wortel uit vier is twee.
Wat doet verdubbeling van n met de regelgrenzen?|Ze worden smaller|Ze worden breder|Niets|Het gemiddelde varieert minder.`);

export function montage(p,t){
  const delen=p.borging==='Klikdeksel'?2:3;
  const speling=p.gat-p.as;
  const minimum=speling-2*p.tolerantie;
  const fout=p.volgorde==='Deksel eerst'?'Opening afgesloten':speling<0?'As klemt':'';
  const seconden=delen*3;
  // Stop zodra de onderkant van de as de bovenrand van de bus bereikt.
  const stop=p.volgorde==='Deksel eerst'?3:3*(215-80-78)/(215-78);
  const geblokkeerd=Boolean(fout)&&t>=stop;
  return {delen,speling,minimum,maximum:speling+2*p.tolerantie,fout,seconden,
    geblokkeerd,stap:Math.min(t,fout?stop:seconden)/3};
}
function doorsnede(p,r,t,v){
  const rest=i=>Math.max(0,Math.min(1,i-r.stap));
  const breedte=84-r.speling*3;
  const dicht=p.volgorde==='Deksel eerst';
  const yAs=dicht?78:215-137*rest(1);
  const yDeksel=dicht?191-170*rest(1):191-179*rest(2);
  const asX=dicht?115:320;
  const schroefX=430+102*rest(3);
  const label=(naam,x,y,doelX,doelY)=>v.labels===false?'':tekst(x,y,naam)+
    `<path d="M${x} ${y+5} L${doelX} ${doelY}" stroke="#16344b" stroke-width="1.5"/>`;
  return (
    blok(220,295,200,30,'#597384')+blok(220,215,58,80,'#597384')+blok(362,215,58,80,'#597384')+
    blok(asX-breedte/2,yAs,breedte,80,'#bf7921')+
    blok(210,yDeksel,220,24,'#087a76')+
    (r.delen===3?blok(420,yDeksel+20,10,39,'#087a76')+
      blok(schroefX,225,20,14,'#413e54')+blok(schroefX-48,229,48,6,'#413e54'):
      [210,420].map(x=>blok(x,yDeksel,10,42,'#087a76')).join(''))+
    label('Deksel',458,60,427,yDeksel+12)+label('As',70,62,asX-breedte/2,yAs+36)+
    tekst(20,352,r.geblokkeerd?r.fout:r.stap===r.delen?'Gemonteerd':'Schematisch · speling sterk uitvergroot'));
}
export const assembleren=proef({
  stapIds:['volgorde','passing','maatketen','klikrand'],id:'montage',title:'Ontwerp voor montage',summary:'Plaats de as in de bus en sluit de behuizing.',
  inputs:[k('volgorde','Volgorde',['As eerst','Deksel eerst']),k('borging','Borging',['Schroef','Klikdeksel']),
    s('as','Afwijking as t.o.v. 10 mm','µm',0,-8,8),s('gat','Afwijking gat t.o.v. 10 mm','µm',6,-8,8),
    s('tolerantie','Tolerantie per maat ±','µm',2,0,5)],
  redenering:{
    borging:'Het klikdeksel bespaart de losse schroef en daarmee één handeling van drie seconden.',
    as:'Trek de asmaat van de gatmaat af. De maten veranderen het aantal onderdelen niet.',
    gat:'De speling is de gatmaat min de asmaat. Het aantal onderdelen hangt af van de borging.',
    tolerantie:'Beide maatafwijkingen werken mee. Tel tweemaal de tolerantie bij de nominale speling op voor het maximum en trek die eraf voor het minimum.'
  },
  model:montage,draw:doorsnede,
  metrics:r=>[m('Losse delen naast bus',r.delen,'st.',0),m('Montagetijd',r.fout?(r.geblokkeerd?'Geblokkeerd':'Bezig'):r.seconden,r.fout?'':'s'),
    m('Nominale speling',r.speling,'µm'),m('Kleinste speling',r.minimum,'µm'),m('Grootste speling',r.maximum,'µm')],
  steps:[['Volgorde','Bekijk de delen uit elkaar. De as moet van boven in de bus. Sluit je eerst de bus af, dan kan de as er niet in.',0],
    ['Passing','Trek de asmaat af van de gatmaat. Een negatieve uitkomst betekent overlap. Deze montage heeft geen pers.',1.8,null,{as:6,gat:2}],
    ['Maatketen','Combineer het kleinste gat met de grootste as. Bij ±2 µm per maat kan de speling 4 µm kleiner zijn dan nominaal.',3],
    ['Minder delen','Een klikrand vervangt hier de schroef. Elke handeling duurt drie seconden. Onderzoek ook of demontage mogelijk moet blijven.',4,'Doorsnede',{borging:'Klikdeksel'}]]},
  `Welk deel plaats je eerst in de bus?|As|Deksel|Schroef|De as heeft een vrije opening nodig.
Wat vervangt de schroef?|Klikrand|Bus|As|De rand borgt het deksel.
Wat betekent negatieve speling?|Overlap|Vrij draaien|Groter gat|De as is groter dan de opening.
Hoe lang kosten drie handelingen van drie seconden?|#9|s|0.01|Tel de drie tijden op.
Hoeveel speling bij gat +6 en as +2 in µm?|#4|µm|0.01|Trek de asmaat af van de gatmaat.
Wanneer is de speling het kleinst?|Klein gat en grote as|Groot gat en kleine as|Beide groot|De twee afwijkingen werken samen.
Hoeveel minimale speling bij 6 µm nominaal en twee toleranties van ±2 µm?|#2|µm|0.01|Trek beide toleranties af.
Wat kan een nadeel zijn van een klikrand?|Lastige demontage|Meer losse schroeven|Grotere asdiameter|Een vergrendelde rand kan lastig bereikbaar zijn.`);
