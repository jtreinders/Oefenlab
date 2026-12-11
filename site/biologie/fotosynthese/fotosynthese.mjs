import { fotosynthese } from './model.mjs';
import { getal, grafiek, reeks, svg } from '../biologie-proeven/beeld.mjs';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.mjs';

const assen = {
  licht: { min:0, max:1600, tikken:[0,400,800,1200,1600], label:'Licht (µmol fotonen/m²/s)' },
  co2: { min:0, max:1500, tikken:[0,300,600,900,1200,1500], label:'CO₂ (ppm)' },
  temperatuur: { min:5, max:50, tikken:[5,15,25,35,45,50], label:'Bladtemperatuur (°C)' }
};
const begin = () => ({ licht:600, co2:420, temperatuur:25, as:'licht', zicht:'grafiek', referentie:null });

function bladgroenkorrel(s) {
  const stapels = [[206,113,5],[275,148,4],[349,100,6],[393,150,4],[184,171,4],[311,194,5]];
  const grana = stapels.map(([x,y,n]) => Array.from({length:n}, (_,i) =>
    `<rect x="${x-19}" y="${y + 6*i}" width="38" height="6" rx="3" fill="url(#schijf)" stroke="#284c35" stroke-width="1"/>`).join('')).join('');
  return svg('Sterk uitvergrote chloroplast met dubbel membraan, stroma en stapels thylakoïden.', `
    <defs><radialGradient id="stroma"><stop stop-color="#f6ffd8"/><stop offset="1" stop-color="#8ec77f"/></radialGradient>
      <linearGradient id="schijf" x2="0" y2="1"><stop stop-color="#7bad5a"/><stop offset="1" stop-color="#356742"/></linearGradient></defs>
    <rect width="560" height="330" rx="12" fill="#ecf4e9"/>
    <path d="M105 150C126 59 342 27 443 80C533 127 413 225 287 250C181 271 80 248 105 150Z" fill="#b9dda5" stroke="#31594a" stroke-width="5"/>
    <path d="M115 154C136 72 339 42 435 90C510 126 411 216 284 239C186 259 91 236 115 154Z" fill="url(#stroma)" stroke="#448167" stroke-width="3"/>
    <path d="M210 130Q238 141 275 161T351 117Q366 120 395 160M185 184Q246 175 272 161M275 165L311 210" fill="none" stroke="#57934f" stroke-width="6"/>
    ${grana}
    <path d="M47 48L78 72L68 76L109 115" stroke="#966203" stroke-width="${2 + 6 * s.licht / 1600}" fill="none"/>
    <path d="M110 115l-16 -5 10 -10Z" fill="#966203"/>
    <path d="M460 40L398 56M46 224L142 213M469 261L335 208" stroke="#314c49" fill="none" stroke-width="2"/>
    <g font-size="18"><text x="34" y="35">Licht</text><text x="532" y="33" text-anchor="end">Dubbel membraan</text>
      <text x="25" y="244">Stroma</text><text x="531" y="285" text-anchor="end">Stapel thylakoïden</text>
      <text x="280" y="307" text-anchor="middle" font-weight="700">Bladgroenkorrel</text></g>
  `,560,330);
}

