import { diffusie, dodeRuimte, ventilatie, verzadiging, zuurstofinhoud } from './vwo-model.mjs';
import { getal, grafiek, reeks, svg } from '../biologie-proeven/beeld.mjs';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.mjs';

const p50opties = { laag:3.0, normaal:3.5, hoog:4.3 };
const begin = () => ({ zicht:'blaasje', teug:0.5, frequentie:14, luchtdruk:101, dikte:1, duur:0.75, co2:'normaal', po2:5.3, hb:15 });
const druk = n => `${getal(n)} kPa`;

function blaasje(v, einde, s) {
  const rand = '#9b665e';
  const dikte = 4 + 3*s.dikte;
  const o2Voor = v.aO2 >= 5.3;
  const co2Voor = v.aCO2 >= 6.1;
  const bloedkleur = einde.po2 >= 8 ? '#ba5353' : '#855478';
  const cel = (x,y,kleur,hoek) => `<g transform="translate(${x} ${y}) rotate(${hoek})">
    <ellipse rx="23" ry="12" fill="${kleur}" stroke="#6b3652" stroke-width="2"/><ellipse rx="12" ry="5" fill="#ecc4c3" fill-opacity=".72"/>
  </g>`;
  return svg('Sterk uitvergrote doorsnede van één longblaasje. Tussen lucht en het haarvat zit een dunne barrière. Pijlen voor zuurstof en koolstofdioxide volgen de drukverschillen.', `
    <defs><radialGradient id="luchtruimte" cx=".49" cy=".2"><stop stop-color="#fff"/><stop offset="1" stop-color="#daeef3"/></radialGradient>
      <linearGradient id="bloed"><stop stop-color="#a595bb"/><stop offset="1" stop-color="#eab6b3"/></linearGradient>
      <marker id="diffpijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5Z" fill="#253b5b"/></marker></defs>
    <rect width="560" height="340" rx="12" fill="#f3f5f8"/>
    <path d="M221 0v42C181 23 123 34 110 75C73 73 43 112 57 153C35 187 68 221 98 220C140 232 159 213 205 214C254 212 272 230 310 221C351 210 371 216 409 223C451 233 485 213 497 190C511 161 502 132 477 116C485 74 438 51 410 62C388 29 346 28 327 43V0"
      fill="url(#luchtruimte)" stroke="${rand}" stroke-width="4"/>
    <path d="M81 226C146 251 158 224 211 226C261 228 269 247 312 235C359 222 374 228 409 235C443 242 469 231 506 211"
      fill="none" stroke="#996772" stroke-width="${dikte}"/>
    <path d="M23 221C129 304 152 255 214 258C257 260 271 276 318 264C355 255 374 257 409 265C447 274 483 252 539 218"
      fill="none" stroke="#905a6d" stroke-width="35" stroke-linecap="round"/>
    <path d="M23 221C129 304 152 255 214 258C257 260 271 276 318 264C355 255 374 257 409 265C447 274 483 252 539 218"
      fill="none" stroke="url(#bloed)" stroke-width="30" stroke-linecap="round"/>
    ${cel(87,257,'#855478',17)}${cel(143,268,'#915779',-13)}${cel(350,261,bloedkleur,-7)}${cel(464,258,bloedkleur,-22)}
    <g font-size="17"><text x="280" y="77" text-anchor="middle" font-weight="700">Lucht in het longblaasje</text>
      <text x="280" y="103" text-anchor="middle">pO₂ ${druk(v.aO2)} · pCO₂ ${druk(v.aCO2)}</text>
      <text x="210" y="152" text-anchor="middle" font-weight="700">O₂</text><text x="322" y="152" text-anchor="middle" font-weight="700">CO₂</text>
      <text x="18" y="314">Bloed komt aan</text><text x="542" y="314" text-anchor="end">Bloed stroomt weg</text>
      <text x="542" y="183" text-anchor="end">Barrière</text>
      <path d="M498 187l-30 27" stroke="#253b5b" fill="none"/></g>
    <path d="M210 ${o2Voor ? 162 : 253}V${o2Voor ? 248 : 166}" stroke="#253b5b" stroke-width="${2 + Math.min(4,Math.abs(v.aO2-5.3)/3)}" marker-end="url(#diffpijl)"/>
    <path d="M322 ${co2Voor ? 162 : 253}V${co2Voor ? 248 : 166}" stroke="#253b5b" stroke-width="${2 + Math.min(4,Math.abs(v.aCO2-6.1))}" stroke-dasharray="6 4" marker-end="url(#diffpijl)"/>
  `,560,340);
}

