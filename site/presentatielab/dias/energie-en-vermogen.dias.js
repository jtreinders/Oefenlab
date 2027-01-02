/* Presentatie Energie en vermogen (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'energielab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var KT = ['kb', 'gt'];
PRESENTATIELAB.add({
  id: 'energie-en-vermogen', vak: 'natuurkunde', titel: 'Energie en vermogen', jaren: [3, 4], bank: 'energie-en-vermogen', toets: 'energie-en-vermogen',
  lab: ['../natuurkunde/energielab/index.html?tab=oefen', 'Oefen bij Energie en vermogen'],
  omschrijving: 'Energie omzetten, vermogen, de kilowattuur, energiekosten, P = U · I en rendement. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'omzetten' }, { id: 'vermogen' }, { id: 'energie' }, { id: 'kosten' }, { id: 'pui' }, { id: 'rendement' }],
  dias: [
    { ld: 'omzetten', titel: 'Een apparaat zet energie om', stap: true, punten: ['In een lamp gaat <b>elektrische energie</b>.', 'Eruit komt <b>licht</b>.', 'Een deel wordt ook <b>warmte</b>.'],
      beeld: b('omzetten', 'Een ledlamp: links gaat elektrische energie erin, rechts komen licht en warmte eruit.') },
    { ld: 'omzetten', titel: 'Energie raakt niet weg', stap: true, punten: ['Wat erin gaat, komt er ook weer uit.', 'Een deel is <b>nuttig</b>.', 'De rest is <b>niet nuttig</b>, meestal warmte.'],
      beeld: b('behoud', 'Thee wordt geschonken en er gaat wat naast. De gemorste thee is er nog, maar zit niet in het kopje.', 'ev-morsen') },
    { ld: 'omzetten', titel: 'Andere omzettingen', stap: true, tabel: { kop: ['Apparaat', 'Erin', 'Nuttig eruit'], rijen: [['waterkoker', 'elektrische energie', 'warmte'], ['zonnepaneel', 'licht', 'elektrische energie'], ['boormachine', 'elektrische energie', 'beweging'], ['dynamo', 'beweging', 'elektrische energie']] } },
    { ld: 'omzetten', bankvraag: 'ev03' },

    { ld: 'vermogen', titel: 'Vermogen', stap: true, punten: ['Het <b>vermogen P</b> zegt hoeveel energie een apparaat per seconde gebruikt.', 'De eenheid is <b>watt (W)</b>.', '1 W = 1 joule per seconde.'],
      beeld: b('vermogen', 'Een apparaat van 500 watt. Elke seconde komt er 500 joule bij.', 'ev-seconde') },
    { ld: 'vermogen', titel: 'Welk apparaat is sterk?', stap: true, punten: ['Een ledlamp: ongeveer 8 W.', 'Een tv: ongeveer 100 W.', 'Een waterkoker: ongeveer 2200 W.', '<b>1 kW = 1000 W</b>, dus 2200 W = 2,2 kW.'],
      beeld: b('vermogen', 'Tien apparaten in huis met hun vermogen in watt. Een paar staan aan.') },
    { ld: 'vermogen', bankvraag: 'ev06' },

    { ld: 'energie', titel: 'Hoe langer aan, hoe meer energie', stap: true, punten: ['<b>E = P · t</b>', 'energie = vermogen × tijd', 'Een klein vermogen dat lang aanstaat, gebruikt soms net zoveel als een groot vermogen dat kort aanstaat.'],
      beeld: b('energie', 'Een dunne straal water loopt lang, een dikke straal kort. In allebei de bakken komt 10 liter.', 'en-kraan') },
    { ld: 'energie', titel: 'De kilowattuur', stap: true, punten: ['De meter thuis telt in <b>kWh</b>.', 'Reken met P in <b>kW</b> en t in <b>uur</b>.', '3 kW die 2 uur aanstaat: 3 · 2 = 6 kWh.'],
      beeld: b('kwh', 'Een kacheltje van 3 kilowatt staat 2 uur aan. Dat zijn zes blokjes van 1 kilowattuur.', 'ev-kwh') },
    { ld: 'energie', titel: 'Hoeveel is 1 kWh?', stap: true, punten: ['Trap je stevig door op een hometrainer, dan lever je ongeveer 100 W.', 'Na <b>10 uur</b> trappen heb je 1 kWh.', 'Dat kost uit het stopcontact maar een paar dubbeltjes.'],
      beeld: b('kwh', 'Iemand trapt op een hometrainer. Na 10 uur staat er 1 kilowattuur op de teller.', 'en-fietser') },
    { ld: 'energie', lv: KT, titel: 'Van kWh naar joule', stap: true, som: [['1000 W · 3600 s', '', '1 kW, 1 uur lang'], ['= 3 600 000 J', '', 'Dat is 3,6 MJ.']],
      beeld: b('kwh-joule', 'Eén blok van 1 kilowattuur bestaat uit 3 600 000 kleine stukjes van 1 joule.', 'ev-klein') },
    { ld: 'energie', bankvraag: 'ev11' },

    { ld: 'kosten', titel: 'Wat kost dat?', stap: true, punten: ['Je betaalt per <b>kWh</b>.', 'kosten = energie in kWh × prijs per kWh', '2 kWh van € 0,30: 2 · 0,30 = <b>€ 0,60</b>.'],
      beeld: b('kosten', 'De wasmachine staat aan. De meter telt de kilowattuur en de kosten.') },
    { ld: 'kosten', titel: 'De meter aflezen', stap: true, tekst: 'De meter stond op 4210 kWh. Een maand later op 4460 kWh. Een kWh kost € 0,30.', som: [['4460 − 4210 = 250 kWh', '', 'Zoveel is er gebruikt.'], ['250 · 0,30 = € 75', '', 'energie × prijs']] },
    { ld: 'kosten', bankvraag: 'ev18' },

    { ld: 'pui', titel: 'P = U · I', stap: true, punten: ['vermogen = spanning × stroomsterkte', 'P in watt (W), U in volt (V), I in ampère (A)', 'Op een stopcontact staat altijd <b>230 V</b>.'],
      beeld: b('p-is-ui', 'Een apparaat op 230 volt. Het vermogen is de spanning keer de stroomsterkte.') },
    { ld: 'pui', titel: 'Handig: de driehoek', stap: true, punten: ['Houd je vinger op wat je zoekt.', 'Naast elkaar: <b>keer</b>.', 'Boven elkaar: <b>delen</b>.', '24 W en 12 V: I = 24 : 12 = 2 A.'],
      beeld: b('p-is-ui', 'Een driehoek met P boven en U en I onder. 24 watt gedeeld door 12 volt is 2 ampère.', 'ev-driehoek') },
    { ld: 'pui', titel: 'Past het op de groep?', stap: true, punten: ['Een groep kan 16 A aan.', '230 · 16 = <b>3680 W</b>', 'Tel de vermogens op. Is het meer? Dan is de groep <b>overbelast</b>.'],
      beeld: b('groepen', 'Er staan te veel apparaten tegelijk aan. De balk komt boven de 16 ampère en de zekering slaat door.') },
    { ld: 'pui', bankvraag: 'ev19' },
    { ld: 'pui', bankvraag: 'bij7' },

    { ld: 'rendement', titel: 'Rendement', stap: true, punten: ['Het <b>rendement</b> zegt welk deel van de energie nuttig is.', 'Het staat in procent (%).', 'Nooit meer dan 100%: energie kan er niet bij komen.'],
      beeld: b('rendement', 'Een spaarlamp: een deel van de energie wordt licht, de rest wordt warmte.') },
    { ld: 'rendement', titel: 'Rendement berekenen', stap: true, tekst: 'Er gaat 50 J in. Daarvan is 20 J nuttig.', som: [['nuttig : totaal · 100%', '', 'de formule'], ['20 : 50 · 100% = 40%', '', 'invullen']],
      beeld: b('rendement', 'Tien blokjes energie. Vier zijn nuttig. Dat is 40 procent.', 'ev-raak') },
    { ld: 'rendement', titel: 'Drie lampen vergelijken', stap: true, punten: ['Een <b>gloeilamp</b> maakt vooral warmte.', 'Een <b>spaarlamp</b> is zuiniger.', 'Een <b>ledlamp</b> is het zuinigst en gaat het langst mee.'],
      beeld: b('lampen', 'Gloeilamp, spaarlamp en ledlamp geven evenveel licht. De ledlamp gebruikt het minste vermogen.') },
    { ld: 'rendement', bankvraag: 'ev24' },
    { ld: 'rendement', bankvraag: 'ev27' }
  ]
});
})();
