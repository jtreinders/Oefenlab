import {les, choice, metric, begrens} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const fouten = [
  ['Poreusheid','Ingesloten gas','Een bel blijft gevangen wanneer de overgang naar vast metaal hem inhaalt.'],
  ['Slakinsluiting','Slak tussen laslagen','Een ingesloten stukje slak blijft als onregelmatige insluiting tussen gangen achter.'],
  ['Onvoldoende doorlassing','Las bereikt de wortel niet','De las vult het bovenste deel van de voeg. Aan de onderzijde blijft de wortel open.'],
  ['Bindingsfout','Vloeibaar metaal bindt plaatselijk niet aan de flank','Er blijft een smalle grens tussen lasmetaal en het plaatoppervlak in de voeg.'],
  ['Scheur','Krimp onder verhindering','In dit voorbeeld zet geremde krimp het gebied op trek en groeit een scheur. Er zijn ook andere scheurmechanismen.'],
  ['Randinkarteling','Uitgesmolten rand blijft ongevuld','Langs de lasteen blijft een groef over. De lasteen is de overgang van de rups naar het basismetaal.'],
  ['Vervorming','Ongelijke krimp','Na afkoelen buigen de plaatdelen. Hoe sterk hangt ook af van geometrie en opspanning.']
];
const stalenLas=`<defs>
  <linearGradient id="macrostaal" x2="0%" y2="100%"><stop stop-color="#f8f2e8"/>
  <stop offset=".46" stop-color="#bab4ac"/><stop offset="1" stop-color="#858b91"/></linearGradient>
  <linearGradient id="macrovoeg" x2="0%" y2="100%"><stop stop-color="#eae1d7"/>
  <stop offset=".75" stop-color="#8f8280"/><stop offset="1" stop-color="#d0c2b9"/></linearGradient>
  <linearGradient id="macrobad" x2="4%" y2="100%"><stop stop-color="#fff3ba"/>
  <stop offset=".40" stop-color="#ffab51"/><stop offset="1" stop-color="#b6422e"/></linearGradient>
  <pattern id="macrospoortjes" width="17" height="9" patternUnits="userSpaceOnUse">
  <path d="M1 3h7m6 3h3m-12 1h3" stroke="#424c58" stroke-opacity=".20" stroke-width=".8"/></pattern>
</defs>`;

