/* Hulpteksten bij Uitleg van Kinetische gastheorie (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    {naar: '../kringprocessen/index.html', tekst: 'Kringprocessen', waarom: 'Daar gebruik je C_V en C_p om warmte en arbeid te berekenen.'},
    {naar: '../entropie/index.html', tekst: 'Entropie', waarom: 'Daar tel je op hoeveel manieren de moleculen verdeeld kunnen zijn.'},
    {naar: '../fasediagrammen/index.html', tekst: 'Fasediagrammen', waarom: 'Daar zie je wat er gebeurt als moleculen elkaar wél aantrekken.'}
  ],
  model: {voorkennis: [{naar: '../../natuurkunde/gaslab.html', tekst: 'Gassen en druk', waarom: 'Daar oefen je met druk, volume en temperatuur in kelvin.'}],
    snap: '<p>Denk aan een sporthal met een paar stuiterballen die nooit stilvallen. Ze raken vooral de muren en soms elkaar. Ze plakken niet en ze trekken elkaar niet aan. Omdat er zo veel zijn, hoef je ze niet stuk voor stuk te volgen. Je rekent met gemiddelden.</p>',
    meer: '<p>Het model klopt goed bij een lage druk en een hoge temperatuur. Bij een hoge druk telt het volume van de moleculen zelf mee. Bij een lage temperatuur merk je de aantrekking. De vanderwaalsvergelijking houdt met allebei rekening. Je vindt haar in het lab Fasediagrammen.</p>'},
  botsing: {voorkennis: [{naar: '../../natuurkunde/impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar leer je dat een stoot de verandering van impuls is.'}],
    snap: `<p>Denk aan hagel op een dak. Snelle hagel geeft om twee redenen meer druk. Elke klap is harder, en er zijn meer klappen per seconde. Twee keer zo snel geeft dus 2 × 2 = 4 keer zoveel kracht.</p>${beeld('kg-hagel')}`,
    meer: '<p>Moleculen botsen ook onderling. Toch klopt de afleiding. Bij een botsing tussen twee gelijke moleculen blijft de totale impuls gelijk. Gemiddeld neemt het ene molecuul de rol van het andere over. De stoot op de wand verandert daardoor niet.</p>'},
  druk: {snap: '<p>Waar komt ⅓ vandaan? Een snelheid heeft drie delen: naar rechts, naar voren en omhoog. Met Pythagoras geldt v² = v_x² + v_y² + v_z². Geen richting is bijzonder, dus gemiddeld zijn de drie delen even groot. Voor één wand telt alleen v_x². Dat is een derde van v².</p>',
    meer: '<p>Je kunt ook schrijven: p = ⅓·ρ·v_rms², met ρ de dichtheid van het gas. Zo kun je de snelheid van moleculen uitrekenen zonder te weten hoeveel er zijn. Lucht heeft bij 0 °C en 101 kPa een dichtheid van 1,29 kg/m³. Dan is v_rms 485 m/s.</p>'},
  temperatuur: {snap: `<p>Twee gassen met dezelfde temperatuur hebben moleculen met gemiddeld dezelfde bewegingsenergie. Een licht molecuul moet dan sneller gaan dan een zwaar molecuul. Is de massa 4 keer zo klein, dan is de snelheid 2 keer zo groot.</p>${beeld('kg-ballen')}`,
    meer: '<p>Dit verklaart waarom de aarde bijna geen helium en waterstof in de lucht heeft. Een klein deel van die lichte moleculen gaat hoog in de atmosfeer sneller dan de ontsnappingssnelheid van 11,2 km/s. In miljarden jaren lekt zo bijna alles weg. Stikstof is daar te zwaar voor.</p>'},
  verdeling: {snap: `<p>Stel je hardlopers voor. De meeste lopen ongeveer even hard. Een paar zijn veel sneller. Langzamer dan stilstaan kan niet, dus aan de andere kant is er geen staart. Die paar snelle lopers trekken het gemiddelde omhoog.</p>${beeld('kg-lopers')}`,
    meer: '<p>De kromme is een product van twee delen. Het deel exp(−½·m·v²/(k·T)) is de boltzmannfactor: hoge energie is zeldzaam. Het deel 4·π·v² telt het aantal richtingen dat bij één snelheid hoort. Bij v = 0 is dat nul. Daarom begint de kromme in de oorsprong, ook al is stilstaan de toestand met de laagste energie.</p>'},
  staart: {snap: '<p>Let op het verschil tussen de top en de staart. Ga je van 300 K naar 600 K, dan schuift de top met een factor 1,41 op. Het deel stikstofmoleculen boven 1500 m/s gaat in dezelfde stap van ongeveer 0,0014 % naar 0,55 %. Dat is honderden keren zoveel.</p>',
    meer: '<p>Voor een reactie is een minimale energie E nodig. Het deel van de botsingen dat genoeg energie heeft, is ongeveer exp(−E/(R·T)). Dat is precies de factor in de vergelijking van Arrhenius. De verdeling van Maxwell en Boltzmann is dus de bron van die formule.</p>'},
  vrijheid: {snap: `<p>Zie energie als water dat je eerlijk over emmers verdeelt. Elke manier om te bewegen of te draaien is een emmer. De temperatuur is het peil in de emmers. Heeft een molecuul meer emmers, dan is er meer energie nodig voor hetzelfde peil.</p>${beeld('kg-emmers')}`,
    meer: '<p>Waarom doet de trilling bij kamertemperatuur niet mee? Trillen kan alleen met vaste stappen energie. Voor stikstof is zo’n stap ongeveer elf keer zo groot als k·T bij 300 K. Bijna geen molecuul haalt dat. Boven 1000 K gaat de trilling meetellen. Dat was rond 1900 een van de eerste aanwijzingen voor de quantummechanica.</p>'},
  capaciteit: {voorkennis: [{naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar leer je wat soortelijke warmte is.'}],
    snap: `<p>Verwarm hetzelfde gas in twee cilinders. Zit de zuiger vast, dan wordt alle warmte inwendige energie. Kan de zuiger omhoog, dan tilt het gas hem op. Dat kost ook energie. Je hebt dan meer warmte nodig voor dezelfde temperatuur.</p>${beeld('kg-zuiger')}`,
    meer: '<p>De extra R volgt uit de gaswet. Bij constante druk is de arbeid p·ΔV = n·R·ΔT. Per mol en per kelvin is dat R. Met γ kun je de geluidssnelheid in een gas berekenen: v = √(γ·R·T/M). Voor lucht van 20 °C vind je 343 m/s. Dat is iets minder dan de snelheid van de moleculen zelf.</p>'},
  weg: {snap: `<p>In een volle zaal bots je om de paar passen. Je loopt snel, maar je komt langzaam vooruit. In een lege zaal loop je lange stukken rechtdoor. De druk zegt hoe vol de zaal is.</p>${beeld('kg-zaal')}`,
    meer: '<p>Na N botsingen is een molecuul gemiddeld niet N·λ, maar ongeveer √N·λ van zijn beginpunt af. Voor twee keer zo ver heb je dus vier keer zoveel tijd nodig. Dit heet diffusie. In een vacuümkamer met een druk van een miljardste bar is λ groter dan de kamer: de moleculen raken dan vrijwel alleen de wanden.</p>'}
};
