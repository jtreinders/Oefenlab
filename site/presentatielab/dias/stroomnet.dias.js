/* Presentatie Stroomnet en transformator (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'elektriciteitsnetlab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'stroomnet', vak: 'natuurkunde', titel: 'Stroomnet en transformator', jaren: [3, 4], bank: 'stroomnet', toets: 'stroomnet',
  lab: ['../natuurkunde/elektriciteitsnetlab/index.html?tab=oefen', 'Oefen bij Stroomnet en transformator'],
  omschrijving: 'Van de centrale naar je huis: de transformator, hoogspanning, drie fasen, laadpalen en een net in balans. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo bovenbouw', 'vmbo-gt']],
  leerdoelen: [{ id: 'trafo' }, { id: 'transport' }, { id: 'drie' }, { id: 'arbeid' }, { id: 'laden' }, { id: 'balans' }],
  dias: [
    { ld: 'trafo', titel: 'De transformator', stap: true, punten: ['Een transformator verandert de <b>spanning</b>.', 'Er zitten twee spoelen om één ijzeren kern.', 'De eerste spoel maakt een magneetveld dat steeds verandert.', 'Dat wekt spanning op in de tweede spoel.'],
      beeld: b('tf-flux', 'Een transformator met links de primaire spoel en rechts de secundaire spoel om een ijzeren kern.') },
    { ld: 'trafo', titel: 'Een magneet die beweegt', stap: true, punten: ['Beweeg een magneet bij een spoel: er komt spanning.', 'In een transformator beweegt niets.', 'Daar verandert <b>het veld</b> zelf, door wisselstroom.', 'Op gelijkspanning werkt hij dus <b>niet</b>.'],
      beeld: b('tf-flux', 'Een magneet gaat heen en weer bij een spoel. Dat geeft spanning.', 'en-magneet') },
    { ld: 'trafo', titel: 'Tel de windingen', stap: true, tekst: '1000 windingen links, 50 rechts. Links staat 240 V.', som: [['U<sub>p</sub> : U<sub>s</sub> = N<sub>p</sub> : N<sub>s</sub>', '', 'de formule'], ['1000 : 50 = 20', '', '20 keer zo weinig windingen'], ['240 : 20 = 12 V', '', '20 keer zo weinig spanning']],
      beeld: b('tf-windingen', 'Elke winding is een blokje van 2 volt. Meer windingen geven meer volt.', 'en-winding') },
    { ld: 'trafo', bankvraag: 'sn03' },

    { ld: 'transport', titel: 'Van centrale naar huis', stap: true, punten: ['Bij de centrale gaat de spanning <b>omhoog</b>.', 'Over grote afstand: tot <b>380 000 V</b>.', 'In de wijk gaat de spanning <b>omlaag</b>, naar 230 V.'],
      beeld: b('tr-hoog', 'Van de centrale via hoogspanningsmasten en transformatoren naar de woningen.') },
    { ld: 'transport', titel: 'In stappen omlaag', stap: true, punten: ['380 000 V op de grootste lijnen', '150 000 V of 110 000 V in de provincie', '10 000 V in de wijk', '<b>230 V</b> in je stopcontact'],
      beeld: b('tr-laag', 'De spanning gaat als een bal een trap af, van 380 kilovolt naar 230 volt.', 'en-trap') },
    { ld: 'transport', titel: 'Waarom hoogspanning?', stap: true, punten: ['Hoge spanning: <b>kleine stroom</b> bij hetzelfde vermogen.', 'Kleine stroom: <b>weinig warmte</b> in de kabel.', '3 keer zo veel stroom geeft <b>9 keer</b> zo veel warmte.'],
      beeld: b('tr-hoog', 'Bij drie keer zoveel stroom is er negen keer zoveel warmte.', 'en-kwadraat') },
    { ld: 'transport', titel: 'Hoeveel gaat er verloren?', stap: true, tekst: 'Een kabel van 2 Ω. Er loopt 10 A door.', som: [['P = I² · R', '', 'warmte in de kabel, per seconde'], ['10² · 2 = 200 W', '', 'invullen'], ['1² · 2 = 2 W', '', 'bij 10 keer zo kleine stroom']] },
    { ld: 'transport', bankvraag: 'sn08' },

    { ld: 'drie', titel: 'Drie fasen', stap: true, punten: ['In een centrale draait een magneet langs <b>drie spoelen</b>.', 'Zo ontstaan drie wisselspanningen na elkaar.', 'Dat heet een <b>driefasennet</b>.'],
      beeld: b('df-toppen', 'Een draaiende magneet bij drie spoelen: L1, L2 en L3.') },
    { ld: 'drie', titel: 'Om de beurt boven', stap: true, punten: ['Denk aan een rad met drie bakjes.', 'Om de beurt is er één boven.', 'Samen leveren ze een <b>gelijkmatig</b> vermogen.'],
      beeld: b('df-toppen', 'Een draaiend rad met drie bakjes. Om de beurt is er één boven.', 'en-rad') },
    { ld: 'drie', titel: '230 V en 400 V', stap: true, punten: ['Tussen een fase en de nul: <b>230 V</b>. Voor gewone stopcontacten.', 'Tussen twee fasen: <b>400 V</b>. Dat heet krachtstroom.', 'Voor een kookplaat, warmtepomp of laadpaal.'],
      beeld: b('df-ster', 'Drie takken komen uit op één punt: de sterschakeling.') },
    { ld: 'drie', bankvraag: 'bij10' },

    { ld: 'arbeid', titel: 'Stroom die achterloopt', stap: true, punten: ['In een motor zit een <b>spoel</b>.', 'De stroom komt dan later op gang dan de spanning.', 'Dat heet <b>faseverschil</b>.', 'Bij een kachel is er geen faseverschil.'],
      beeld: b('fv-spoel', 'Een zware kar die heen en weer wordt geduwd. De kar loopt achter op de duw.', 'en-kar') },
    { ld: 'arbeid', titel: 'De arbeidsfactor', stap: true, punten: ['Niet alle stroom doet nuttig werk.', 'De <b>arbeidsfactor</b> zegt welk deel wel.', '1600 W nuttig van 2000 VA: 1600 : 2000 = <b>0,8</b>'],
      beeld: b('tr-factor', 'Een glas cola met schuim is vol, maar er zit minder drinken in.', 'en-schuim') },
    { ld: 'arbeid', bankvraag: 'bij15' },

    { ld: 'laden', titel: 'Een auto opladen', stap: true, punten: ['Een laadpaal gebruikt vaak <b>drie fasen</b>.', '230 V · 16 A = 3680 W per fase', '3 · 3680 = ongeveer <b>11 kW</b>'],
      beeld: b('la-drie', 'Een huisaansluiting met drie fasen van 16 ampère levert 11 kilowatt aan een elektrische auto.') },
    { ld: 'laden', titel: 'Drie slangen in het zwembad', stap: true, punten: ['Met drie slangen is het bad drie keer zo snel vol.', 'Drie fasen laden de auto ook <b>drie keer zo snel</b>.'],
      beeld: b('la-drie', 'Een zwembad vult drie keer zo snel met drie slangen.', 'en-slangen') },
    { ld: 'laden', titel: 'Hoe lang duurt het?', stap: true, tekst: 'De auto moet 42 kWh bijladen. De laadpaal levert 7 kW.', som: [['t = E : P', '', 'tijd = energie : vermogen'], ['42 : 7 = 6 uur', '', 'invullen']],
      beeld: b('la-rendement', 'Van tien blokjes energie uit het net bereiken er acht de accu. Twee worden warmte.', 'en-laden') },
    { ld: 'laden', bankvraag: 'sn24' },

    { ld: 'balans', titel: 'Het net in balans', stap: true, punten: ['Het net kan bijna geen stroom <b>bewaren</b>.', 'Er moet op elk moment net zo veel in als eruit gaat.', 'Denk aan een bad met een kraan en een afvoer.'],
      beeld: b('nb-vergelijk', 'Een bad met een kraan en een afvoer. Het peil blijft gelijk als er evenveel in als uit gaat.', 'en-badkuip') },
    { ld: 'balans', titel: 'Te weinig stroom?', stap: true, punten: ['’s Avonds koken veel mensen. De zon is dan weg.', '<b>Opslag</b> vult een deel aan.', 'De rest komt uit een <b>ander gebied</b> of een ander land.'],
      beeld: b('nb-tekort', 'Een regio met productie, opslag, vraag en een buurregio. De opslag en de buurregio vullen het tekort aan.') },
    { ld: 'balans', titel: 'Het net zit vol', stap: true, punten: ['Veel zonnepanelen, laadpalen en warmtepompen in één wijk.', 'De kabels kunnen niet alles <b>vervoeren</b>.', 'Dat heet <b>netcongestie</b>.', 'Oplossing: dikkere kabels of het gebruik <b>spreiden</b>.'] },
    { ld: 'balans', bankvraag: 'bij23' }
  ]
});
})();