export function lasfoutModel(p,t) {
  const klok=t%11;
  return {klok,nummer:fouten.findIndex(item=>item[0]===p.fout),vullen:begrens(klok/2.5),stollen:begrens((klok-2.5)/2.8),
    afkoelen:begrens((klok-5.3)/2.8)};
}
function vormFout(s) {
  if(s.nummer===0) return repeat(5,i=>{
    const f=s.klok*24;
    const y=[174,193,166,210,187][i];
    return c(293+[9,34,19,25,48][i],s.stollen===1?y:Math.max(y,233-f+i*7),[5,7,3,4,3][i],'#474752','#2e3544');
  });
  if(s.nummer===1)return pad('M294 192q14 -9 24 -7l17 -7 -3 8 -14 10 -16 3Z','#594e45','#423c39',1.8);
  if(s.nummer===3) return lijn('M390 158Q376 176 366 188Q360 201 345 211','#393746',4);
  if(s.nummer===4&&s.stollen>.5) {
    return `<path d="M321 150l3 13 -6 15 9 10 -3 11 8 15" fill="none" stroke="#2c303e" stroke-width="3"
      pathLength="1" stroke-dasharray="${begrens((s.stollen-.5)*2+s.afkoelen*.5)} 1"/>`;
  }
  return '';
}
function lasfout(p,s,t,v) {
  const kleur = s.stollen<1?'url(#macrobad)':'url(#macrovoeg)';
  // Vervorming: de bovenkant van de las is het breedst en krimpt daar het meest. De platen draaien om de wortel.
  const hoek = s.nummer===6?5*s.afkoelen:0;
  const rand = s.nummer===5&&s.vullen>.35 ? 'H236Q246 172 260 160' : 'H257';
  const lv = `M82 153${rand}L314 239v20H82Z`;
  const rv = 'M558 153H383L326 239v20H558Z';
  const krom = (d,kant) => `<g transform="rotate(${(kant*hoek).toFixed(2)} 320 252)">${pad(d,'url(#macrostaal)')}</g>`;
  const wortel=s.nummer===2?224:255;
  const yBegin = 239 - 93*s.vullen;
  const opening = 63*s.vullen-93*Math.tan(hoek*Math.PI/180);
  const las = `M${320-opening} ${yBegin}Q320 ${yBegin-16*s.vullen} ${320+opening} ${yBegin}L326 ${wortel}H314Z`;
  const vergroting=v.overlay==='Vergrote macrodoorsnede';
  return werkvloer()+stalenLas+
    `<g transform="${vergroting?'translate(-156 -96) scale(1.48)':''}">
    ${krom(lv,1)}${krom(rv,-1)}
    ${s.vullen>0?`<clipPath id="lasplaten"><path d="${lv}" transform="rotate(${hoek.toFixed(2)} 320 252)"/><path d="${rv}" transform="rotate(${(-hoek).toFixed(2)} 320 252)"/></clipPath><path d="${las}" clip-path="url(#lasplaten)" fill="none" stroke="#a384b6" stroke-width="22" stroke-linejoin="round" opacity="${(.75*s.vullen).toFixed(2)}"/>`:''}
    ${s.vullen>0?pad(las,kleur,'#715850',1.2):''}
    ${s.vullen>0&&s.stollen>0?pad(las,'url(#macrospoortjes)','none',0):''}
    ${s.vullen>.63?vormFout(s):''}
    ${s.vullen>.62&&s.stollen>.45?repeat(3,i=>lijn(`M${287+i*8} ${171+i*21}q${33-i*5} -14 ${67-i*13} 0`,'#78747b',.9)):''}
    </g>`+
    (vergroting?'':metLabels([['Basismetaal',117,98,165,161],
      ['Lasmetaal',528,105,337,171,'end'],...(s.vullen>.8?[['Warmte-beïnvloede zone',82,307,291,212]]:[]),['Wortel',547,307,323,250,'end']]))+
    text(s.klok<2.5?'Metaal vult de voeg':s.stollen<1?'Het lasbad stolt':'Beoordeel de doorsnede',320,335);
}
const foutNamen=fouten.map(f=>f[0]);
export const lasfoutModule=les({
  id:'lasnaadfouten',title:'Lasnaadfouten',summary:'Vergelijk zeven macrodoorsneden en oefen met het herkennen van vorm en oorzaak.',
  overlays:['Procesdoorsnede','Vergrote macrodoorsnede'],inputs:[choice('fout','Voorbeeldfout',foutNamen)],
  model:lasfoutModel,draw:lasfout,
  metrics:(s,p)=>[metric('Fase',s.vullen<1?'Vullen':s.stollen<1?'Stollen':'Afkoelen'),metric('Mogelijke oorzaak',fouten[s.nummer]?.[1]??'—')],
  oefenen:{vragen:fouten.map(([fout,oorzaak,uitleg],i)=>({
    id:'oorzaak-'+i,stap:'kijk',soort:'begrip',niveau:i<3?0:i<6?1:2,
    maak:()=>({
      tag:'bekijk de doorsnede',vraag:'Bekijk de gestolde las. Kies eerst de fout en daarna een mogelijke oorzaak.',
      params:{fout},t:8,dek:['Mogelijke oorzaak'],
      stappen:[
        keuzeStap('Herken de vorm','Welke fout zie je?',fout,[2,4].map(d=>{
          const ander=fouten[(i+d)%fouten.length];
          return [ander[0],ander[2]];
        }),{goedTekst:uitleg}),
        keuzeStap('Verklaar de fout','Welke oorzaak past bij dit voorbeeld?',oorzaak,[1,3].map(d=>{
          const ander=fouten[(i+d)%fouten.length];
          return [ander[1],'Die oorzaak past bij '+ander[0].toLowerCase()+'.'];
        }),{goedTekst:uitleg})
      ]
    })
  }))},
  stapIds:['fout-poreusheid','fout-slak','fout-doorlassing','fout-binding','fout-scheur','fout-inkarteling','fout-vervorming'],
  steps:fouten.map(([naam,,uitleg])=>[naam,uitleg,8,'Vergrote macrodoorsnede',{fout:naam}])
},`
Je ziet ronde donkere holtes. Welke fout past daarbij?|Poreusheid|Randinkarteling|Vervorming|Gasbellen kunnen bij stolling opgesloten raken en ronde holtes achterlaten.
Een onregelmatig vreemd deeltje zit tussen twee gangen. Welke fout past?|Slakinsluiting|Onvoldoende doorlassing|Vervorming|Slak kan tussen laslagen ingesloten blijven.
De wortel van de voeg blijft open. Welke fout past?|Onvoldoende doorlassing|Randinkarteling|Adhesieve lijmbreuk|Het lasmetaal heeft het onderste deel van de naad niet volledig verbonden.
Waardoor kan een insluiting tussen twee gangen ontstaan?|Slak blijft vóór de volgende gang achter|De plaat buigt als geheel|Het werkstuk is te ver ingezoomd|Een volgende laag kan achtergebleven slak afdekken en insluiten.
Wat onderscheidt een bindingsfout aan de flank van een open wortel?|Het defect volgt de zijwand van de voeg|De fout ligt altijd aan de buitenkant|Er zijn altijd ronde poriën|De flank kan plaatselijk onvoldoende versmelten terwijl de wortel wel is bereikt.
Je ziet een open groef direct naast de rups. Welke fout past?|Randinkarteling|Slakinsluiting|Interne porositeit|De groef ligt aan de lasteen, waar uitgesmolten materiaal niet is aangevuld.
Waarom kunnen platen na een las een hoek vormen?|Ongelijke krimp over de doorsnede|De lens maakt de plaat zwaarder|De ontwikkelaar drukt de plaat weg|De gelaste zone krimpt ongelijk. De resulterende vervorming hangt onder meer af van geometrie en opspanning.
Is één realistische doorsnede voldoende om de precieze oorzaak van een scheur te bewijzen?|Nee, proces- en materiaalkennis blijven nodig|Ja, elke scheurlijn heeft slechts één oorzaak|Ja, de lijnkleur identificeert de oorzaak|De doorsnede helpt het defect herkennen. Verschillende mechanismen kunnen tot scheuren leiden.
`);

