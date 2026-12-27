/* Hulpteksten bij Uitleg van Ontleden en aantonen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Oefenen gebruikt de stoffen uit kern.js; de voorbeelden hier komen daar niet in voor. */
export const HULP = {
  'on-reactie': {
    snap: `<p>Vraag je steeds af: heb ik nog <b>dezelfde stof</b>? Neem een kaars.</p>
<ul><li>Kaarsvet <b>smelt</b>. Laat het afkoelen en je hebt weer kaarsvet. Geen reactie.</li><li>Kaarsvet <b>brandt</b>. Het is weg en komt niet terug. Er zijn nieuwe stoffen ontstaan. Wel een reactie.</li></ul>`
  },
  'on-verschijnselen': { geen: 'een lijst met voorbeelden; het beeld laat ze zien' },
  'on-soorten': {
    snap: `<p>Twee vragen helpen je kiezen.</p>
<ul><li><b>Wat staat er vóór de pijl?</b> Eén stof: ontleding. Een stof én zuurstof: verbranding.</li><li><b>Wat gebeurt er als je de brander weghaalt?</b> Een kaars brandt door. Een stukje kurk in een buisje wordt dan niet verder zwart.</li></ul>`,
    meer: `<p>Niet elke ontleding stopt vanzelf. Sommige stoffen geven bij het ontleden zelf veel warmte af. Dan houdt de reactie zichzelf op gang. Zo'n stof kom je tegen bij stap 8.</p>`
  },
  'on-organisch': { geen: 'noemt één kenmerk en legt zelf uit waarom rook geen toestand krijgt' },
  'on-drie': {
    snap: `<p>De drie woorden hebben hetzelfde eind: <b>-lyse</b>. Dat betekent <i>losmaken</i>. Kijk dus alleen naar het begin. Dat ken je al van andere woorden:</p>
<ul><li><b>thermo</b>meter</li><li><b>foto</b>synthese</li><li><b>elektr</b>iciteit</li></ul>`
  },
  'on-water': {
    snap: `<p>Waarom krijg je van het ene gas twee keer zoveel? Kijk naar de formule H₂O. In elk watermolecuul zitten <b>twee</b> H-atomen en <b>één</b> O-atoom.</p>
<p>Beide gassen bestaan uit moleculen van twee atomen. Er zijn twee keer zoveel H-atomen, dus ook twee keer zoveel moleculen waterstof.</p>`
  },
  'on-ontleedbaar': { geen: 'de stap legt zelf uit waar je op moet letten' },
  'on-dynamiet': {
    meer: `<p>Een houtvuur heeft lucht nodig. Dynamiet niet: het ontploft ook <b>onder water</b> of diep in een rots. De zuurstofatomen zitten al in het molecuul zelf. Kijk maar naar de O₉ in de formule.</p>
<p>Daarom gebruiken mensen het in de mijnbouw en bij het maken van tunnels.</p>`
  },
  'on-groen': { geen: 'legt één begrip uit; het beeld laat het zien' },
  'on-aluminium': {
    meer: `<p>Aluminiumoxide smelt pas boven 2000 °C. Zo heet stoken is te duur. In de fabriek lossen ze het daarom op in een andere gesmolten stof: <b>kryoliet</b>. Dan is ongeveer 950 °C genoeg.</p>
<p>Toch kost het heel veel stroom. Een oud blikje omsmelten kost maar ongeveer <b>5%</b> van die energie. Inleveren helpt dus echt.</p>`
  },
  'on-aantonen': {
    snap: `<p>Twee testen met een houtje lijken op elkaar. Let op het verschil:</p>
<ul><li><b>Zuurstof</b> brandt zelf niet. Het helpt iets anders beter branden. Daarom neem je een houtje dat alleen nog <b>gloeit</b>.</li><li><b>Waterstof</b> is zelf een brandstof. Daarom heb je een <b>vlam</b> nodig om het aan te steken.</li></ul>`
  },
  'on-producten': {
    snap: `<p>Elke atoomsoort uit de brandstof pakt <b>zuurstof uit de lucht</b> en wordt een eigen stof. Werk letter voor letter. Neem CH₄S, een stinkend gas:</p>
<ol><li>C → CO₂</li><li>H → H₂O</li><li>S → SO₂</li></ol>
<p>Een letter die er niet in zit, sla je over.</p>`,
    voorkennis: [{ naar: '../reactielab.html?tab=uitleg', tekst: 'Reactievergelijkingen', waarom: 'Daar leer je de vergelijking daarna kloppend maken.' }]
  },
  vervolg: [
    { naar: '../verbranding/index.html', tekst: 'Verbranden en blussen', waarom: 'Daar zie je wat er gebeurt bij te weinig zuurstof.' },
    { naar: '../metalen/index.html', tekst: 'Metalen', waarom: 'Daar lees je meer over metalen maken uit erts.' }
  ]
};
