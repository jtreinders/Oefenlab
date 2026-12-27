import {bolt, label, repeat, shaft, text} from '../machines/beeld.js';
import {les, choice, range, metric, begrens} from '../productietechniek/les.js';

const curves={'Voorbeeldstaal A':[440,150],'Voorbeeldstaal B':[360,110]};
const hefboom=100;
const exponents=(materiaal)=>{
  const [bijDuizend,bijMiljoen]=curves[materiaal];
  return {bijDuizend,b:(Math.log10(bijMiljoen)-Math.log10(bijDuizend))/3};
};
const curve=(materiaal,logN)=>{
  const {bijDuizend,b}=exponents(materiaal);
  return bijDuizend*10**(b*(logN-3));
};

/** Volledig wisselende nominale buigspanning, met een gekozen vermoeiingskerffactor. */
export function vermoeiing(p,t){
  const nominaal=32*p.kracht*hefboom/(Math.PI*p.diameter**3);
  const amplitude=nominaal*(p.kerf==='Scherpe overgang'?1.6:1);
  const {bijDuizend,b}=exponents(p.staal);
  const logN=3+Math.log10(amplitude/bijDuizend)/b;
  const geldig=logN>=3&&logN<=7;
  const cycli=10**(3+(t%10)*0.4);
  const verbruik=geldig?cycli/(10**logN):null;
  return {nominaal,amplitude,logN,geldig,cycli,verbruik,hoek:t*3.6};
}

function sNkromme(p,s) {
  const x = logN=>88+121*(logN-3);
  const top = Math.ceil(Math.max(s.amplitude,curves[p.staal][0])/100)*100;
  const y = mp=>284-207*mp/top;
  const labels = ['1.000','10.000','100.000','1.000.000','10.000.000'];
  const punten=Array.from({length:41},(_,i)=>`${x(3+i/10)},${y(curve(p.staal,3+i/10))}`).join(' ');
  return `<g class="chart">
    ${repeat(5,i=>`<path d="M${x(i+3)} 77V284 M88 ${y(top*i/4)}H572" stroke="#cfdae5"/>
      ${text(labels[i],x(i+3),310)}${text(top*i/4,79,y(top*i/4)+5,'end')}`)}
    <path d="M88 77V284H572" fill="none" stroke="#22354a" stroke-width="2"/>
    <polyline points="${punten}" fill="none" stroke="#105b83" stroke-width="3"/>
    <path d="M88 ${y(s.amplitude)}H572" stroke="#af471e" stroke-width="3" stroke-dasharray="6 4"/>
    ${s.geldig?`<circle cx="${x(s.logN)}" cy="${y(s.amplitude)}" r="6" fill="#fff" stroke="#22354a" stroke-width="3"/>`:''}
    ${text('Spanningsamplitude (MPa)',88,59,'start')}
    ${text('S–N-kromme (blauw) · amplitude (streeplijn)',572,27,'end')}
    ${text('Aantal cycli (logaritmische schaal)',572,342,'end')}
  </g>`;
}

// Krachtenschaal zoals in Druk: een vast lijntje van 1, 2 of 5 × 10^n newton; de langste pijl past in de ruimte.
function schaal(F,ruimte){
  const ruw=F/2,m=10**Math.floor(Math.log10(ruw)),per=[1,2,5,10].map(k=>k*m).find(v=>v>=ruw*(1-1e-9)),lijn=ruimte/2;
  return {L:F/per*lijn,lijntje:(x,y)=>`<g class="krachtenschaal"><path d="M${x} ${y-6}V${y+6}M${x} ${y}H${x+lijn}M${x+lijn} ${y-6}V${y+6}" fill="none" stroke="#22354a" stroke-width="3"/>${text(per.toLocaleString('nl-NL')+' N',x+lijn+8,y+5,'start')}</g>`};
}
function teken(p,s,t,v){
  if(v.overlay==='S–N-kromme')return sNkromme(p,s);
  const F=schaal(p.kracht,72);
  const scheur=s.verbruik===null?0:begrens((s.verbruik-0.65)/0.35);
  const fase=s.hoek*180/Math.PI;
  const rechts=scheur>=1?18:0, stuk=!s.geldig&&s.logN<3;
  // De doorbuiging is sterk vergroot getekend. Boven staat trek, onder druk; het materiaalpunt draait van de ene naar de andere kant.
  const buig=Math.min(7,1.5+s.nominaal/45), half=18+(p.diameter-16)/2, h=s.hoek, punt=Math.sin(h), voor=Math.cos(h);
  const kleur=punt<-.15?'#c2410c':punt>.15?'#1d5fa8':'#66788a', spanning=punt<-.15?'trek':punt>.15?'druk':'geen spanning';
  return `<rect x="76" y="106" width="116" height="160" fill="url(#snede)" stroke="#22354a" stroke-width="2"/>
    ${bolt(102,136,9)}${bolt(102,238,9)}
    ${shaft(155,182,154,58)}
    <path d="M296 153H${p.kerf==='Scherpe overgang'?315:307}L328 164V200L307 211H296Z" fill="url(#staal)" stroke="#22354a" stroke-width="2"/>
    <g transform="translate(${rechts} 0) rotate(${buig.toFixed(2)} 328 182)">${shaft(328,182,191,36+(p.diameter-16))}
    <path d="M334 ${182-half+3}H470" stroke="#e0561f" stroke-width="5" opacity="${Math.min(1,.35+s.amplitude/500)}"/><path d="M334 ${182+half-3}H470" stroke="#1d5fa8" stroke-width="5" opacity="${Math.min(1,.35+s.amplitude/500)}"/>
    <g transform="translate(432 182) scale(.43 1)"><g transform="rotate(${fase})">
      <circle r="30" fill="url(#gietwerk)" stroke="#30495d" stroke-width="3"/><path d="M0 -26V-13" stroke="#ad461e" stroke-width="6"/>${bolt(0,0,9)}</g></g>
    ${voor>-.05?`<circle cx="340" cy="${(182+(half-4)*punt).toFixed(1)}" r="6" fill="${kleur}" stroke="#fff" stroke-width="2"/>${scheur>0?`<path d="M331 ${(182+(half-2)*punt-5).toFixed(1)}l${(5*scheur).toFixed(1)} ${(4+7*scheur).toFixed(1)}l-3 ${(5+9*scheur).toFixed(1)}" fill="none" stroke="#7a1d0c" stroke-width="3"/>`:''}`:''}</g>
    ${text('trek (uitgerekt)',352,150-half+18,'start')}${text('druk (ingedrukt)',352,232+half/2,'start')}
    ${voor>-.05?text('punt: '+spanning,250,258):text('punt: achterkant',250,258)}
    <path d="M492 ${155-F.L}V155" stroke="#af471e" stroke-width="${Math.min(4,F.L/8)}" marker-end="url(#pijl)"/>${F.lijntje(40,38)}
    ${label('Inklemming',73,73,137,123)}${label('Overgang',262,113,318,159)}
    ${label('Constante dwarslast',566,62,495,155-F.L/2,'end')}
    ${label('Meedraaiende markering',561,274,430,208,'end')}
    ${text(stuk?'Te zwaar belast: de as breekt al binnen duizend omwentelingen.':!s.geldig?'Zo licht belast dat de voorbeeldkromme geen levensduur geeft.':scheur>=1?'Modellevensduur bereikt':scheur>0?'Scheurgroei in de onderwijsdoorsnede':'Elke omwenteling wisselen trek en druk. Doorbuiging vergroot getekend.',320,334)}`;
}