function grafiekVentilatie(s,v) {
  const serie = soort => reeks(10,24,14,f => ventilatie({...s,frequentie:f})[soort]);
  const tikken = [10,14,18,22,24];
  return grafiek({ naam:'Minuutventilatie en alveolaire ventilatie',
    x:{min:10,max:24,tikken,label:'Ademfrequentie (/min)'}, y:{min:0,max:24,tikken:[0,6,12,18,24],label:'Ventilatie (L/min)'},
    reeksen:[{naam:'Minuutventilatie',punten:serie('minuut')},{naam:'Alveolair',punten:serie('alveolair')}],
    markering:[s.frequentie,v.minuut,v.alveolair],
    rijen:[...new Set([...tikken,s.frequentie])].sort((a,b)=>a-b).map(f => {
      const meting = ventilatie({...s,frequentie:f});
      return [f,meting.minuut,meting.alveolair];
    }) });
}

function grafiekDiffusie(s,v,einde) {
  const serie = soort => reeks(0,0.8,80,t => diffusie(t,v,s.dikte)[soort]);
  const tikken = [0,0.2,0.4,0.6,0.8];
  return grafiek({ naam:'Partiële druk in het bloed tijdens passage langs het longblaasje',
    x:{min:0,max:0.8,tikken,label:'Contacttijd (s)'}, y:{min:0,max:20,tikken:[0,5,10,15,20],label:'Partiële druk (kPa)'},
    reeksen:[{naam:'Bloed pO₂',punten:serie('po2')},{naam:'Bloed pCO₂',punten:serie('pco2')},
      {naam:'Alveolair pO₂',punten:[[0,v.aO2],[0.8,v.aO2]]},{naam:'Alveolair pCO₂',punten:[[0,v.aCO2],[0.8,v.aCO2]]}],
    markering:[s.duur,einde.po2,einde.pco2],
    rijen:[...new Set([...tikken,s.duur])].sort((a,b)=>a-b).map(t => {
      const meting = diffusie(t,v,s.dikte);
      return [t,meting.po2,meting.pco2,v.aO2,v.aCO2];
    }) });
}

function grafiekHb(s,p50) {
  const tikken = [0,4,8,12,16,20];
  return grafiek({ naam:'Hemoglobineverzadiging bij gelijkblijvende en veranderde affiniteit',
    x:{min:0,max:20,tikken,label:'pO₂ bloed (kPa)'}, y:{min:0,max:100,tikken:[0,25,50,75,100],label:'Hb-verzadiging (%)'},
    reeksen:[{naam:'Gekozen CO₂/pH',punten:reeks(0,20,100,p=>verzadiging(p,p50))},
      {naam:'Normale CO₂/pH',punten:reeks(0,20,100,p=>verzadiging(p))}],
    markering:[s.po2,verzadiging(s.po2,p50)],
    rijen:[...new Set([...tikken,p50,s.po2])].sort((a,b)=>a-b).map(p=>[p,verzadiging(p,p50),verzadiging(p)]) });
}

function beeld(s) {
  const v = ventilatie(s);
  const einde = diffusie(s.duur,v,s.dikte);
  const p50 = p50opties[s.co2];
  if (s.zicht === 'hb') return {
    ...grafiekHb(s,p50), tekst:'Bij hoger CO₂ en lagere pH schuift de curve naar rechts. Bij dezelfde pO₂ is dan minder hemoglobine bezet.',
    waarden:[['Gekozen pO₂',druk(s.po2)],['Hb-verzadiging',`${getal(verzadiging(s.po2,p50))}%`],
      ['P₅₀',druk(p50)],['O₂-inhoud bloed',`${getal(zuurstofinhoud(s.po2,p50,s.hb))} mL/dL`]]
  };
  if (s.zicht === 'ventilatie') return {
    ...grafiekVentilatie(s,v), tekst:'Bij elke teug vult een deel van de lucht de dode ruimte. Alleen de rest draagt bij aan alveolaire ventilatie.',
    waarden:[['Minuutventilatie',`${getal(v.minuut)} L/min`],['Alveolair',`${getal(v.alveolair)} L/min`],
      ['Dode ruimte per teug',`${getal(dodeRuimte)} L`],['Alveolaire pCO₂',druk(v.aCO2)],['Alveolaire pO₂',druk(v.aO2)]]
  };
  const richting = (start, doel) => Math.abs(start-doel) < 0.005 ? 'geen netto verplaatsing' : start < doel ? 'naar het bloed' : 'naar het longblaasje';
  return {
    ...(s.zicht === 'diffusie' ? grafiekDiffusie(s,v,einde) : {beeld:blaasje(v,einde,s)}),
    tekst:`Bij aankomst diffundeert O₂ ${richting(5.3,v.aO2)} en CO₂ ${richting(6.1,v.aCO2)}. Bij langer contact nadert de druk in het bloed de alveolaire druk.`,
    waarden:[['Alveolair pO₂',druk(v.aO2)],['Alveolair pCO₂',druk(v.aCO2)],
      ['Eind-pO₂ bloed',druk(einde.po2)],['Eind-pCO₂ bloed',druk(einde.pco2)],
      ['Hb-verzadiging eind',`${getal(verzadiging(einde.po2,p50))}%`]]
  };
}