function beeld(s) {
  const resultaat = fotosynthese(s);
  const waarden = [['Bruto',getal(resultaat.bruto)],['Ademhaling',getal(resultaat.ademhaling)],
    ['Netto',getal(resultaat.netto)],['Beperkend voor bruto',resultaat.beperkend.join(' / ')]];
  const tekst = 'Snelheden in µmol CO₂/m²/s. Netto = bruto − celademhaling.';
  if (s.zicht === 'foto') return {
    beeld:'<img src="../cellen/beelden/veld-waterpest.webp" alt="Microscoopfoto van de groene chloroplasten in meerdere waterpestcellen.">',
    tekst:'Bladgroenkorrels in waterpest, 400× vergroot. M. Aderholt, CC BY 4.0.'
  };
  if (s.zicht === 'korrel') return { beeld:bladgroenkorrel(s), waarden,
    tekst:'Chlorofyl in de thylakoïden vangt licht op. In het stroma gebruikt de plant CO₂ om suikers op te bouwen. ' + tekst };
  const x = assen[s.as];
  const serie = (instellingen, soort) => reeks(x.min,x.max,120,v => fotosynthese({ ...instellingen,[s.as]:v })[soort]);
  const reeksen = [{ naam:'Bruto',punten:serie(s,'bruto') },{ naam:'Netto',punten:serie(s,'netto') }];
  if (s.referentie) reeksen.push({ naam:'Netto referentie',punten:serie(s.referentie,'netto') });
  const rijen = [...new Set([...x.tikken,s[s.as]])].sort((a,b) => a-b).map(v => {
    const waarde = fotosynthese({ ...s,[s.as]:v });
    const rij = [v,waarde.bruto,waarde.netto];
    if (s.referentie) rij.push(fotosynthese({ ...s.referentie,[s.as]:v }).netto);
    return rij;
  });
  return { ...grafiek({naam:'Responscurve voor fotosynthese',x,y:{min:-16,max:30,tikken:[-10,0,10,20,30],label:'Snelheid (µmol CO₂/m²/s)'},
    reeksen, markering:[s[s.as],resultaat.bruto,resultaat.netto],rijen }), tekst, waarden };
}