export const vermoeiingModule=les({
  id:'vermoeiing',title:'Vermoeiing van een draaiende as',
  summary:'De kracht blijft omlaag wijzen terwijl het materiaal draait. Volg wisselende buigspanning en de S–N-kromme.',
  overlays:['Doorsnede','S–N-kromme'],model:vermoeiing,draw:teken,speed:()=>0.8,
  inputs:[range('kracht','Dwarslast op 100 mm','N',700,200,1400,50),range('diameter','Asdiameter','mm',16,12,25),
    choice('kerf','Asvorm',['Vloeiende overgang','Scherpe overgang']),choice('staal','Materiaal',['Voorbeeldstaal A','Voorbeeldstaal B'])],
  metrics:s=>[metric('Nominale buigspanning',s.nominaal,'MPa',0),metric('Spanningsamplitude bij overgang',s.amplitude,'MPa',0),
    metric('Afgelezen modellevensduur',s.geldig?10**s.logN:'Buiten de voorbeeldkromme',s.geldig?'cycli':'',0),
    metric('Doorlopen cycli',s.cycli,'cycli',0)],
  stapIds:['draaien-buigen','levensduur','overgang'],
  steps:[
    ['Draaien en buigen','De kracht werkt steeds in dezelfde richting. Een materiaalpunt draait van de trekzijde naar de drukzijde en weer terug.',1,'Doorsnede'],
    ['Van spanning naar levensduur','Op de S–N-kromme lees je bij een amplitude het aantal cycli af. Eén stap op de x-as is tien keer zoveel cycli.',4,'S–N-kromme'],
    ['Onderzoek de overgang','Vergelijk bij dezelfde nominale spanning een scherpe en vloeiende overgang. Welke verandering geeft de grootste winst in cycli?',6,'S–N-kromme',{kerf:'Scherpe overgang'}]
  ],
},`
Waarom wisselt de spanning in één materiaalpunt?|Het punt draait tussen trek- en drukzijde|De kracht verandert van richting|Het staal smelt elke ronde|De richting van de belasting blijft gelijk ten opzichte van de vloer.
Wat staat op de S-as van deze kromme?|Spanningsamplitude|Snelheid van de as|Smeerolievolume|S geeft aan hoe groot de wisselende spanning is.
Wat stelt N voor?|Aantal belastingscycli|Normaalkracht|Aantal lagers|N telt de herhalingen van de cyclus.
Wat doet een scherpe overgang bij gelijke nominale spanning?|De lokale amplitude neemt toe|De kracht begint omhoog te wijzen|Het staal wordt vanzelf sterker|Een kerf maakt de wisselende spanning plaatselijk groter.
Wat doet een grotere diameter bij gelijke dwarslast?|De nominale buigspanning daalt|De spanning stijgt evenredig|De wisselende belasting verdwijnt|De nominale buigspanning is omgekeerd evenredig met de derde macht van de diameter.
Hoeveel keer neemt het aantal cycli toe bij twee stappen op deze logaritmische x-as?|Honderd keer|Twee keer|Twintig keer|Twee machten van tien geven samen honderd.
Bereken de lokale amplitude bij 140 MPa nominale spanning en vermoeiingskerffactor 1,6.|#224|MPa|0.1|140 × 1,6.
`);
