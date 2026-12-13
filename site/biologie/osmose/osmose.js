import { beginVolume, osmoseStap, osmoseToestand, toniciteit, zwelgrens } from './model.js';
import { getal, svg } from '../biologie-proeven/beeld.js';
import { keuze, knop, schuif, startProef } from '../biologie-proeven/proef.js';

const begin = () => ({ cel: 'plant', bad: 300, volume: beginVolume, stap: 0, zicht: 'cel' });
const reset = s => Object.assign(s, { volume: beginVolume, stap: 0 });
const punt = (x,y) => `<rect x="${x-4}" y="${y-4}" width="8" height="8" rx="1" fill="#803e8a" stroke="#382449"/>`;
const water = (x,y) => `<g transform="translate(${x} ${y})" stroke="#382449" stroke-width=".8">
  <circle cx="-3.2" cy="-2.7" r="2.4" fill="white"/><circle cx="3.2" cy="-2.7" r="2.4" fill="white"/><circle r="3.3" fill="#dd474f"/></g>`;
// Een vaste verdeling over een denkbeeldig meetvak. Meer deeltjes betekent grotere dichtheid.
function meetvak(aantal, x, y, breedte, hoogte) {
  return Array.from({ length:aantal }, (_,i) =>
    punt(x + breedte*((11 + 43*i)%101)/100, y + hoogte*((29 + 61*i)%103)/102)).join('');
}

const membraan = '<linearGradient id="celkleur" x2="0.8" y2="1"><stop stop-color="#f0fcf8"/><stop offset="1" stop-color="#88c6ae"/></linearGradient>';

function stroom(potentiaal, hoogte) {
  const sterkte = Math.min(7, Math.abs(potentiaal) / 58);
  return `<g font-size="16"><defs><marker id="stroom" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L7 3.5L0 7Z" fill="#1e526e"/></marker></defs>
    <path d="M66 ${hoogte}h112" stroke="#1e526e" stroke-width="${2 + (potentiaal > 0 ? sterkte : 0)}" marker-end="url(#stroom)"/>
    <path d="M178 ${hoogte + 24}H66" stroke="#1e526e" stroke-width="${2 + (potentiaal < 0 ? sterkte : 0)}" marker-end="url(#stroom)"/>
    <text x="114" y="${hoogte-12}" text-anchor="middle">Water</text></g>`;
}

function celBeeld(s, plant, flux, kapot) {
  const schaal = Math.cbrt(s.volume);
  const binnen = Array.from({ length: 20 }, (_, i) =>
    punt(178 + 48 * (i % 5) + 6 * (i % 2), 104 + 30 * Math.floor(i / 5))).join('');
  const aantalBuiten = Math.round(s.bad / 15);
  const buiten = meetvak(Math.ceil(aantalBuiten / 2), 20,42,88,225) +
    meetvak(Math.floor(aantalBuiten / 2), 456,42,83,225);
  const vorm = plant ? `<rect x="132" y="52" width="296" height="220" rx="40" fill="url(#celkleur)" stroke="#276953" stroke-width="4"/>
    <rect x="147" y="67" width="266" height="190" rx="30" fill="#c6e8ed" stroke="#6b9f9e" stroke-width="2"/>
    <ellipse cx="149" cy="148" rx="12" ry="17" fill="#9465a2" stroke="#623a77"/>
    ${[157,204,256,309,362,402].map(x => `<ellipse cx="${x}" cy="68" rx="9" ry="5" fill="#448d43" stroke="#265a34"/><ellipse cx="${x}" cy="256" rx="9" ry="5" fill="#448d43" stroke="#265a34"/>`).join('')}`
    : `<path d="M132 167C128 101 204 58 280 60C359 58 432 103 428 167C430 235 354 262 280 262C207 266 130 238 132 167Z"
       fill="url(#celkleur)" stroke="#276953" stroke-width="4"/><ellipse cx="280" cy="165" rx="43" ry="32" fill="#ae8ac1" stroke="#744888" stroke-width="2"/>
       <ellipse cx="286" cy="169" rx="9" ry="7" fill="#79528e"/>`;
  const scheur = `<path d="M411 130C369 61 242 45 169 89C95 132 120 237 211 261C296 281 380 265 411 205"
      fill="#d2e8de" fill-opacity=".7" stroke="#276953" stroke-width="4" stroke-dasharray="17 5"/><text x="282" y="165" text-anchor="middle" font-size="23">Membraan gescheurd</text>
      ${[250,303,397,444].map((x,i) => punt(x,192 + i * 7)).join('')}`;
  return svg(plant ? 'Doorsnede van een plantencel met celwand, membraan, vacuole en opgeloste deeltjes.' :
    'Doorsnede van een dierlijke cel met membraan en opgeloste deeltjes.', `
    <defs>${membraan}<radialGradient id="badkleur"><stop stop-color="#fcfefe"/><stop offset="1" stop-color="#dcecf2"/></radialGradient></defs>
    <rect width="560" height="325" rx="12" fill="url(#badkleur)"/>
    <text x="23" y="28" font-size="17" font-weight="700">Bad</text>
    ${buiten}${[20,55,78,98,465,482,518,545].map((x,i) => water(x, 266 - (i%3)*16)).join('')}
    ${plant ? '<rect x="127" y="48" width="306" height="227" rx="47" fill="#d8eed7" fill-opacity=".65" stroke="#618753" stroke-width="8"/><path d="M462 306l-37-23" stroke="#31594a"/><text x="465" y="312" font-size="17">Celwand</text>' : ''}
    ${kapot ? scheur : `<g transform="translate(280 162) scale(${schaal}) translate(-280 -162)">
      ${vorm}${binnen}${water(255,230)}${water(301,224)}${water(280,102)}</g>
      ${stroom(flux,153)}<text x="280" y="305" text-anchor="middle" font-size="17">${plant ? 'Vacuole en celmembraan' : 'Celkern en celmembraan'}</text>`}
  `, 560, 325);
}

