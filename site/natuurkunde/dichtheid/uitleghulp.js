/* Hulpteksten bij Uitleg van Dichtheid (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   Rekenvoorbeelden gebruiken een verzonnen stof, want de echte stoffen komen in Oefenen voor.
   Geen blok vervolg: de kaart Verder oefenen staat al onder de uitleg. */
import './hulpbeelden.js';
export const HULP = {
  vervolg: [
    { naar: '../drijvenlab/index.html', tekst: 'Drijven en zinken', waarom: 'Daar voorspel je met de dichtheid of iets drijft, zweeft of zinkt.' }
  ],
  'groot-zwaar': {
    snap: `<p>Leg in de winkel een grote zak chips in je ene hand en een pak suiker in de andere. De zak chips is veel <b>groter</b>. Het pak suiker is veel <b>zwaarder</b>.</p>
<p>Groot gaat over hoeveel ruimte iets inneemt. Zwaar gaat over hoeveel het weegt. Dat zijn twee verschillende dingen.</p>
<div data-uh-anim="di-winkel"></div>`
  },
  'eerlijk': {
    snap: `<p>Wat is zwaarder: een kilo veren of een kilo lood? Ze zijn <b>even zwaar</b>: allebei een kilo. Toch zeggen we dat lood zwaar is.</p>
<p>We bedoelen dan: als je er <b>evenveel ruimte</b> van neemt. Een emmer lood kun je niet tillen. Een emmer veren wel.</p>
<div data-uh-anim="di-emmer"></div>`
  },
  'kubusje': {
    snap: `<p>Een kubusje van 1 cm³ is ongeveer zo groot als een kleine dobbelsteen. Je weegt er in gedachten één.</p>
<p>Het is net als de <b>prijs per stuk</b> in de winkel. Daarmee vergelijk je pakken die niet even groot zijn. Dichtheid is het gewicht per kubusje.</p>
<div data-uh-anim="di-stuk"></div>`
  },
  'deeltjes': {
    snap: `<p>Denk aan een schoenendoos. Vul je hem met pingpongballen, dan is hij licht. Vul je hem met knikkers, dan is hij zwaar. Dat heeft twee redenen:</p>
<ul><li>er passen <b>meer</b> knikkers in de doos;</li><li>elke knikker is zelf <b>zwaarder</b>.</li></ul>
<div data-uh-anim="di-doos"></div>`,
    meer: `<p>Goud en lood zijn allebei heel zwaar. Eén looddeeltje weegt zelfs iets meer dan één gouddeeltje. Toch heeft goud een veel grotere dichtheid.</p>
<p>Dat komt doordat gouddeeltjes <b>dichter op elkaar</b> zitten. In hetzelfde kubusje passen er veel meer.</p>
<div data-uh-anim="di-goud"></div>`
  },
  'uitrekenen': {
    snap: `<p>Je rekent het uit zoals een prijs per stuk. Zes broodjes kosten samen 12 euro. Eén broodje kost 12 : 6 = 2 euro.</p>
<p>Nu met een verzonnen stof. Zeven kubusjes wegen samen 35 gram. Eén kubusje weegt 35 : 7 = <b>5 gram</b>. Deel dus altijd het <b>gewicht</b> door het <b>aantal kubusjes</b>.</p>
<div data-uh-anim="di-broodjes"></div>`,
    voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }]
  },
  'drijft': {
    snap: `<p>Een boomstam weegt honderden kilo's en drijft. Een muntje weegt een paar gram en zinkt. Het gaat dus <b>niet</b> om hoe zwaar het hele ding is.</p>
<p>Vergelijk met water dat <b>evenveel ruimte</b> inneemt. Weegt het ding minder dan dat water, dan duwt het water het omhoog.</p>
<div data-uh-anim="di-stam"></div>`,
    meer: `<p>Een schip is van staal. Een blok staal zinkt. Waarom drijft het schip dan?</p>
<p>In het schip zit vooral <b>lucht</b>. Tel staal en lucht samen en deel door alle ruimte. Dan is het schip lichter dan evenveel water. Loopt het vol water, dan is de lucht weg en zinkt het.</p>
<div data-uh-anim="di-schip"></div>`
  },
  'toren': {
    snap: `<p>Zie het als een rij van licht naar zwaar. Neem drie verzonnen vloeistoffen: A weegt 0,7 gram per kubusje, B weegt 1,2 en C weegt 1,0.</p>
<p>Zet ze op volgorde. De kleinste komt boven: <b>A, dan C, dan B</b>. Het maakt niet uit welke je het eerst in het glas giet, zolang ze niet mengen.</p>
<div data-uh-anim="di-rij"></div>`
  },
  'formule': {
    snap: `<p>Je kunt dit al. De formule zegt precies wat je bij stap 5 deed, maar dan met letters:</p>
<ul><li><b>m</b> is hoeveel gram het hele blok weegt;</li><li><b>V</b> is hoeveel kubusjes het zijn;</li><li><b>ρ</b> is hoeveel gram één kubusje weegt.</li></ul>
<p>Verzonnen stof: 30 g en 6 cm³. Dan is ρ = 30 : 6 = 5 g/cm³. De schuine streep lees je als <i>per</i>: 5 gram per kubusje.</p>
<div data-uh-anim="di-letters"></div>`,
    voorkennis: [{ stap: 'uitrekenen', tekst: '5. Uitrekenen', waarom: 'Daar doe je dezelfde som zonder letters.' }]
  }
};