const fotos=[
  {naam:'Proefstuk A',bestand:'inspectie-overlap.webp',focus:[.51,.50],detail:'Op de overlap is een regelmatig schubpatroon zichtbaar. Verkleuring is op zichzelf geen bewezen scheur of bindingsfout.'},
  {naam:'Proefstuk B',bestand:'inspectie-buis.webp',focus:[.50,.50],detail:'De rups op de buis is onregelmatig. Plaats, vorm en continuïteit kun je beschrijven. Uit deze foto volgt geen conclusie over de wortel.'},
  {naam:'Proefstuk C',bestand:'inspectie-onderbroken.webp',focus:[.53,.61],detail:'De echte rondlas is deels uitgevoerd. Rond de zichtbare naad ligt een verkleurde zone. Een gestopte las is iets anders dan bewezen interne porositeit.'}
];
const notitiesSleutel='laslab_visuele_inspectie_v1';
function fotobeeld(i,zoom=1,positie=0) {
  const foto=fotos[i];
  const bx=108, by=17, w=424, h=309;
  const cx=bx+w*begrens(foto.focus[0]+positie*.13,.18,.82);
  const cy=by+h*foto.focus[1];
  return werkvloer()+r(bx,by,w,h,'#273b50',6)+
    `<clipPath id="inspectiefoto"><rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="6"/></clipPath>
    <g clip-path="url(#inspectiefoto)"><image href="beelden/${foto.bestand}" x="${bx}" y="${by}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"
      transform="translate(${cx*(1-zoom)} ${cy*(1-zoom)}) scale(${zoom})"/></g>`+
    text(foto.naam,320,350);
}