function zoomBeeld(flux, binnen, buiten) {
  const koppen = Array.from({ length: 10 }, (_,i) => 57 + 24*i).filter(x => x < 128 || x > 191)
    .map(y => `<g stroke="#34575c" fill="#86c8bc"><path d="M259 ${y}h19m4 0h19" stroke-width="3"/><circle cx="255" cy="${y}" r="6"/><circle cx="305" cy="${y}" r="6"/></g>`).join('');
  return svg('Sterk uitvergroot celmembraan met waterkanaal. Water beweegt in beide richtingen. Opgeloste voorbeelddeeltjes blijven aan hun eigen kant.', `
    <rect width="560" height="325" rx="12" fill="#eaf4f8"/>
    <rect x="280" width="280" height="325" rx="12" fill="#e2f5ee"/>
    <g font-size="18" font-weight="700"><text x="32" y="32">Buiten de cel</text><text x="525" y="32" text-anchor="end">Binnen de cel</text></g>
    <path d="M258 125Q281 139 302 125V143Q280 153 258 143ZM258 176Q281 165 302 176V194Q280 181 258 194Z" fill="#3c8586" stroke="#264953" stroke-width="2"/>
    ${koppen}${[225,265,299,336].map(x => water(x,160)).join('')}
    ${meetvak(Math.round(buiten/45),30,72,170,135)}${meetvak(Math.round(binnen/45),355,72,170,135)}
    <text x="280" y="304" font-size="18" text-anchor="middle">Fosfolipiden en een waterkanaal</text>
    <g transform="translate(167 43)">${stroom(flux, 190)}</g>
  `, 560, 325);
}

function beeld(s) {
  const plant = s.cel === 'plant';
  const balans = osmoseToestand(plant, s.volume, s.bad);
  const flux = Math.abs(balans.verschil) < 0.1 ? 0 : balans.verschil;
  const kapot = !plant && s.volume >= zwelgrens;
  if (s.zicht === 'plasmolyse') return {
    beeld: '<img src="plasmolyse.webp" alt="Microscoopfoto van opperhuidcellen van Tradescantia. De roze celinhoud is gekrompen en is op meerdere plekken losgekomen van de celwand.">',
    tekst: 'Echte Tradescantia-cellen na plasmolyse. Je ziet ruimte tussen de roze celinhoud en de wand. Mnolf, CC BY-SA 3.0.'
  };
  if (s.zicht === 'foto') return {
    beeld: '<img src="../cellen/beelden/veld-waterpest.webp" alt="Microscoopfoto van waterpest met aaneengesloten cellen, duidelijke celwanden en veel groene chloroplasten langs de celrand.">',
    tekst: 'Echte waterpestcellen met turgor, 400× vergroot. M. Aderholt, CC BY 4.0.'
  };
  const richting = flux > 0 ? 'Netto water de cel in.' : flux < 0 ? 'Netto water de cel uit.' : 'Evenveel water in als uit.';
  let vorm = 'normale vorm';
  if (plant) vorm = balans.druk > 0.1 ? 'turgor' : s.volume < 0.99 ? 'plasmolyse' : 'slap';
  else if (s.volume < 0.99) vorm = 'gekrompen';
  else if (s.volume > 1.01) vorm = 'gezwollen';
  return {
    beeld: s.zicht === 'membraan' && !kapot ? zoomBeeld(flux, balans.binnen, s.bad) : celBeeld(s, plant, flux, kapot),
    tekst: kapot ? 'De dierlijke cel barst. Begin opnieuw voor een intact membraan.' :
      `<strong>${toniciteit(s.bad)} bij de start.</strong> ${richting} Rode moleculen zijn water. Paarse vierkantjes zijn opgeloste stof. Elk paars vierkant stelt een groep opgeloste deeltjes voor. Vergelijk ook de gemeten concentraties.`,
    waarden: [['Celvolume', `${getal(s.volume * 100)}%`], ['Opgelost binnen', kapot ? '—' : `${getal(balans.binnen)} mOsm/L`],
      ['Celtoestand', kapot ? 'gebarsten' : vorm], ['Tijds­stappen', s.stap]]
  };
}

