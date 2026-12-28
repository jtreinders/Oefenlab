// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  tandwielen: { geen: 'Het beeld laat de tegengestelde draairichting zien.' },
  verhouding: {
    snap: `<p>Een <strong>grote</strong> i betekent <strong>langzamer</strong>. Dat voelt omgekeerd. Tel tanden: 8 tanden op het kleine wiel, 32 op het grote.</p>
      <div data-uh-anim="trans-tandentellen"></div>
      <ol><li>Eén ronde van het kleine wiel duwt 8 tanden voorbij.</li>
      <li>Het grote wiel heeft er 32 nodig voor één ronde.</li>
      <li>Het kleine wiel moet dus 32 : 8 = 4 keer rond.</li></ol>
      <p>i = 4 lees je als: vier rondes erin, één ronde eruit.</p>`
  },
  koppel: {
    snap: `<p>Waar komt het extra koppel vandaan? De tanden duwen met <strong>dezelfde kracht</strong> op elkaar. Maar op het grote wiel zit die kracht verder van de as.</p>
      <div data-uh-anim="trans-arm"></div>
      <p class="uh-som">Klein wiel: 500 N × 0,02 m = 10 Nm<br>Groot wiel: 500 N × 0,08 m = 40 Nm</p>
      <p>De straal is 4 keer zo groot, dus het koppel ook. Het wiel draait dan wel 4 keer zo langzaam.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Koppel is kracht × arm, net als bij een hefboom.' }]
  },
  tussenwiel: {
    snap: `<p>Waarom telt het tussenwiel niet mee in de verhouding? Volg één tand. Het eerste wiel duwt één tand van het tussenwiel voorbij. Aan de andere kant duwt het tussenwiel dan ook precies <strong>één tand</strong> van het laatste wiel voorbij.</p>
      <div data-uh-anim="trans-doorgeven"></div>
      <p>Het geeft de tanden dus één voor één door. Hoe groot het tussenwiel is, maakt niet uit.</p>`
  },
  versnellingsbak: {
    snap: `<p>Alle paren draaien mee, maar er drijft er maar <strong>één</strong> aan. Hoe kan dat? De tandwielen op de uitgaande as zitten <strong>los</strong> om die as. Ze draaien eromheen zonder de as mee te nemen.</p>
      <div data-uh-anim="trans-mof"></div>
      <p>De schakelmof draait wél met de as mee. Schuift hij tegen een tandwiel, dan zit dat ene tandwiel vast. De rest blijft los meedraaien.</p>`
  },
  'lage-hoge-versnelling': {
    snap: `<p>Twee overbrengingen achter elkaar moet je <strong>vermenigvuldigen</strong>, niet optellen. Neem i = 2 en daarna i = 5.</p>
      <div data-uh-anim="trans-rondjes"></div>
      <ol><li>Voor één ronde van het wiel moet de as uit de bak 5 keer rond.</li>
      <li>Voor elke ronde van die as moet de motor 2 keer rond.</li>
      <li>De motor draait dus 5 × 2 = 10 rondes voor één ronde van het wiel.</li></ol>`
  },
  koppeling: { geen: 'De stap beschrijft los en vast. Het beeld laat het pedaal zien.' },
  synchroniseren: {
    snap: `<p>De tanden van de mof passen pas in het tandwiel als ze <strong>even snel</strong> draaien. Anders botsen de tanden en hoor je geknars. Vergelijk het met opstappen op een draaimolen.</p>
      <div data-uh-anim="trans-draaimolen"></div>`
  },
  'achteruit-eind': { geen: 'Het tussenwiel en het vermenigvuldigen zijn hiervoor al uitgelegd.' },
  differentieel: {
    snap: `<p>Het kroonwiel draait precies het <strong>gemiddelde</strong> van de twee wielen. Wat het ene wiel verliest, krijgt het andere erbij.</p>
      <div data-uh-anim="trans-gemiddelde"></div>
      <p>Neem een kroonwiel van 500 omw/min. Het binnenwiel draait 20 langzamer: 480. Het buitenwiel draait dan 20 sneller: 520.</p>
      <p class="uh-som">480 + 520 = 1000 = 2 × 500</p>
      <p>Rechtdoor draaien ze allebei 500.</p>`
  },
  sperdifferentieel: {
    meer: `<p>Waarom staat een differentieelslot niet altijd aan? Met het slot erop <strong>moeten</strong> beide wielen even snel draaien. In een bocht kan dat niet: het buitenwiel legt een langere weg af.</p>
      <div data-uh-anim="trans-wringen"></div>
      <p>De banden gaan dan schuiven en wringen. Op modder is dat niet erg, op asfalt slijt alles snel. Een bestuurder zet het slot dus alleen even aan als een wiel doordraait.</p>`
  },
  'ketting-riem-planeet': { geen: 'De stap noemt varianten van dezelfde formule. Het planeetstelsel staat uitgelegd in het lab Fiets.' },

  vervolg: [
    { naar: '../fietstechnieklab/index.html#naaf/uitleg', tekst: 'Fiets: naafversnelling', waarom: 'Hier zie je een planeetstelsel van binnen.' },
    { naar: '../mechanismenlab/index.html#koppeling/uitleg', tekst: 'Lagers, koppelingen en mechanismen', waarom: 'Hier zie je de droge plaatkoppeling van dichtbij.' },
    { naar: '../motorenlab/index.html', tekst: 'Verbrandingsmotoren', waarom: 'Daar komen het toerental en het koppel vandaan.' }
  ]
};
