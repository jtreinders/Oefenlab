/* Hulpteksten bij Uitleg van Spijsvertering (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap in STEPS in bronnen/spijsverteringslab/src/d_svs.js. Animaties: hulpbeelden.js.
   Noem geen enzymen bij naam: die hangen af van de knop Onderbouw/Bovenbouw. */
window.HULP_SPIJSVERTERING = {
  'mond': {
    snap: '<p>Mechanisch en chemisch lijken allebei op klein maken. Het verschil: <b>is het daarna nog dezelfde stof?</b></p><div data-uh-anim="eten-papier"></div><p>Kauwen is als scheuren: brood blijft brood. Een enzym maakt er iets anders van.</p>'
  },
  'slokdarm': {
    meer: '<p>Kan een astronaut eten zonder zwaartekracht? Ja. Eten <b>valt</b> niet naar je maag, het wordt geduwd.</p><p>De slokdarm werkt als een tube tandpasta. Je knijpt achter de pasta, en die schuift vooruit. Dat lukt rechtop, liggend en zelfs ondersteboven.</p>'
  },
  'maag': {
    meer: '<p>Je maag maakt zuur dat stukken vlees kan aantasten. Waarom verteert je maag <b>zichzelf</b> dan niet?</p><p>De binnenkant is bedekt met een dikke laag slijm. Die houdt het zuur tegen. De bovenste cellen van de wand slijten toch. Daarom maakt je lichaam elke paar dagen nieuwe.</p>'
  },
  'twaalfvingerige-darm': { voorkennis: [{ naar: '../../scheikunde/schoonmaak/index.html', tekst: 'Zeep en schoonmaken', waarom: 'Daar zie je hoe afwasmiddel vet in kleine druppels verdeelt.' }],
    snap: '<p>Wat doet <b>gal</b> precies, als het geen enzym is? Gal werkt als afwasmiddel in een vette pan.</p><div data-uh-anim="eten-vetdruppel"></div><p>Gal breekt het vet dus niet af. Het maakt het werk klaar voor het enzym.</p>'
  },
  'dunne-darm': { voorkennis: [{ naar: '../cellen/cellenlab.html', tekst: 'Cellen', waarom: 'Daar zie je hoe cellen samen een weefsel en een orgaan vormen.' }],
    snap: '<p>Hoe maken uitsteeksels een oppervlak <b>groter</b>, terwijl de darm even lang blijft? Denk aan een badhanddoek met lusjes. Die neemt meer water op dan een gladde theedoek.</p><div data-uh-anim="eten-vlokken"></div>'
  },
  'dikke-darm': {
    meer: '<p>In je dikke darm wonen heel veel bacteriën. Onderzoekers schatten dat het er ongeveer <b>evenveel</b> zijn als jij lichaamscellen hebt.</p><p>Samen wegen ze maar zo’n 200 gram, want ze zijn heel klein. De meeste maken je niet ziek. Ze helpen juist met vezels die jij niet kunt verteren.</p>'
  },
  'endeldarm': { geen: 'beschrijft één handeling; het beeld laat het zien' },
  'samengevat': {
    meer: '<p>Eten in je darm zit eigenlijk nog <b>buiten je lichaam</b>. Dat klinkt gek. Kijk eens naar een donut.</p><div data-uh-anim="eten-donut"></div><p>Pas als een stof door de darmwand gaat, komt ze echt in je lichaam.</p>'
  },
  vervolg: [
    { naar: '../bloedsomloop/bloedsomlooplab.html', tekst: 'Hart en bloedsomloop', waarom: 'Volg de voedingsstoffen verder door je bloed.' },
    { naar: '../../scheikunde/enzymen/index.html', tekst: 'Enzymen', waarom: 'Voor havo en vwo: hoe een enzym een stof herkent.' },
    { naar: '../vertering/index.html', tekst: 'Vertering, opname en lever', waarom: 'Voor havo en vwo: wat er in de darmwand en de lever gebeurt.' }
  ]
};