startProef({
  id:'osmoselab', begin, beeld, proef:'Watertransport onderzoeken',
  doel:'Voorspel de richting van osmose en verklaar turgor en plasmolyse.',
  instructie:'Kies een cel en verander de concentratie buiten de cel. Bekijk daarna het watertransport per stap.',
  tip:'Vergelijk telkens dezelfde cel. Kies Opnieuw vóór een nieuwe proef met hetzelfde bad. De microscoopfoto’s tonen echte plantencellen met turgor en na plasmolyse.',
  onderzoek:'<p>Voorspel wat een plantencel in een sterk geconcentreerd bad doet. Laat de proef lopen. Zet de concentratie daarna op 100 mOsm/L en kijk of de cel zich herstelt. Vergelijk met een dierlijke cel.</p>',
  bediening:s => `<div class="pick">${keuze('Kies een cel','cel',{plant:'Plantencel',dier:'Dierlijke cel'},s.cel)}</div>
    <div class="proef-instellingen">${schuif(s,'bad','Concentratie buiten de cel','mOsm/L',0,600,10)}
      ${keuze('Bekijk','zicht',{cel:'Hele cel',membraan:'Membraan van dichtbij',foto:'Microscoopfoto · turgor',plasmolyse:'Microscoopfoto · plasmolyse'},s.zicht)}</div>
    <div class="actions">${knop('stap','Eén stap',true)} ${knop('afspelen','Speel af')} ${knop('reset','Opnieuw')}</div>`,
  instelling(s, veld) { if (veld === 'cel') reset(s); },
  klaar:s => s.cel === 'dier' && s.volume >= zwelgrens,
  actie(s, actie) {
    if (actie === 'reset') reset(s);
    else {
      s.volume = osmoseStap(s.cel === 'plant', s.volume, s.bad);
      s.stap++;
    }
  },
  lessen:[
    {naam:'Een dierlijke cel vergelijken',stappen:[
      ['Een selectief membraan','<p>Het membraan is <strong>semipermeabel</strong>. Water kan erdoor. De opgeloste voorbeeldstof in deze proef blijft aan dezelfde kant.</p>',{cel:'dier',zicht:'membraan'}],
      ['Een hypertoon bad','<p>Buiten zit meer opgeloste stof per liter dan binnen. Water gaat beide kanten op, maar er gaat <strong>netto meer water weg</strong>. De cel krimpt.</p>',{cel:'dier',bad:550,volume:0.72,stap:10}],
      ['Een hypotoon bad','<p>Buiten zit minder opgeloste stof per liter. Er gaat netto water naar binnen. Een dierlijke cel heeft geen stevige celwand en kan barsten.</p>',{cel:'dier',bad:40,volume:1.5,stap:12}]
    ]},
    {naam:'Van turgor naar plasmolyse',stappen:[
      ['Water vult de vacuole','<p>In een hypotoon bad neemt de <strong>vacuole</strong> water op. De celinhoud drukt tegen de wand. Die druk heet turgor. Een stevige wand remt het zwellen.</p>',{bad:100,volume:1.065,stap:8}],
      ['Plasmolyse','<p>In een sterk hypertoon bad verliest de vacuole water. De celinhoud krimpt en het <strong>membraan komt los van de celwand</strong>. Dat heet plasmolyse.</p>',{bad:600,volume:0.54,stap:16}],
      ['Ook bij evenwicht beweegt water','<p>Door turgor kan de waterstroom in evenwicht zijn terwijl de concentraties nog verschillen. De druk naar buiten compenseert het osmotische verschil.</p>',{bad:100,volume:1.064899}]
    ]}
  ],
  vragen:[
    ['Wat kan door het membraan?','Je kijkt naar het membraan in deze proef. Welke stof passeert het?', ['Alleen de opgeloste voorbeeldstof','Water','Beide stoffen even makkelijk'],1,'Semipermeabel betekent selectief doorlatend.','Water kan passeren. De voorbeeldstof blijft aan haar kant.',{zicht:'membraan'}],
    ['Welke kant op?','Een dierlijke cel start met 300 mOsm/L. Het bad bevat 500 mOsm/L.', ['Netto de cel in','Evenveel in als uit','Netto de cel uit'],2,'Vergelijk de concentraties aan beide kanten.','Het hypertonische bad trekt netto water uit de cel.',{cel:'dier',bad:500}],
    ['Isotoon bad','Binnen en buiten een dierlijke cel zit 300 mOsm/L. Wat doet water?', ['Het beweegt beide kanten op zonder netto verplaatsing','Het staat stil','Het beweegt alleen naar buiten'],0,'Netto is het verschil tussen twee stromen.','Beide stromen gaan door en zijn even groot.',{cel:'dier'}],
    ['Wat maakt de cel stevig?','Een plantencel staat in een hypotoon bad.', ['De celwand krimpt','De celinhoud drukt tegen de wand','De opgeloste stof gaat naar buiten'],1,'Denk aan wat er met de vacuole gebeurt.','De gevulde vacuole draagt bij aan de druk tegen de celwand. Dat is turgor.',{bad:100,volume:1.065}],
    ['Herken plasmolyse','Een plantencel verliest veel water in een hypertoon bad.', ['Het membraan komt los van de wand','De hele celwand krimpt evenveel als de celinhoud','De vacuole groeit'],0,'De celwand en het membraan zijn twee verschillende lagen.','De wand blijft ongeveer even groot en de celinhoud krimpt.',{bad:550,volume:0.55}],
    ['Evenwicht met turgor','In een plantencel is de concentratie hoger dan buiten. Toch stroomt er netto geen water.', ['Het membraan is gesloten','Water kan alleen naar binnen','Druk compenseert het concentratieverschil'],2,'Kijk welke kracht door de celwand kan ontstaan.','Bij gelijke waterpotentiaal is de netto stroom nul, ook bij ongelijke concentraties.',{bad:100,volume:1.064899}]
  ],
  docent:`<p>Stof voor havo en vwo bovenbouw (syllabus M2.2: diffusie, osmose, turgor en plasmolyse). Voor vmbo staat osmose niet in het examenprogramma. De drukterm en waterpotentiaal zijn verdieping voor vwo. Het bad is een groot reservoir met vaste concentratie; de interne hoeveelheid opgesloten deeltjes blijft gelijk zolang het membraan intact is. De twee buitenstroken tonen samen de opgeloste stof in één beginvolume van de cel. Elk paars vierkant staat hier voor 15 mOsm/L × beginvolume. In de membraanzoom geven de vierkantjes de relatieve concentratie aan in twee even grote meetvakken. De relatieve volumestap volgt het verschil in waterpotentiaal, uitgedrukt met de osmotische term en drukterm in gelijke eenheden. De lysisgrens is een illustratieve keuze. De tekening is een doorsnede; bij een volumeverandering schaalt de diameter met de derdemachtswortel.</p>
    <p>Bronnen <a href="https://openstax.org/books/biology-2e/pages/5-2-passive-transport">OpenStax · Passive Transport</a> en
    <a href="https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants">Transport of Water and Solutes in Plants</a>.
    Microscoopfoto <a href="https://commons.wikimedia.org/wiki/File:Turgid_Elodea_Cells_under_400X_Magnification.jpg">M. Aderholt</a>,
    <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, bestaande uitsnede uit Cellen. Microscoopfoto van plasmolyse
    <a href="https://commons.wikimedia.org/wiki/File:Rhoeo_Discolor_-_Plasmolysis.jpg">Mnolf</a>,
    <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, verkleind en omgezet naar WebP.</p>`
});
