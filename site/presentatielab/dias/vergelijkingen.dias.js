/* Presentatie Vergelijkingen (wiskunde).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/vergelijkingen.vragen.js).
   De uitleg volgt het leerpad wiskunde/vergelijkingen/. Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var V = '../wiskunde/vergelijkingen/';
var BALANS = V + 'balansmethode.html#';

PRESENTATIELAB.add({
  id: 'vergelijkingen', vak: 'wiskunde', titel: 'Vergelijkingen', jaren: [2, 3],
  omschrijving: 'Van invullen en bedekken tot de balansmethode, grafieken en inklemmen. Met de balans live op het bord.',
  niveaus: [['k', 'vmbo kader/TL'], ['t', 'TL'], ['h', 'havo']],
  toets: 'vergelijkingen',
  leerdoelen: [
    { id: 'eenvoudig', t: 'Je kunt eenvoudige lineaire vergelijkingen oplossen.', lab: [V + '1-oplossing.html', 'Oefen in: Wat is een vergelijking?'] },
    { id: 'tabellen',  t: 'Je kunt een tabel bij een formule maken.', lab: [V + 'grafieken.html', 'Oefen in: Oplossen met grafieken'] },
    { id: 'grafieken', t: 'Je kunt een grafiek bij een formule tekenen.', lab: [V + 'lijnen.html', 'Oefen in: Formules en lijnen'] },
    { id: 'snijpunt',  t: 'Je kunt snijpunten bepalen.', lab: [V + 'grafieken.html', 'Oefen in: Oplossen met grafieken'] },
    { id: 'inklemmen', t: 'Je kunt een oplossing met proefwaarden inklemmen.', lab: [V + 'inklemmen.html', 'Oefen in: Inklemmen'] },
    { id: 'balans',    t: 'Je kunt balansbewerkingen en equivalente stappen gebruiken.', lab: [V + '2-balans.html', 'Oefen in: De balansmethode'] },
    { id: 'beide',     t: 'Je kunt vergelijkingen met de letter aan beide kanten oplossen.', lab: [V + '4-beide-kanten.html', 'Oefen in: x aan beide kanten'] },
    { id: 'haakjes',   t: 'Je kunt vergelijkingen met haakjes en breuken oplossen.', lab: [V + '6-haakjes.html', 'Oefen in: Vergelijkingen met haakjes'] },
    { id: 'context',   t: 'Je kunt een oplossing in een context uitleggen.', lab: [V + '7-door-elkaar.html', 'Oefen in: Alles door elkaar'] }
  ],
  dias: [

    /* ---------- 1. eenvoudig ---------- */
    { ld: 'eenvoudig', titel: 'Wat is een vergelijking?', stap: true,
      punten: [
        '<b>Variabele</b>: de letter. Die staat voor een getal dat je nog niet weet.',
        '<b>Vergelijking</b>: twee kanten met een =-teken ertussen, zoals 15<i>u</i> + 20 = 80.',
        '<b>Oplossing</b>: het getal voor de letter waarbij links en rechts hetzelfde uitkomt.'
      ] },
    { ld: 'eenvoudig', titel: 'Oplossen door te bedekken', stap: true,
      tekst: 'Een scooter huren kost 15 euro per uur plus 20 euro vast. Je betaalt 80 euro. Hoeveel uur is dat?',
      som: [
        ['15<i>u</i> + 20 = 80', '', 'De vergelijking bij het verhaal.'],
        ['▢ + 20 = 80', '', 'Bedek 15<i>u</i>. Welk getal plus 20 is 80? Dat is 60.'],
        ['15<i>u</i> = 60', '', 'Welk getal keer 15 is 60?'],
        ['<i>u</i> = 4', '', 'Je kunt de scooter 4 uur huren.']
      ],
      lab: [V + '1-oplossing.html', 'Oefen dit in: Wat is een vergelijking?'] },
    { ld: 'eenvoudig', titel: 'Controleer door in te vullen',
      som: [['15 · 4 + 20 = 60 + 20 = 80', '✓', 'Vul <i>u</i> = 4 in. Links komt 80 uit, net als rechts.']],
      regel: 'Komt links en rechts hetzelfde uit? Dan klopt je oplossing.' },
    { ld: 'eenvoudig', titel: 'Klopt het?',
      vraag: ['Is <i>x</i> = 3 de oplossing van 4<i>x</i> + 5 = 17?', 'Ja. 4 · 3 + 5 = 12 + 5 = 17. Links en rechts komt 17 uit.'] },
    { ld: 'eenvoudig', titel: 'Bedek en los op',
      vraag: ['Los op door te bedekken: 6<i>a</i> + 9 = 45', '6<i>a</i> = 36, dus <i>a</i> = 6. Controle: 6 · 6 + 9 = 45.'] },

    /* ---------- 2. tabellen ---------- */
    { ld: 'tabellen', titel: 'Een tabel bij een formule',
      tekst: 'Sportschool A kost 20 euro per maand plus 5 euro per bezoek. De formule is <b><i>K</i> = 20 + 5<i>b</i></b>. <i>K</i> is de prijs in euro, <i>b</i> het aantal bezoeken.',
      tabel: { liggend: true, rijen: [['<i>b</i>', 0, 2, 4, 6, 8, 10], ['<i>K</i>', 20, 30, 40, 50, 60, 70]] },
      punten: ['Kies handige getallen voor <i>b</i>, zoals 0, 2, 4.', 'Vul elk getal in de formule in.', 'Zet de uitkomst eronder.'],
      lab: [V + 'grafieken.html', 'Oefen dit in: Oplossen met grafieken'] },
    { ld: 'tabellen', titel: 'Maak zelf de tabel',
      vraag: ['Sportschool B: <i>K</i> = 50 + 2<i>b</i>. Bereken <i>K</i> bij <i>b</i> = 0, 5 en 10.', 'Bij 0 bezoeken 50 euro, bij 5 bezoeken 60 euro, bij 10 bezoeken 70 euro.'] },

    /* ---------- 3. grafieken ---------- */
    { ld: 'grafieken', titel: 'Van tabel naar grafiek', stap: true,
      punten: ['Zet de getallen uit de tabel als punten in het assenstelsel.', '<i>b</i> komt op de horizontale as, <i>K</i> op de verticale as.', 'Verbind de punten. Hier is dat een rechte lijn.', 'Zet de naam bij de lijn.'],
      grafiek: { x: [0, 12], y: [0, 100], dx: 2, dy: 10, xnaam: 'aantal bezoeken b', ynaam: 'prijs K (euro)',
        alt: 'Grafiek van K = 20 + 5b: een rechte lijn van 20 euro bij 0 bezoeken naar 80 euro bij 12 bezoeken.',
        lijnen: [{ naam: 'A', stippen: true, punten: [[0, 20], [2, 30], [4, 40], [6, 50], [8, 60], [10, 70], [12, 80]] }] } },
    { ld: 'grafieken', titel: 'Een formule bij een rechte lijn',
      regel: 'uitkomst = begingetal + stijggetal · letter',
      punten: ['Het <b>begingetal</b> is de waarde bij 0.', 'Het <b>stijggetal</b> is wat er per 1 bij komt.', 'Gaat er iets af? Dan heet het <b>daalgetal</b> en schrijf je −.'],
      na: 'Een kaars is 24 cm lang en wordt elk uur 2 cm korter: <b><i>L</i> = 24 − 2<i>t</i></b>.',
      grafiek: { x: [0, 12], y: [0, 28], dx: 2, dy: 4, xnaam: 'tijd t (uur)', ynaam: 'lengte L (cm)',
        alt: 'Grafiek van L = 24 − 2t: een dalende rechte lijn van 24 cm bij 0 uur naar 0 cm bij 12 uur.',
        lijnen: [{ naam: 'kaars', punten: [[0, 24], [12, 0]], label: [9, 14] }] },
      lab: [V + 'lijnen.html', 'Oefen dit in: Formules en lijnen'] },
    { ld: 'grafieken', lv: 'th', titel: 'Lineaire formules: <i>y</i> = <i>ax</i> + <i>b</i>', stap: true,
      punten: ['Een formule als <i>y</i> = 3<i>x</i> + 2 heet een <b>lineaire formule</b>. De grafiek is een rechte lijn.', '<i>b</i> is de hoogte waar de lijn de <i>y</i>-as snijdt.', '<i>a</i> is de <b>richtingscoëfficiënt</b>: ga je 1 naar rechts, dan ga je <i>a</i> omhoog.', 'Voor een rechte lijn heb je twee punten nodig. Maak een tabel met twee <i>x</i>-waarden.'] },
    { ld: 'grafieken', lv: 'h', titel: 'Een lijn door twee punten',
      regel: '<i>a</i> = verschil in <i>y</i> : verschil in <i>x</i>',
      som: [['(2, 7) en (5, 16)', '', 'Twee punten op de lijn.'], ['<i>a</i> = 9 : 3 = 3', '', '16 − 7 = 9 en 5 − 2 = 3.'], ['7 = 3 · 2 + <i>b</i>', '', 'Vul een punt in om <i>b</i> te vinden.'], ['<i>y</i> = 3<i>x</i> + 1', '', 'Want <i>b</i> = 1.']],
      na: 'Lijnen met dezelfde <i>a</i> lopen evenwijdig.' },
    { ld: 'grafieken', titel: 'Maak de formule',
      vraag: ['In een emmer zit 3 liter water. Er komt elke minuut 2 liter bij. Geef de formule.', '<i>W</i> = 3 + 2<i>t</i>, met <i>W</i> de hoeveelheid water in liter en <i>t</i> de tijd in minuten.'] },

    /* ---------- 4. snijpunt ---------- */
    { ld: 'snijpunt', titel: 'Het snijpunt', stap: true,
      punten: ['Teken beide formules in één assenstelsel.', 'Waar de lijnen elkaar snijden, zijn de formules gelijk.', 'Lees af: bij 10 bezoeken kosten A en B allebei 70 euro.', 'Links van het snijpunt ligt A het laagst: A is daar goedkoper. Rechts is B goedkoper.'],
      grafiek: { x: [0, 14], y: [0, 100], dx: 2, dy: 10, xnaam: 'aantal bezoeken b', ynaam: 'prijs K (euro)',
        alt: 'Twee rechte lijnen. A: K = 20 + 5b. B: K = 50 + 2b. Ze snijden elkaar bij 10 bezoeken en 70 euro.',
        lijnen: [{ naam: 'A', punten: [[0, 20], [14, 90]] }, { naam: 'B', punten: [[0, 50], [14, 78]], label: [14, 78] }],
        punt: [10, 70, 'snijpunt (10, 70)'] },
      lab: [V + 'grafieken.html', 'Oefen dit in: Oplossen met grafieken'] },
    { ld: 'snijpunt', titel: 'Welke is goedkoper?',
      vraag: ['Je gaat 15 keer naar de sportschool. Welke is goedkoper, A of B?', 'B. A kost 20 + 5 · 15 = 95 euro. B kost 50 + 2 · 15 = 80 euro. Na het snijpunt is B goedkoper.'] },

    /* ---------- 5. inklemmen ---------- */
    { ld: 'inklemmen', titel: 'Een vergelijking bij een formule',
      tekst: 'Dave verdient <b>6,50 + 4,80<i>t</i></b> euro. <i>t</i> is het aantal uren dat hij werkt. Hij krijgt € 88,10. Hoeveel uur heeft hij gewerkt?',
      regel: 'Vervang in de formule de uitkomst door het getal dat je weet: 6,50 + 4,80<i>t</i> = 88,10' },
    { ld: 'inklemmen', titel: 'Inklemmen: proberen tot het klopt', stap: true,
      tabel: { kop: ['<i>t</i>', '6,50 + 4,80<i>t</i>', 'oordeel'], rijen: [[20, '102,50', 'te veel'], [15, '78,50', 'te weinig'], [18, '92,90', 'te veel'], [17, '88,10', '✓ klopt']] },
      na: 'Na <i>t</i> = 20 en <i>t</i> = 15 ligt de oplossing ertussen: je hebt hem <b>ingeklemd</b>. Dave heeft 17 uur gewerkt.',
      lab: [V + 'inklemmen.html', 'Oefen dit in: Inklemmen'] },
    { ld: 'inklemmen', titel: 'Tips bij inklemmen',
      punten: ['Schrijf bij elke proef: te veel, te weinig of klopt.', 'Kies daarna een getal tussen je twee grenzen.', 'Met een grafiek kun je eerst schatten. Begin bij je schatting.'] },
    { ld: 'inklemmen', lv: 'th', titel: 'Bij een dalende formule',
      tekst: 'Bij een dalende formule werkt het andersom. Komt er te veel uit? Dan is je proefwaarde te klein. Probeer een groter getal.' },
    { ld: 'inklemmen', titel: 'Klem zelf in',
      vraag: ['Een taxirit kost 3,50 + 2,40<i>k</i> euro. <i>k</i> is het aantal kilometers. De rit kost € 27,50. Hoeveel kilometer is dat?', '<i>k</i> = 10. Bijvoorbeeld: <i>k</i> = 5 geeft 15,50 (te weinig), <i>k</i> = 12 geeft 32,30 (te veel), <i>k</i> = 10 geeft 27,50 (klopt).'] },

    /* ---------- 6. balans ---------- */
    { ld: 'balans', titel: 'De balansmethode',
      tekst: 'Links en rechts van het =-teken staat evenveel. Dat blijft zo als je aan beide kanten hetzelfde doet.',
      punten: ['Klik op Afspelen of op Volgende stap in de balans.', 'Elk zakje is een <i>x</i>. Elk gewichtje is 1.'],
      live: { src: BALANS + 'view=uitleg&demo=1&vast=1&embed=1', titel: 'Balans die 3x + 4 = 10 voordoet', h: 560, open: BALANS + 'view=uitleg&demo=1' },
      lab: [V + '2-balans.html', 'Oefen dit in: De balansmethode'] },
    { ld: 'balans', titel: 'In je schrift', stap: true,
      som: [['3<i>x</i> + 4 = 10', '', 'Begin.'], ['3<i>x</i> = 6', '− 4', 'Werk links het losse getal weg. Doe dat links én rechts.'], ['<i>x</i> = 2', ': 3', 'Deel beide kanten door het getal voor de <i>x</i>.'], ['3 · 2 + 4 = 10', '✓', 'Controleer door in te vullen.']],
      regel: 'Schrijf naast elke regel wat je aan beide kanten doet.' },
    { ld: 'balans', titel: 'Zelf doen op de balans',
      tekst: 'Los 3<i>x</i> + 2 = 11 op. Laat een leerling aan het bord zeggen wat je links en rechts doet.',
      live: { src: BALANS + 'view=vrij&som=' + encodeURIComponent('3x+2=11') + '&xw=1&vast=1&embed=1', titel: 'Vrij proberen op de balans', h: 600, open: BALANS + 'view=vrij&som=' + encodeURIComponent('3x+2=11') } },
    { ld: 'balans', titel: 'Een min-getal weghalen',
      punten: ['Een min-getal haal je weg door op te tellen.', 'Bij 2<i>x</i> − 4 = 6 doe je links en rechts + 4.', 'Denk aan een schuld van 4 euro: die los je af door er 4 bij te doen.'],
      live: { src: BALANS + 'view=uitleg&demo=2&vast=1&embed=1', titel: 'Balans met ballonnen die 2x − 4 = 6 voordoet', h: 560, open: BALANS + 'view=uitleg&demo=2' },
      lab: [V + '3-minnen.html', 'Oefen dit in: Minnen en kommagetallen'] },
    { ld: 'balans', titel: 'Een min of kommagetal voor de <i>x</i>',
      punten: ['Bij −5<i>x</i> deel je door −5. Min gedeeld door min is plus.', '−<i>x</i> betekent −1<i>x</i>. Deel door −1.', 'Bij 0,05<i>x</i> deel je door 0,05.'],
      som: [['−5<i>x</i> + 3 = 23', '', ''], ['−5<i>x</i> = 20', '− 3', ''], ['<i>x</i> = −4', ': −5', 'Controle: −5 · −4 + 3 = 20 + 3 = 23.']] },
    { ld: 'balans', titel: 'Los op',
      vraag: ['Los op: 4<i>x</i> − 7 = 21', '4<i>x</i> = 28 (+ 7), dus <i>x</i> = 7 (: 4). Controle: 4 · 7 − 7 = 21.'] },
    { ld: 'balans', titel: 'Los op',
      vraag: ['Los op: −3<i>x</i> + 5 = 26', '−3<i>x</i> = 21 (− 5), dus <i>x</i> = −7 (: −3). Controle: −3 · −7 + 5 = 21 + 5 = 26.'] },

    /* ---------- 7. beide kanten ---------- */
    { ld: 'beide', titel: 'De <i>x</i> aan beide kanten', stap: true,
      tekst: 'Links van het =-teken staat het <b>linkerlid</b>, rechts het <b>rechterlid</b>.',
      punten: ['1. Zorg dat de variabele uit het rechterlid verdwijnt.', '2. Zorg dat de losse getallen uit het linkerlid verdwijnen.', '3. Deel door het getal voor de variabele.'],
      live: { src: BALANS + 'view=uitleg&demo=3&vast=1&embed=1', titel: 'Balans die 4x + 1 = 2x + 7 voordoet', h: 560, open: BALANS + 'view=uitleg&demo=3' },
      lab: [V + '4-beide-kanten.html', 'Oefen dit in: x aan beide kanten'] },
    { ld: 'beide', titel: 'Voorbeeld', stap: true,
      som: [['3<i>x</i> + 2 = <i>x</i> + 8', '', 'Begin.'], ['2<i>x</i> + 2 = 8', '− <i>x</i>', 'Stap 1: de <i>x</i> rechts weg.'], ['2<i>x</i> = 6', '− 2', 'Stap 2: het losse getal links weg.'], ['<i>x</i> = 3', ': 2', 'Stap 3: delen.'], ['3 · 3 + 2 = 3 + 8', '✓', 'Controle: links 11, rechts 11.']] },
    { ld: 'beide', titel: 'Wanneer even duur?', stap: true,
      tekst: 'Bij hoeveel bezoeken kosten sportschool A en B evenveel?',
      som: [['20 + 5<i>b</i> = 50 + 2<i>b</i>', '', 'Zet de twee formules gelijk.'], ['20 + 3<i>b</i> = 50', '− 2<i>b</i>', ''], ['3<i>b</i> = 30', '− 20', ''], ['<i>b</i> = 10', ': 3', 'Dit is het snijpunt van de twee grafieken.']] },
    { ld: 'beide', lv: 'th', titel: 'Termen overbrengen', stap: true,
      regel: 'Zet je een term naar de andere kant, dan verandert het teken: + wordt − en − wordt +.',
      som: [['12<i>x</i> − 7 = 5<i>x</i> + 28', '', 'Begin.'], ['12<i>x</i> − 5<i>x</i> = 28 + 7', '', 'De <i>x</i>-termen links, de getallen rechts.'], ['7<i>x</i> = 35', '', 'Herleid: tel links en rechts samen.'], ['<i>x</i> = 5', ': 7', 'Deel door het getal voor de <i>x</i>.']],
      lab: [V + '5-overbrengen.html', 'Oefen dit in: Termen overbrengen'] },
    { ld: 'beide', titel: 'Los op',
      vraag: ['Los op: 5<i>x</i> + 4 = 2<i>x</i> + 19', '3<i>x</i> + 4 = 19 (− 2<i>x</i>), 3<i>x</i> = 15 (− 4), <i>x</i> = 5 (: 3). Controle: 29 = 29.'] },

    /* ---------- 8. haakjes ---------- */
    { ld: 'haakjes', lv: 'h', titel: 'Haakjes wegwerken', stap: true,
      regel: 'Vermenigvuldig het getal voor de haakjes met elke term binnen de haakjes.',
      som: [['3(2<i>x</i> + 4) = 6<i>x</i> + 12', '', ''], ['−2(3<i>x</i> − 4) = −6<i>x</i> + 8', '', 'Min keer min is plus.'], ['−(3<i>x</i> − 3) = −3<i>x</i> + 3', '', 'Er staat eigenlijk −1 voor de haakjes.']],
      lab: [V + '6-haakjes.html', 'Oefen dit in: Vergelijkingen met haakjes'] },
    { ld: 'haakjes', lv: 'h', titel: 'Werkschema', stap: true,
      punten: ['1. Staan er haakjes? Werk ze weg.', '2. Herleid het linkerlid en het rechterlid.', '3. Zorg dat de variabele uit het rechterlid verdwijnt.', '4. Zorg dat de losse getallen uit het linkerlid verdwijnen.', '5. Deel door het getal voor de variabele.'] },
    { ld: 'haakjes', lv: 'h', titel: 'Voorbeeld', stap: true,
      som: [['2(<i>x</i> + 5) = 4<i>x</i> − 2', '', 'Begin.'], ['2<i>x</i> + 10 = 4<i>x</i> − 2', '', 'Haakjes weg.'], ['−2<i>x</i> + 10 = −2', '− 4<i>x</i>', ''], ['−2<i>x</i> = −12', '− 10', ''], ['<i>x</i> = 6', ': −2', 'Controle: 2 · 11 = 22 en 24 − 2 = 22.']] },
    { ld: 'haakjes', lv: 'h', titel: 'Los op',
      vraag: ['Los op: 3(<i>x</i> − 2) = <i>x</i> + 8', '3<i>x</i> − 6 = <i>x</i> + 8, dan 2<i>x</i> − 6 = 8, dan 2<i>x</i> = 14, dus <i>x</i> = 7. Controle: 15 = 15.'] },

    /* ---------- 9. context ---------- */
    { ld: 'context', titel: 'Welke aanpak past?', stap: true,
      punten: ['Staan er haakjes? Werk ze eerst weg en herleid.', 'Staat er een <i>x</i> aan beide kanten? Zet de <i>x</i>-termen links en de getallen rechts.', 'Staat er een los getal bij de <i>x</i>? Werk het weg: links en rechts hetzelfde doen.', 'Staat er een getal voor de <i>x</i>? Deel daardoor.', 'Controleer je antwoord altijd door het in te vullen.'],
      lab: [V + '7-door-elkaar.html', 'Oefen dit in: Alles door elkaar'] },
    { ld: 'context', titel: 'Van verhaal naar antwoord', stap: true,
      punten: ['Kies een letter. Schrijf op wat die betekent.', 'Maak de vergelijking.', 'Los de vergelijking op.', 'Schrijf het antwoord als zin bij de vraag.'] },
    { ld: 'context', titel: 'Het feest',
      vraag: ['Een feestzaal kost 150 euro huur plus 12 euro per gast. Het feest kost 510 euro. Hoeveel gasten komen er?', '<i>g</i> = aantal gasten. 150 + 12<i>g</i> = 510, dan 12<i>g</i> = 360, dus <i>g</i> = 30. Er komen 30 gasten.'] },
    { ld: 'context', lv: 'th', titel: 'Het raadsel',
      vraag: ['Ik denk aan een getal. Ik doe het keer 4 en tel er 6 bij op. Dat is evenveel als 2 keer het getal plus 20. Welk getal is het?', '4<i>g</i> + 6 = 2<i>g</i> + 20, dan 2<i>g</i> + 6 = 20, dan 2<i>g</i> = 14, dus <i>g</i> = 7. Het getal is 7.'] }
  ]
});
})();
