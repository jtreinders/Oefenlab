/* Presentatie Procenten (wiskunde).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/procenten.vragen.js).
   De uitleg volgt het Procentenlab (wiskunde/procentenlab/index.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "procenten",
 "vak": "wiskunde",
 "titel": "Procenten",
 "jaren": [
  2,
  3
 ],
 "omschrijving": "Deel en geheel, procentuele verandering, vermenigvuldigingsfactor, terugrekenen, procentpunt, interpoleren en misleidende gegevens.",
 "toets": "procenten",
 "leerdoelen": [
  {
   "id": "deel",
   "t": "Je kunt een deel als percentage van het geheel berekenen.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "verandering",
   "t": "Je kunt een procentuele verandering berekenen.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "factor",
   "t": "Je kunt rekenen met de vermenigvuldigingsfactor, ook bij twee veranderingen na elkaar.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "oud",
   "t": "Je kunt terugrekenen naar de oude waarde.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "totaal",
   "t": "Je kunt van een deel naar het totaal rekenen.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "punt",
   "t": "Je kunt procent en procentpunt uit elkaar houden.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "inter",
   "t": "Je kunt interpoleren en extrapoleren.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "misleid",
   "t": "Je kunt misleidende diagrammen en gegevens herkennen.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  },
  {
   "id": "artikel",
   "t": "Je kunt rekenen met gegevens uit een artikel.",
   "lab": [
    "../wiskunde/procentenlab/index.html?tab=oefen",
    "Oefen in: Procentenlab"
   ]
  }
 ],
 "dias": [
  {"ld": "deel", "titel": "Deel van het geheel", "stap": true, "som": [["18 van de 24 leerlingen", "", ""], ["18 : 24 = 0,75", "", "Deel het deel door het geheel."], ["0,75 = 75%", "", "Keer 100."]], "regel": "Percentage = deel : geheel × 100%.", "lab": ["../wiskunde/procentenlab/index.html?tab=oefen", "Oefen dit in: Procentenlab"]},
  {"ld": "deel", "titel": "Procent van een getal", "vraag": ["Bereken 35% van 240.", "0,35 × 240 = 84."]},
  {"ld": "verandering", "titel": "Procentuele verandering", "stap": true, "tekst": "Een prijs gaat van € 80 naar € 92.", "som": [["verschil = 92 − 80 = 12", "", ""], ["12 : 80 × 100% = 15%", "", "Deel altijd door de oude waarde."]], "regel": "Procentuele verandering = (nieuw − oud) : oud × 100%."},
  {"ld": "verandering", "titel": "Meer of minder dan", "stap": true, "tekst": "Anna verdient € 50, Bram € 80.", "punten": ["Bram verdient (80 − 50) : 50 = <b>60% meer</b> dan Anna: vergelijk met Anna.", "Anna verdient (80 − 50) : 80 = <b>37,5% minder</b> dan Bram: vergelijk met Bram.", "Na \"dan\" staat waarmee je vergelijkt. Daardoor deel je."]},
  {"ld": "factor", "titel": "Vermenigvuldigingsfactor", "tabel": {"kop": ["verandering", "factor"], "rijen": [["+ 15%", "1,15"], ["− 15%", "0,85"], ["+ 3%", "1,03"], ["21% btw erbij", "1,21"]]}, "na": "Met de factor reken je in één keer: nieuw = factor × oud."},
  {"ld": "factor", "titel": "Twee veranderingen na elkaar", "stap": true, "tekst": "Een prijs stijgt 20% en daalt daarna 20%.", "som": [["1,2 × 0,8 = 0,96", "", "Vermenigvuldig de factoren."], ["0,96 → −4%", "", "Dus niet 0%!"]], "lab": ["../wiskunde/procentenlab/index.html?tab=oefen", "Oefen dit in: Procentenlab"]},
  {"ld": "oud", "titel": "Terugrekenen naar oud", "stap": true, "tekst": "Na 25% korting kost een jas € 60.", "som": [["0,75 × oud = 60", "", ""], ["oud = 60 : 0,75 = 80", "", "Deel door de factor."]], "regel": "Terug? Deel door de factor. Niet 25% bij 60 optellen."},
  {"ld": "oud", "titel": "Nu jij", "vraag": ["Een fiets kost € 726 inclusief 21% btw. Wat is de prijs zonder btw?", "726 : 1,21 = 600 euro."]},
  {"ld": "totaal", "titel": "Van deel naar totaal", "stap": true, "tekst": "12 leerlingen is 30% van de klas.", "som": [["1% = 12 : 30 = 0,4", "", ""], ["100% = 40", "", "De klas heeft 40 leerlingen."]]},
  {"ld": "punt", "titel": "Procent of procentpunt", "stap": true, "tekst": "Een partij gaat van 20% naar 25% van de stemmen.", "punten": ["Verschil in <b>procentpunten</b>: 25 − 20 = 5 procentpunt.", "Verandering in <b>procent</b>: 5 : 20 × 100% = 25%.", "Allebei klopt, maar het zijn verschillende dingen."]},
  {"ld": "inter", "titel": "Interpoleren en extrapoleren", "stap": true, "tekst": "In 2014 had een club 400 leden, in 2024 460.", "punten": ["Neem lineaire groei aan: 60 : 10 = 6 leden per jaar.", "<b>Interpoleren</b> (ertussen): 2020 → 400 + 6 × 6 = 436.", "<b>Extrapoleren</b> (erbuiten): 2030 → 460 + 6 × 6 = 496. Dat is onzekerder."], "grafiek": {"x": [0, 22], "y": [350, 520], "dx": 2, "dy": 20, "xnaam": "jaren na 2010", "ynaam": "leden", "alt": "Rechte lijn door 2014 (400 leden) en 2024 (460 leden), verlengd tot 2030.", "lijnen": [{"naam": "leden", "punten": [[4, 400], [14, 460]], "stippen": true}, {"naam": "schatting", "punten": [[14, 460], [20, 496]], "label": [21.5, 506]}], "punt": [10, 436, "2020: 436"]}, "lab": ["../wiskunde/procentenlab/index.html?tab=oefen", "Oefen dit in: Procentenlab"]},
  {"ld": "misleid", "titel": "Misleidende diagrammen", "stap": true, "punten": ["Begint de verticale as niet bij 0? Dan lijkt een klein verschil groot.", "Zijn plaatjes breder én hoger gemaakt? Dan lijkt de groei veel groter.", "Kijk altijd naar de getallen bij de as."]},
  {"ld": "misleid", "titel": "Absoluut of relatief", "vraag": ["Stad A: 30 ongelukken op 10.000 inwoners. Stad B: 50 op 25.000. Waar is het relatief onveiliger?", "A: 3 per 1000. B: 2 per 1000. In A, ook al zijn er in B meer ongelukken."]},
  {"ld": "artikel", "titel": "Gegevens uit een artikel", "vraag": ["\"De omzet steeg van 2,4 naar 3 miljoen euro.\" Hoeveel procent is dat?", "(3 − 2,4) : 2,4 × 100% = 25%."], "lab": ["../wiskunde/procentenlab/index.html?tab=oefen", "Oefen dit in: Procentenlab"]}
 ]
});
