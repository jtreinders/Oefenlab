/* Hulpteksten bij Uitleg van Osmose (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap: het vierde veld van een stap in inhoud.js. De les Osmose, turgor en plasmolyse staat in twee niveaus. */
const anim = n => `<div data-uh-anim="${n}"></div>`;
window.HULP_OSMOSE = {
  'os-plantencel': { geen: 'benoemt de delen; het beeld laat ze zien' },
  'os-beide-kanten': {
    snap: `<p>Het lastige woord is <b>netto</b>. Denk aan de deur van een winkel. Er lopen steeds mensen in en uit.</p>${anim('osmose-winkel')}<p>De mensen zijn de watermoleculen, de deur is het membraan. De dikke pijl in het lab laat alleen het verschil zien.</p>`,
    voorkennis: [{ naar: '../cellen/cellenlab.html', tekst: 'Cellen', waarom: 'Daar zie je waar het celmembraan zit.' }]
  },
  'os-drie-baden': { geen: 'beschrijft de proef; het beeld laat de drie baden zien' },
  'os-stevig': {
    snap: `<p>Hoe kan iets stevig worden van water? Denk aan een <b>fietsband</b> die je oppompt.</p>${anim('osmose-fietsband')}<p>Bij een cel zorgt water voor de druk, bij de band is dat lucht.</p>`
  },
  'os-loslaten': { geen: 'oorzaak en gevolg staan er al in kleine stappen; het beeld laat het loslaten zien' },
  'os-naast-elkaar': { geen: 'vergelijkt drie beelden; het woord netto staat uitgelegd bij Water gaat door het membraan' },
  'os-na-tijdje': {
    snap: `<p>Er verandert niets meer, maar het water beweegt wel. Hoe kan dat? Kijk weer naar de winkel.</p>${anim('osmose-evenveel')}<p>Bij de cel gaat het net zo: er gaat evenveel water in als uit.</p>`,
    voorkennis: [{ stap: 'os-beide-kanten', tekst: 'Water gaat door het membraan', waarom: 'Daar zie je wat netto betekent.' }]
  },
  'os-dierlijke-cel': { geen: 'noemt één verschil met de plantencel; het beeld laat het zien' },
  'os-krimpen': { geen: 'zelfde oorzaak als bij de plantencel; één duidelijke regel' },
  'os-barsten': { geen: 'de oorzaak staat er al: geen celwand, dus geen tegendruk' },
  'os-dier-naast': {
    meer: `<p>In een ziekenhuis krijgen mensen soms vocht rechtstreeks in hun bloed. Daar zit <b>zout</b> in: 9 gram per liter. Waarom geen gewoon water?</p>${anim('osmose-infuus')}<p>Het vocht is dus even zout als het bloed. Zo blijven de bloedcellen zoals ze zijn.</p>`
  },
  'os-semi': {
    snap: `<p><b>Semipermeabel</b> klinkt moeilijk. Je kent het van pasta afgieten.</p>${anim('osmose-vergiet')}<p>De pasta is de opgeloste stof, het vergiet is het membraan. Eén verschil: door een celmembraan kan het water ook weer terug.</p>`
  },
  'os-osmose': {
    snap: `<p>Water gaat steeds heen én terug. Alleen het <b>verschil</b> noem je osmose. Dat verschil heet netto.</p>${anim('osmose-winkel')}<p>Bij gelijke druk ‘wint’ de stroom naar de kant met de meeste opgeloste stof.</p>`,
    voorkennis: [{ stap: 'os-semi', tekst: 'Semipermeabel membraan', waarom: 'Daar zie je wat wel en niet door het membraan kan.' }]
  },
  'os-turgor': {
    meer: `<p>De druk in een plantencel is vaak hoger dan in een autoband. Een plant kan daar veel mee.</p>${anim('osmose-tegel')}<p>Zo komt onkruid tussen en onder tegels omhoog, zonder spieren.</p>`
  },
  'os-plasmolyse': { geen: 'geeft een naam aan wat het beeld laat zien' },
  'os-echte-cellen': { geen: 'een foto; de tekst zegt waar je op let' },
  'os-mosm': {
    meer: `<p>Waarom tel je <b>deeltjes</b> en niet gewoon grammen? Omdat het water alleen ‘merkt’ hoeveel deeltjes er zijn, niet welke. Eén soort zout geeft meer deeltjes dan je denkt.</p>${anim('osmose-deeltjes')}<p>Eén mol keukenzout geeft dus twee osmol. Daarom staat er mOsm/L en niet mmol/L.</p>`
  },
  'os-tonen': {
    snap: '<p>De drie woorden zeggen iets over het <b>bad</b>, vergeleken met de <b>cel</b>. Vergelijk dus altijd eerst.</p><ul><li><b>Hypo</b> betekent onder: het bad heeft minder.</li><li><b>Iso</b> betekent gelijk.</li><li><b>Hyper</b> betekent boven: het bad heeft meer. Denk aan hyperactief.</li></ul>'
  },
  'os-volume': {
    snap: `<p>De cel verliest water, maar geen opgeloste stof. Denk aan limonade die een tijd in de zon staat.</p>${anim('osmose-limonade')}<p>De helft van het water geeft dus een dubbele concentratie.</p>`
  },
  'os-psi': {
    snap: `<p>Met negatieve getallen raak je snel in de war. Welke is hoger: −0,3 of −0,8? Zet ze op een ladder.</p>${anim('osmose-ladder')}<p>Let op het minteken: hoe verder van 0, hoe lager.</p>`
  },
  'os-psi-druk': { geen: 'één regel; de som staat uitgewerkt onder de volgende stap' },
  'os-psi-evenwicht': {
    snap: `<p>Binnen zit meer opgeloste stof, en tóch stroomt er netto geen water. Dat komt door de druk. Reken het na met eigen getallen, in MPa.</p>${anim('osmose-ladder-druk')}`,
    voorkennis: [{ stap: 'os-psi', tekst: 'Waterpotentiaal', waarom: 'Daar zie je wat hoger en lager betekent bij negatieve getallen.' }]
  },
  'os-psi-plasmolyse': { geen: 'volgt uit de vorige stap: geen druk, dus alleen ψs telt' },
  vervolg: [
    { naar: '../transport-in-planten/index.html', tekst: 'Transport in planten', waarom: 'Voor havo en vwo: hoe water van de wortel naar het blad komt.' },
    { naar: '../fotosynthese/fotosyntheselab.html', tekst: 'Fotosynthese', waarom: 'Kijk hoe sluitcellen met water een huidmondje openen.' }
  ]
};
