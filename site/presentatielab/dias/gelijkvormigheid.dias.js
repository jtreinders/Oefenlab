/* Presentatie Gelijkvormigheid (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/gelijkvormigheid.vragen.js).
   De uitleg volgt het Gelijkvormigheidslab (wiskunde/gelijkvormigheidslab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "gelijkvormigheid",
 "vak": "wiskunde",
 "titel": "Gelijkvormigheid",
 "jaren": [
  3
 ],
 "omschrijving": "Vergrotingsfactor, kruislings vermenigvuldigen, hoeken bij evenwijdige lijnen, zandloper, snavel, x stellen en ruimte.",
 "toets": "gelijkvormigheid",
 "leerdoelen": [
  {
   "id": "factor",
   "t": "Je kunt de vergrotingsfactor berekenen en gebruiken.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "tabel",
   "t": "Je kunt kruislings vermenigvuldigen.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "hoeken",
   "t": "Je kunt overstaande hoeken, F-hoeken en Z-hoeken herkennen.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "zand",
   "t": "Je kunt zijden berekenen in een zandloper.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "snavel",
   "t": "Je kunt zijden berekenen in een snavel.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "x",
   "t": "Je kunt een lengte berekenen door x te stellen.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  },
  {
   "id": "ruimte",
   "t": "Je kunt gelijkvormigheid gebruiken in de ruimte.",
   "lab": [
    "../wiskunde/gelijkvormigheidslab.html?tab=oefen",
    "Oefen in: Gelijkvormigheidslab"
   ]
  }
 ],
 "dias": [
  {"ld": "factor", "titel": "Gelijkvormig", "stap": true, "punten": ["Twee figuren zijn <b>gelijkvormig</b> als de ene een vergroting of verkleining van de andere is.", "De hoeken blijven gelijk.", "Alle zijden worden met hetzelfde getal vermenigvuldigd: de <b>vergrotingsfactor</b>."]},
  {"ld": "factor", "titel": "De vergrotingsfactor", "stap": true, "tekst": "Driehoek PQR is een vergroting van ABC. AB = 4 en PQ = 10.", "som": [["factor = nieuw : oud", "", ""], ["factor = 10 : 4 = 2,5", "", ""], ["BC = 6 → QR = 2,5 × 6 = 15", "", "Elke zijde keer de factor."]], "lab": ["../wiskunde/gelijkvormigheidslab.html?tab=oefen", "Oefen dit in: Gelijkvormigheidslab"]},
  {"ld": "tabel", "titel": "Kruislings vermenigvuldigen", "stap": true, "tekst": "Zet de zijden die bij elkaar horen onder elkaar.", "tabel": {"liggend": true, "rijen": [["△ABC", 4, 6], ["△PQR", 10, "x"]]}, "som": [["4 · x = 6 · 10", "", "Kruislings: linksboven × rechtsonder = rechtsboven × linksonder."], ["4x = 60", ": 4", ""], ["x = 15", "", ""]]},
  {"ld": "hoeken", "titel": "Hoeken bij evenwijdige lijnen", "stap": true, "punten": ["<b>Overstaande hoeken</b> liggen tegenover elkaar bij één snijpunt. Ze zijn gelijk.", "<b>F-hoeken</b> zitten op dezelfde plek bij elke evenwijdige lijn. Ze zijn gelijk.", "<b>Z-hoeken</b> liggen aan verschillende kanten van de snijlijn, tussen de evenwijdige lijnen. Ze zijn gelijk."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"20\" y1=\"90\" x2=\"380\" y2=\"90\"/><line class=\"lijn\" x1=\"20\" y1=\"220\" x2=\"380\" y2=\"220\"/><line class=\"dik\" x1=\"120\" y1=\"280\" x2=\"300\" y2=\"30\"/><text x=\"360\" y=\"80\" text-anchor=\"middle\" class=\"klein\">l</text><text x=\"360\" y=\"210\" text-anchor=\"middle\" class=\"klein\">m</text><text x=\"260\" y=\"150\" text-anchor=\"middle\" class=\"klein\">l ∥ m</text>", "alt": "Twee evenwijdige lijnen l en m met een schuine snijlijn."}},
  {"ld": "hoeken", "titel": "Gelijkvormig aantonen", "regel": "Twee paar gelijke hoeken? Dan zijn de driehoeken gelijkvormig (hh).", "vraag": ["Waarom heeft een driehoek met hoeken van 50° en 60° dezelfde vorm als een driehoek met hoeken van 60° en 70°?", "De derde hoek is 180 − 50 − 60 = 70°. Beide hebben 50°, 60° en 70°: twee paar gelijke hoeken."]},
  {"ld": "zand", "titel": "De zandloper", "stap": true, "tekst": "AB ∥ CD. AC en BD snijden elkaar in S.", "punten": ["∠ASB = ∠CSD: overstaande hoeken.", "∠A = ∠C: Z-hoeken.", "Dus △SAB en △SCD zijn gelijkvormig."], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"60,40 200,40 156.0,128.0\"/><polygon class=\"vlak\" points=\"156.0,128.0 300,260 90,260\"/><text x=\"46\" y=\"40\" text-anchor=\"middle\">A</text><text x=\"214\" y=\"40\" text-anchor=\"middle\">B</text><text x=\"180.0\" y=\"134.0\" text-anchor=\"middle\">S</text><text x=\"314\" y=\"278\" text-anchor=\"middle\">C</text><text x=\"76\" y=\"278\" text-anchor=\"middle\">D</text>", "alt": "Zandloper: driehoek SAB boven, driehoek SCD onder, AB evenwijdig aan CD."}},
  {"ld": "zand", "titel": "Rekenen in de zandloper", "tekst": "SA = 5, SC = 7,5 en AB = 6. Bereken CD.", "tabel": {"liggend": true, "rijen": [["△SAB", "SA = 5", "AB = 6"], ["△SCD", "SC = 7,5", "CD = ?"]]}, "vraag": ["Bereken CD.", "Factor 7,5 : 5 = 1,5. CD = 1,5 × 6 = 9."], "lab": ["../wiskunde/gelijkvormigheidslab.html?tab=oefen", "Oefen dit in: Gelijkvormigheidslab"]},
  {"ld": "snavel", "titel": "De snavel", "stap": true, "tekst": "DE ∥ BC. AD = 3, AB = 9, BC = 12.", "punten": ["△ADE en △ABC zijn gelijkvormig: hoek A is gemeenschappelijk, ∠D = ∠B (F-hoeken).", "Let op: AD hoort bij <b>AB</b>, niet bij DB.", "Factor 3 : 9 = 1/3, dus DE = 12 : 3 = 4."], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"50,260 350,260 200,40\"/><line class=\"dik\" x1=\"125\" y1=\"150\" x2=\"275\" y2=\"150\"/><text x=\"36\" y=\"282\" text-anchor=\"middle\">B</text><text x=\"364\" y=\"282\" text-anchor=\"middle\">C</text><text x=\"200\" y=\"28\" text-anchor=\"middle\">A</text><text x=\"103\" y=\"150\" text-anchor=\"middle\">D</text><text x=\"297\" y=\"150\" text-anchor=\"middle\">E</text>", "alt": "Snavel: driehoek ABC met lijn DE evenwijdig aan BC."}},
  {"ld": "x", "titel": "x stellen", "stap": true, "tekst": "DE ∥ BC, AD = x, DB = 4, DE = 3, BC = 7.", "som": [["AD : AB = DE : BC", "", "AB = x + 4."], ["x : (x + 4) = 3 : 7", "", ""], ["7x = 3(x + 4) = 3x + 12", "", "Kruislings vermenigvuldigen."], ["4x = 12", ": 4", ""], ["x = 3", "", ""]]},
  {"ld": "ruimte", "titel": "Gelijkvormig in de ruimte", "stap": true, "tekst": "Piramide T.ABCD met AB = 10 en TA = 6. Een vlak evenwijdig aan het grondvlak snijdt TA in P met TP = 2,4.", "punten": ["△TPQ is een verkleining van △TAB.", "Factor 2,4 : 6 = 0,4.", "PQ = 0,4 × 10 = 4."], "lab": ["../wiskunde/gelijkvormigheidslab.html?tab=oefen", "Oefen dit in: Gelijkvormigheidslab"]}
 ]
});