startProef({
  id:'ademhaling-vwo', begin, beeld, proef:'Van lucht tot bloed onderzoeken',
  doel:'Bereken ventilatie en lees diffusie en zuurstofbinding af.',
  instructie:'Stel een proef in rond ventilatie, diffusie of hemoglobine. Bekijk hoe de metingen veranderen.',
  tip:'Stel bij Hb-curve de pO₂ van het bloed rechtstreeks in. Bij longblaasje en diffusie berekent de proef die pO₂ uit ventilatie en contacttijd. De ingestelde CO₂/pH voor Hb is een apart experiment.',
  onderzoek:'<p>Vergelijk 0,5 L × 18 ademteugen met 0,9 L × 10 ademteugen. Beide geven 9 L/min. Bereiken evenveel liters per minuut de longblaasjes? Zet daarna de Hb-curve op 5,3 kPa. Verander CO₂/pH en voorspel wat er bij dezelfde druk met de zuurstofinhoud gebeurt.</p>',
  bediening:s=>`<div class="pick">${keuze('Kies een weergave','zicht',{blaasje:'Longblaasje',ventilatie:'Ventilatiegrafiek',diffusie:'Diffusiegrafiek',hb:'Hb-curve'},s.zicht)}</div>
    <div class="proef-instellingen">
      <details class="proef-uitleg" open><summary>Ventilatie en omgeving</summary>
        ${schuif(s,'teug','Teugvolume','L',0.45,0.9,0.05)}
        ${schuif(s,'frequentie','Ademfrequentie','/min',10,24,1)}
        ${schuif(s,'luchtdruk','Luchtdruk buiten','kPa',75,101,1)}
      </details><details class="proef-uitleg"><summary>Diffusie</summary>
        ${schuif(s,'dikte','Relatieve barrièredikte','×',1,5,0.5)}
        ${schuif(s,'duur','Contacttijd bloed','s',0.15,0.8,0.05)}
      </details><details class="proef-uitleg"><summary>Hemoglobine en CO₂</summary>
        ${keuze('CO₂/pH bij hemoglobine','co2',{laag:'Lager CO₂ · hogere pH',normaal:'Normale CO₂ en pH',hoog:'Hoger CO₂ · lagere pH'},s.co2)}
        ${schuif(s,'po2','pO₂ bij de Hb-curve','kPa',0,20,0.1)}
        ${schuif(s,'hb','Hemoglobineconcentratie','g/dL',6,18,1)}
      </details>
    </div><div class="actions">${knop('beginwaarden','Beginwaarden')}</div>`,
  // Laat bij een bediening in een ander domein de bijbehorende grafiek zien.
  instelling(s, veld) {
    if (['po2','hb','co2'].includes(veld)) s.zicht = 'hb';
    else if (['dikte','duur'].includes(veld)) s.zicht = 'diffusie';
    document.querySelector('[data-instelling="zicht"]').value = s.zicht;
  },
  lessen:[
    {naam:'Van ventilatie naar diffusie',stappen:[
      ['Minuutventilatie en dode ruimte','<p>Minuutventilatie is teugvolume × ademfrequentie. Trek van elke teug ongeveer 0,15 L <strong>anatomische dode ruimte</strong> af om alveolaire ventilatie te schatten. Die lucht zit bijvoorbeeld in de luchtpijp.</p>',{zicht:'ventilatie',teug:0.5,frequentie:18}],
      ['Partiële druk','<p>Elk gas draagt een deel bij aan de totale druk. Dat deel heet de <strong>partiële druk</strong>. Netto diffusie gaat van hoge naar lage partiële druk. De richting kan voor O₂ en CO₂ verschillen.</p>',{zicht:'blaasje'}],
      ['Diffusie kost tijd','<p>Een dunne wand en groot oppervlak bevorderen de gaswisseling. Bij een dikke barrière of weinig contacttijd bereikt het bloed de alveolaire pO₂ soms nog niet.</p>',{zicht:'diffusie',dikte:5,duur:0.25}]
    ]},
    {naam:'Zuurstof binden en afgeven',stappen:[
      ['Partiële druk en verzadiging','<p>pO₂ hoort bij opgeloste zuurstof. Het meeste zuurstof zit gebonden aan <strong>hemoglobine</strong> (Hb). Verzadiging is het percentage bezette bindingsplaatsen. Bij P₅₀ zijn die half bezet.</p>',{zicht:'hb',po2:3.5}],
      ['Het Bohr-effect','<p>Actieve weefsels produceren CO₂. Daardoor kan de pH dalen. Hemoglobine houdt O₂ dan minder sterk vast. Aflezen bij dezelfde pO₂ laat zien hoeveel zuurstof makkelijker vrijkomt.</p>',{zicht:'hb',co2:'hoog',po2:5.3}],
      ['Inhoud is iets anders dan percentage','<p>Bij dezelfde pO₂ en pH kunnen twee bloedmonsters even verzadigd zijn. Met minder hemoglobine zijn er minder plaatsen en bevat het bloed minder gebonden O₂ per deciliter.</p>',{zicht:'hb',po2:13,hb:8}]
    ]}
  ],
  vragen:[
    ['Dode ruimte aftrekken','Je ademt 0,50 L per teug, 12 keer per minuut. De dode ruimte is 0,15 L. Wat is de alveolaire ventilatie?', ['6,00 L/min','4,20 L/min','1,80 L/min'],1,'Trek 0,15 L van elke teug af vóór je vermenigvuldigt.','(0,50 − 0,15) × 12 = 4,20 L/min.',{zicht:'ventilatie',frequentie:12}],
    ['Diffusierichting van O₂','Een longblaasje heeft pO₂ 13 kPa. Aankomend bloed heeft pO₂ 5,3 kPa.', ['Netto O₂ naar het longblaasje','Geen netto transport','Netto O₂ naar het bloed'],2,'Vergelijk de partiële druk van hetzelfde gas.','O₂ diffundeert naar het bloed waar de pO₂ lager is.',{zicht:'blaasje'}],
    ['Een dikkere barrière','De contacttijd en druk aan beide zijden blijven gelijk bij de start. Wat verandert als de barrière dikker wordt?', ['De druk in het bloed verandert trager','De druk in het bloed verandert sneller','De diffusierichting draait altijd om'],0,'De afstand tussen lucht en bloed neemt toe.','De concentraties en partiële drukken naderen trager hun evenwicht.',{zicht:'diffusie',dikte:5,duur:0.25}],
    ['Hoger de berg op','Je ademt dezelfde hoeveelheid lucht per minuut. Wat gebeurt er met alveolaire pO₂ als de luchtdruk daalt?', ['Die pO₂ stijgt','Die pO₂ daalt','Die pO₂ blijft gelijk'],1,'Het zuurstofpercentage van de buitenlucht verandert nauwelijks. Kijk naar de totale druk.','Bij dezelfde zuurstoffractie geeft lagere luchtdruk een lagere ingeademde pO₂.',{zicht:'blaasje',luchtdruk:75}],
    ['CO₂ en zuurstofafgifte','Bij dezelfde pO₂ stijgt CO₂ en daalt de pH in actief weefsel. Wat doet hemoglobine?', ['Het bindt sterker','Het houdt evenveel vast','Het geeft makkelijker O₂ af'],2,'Lees de verschoven curve bij dezelfde x-waarde.','Door het Bohr-effect daalt de verzadiging bij gelijke pO₂.',{zicht:'hb',co2:'hoog'}],
    ['Even verzadigd, minder Hb','Twee bloedmonsters zijn 98% verzadigd. In één monster is de Hb-concentratie lager. Welk bevat meer O₂ bij dezelfde pO₂?', ['Het monster met meer Hb','Het monster met minder Hb','Beide bevatten evenveel'],0,'Een percentage vertelt niets over het aantal beschikbare plaatsen.','Meer hemoglobine biedt meer bindingsplaatsen per deciliter.',{zicht:'hb',hb:8,po2:13}]
  ],
  docent:`<p>Vwo bovenbouw. In stationaire toestand schat het model P<sub>A</sub>CO₂ via 115,1 × V̇CO₂/V̇<sub>A</sub> in kPa en P<sub>A</sub>O₂ via 0,2095 × (luchtdruk − 6,27) − P<sub>A</sub>CO₂/0,8. CO₂-productie staat vast op 0,20 L/min. In werkelijkheid veranderen ook ademprikkel en doorbloeding. Er is één homogeen longcompartiment, zonder shunt, V/Q-verschillen of hoogteadaptatie. Druk in het bloed nadert de alveolaire druk exponentieel; de gekozen tijdconstanten illustreren diffusie. Het Hb-model gebruikt een Hill-curve (n = 2,7) met aparte P₅₀-scenario's voor CO₂/pH. Het rekent pH niet uit alveolair CO₂ uit. CO₂-transport als bicarbonaat en het Haldane-effect zijn niet afzonderlijk doorgerekend. De parameters zijn bedoeld voor lesproeven.</p>
    <p>Bronnen <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing">OpenStax · Breathing</a>,
    <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange">Gas Exchange</a> en
    <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases">Transport of Gases</a>.</p>`
});