function inspectieBediening(panel,herteken) {
  let i=0, zoom=1, positie=0, notities={};
  try {notities=JSON.parse(localStorage.getItem(notitiesSleutel))??{};} catch {}
  panel.innerHTML=`<h2>Bekijk en vergelijk</h2>
    <p>Beschrijf wat je ziet. Noteer de plek en maak onderscheid tussen je waarneming en je vermoeden.</p>
    <label class="machine-field">Foto<select id="inspectie-foto">${fotos.map((f,n)=>`<option value="${n}">${f.naam}</option>`).join('')}</select></label>
    <label class="machine-field">Vergroting <output id="inspectie-vergroting">1×</output><input id="inspectie-zoom" type="range" min="1" max="3" step=".25" value="1"></label>
    <label class="machine-field">Kijkpunt langs de foto<select id="inspectie-positie"><option value="-1">Links</option><option value="0" selected>Midden</option><option value="1">Rechts</option></select></label>
    <label class="machine-field">Mijn bevinding<textarea id="inspectie-notitie" rows="4" maxlength="700"></textarea></label>
    <button class="btn" type="button" id="inspectie-bewaar">Bewaar bevinding</button>
    <p class="small" id="inspectie-status" role="status"></p>`;
  const $=id=>panel.querySelector('#'+id);
  const notitie=$('inspectie-notitie');
  const status=$('inspectie-status');
  const toon=()=>{notitie.value=notities[i]??'';status.textContent='';};
  toon();
  const onthoud=()=>{notities[i]=notitie.value;};
  $('inspectie-foto').onchange=e=>{onthoud();i=+e.target.value;toon();herteken();};
  $('inspectie-zoom').oninput=e=>{zoom=e.target.valueAsNumber;$('inspectie-vergroting').value=zoom+'×';herteken();};
  $('inspectie-positie').onchange=e=>{positie=+e.target.value;herteken();};
  $('inspectie-bewaar').onclick=()=>{
    onthoud();
    try {localStorage.setItem(notitiesSleutel,JSON.stringify(notities));status.textContent='Bevinding opgeslagen in deze browser.';}
    catch {status.textContent='Opslag is hier geblokkeerd. Je bevinding blijft tijdens deze sessie zichtbaar.';}
  };
  return {draw:()=>fotobeeld(i,zoom,positie),reset(){
    i=0;zoom=1;positie=0;
    $('inspectie-foto').value='0';$('inspectie-zoom').value='1';$('inspectie-vergroting').value='1×';$('inspectie-positie').value='0';toon();
  }};
}

export const visueelModule=les({
  id:'visueel',title:'Visuele lasinspectie',summary:'Vergroot drie praktijkfoto’s, vergelijk de lasrupsen en bewaar je bevindingen.',
  overlays:['Praktijkfoto'],inputs:[choice('foto','Foto',fotos.map(f=>f.naam))],
  builder:inspectieBediening, model:p=>fotos.findIndex(f=>f.naam===p.foto),
  draw:(_,i)=>fotobeeld(Math.max(0,i)), speed:()=>0,metrics:()=>[],
  stapIds:['visueel-a','visueel-b','visueel-c'],
  steps:fotos.map(f=>[f.naam,f.detail,0,'Praktijkfoto',{foto:f.naam}])
},`
Wat kun je op een praktijkfoto het best beoordelen?|Oppervlaktevorm en continuïteit|Aanwezige poriën midden in het metaal|De kerfslagwaarde|Een foto toont alleen zichtbare delen aan het oppervlak.
Welk detail zie je op proefstuk A?|Een regelmatig schubpatroon|Een gesneden waterstraalsleuf|Een geboorde holte|De licht en donker afwisselende boogjes volgen de lasrups.
Welk proefstuk toont een duidelijk onregelmatige rups?|Proefstuk B|Proefstuk A|Geen van beide|Op de buis van proefstuk B heeft de rups zichtbaar wisselende vorm en hoogte.
Welke notitie is het meest bruikbaar?|Links op de buis loopt de rups onregelmatig|Alle lassen zijn fout|De plaat is misschien ooit warm geweest|Een bruikbare bevinding vermeldt locatie en concrete waarneming.
Waarom zeggen verkleuringen alleen weinig over de aanwezigheid van een scheur?|Warmte kan verkleuren zonder een open scheur te maken|Verkleuring toont altijd een doorlopende scheur|Een scheur kan alleen in een foto ontstaan|Beschrijf verkleuring eerst als waarneming. Kies zo nodig een geschikte aanvullende inspectie.
Welk proefstuk toont een deels uitgevoerde rondlas?|Proefstuk C|Proefstuk A|Proefstuk B|Op proefstuk C eindigt de zichtbare las terwijl de voeg verder rond de buis loopt.
Waarom kun je uit deze vergroting geen betrouwbare foutlengte in mm aflezen?|Een gekalibreerde schaal en opnamegeometrie ontbreken|Inzoomen vervangt een fysieke schaal|Een foto gebruikt altijd 1 beeldpunt per millimeter|Digitale vergroting verandert de weergave, niet de kalibratie.
Hoe beoordeel je een vermoeden van een interne bindingsfout?|Kies een geschiktere methode, bijvoorbeeld gekwalificeerd ultrasoon onderzoek|Accepteer de las op basis van glans|Vergroot alleen het beeld verder|Visuele inspectie bereikt de binnenkant niet. Een methode moet passen bij ligging, richting en materiaal.
`);
