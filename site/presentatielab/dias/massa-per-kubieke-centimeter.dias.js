/* Presentatie Dichtheid (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'dichtheid') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'massa-per-kubieke-centimeter', vak: 'natuurkunde', titel: 'Dichtheid', jaren: [1, 2], bank: 'massa-per-kubieke-centimeter', toets: 'massa-per-kubieke-centimeter',
  lab: ['../natuurkunde/dichtheid/index.html?tab=oefen', 'Oefen bij Dichtheid'],
  omschrijving: 'Groot of zwaar, eerlijk vergelijken, hoeveel 1 cm³ weegt, voorspellen of iets drijft en rekenen met de formule. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'vergelijken' }, { id: 'kubusje' }, { id: 'drijven' }, { id: 'formule' }],
  dias: [
    { ld: 'vergelijken', titel: 'Groot of zwaar?', stap: true, punten: ['Links: een groot blok piepschuim.', 'Rechts: een klein blokje ijzer.', 'Het ijzer is <b>zwaarder</b>.', 'Groot is dus niet altijd zwaar.'],
      beeld: b('groot-zwaar', 'Een balans met een groot blok piepschuim en een klein blokje ijzer. Het ijzer is zwaarder.') },
    { ld: 'vergelijken', titel: 'Veren en lood', stap: true, punten: ['Een kilo veren en een kilo lood: <b>even zwaar</b>.', 'Een emmer veren en een emmer lood: <b>lood</b> is zwaarder.', 'Eerlijk vergelijken doe je met <b>even grote</b> stukken.'],
      beeld: b('eerlijk', 'Eerst een kilo veren en een kilo lood: even zwaar. Daarna twee even grote emmers: lood is zwaarder.', 'di-emmer') },
    { ld: 'vergelijken', titel: 'Hoe vol gepropt?', stap: true, punten: ['Alles bestaat uit heel kleine <b>deeltjes</b>.', 'In ijzer zitten zware deeltjes dicht op elkaar.', 'Daarom heeft ijzer een <b>grote dichtheid</b>.'],
      beeld: b('deeltjes', 'Twee even grote dozen met deeltjes. In de ene doos zitten er veel meer.') },
    { ld: 'vergelijken', bankvraag: 'di04' },

    { ld: 'kubusje', titel: 'Eén kubusje', stap: true, punten: ['1 cm lang, 1 cm breed, 1 cm hoog: <b>1 cm³</b>.', 'Eén kubusje ijzer weegt bijna <b>8 gram</b>.', 'Dat getal heet de <b>dichtheid</b>.'],
      beeld: b('kubusje', 'Een kubusje ijzer van 1 kubieke centimeter op een weegschaal.') },
    { ld: 'kubusje', titel: 'Wat kost één broodje?', stap: true, punten: ['Zes broodjes kosten samen € 12.', 'Eén broodje: 12 : 6 = <b>€ 2</b>.', 'Zo reken je ook uit wat één kubusje weegt.'],
      beeld: b('uitrekenen', 'Zes broodjes kosten samen 12 euro. Je deelt en vindt de prijs van één broodje.', 'di-broodjes') },
    { ld: 'kubusje', titel: 'Uitrekenen', stap: true, punten: ['5 kubusjes ijzer wegen samen ongeveer 40 g.', 'Eén kubusje: 40 : 5 = <b>8 g</b>.'],
      beeld: b('uitrekenen', 'Een blok ijzer van 5 kubusjes op een weegschaal.') },
    { ld: 'kubusje', bankvraag: 'di11' },

    { ld: 'drijven', titel: 'Drijft het?', stap: true, punten: ['Eén kubusje water weegt <b>1 gram</b>.', 'Weegt een kubusje minder? Dan <b>drijft</b> het.', 'Weegt het meer? Dan <b>zinkt</b> het.'],
      beeld: b('drijft', 'Een blok hout drijft in een bak water.') },
    { ld: 'drijven', titel: 'Een boomstam en een muntje', stap: true, punten: ['De zware stam <b>drijft</b>.', 'Het lichte muntje <b>zinkt</b>.', 'Vergelijk met <b>evenveel water</b>.'],
      beeld: b('drijft', 'Een boomstam drijft, een muntje zinkt. De stam is lichter dan evenveel water.', 'di-stam') },
    { ld: 'drijven', titel: 'Een schip van staal', stap: true, punten: ['Een blok staal zinkt.', 'Hetzelfde staal als schip drijft: er zit veel <b>lucht</b> in.', 'Loopt het vol water, dan <b>zinkt</b> het.'],
      beeld: b('drijft', 'Een blok staal zinkt. Hetzelfde staal als schip drijft, tot het vol water loopt.', 'di-schip') },
    { ld: 'drijven', titel: 'De laagjestoren', stap: true, punten: ['De vloeistof met de <b>grootste</b> dichtheid ligt onderop.', 'Een voorwerp zakt tot een laag die zwaarder is.'],
      beeld: b('toren', 'Een glas met gekleurde lagen vloeistof. Een voorwerp zakt tot het op een zwaardere laag ligt.') },
    { ld: 'drijven', bankvraag: 'di16' },

    { ld: 'formule', titel: 'De formule', stap: true, punten: ['<b>ρ = m : V</b>', 'ρ (rho) = dichtheid in g/cm³', 'm = massa in gram', 'V = volume in cm³'],
      beeld: b('formule', 'Een blok van 30 gram bestaat uit 6 kubusjes. De letters m, V en rho komen erbij.', 'di-letters') },
    { ld: 'formule', titel: 'Een steen in een maatglas', tekst: 'De steen weegt 75 g. Het water stijgt van 60 naar 90 mL.', stap: true,
      som: [['V = 90 − 60 = 30 cm³', '', '1 mL is 1 cm³.'], ['ρ = 75 : 30', '', 'Vul in.'], ['ρ = 2,5 g/cm³', '', 'Meer dan 1: hij zinkt.']] },
    { ld: 'formule', bankvraag: 'di21' }
  ]
});
})();
