/* Presentatie Tellen en kans (wiskunde).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/kans.vragen.js).
   De uitleg volgt het Kanslab (wiskunde/kanslab/index.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "kans",
 "vak": "wiskunde",
 "titel": "Tellen en kans",
 "jaren": [
  2,
  3
 ],
 "omschrijving": "Kansen, relatieve frequentie, twee dobbelstenen, boomdiagram en telregels.",
 "toets": "kans",
 "leerdoelen": [
  {
   "id": "kans",
   "t": "Je kunt een kans berekenen als gunstige uitkomsten gedeeld door alle uitkomsten.",
   "lab": [
    "../wiskunde/kanslab/index.html",
    "Oefen in: Kanslab"
   ]
  },
  {
   "id": "relfreq",
   "t": "Je kunt de relatieve frequentie berekenen en vergelijken met de kans.",
   "lab": [
    "../wiskunde/kanslab/index.html",
    "Oefen in: Kanslab"
   ]
  },
  {
   "id": "twee",
   "t": "Je kunt met een rooster kansen bij twee dobbelstenen berekenen.",
   "lab": [
    "../wiskunde/kanslab/index.html",
    "Oefen in: Kanslab"
   ]
  },
  {
   "id": "rooster",
   "t": "Je kunt mogelijkheden tellen met een rooster, een boomdiagram of de vermenigvuldigingsregel.",
   "lab": [
    "../wiskunde/kanslab/index.html",
    "Oefen in: Kanslab"
   ]
  },
  {
   "id": "telregel",
   "t": "Je kunt tellen met en zonder herhaling en de somregel gebruiken.",
   "lab": [
    "../wiskunde/kanslab/index.html",
    "Oefen in: Kanslab"
   ]
  }
 ],
 "dias": [
  {"ld": "kans", "titel": "Kans", "stap": true, "punten": ["Een <b>kans</b> is: gunstige uitkomsten : alle uitkomsten.", "Dobbelsteen, een even getal: 3 gunstig (2, 4, 6) van 6.", "Kans = 3/6 = 1/2 = 50%."], "regel": "Een kans ligt altijd tussen 0 (kan niet) en 1 (zeker).", "lab": ["../wiskunde/kanslab/index.html", "Oefen dit in: Kanslab"]},
  {"ld": "kans", "titel": "Nu jij", "vraag": ["In een zak zitten 3 rode, 5 blauwe en 2 groene knikkers. Hoe groot is de kans op blauw?", "5 van de 10: 5/10 = 1/2 = 50%."]},
  {"ld": "relfreq", "titel": "Relatieve frequentie", "stap": true, "tekst": "Je gooit 200 keer met een dobbelsteen. Er komt 38 keer een zes.", "punten": ["Relatieve frequentie = 38 : 200 = 0,19 = 19%.", "De kans op een zes is 1/6 ≈ 16,7%.", "Hoe vaker je gooit, hoe dichter de relatieve frequentie bij de kans komt."], "lab": ["../wiskunde/kanslab/index.html", "Oefen dit in: Kanslab"]},
  {"ld": "twee", "titel": "Twee dobbelstenen: het rooster", "stap": true, "tabel": {"kop": ["+", "1", "2", "3", "4", "5", "6"], "rijen": [["1", "2", "3", "4", "5", "6", "7"], ["2", "3", "4", "5", "6", "7", "8"], ["3", "4", "5", "6", "7", "8", "9"], ["4", "5", "6", "7", "8", "9", "10"], ["5", "6", "7", "8", "9", "10", "11"], ["6", "7", "8", "9", "10", "11", "12"]]}, "punten": ["Er zijn 6 × 6 = 36 uitkomsten.", "Som 7 komt 6 keer voor: kans 6/36 = 1/6."]},
  {"ld": "twee", "titel": "Nu jij", "vraag": ["Hoe groot is de kans dat de som van twee dobbelstenen 10 is?", "(4, 6), (5, 5) en (6, 4): 3 van de 36. Kans 3/36 = 1/12."]},
  {"ld": "rooster", "titel": "Boomdiagram en vermenigvuldigingsregel", "stap": true, "tekst": "Je gooit 3 keer met een munt.", "punten": ["Een boomdiagram heeft bij elke worp 2 takken.", "Aantal uitkomsten: 2 × 2 × 2 = 8 (KKK, KKM, …, MMM).", "<b>Vermenigvuldigingsregel</b>: keuzes na elkaar? Vermenigvuldig."], "lab": ["../wiskunde/kanslab/index.html", "Oefen dit in: Kanslab"]},
  {"ld": "rooster", "titel": "Menu", "vraag": ["4 voorgerechten, 5 hoofdgerechten en 3 toetjes. Hoeveel menu's zijn er?", "4 × 5 × 3 = 60."]},
  {"ld": "telregel", "titel": "Met of zonder herhaling", "tabel": {"kop": ["situatie", "berekening", "aantal"], "rijen": [["pincode van 4 cijfers", "10 × 10 × 10 × 10", "10.000"], ["4 verschillende cijfers", "10 × 9 × 8 × 7", "5040"], ["goud, zilver, brons uit 8 lopers", "8 × 7 × 6", "336"]]}, "regel": "Mag iets maar één keer? Dan wordt elke volgende keuze één minder."},
  {"ld": "telregel", "titel": "De somregel", "stap": true, "punten": ["Je kiest óf een broodje (5 soorten) óf een soep (3 soorten).", "Dat zijn 5 + 3 = 8 keuzes.", "<b>Somregel</b>: óf … óf? Tel op. Én … én? Vermenigvuldig."], "lab": ["../wiskunde/kanslab/index.html", "Oefen dit in: Kanslab"]}
 ]
});
