/* Presentatie Bewegingen (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'bewegingslab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'bewegingen', vak: 'natuurkunde', titel: 'Bewegingen', jaren: [4], bank: 'bewegingen', toets: 'bewegingen',
  lab: ['../natuurkunde/bewegingslab/index.html?tab=oefen', 'Oefen bij Bewegingen'],
  omschrijving: 'Beweging vastleggen, diagrammen lezen, gemiddelde snelheid, versnellen, vallen, remmen en de stopafstand. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'vastleggen' }, { id: 'stdiagram' }, { id: 'eenheden' }, { id: 'eenparig' }, { id: 'versnelling' }, { id: 'versneld' }, { id: 'val' }, { id: 'vertraagd' }, { id: 'stopafstand' }, { id: 'grafieken' }],
  dias: [
    { ld: 'vastleggen', titel: 'Een beweging vastleggen', stap: true, punten: ['Een flitslamp flitst steeds na <b>dezelfde tijd</b>.', 'Op één foto staat het voertuig meerdere keren.', 'Dat is een <b>stroboscoopfoto</b>.'],
      beeld: b('vastleggen', 'Een stroboscoopfoto van een rijdend voertuig op een paar plekken.') },
    { ld: 'vastleggen', bankvraag: 'bw01' },

    { ld: 'stdiagram', titel: 'Van foto naar grafiek', stap: true, punten: ['Noteer bij elke foto de <b>tijd t</b> en de <b>afstand s</b>.', 'Zet de punten in een grafiek.', 'Dat is het <b>(s,t)-diagram</b>.'],
      beeld: b('st-diagram', 'Een auto rijdt over een vlakke weg. Elke foto wordt een punt in de grafiek.', 'be-punten') },
    { ld: 'stdiagram', titel: 'Gemiddelde snelheid', stap: true, punten: ['Lees <b>twee punten</b> af.', '<b>v<sub>gem</sub> = Δs / Δt</b>', 'v<sub>gem</sub> = (14 − 10) / (4 − 2) = <b>2 m/s</b>'],
      beeld: b('gemiddeld', 'Een remmende auto met het (s,t)-diagram. Twee punten zijn aangegeven.') },
    { ld: 'stdiagram', bankvraag: 'bw06' },

    { ld: 'eenheden', titel: 'Van m/s naar km/h', stap: true, punten: ['m/s naar km/h: <b>keer 3,6</b>', 'km/h naar m/s: <b>gedeeld door 3,6</b>'],
      som: [['20 m/s · 3,6 = 72 km/h', '', 'Het getal wordt groter.'], ['54 km/h : 3,6 = 15 m/s', '', 'Het getal wordt kleiner.']] },
    { ld: 'eenheden', bankvraag: 'bw13' },

    { ld: 'eenparig', titel: 'Eenparig: constante snelheid', stap: true, punten: ['De foto’s liggen op <b>gelijke</b> afstanden.', '(s,t): een rechte, schuine lijn.', '(v,t): een <b>horizontale</b> lijn.', 's = v · t'],
      beeld: b('eenparig', 'Een voertuig met constante snelheid. De afstanden tussen de foto’s zijn gelijk.') },
    { ld: 'eenparig', titel: 'Een vlakke lijn: wat blijft gelijk?', stap: true, punten: ['Kijk eerst naar de <b>verticale as</b>.', 'Vlak bij <b>s</b>: hij staat stil.', 'Vlak bij <b>v</b>: hij rijdt steeds even hard.'],
      beeld: b('eenparig', 'Een vlakke lijn betekent dat iets gelijk blijft. Wat dat is, lees je op de verticale as.', 'be-vlak') },
    { ld: 'eenparig', bankvraag: 'bw17' },

    { ld: 'versnelling', titel: 'Versnelling', stap: true, punten: ['De snelheid neemt elke seconde <b>evenveel</b> toe.', '<b>a = Δv / t</b>, in m/s²', 'Scooter: van 0 naar 10 m/s in 5 s.', 'a = 10 / 5 = <b>2 m/s²</b>'],
      beeld: b('versnelling', 'Een scooter trekt op. De afstanden tussen de foto’s worden steeds groter.') },
    { ld: 'versnelling', titel: 'Elke seconde 6 erbij', stap: true, punten: ['0, 6, 12, 18 m/s …', 'Er komt elke seconde <b>6 m/s</b> bij.', 'De versnelling is <b>6 m/s²</b>.'],
      beeld: b('versnelling', 'Een snelheidsmeter. Elke seconde komt er 6 meter per seconde bij.', 'be-erbij') },
    { ld: 'versnelling', bankvraag: 'bw22' },

    { ld: 'versneld', titel: 'De eindsnelheid', stap: true, punten: ['<b>v<sub>e</sub> = v<sub>b</sub> + a · t</b>', 'v<sub>b</sub> = beginsnelheid', 'v<sub>e</sub> = eindsnelheid'],
      beeld: b('versneld-rekenen', 'Een karretje versnelt op een schuine luchtkussenbaan.') },
    { ld: 'versneld', titel: 'De afstand in twee stappen', tekst: 'Van 1 naar 9 m/s in 4 s.', stap: true,
      som: [['(1 + 9) : 2 = 5 m/s', '', 'Stap 1: de gemiddelde snelheid.'], ['s = 5 · 4 = 20 m', '', 'Stap 2: s = v<sub>gem</sub> · t.']],
      beeld: b('versneld-rekenen', 'Een snelheid die van 1 naar 9 meter per seconde gaat. De middelste snelheid is 5.', 'be-midden') },
    { ld: 'versneld', bankvraag: 'bij4' },

    { ld: 'val', titel: 'Vallen', stap: true, punten: ['Zonder luchtweerstand valt alles <b>even snel</b>.', 'Zwaar of licht maakt niet uit.', 'Valversnelling <b>g = 9,8 m/s²</b>.'],
      beeld: b('vallen', 'Vallende voorwerpen. De afstanden tussen de foto’s worden steeds groter.') },
    { ld: 'val', titel: 'Een hamer en een veer', stap: true, punten: ['Op aarde remt de <b>lucht</b> de veer af.', 'Op de maan is geen lucht.', 'Daar komen ze <b>tegelijk</b> neer.'],
      beeld: b('vallen', 'Een hamer en een veer vallen op aarde en op de maan. Op de maan komen ze tegelijk neer.', 'be-veer') },
    { ld: 'val', bankvraag: 'bw28' },

    { ld: 'vertraagd', titel: 'Remmen: eenparig vertraagd', stap: true, punten: ['De snelheid neemt elke seconde evenveel <b>af</b>.', '<b>v<sub>e</sub> = v<sub>b</sub> − a · t</b>', 'De foto’s komen steeds dichter bij elkaar.'],
      beeld: b('vertraagd', 'Een remmend voertuig. De afstanden tussen de foto’s worden steeds kleiner.') },
    { ld: 'vertraagd', bankvraag: 'bw35' },

    { ld: 'stopafstand', titel: 'De stopafstand', stap: true, punten: ['Eerst reageer je, dan pas rem je.', '<b>stopafstand = reactieafstand + remweg</b>', 'Tijdens het reageren rijd je even hard door.'],
      beeld: { lab: '../natuurkunde/verkeerslab.html', stap: 'reactieafstand', hulp: 'rv-telefoon', niveau: 'tl', alt: 'Een auto rijdt over de lengte van een voetbalveld, terwijl de bestuurder niet oplet.' } },
    { ld: 'stopafstand', titel: 'Twee keer zo hard', stap: true, punten: ['Reactieafstand: <b>2 keer</b> zo lang.', 'Remweg: <b>4 keer</b> zo lang.'],
      beeld: { lab: '../natuurkunde/verkeerslab.html', stap: 'stop-snelheid', hulp: 'rv-vier', niveau: 'tl', alt: 'Een driehoek in een snelheid-tijddiagram. Bij de dubbele snelheid past de kleine driehoek er vier keer in.' } },
    { ld: 'stopafstand', bankvraag: 'bw43' },

    { ld: 'grafieken', titel: 'Drie bewegingen, drie grafieken', stap: true, tabel: { kop: ['', '(s,t)', '(v,t)'], rijen: [['eenparig', 'rechte lijn', 'horizontaal'], ['versneld', 'steeds steiler', 'recht omhoog'], ['vertraagd', 'steeds vlakker', 'recht omlaag']] } },
    { ld: 'grafieken', titel: 'Eén rit in drie grafieken', stap: true, punten: ['Optrekken', 'Doorrijden', 'Remmen', 'Wat doet elke lijn?'],
      beeld: b('drie', 'Eén rit in drie grafieken onder elkaar: optrekken, doorrijden en remmen.', 'be-drie') },
    { ld: 'grafieken', bankvraag: 'bw38' }
  ]
});
})();