startProef({
  id:'fotosyntheselab', begin, beeld, proef:'De beperkende factor vinden',
  instructie:'Verander licht, CO₂ en temperatuur. Onderzoek met de grafiek waar meer of minder CO₂ wordt opgenomen.',
  tip:'De stippellijn markeert je instelling. Bij een referentiecurve bewaart het lab je drie instellingen. Op de gekozen horizontale as verandert die ene factor voor beide curves.',
  doel:'Lees bruto en netto fotosynthese af en onderzoek welke factor de snelheid remt.',
  onderzoek:'<p>Bewaar de netto curve bij 420 ppm CO₂. Zet CO₂ lager en vergelijk bij weinig en bij veel licht. Kies daarna Temperatuur op de grafiekas. Zoek waar netto opname overgaat in afgifte.</p>',
  bediening:s => `<div class="pick">${keuze('Kies een weergave','zicht',{grafiek:'Grafiek',korrel:'Bladgroenkorrel',foto:'Microscoopfoto · waterpest'},s.zicht)}</div>
    <div class="proef-instellingen">${keuze('Factor op de horizontale as','as',{licht:'Licht',co2:'CO₂',temperatuur:'Temperatuur'},s.as)}
      ${schuif(s,'licht','Lichtintensiteit','µmol fotonen/m²/s',0,1600,20)}
      ${schuif(s,'co2','CO₂-concentratie','ppm',0,1500,20)}
      ${schuif(s,'temperatuur','Bladtemperatuur','°C',5,50,1)}</div>
    <div class="actions">${knop('referentie','Bewaar netto curve',true)} ${knop('wis','Wis referentie')} ${knop('beginwaarden','Beginwaarden')}</div>`,
  actie(s, actie) {
    if (actie === 'referentie') s.referentie = { licht:s.licht, co2:s.co2, temperatuur:s.temperatuur };
    else s.referentie = null;
  },
  lessen:[
    {naam:'Licht vangen en koolstof vastleggen',stappen:[
      ['De bladgroenkorrel','<p>In de <strong>chloroplast</strong> zit bladgroen, of chlorofyl. Het vangt licht op in de membranen van de thylakoïden.</p>',{zicht:'korrel'}],
      ['Van lichtenergie naar suikers','<p>De lichtreacties leveren energie en reducerend vermogen aan de reacties die <strong>CO₂ vastleggen</strong> in het stroma. De zuurstof die vrijkomt, ontstaat uit water.</p>',{zicht:'korrel',licht:1100}],
      ['Bruto en netto','<p>Cellen gebruiken suikers en geven CO₂ af. Dat gaat ook in het donker door. De <strong>netto opname</strong> is bruto vastlegging min afgifte door celademhaling.</p>',{licht:0}]
    ]},
    {naam:'Een grafiek lezen',stappen:[
      ['Licht wordt beperkend','<p>Volg de curve vanaf weinig licht. Extra licht helpt eerst. Op het vlakke deel is een andere factor beperkend.</p>',{licht:100,co2:420}],
      ['CO₂ verschuift het plafond','<p>Bij veel licht kan de plant met meer CO₂ meer vastleggen. Bij weinig licht liggen de netto curves op elkaar.</p>',{licht:1400,co2:1000,referentie:{co2:420,temperatuur:25}}],
      ['Temperatuur en compensatiepunt','<p>Bij een lage of hoge temperatuur is de bruto snelheid lager. De celademhaling neemt in dit bereik toe met temperatuur. Bij het <strong>compensatiepunt</strong> is netto nul.</p>',{as:'temperatuur',temperatuur:37,licht:1000,co2:900}]
    ]}
  ],
  vragen:[
    ['Waar vangt een plant licht op?','Welke structuur in de chloroplast bevat chlorofyl?', ['Het stroma','Thylakoïdmembranen','De celwand'],1,'Denk aan de membranen in de groene stapeltjes.','In de thylakoïdmembranen zit chlorofyl voor de lichtreacties.',{zicht:'korrel'}],
    ['Wat gebeurt er in het donker?','Een gezond blad ligt een korte tijd in het donker.', ['Netto geeft het CO₂ af','Netto is de opname positief','Bruto en netto zijn allebei nul'],0,'De cellen blijven ademen.','Bruto is nul. Celademhaling geeft CO₂ af, dus netto is negatief.',{licht:0}],
    ['Bereken netto','Bruto is 15 en celademhaling is 3 µmol CO₂/m²/s. Wat is netto?', ['18','5','12'],2,'De celademhaling geeft koolstofdioxide af.','Netto is 15 − 3 = 12 µmol CO₂/m²/s.'],
    ['De curve vlakt af','Je geeft meer licht. Bij veel licht blijft bruto gelijk. Welk onderzoek past hierbij?', ['Slechts dezelfde hoeveelheid licht opnieuw proberen','Verander alleen CO₂ en vergelijk de twee lichtcurves','Verander licht, CO₂ en temperatuur tegelijk'],1,'Verander één factor naast de factor op de horizontale as.','Als het plateau stijgt bij meer CO₂, was CO₂ daar beperkend.',{licht:1400,co2:1000,referentie:{co2:420,temperatuur:25}}],
    ['Een blad opwarmen','Een blad is al 42 °C. Bruto daalt bij verdere opwarming, terwijl ademhaling toeneemt.', ['Netto daalt','Netto blijft gelijk','Netto stijgt'],0,'Netto is bruto min ademhaling.','Minder vastlegging én meer afgifte verlagen netto.',{as:'temperatuur',temperatuur:42,licht:1000,co2:900}],
    ['Netto nul','Wat betekent het snijpunt van de netto curve met de nullijn?', ['Alle reacties stoppen','Alleen lichtreacties stoppen','Vastlegging en afgifte van CO₂ zijn even groot'],2,'Netto nul vertelt iets over de balans.','Celademhaling en bruto vastlegging kunnen allebei doorgaan.',{licht:20}]
  ],
  docent:`<p>Onderbouwmechanisme, met havo/vwo-verdieping over verzadiging, grafieken en netto gaswisseling. Representatief blad, geen gewaskalibratie. Bruto is 28 maal de kleinste van licht/(licht+240), CO₂/(CO₂+300) en een temperatuurcurve rond 27 °C. Bij bijna gelijke capaciteiten verschijnen meerdere factoren. De gekozen minimumregel maakt de overgang scherp. In echte bladeren werken factoren samen en veranderen huidmondjes, waterbeschikbaarheid en fotorespiratie mee. Ademhaling komt uit een illustratieve Q₁₀-benadering. CO₂ in het model is aangeboden CO₂ en geen meting in het blad.</p>
    <p>Bronnen <a href="https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis">OpenStax · Overview of Photosynthesis</a>,
    <a href="https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis">Light-Dependent Reactions</a> en
    <a href="https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules">Using Light Energy to Make Organic Molecules</a>.
    Microscoopfoto <a href="https://commons.wikimedia.org/wiki/File:Turgid_Elodea_Cells_under_400X_Magnification.jpg">M. Aderholt</a>,
    <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, bestaande uitsnede uit Cellen.</p>`
});
