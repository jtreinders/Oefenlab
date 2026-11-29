/* Presentatie Lineaire functies (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/lijnen.vragen.js).
   De uitleg volgt het Lijnenlab (wiskunde/lijnenlab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "lijnen",
 "vak": "wiskunde",
 "titel": "Lineaire functies",
 "jaren": [
  3
 ],
 "omschrijving": "Functiewaarden, de formule van een lijn, snijpunten, px + qy = r en stelsels.",
 "toets": "lijnen",
 "leerdoelen": [
  {
   "id": "fw",
   "t": "Je kunt functiewaarden berekenen.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  },
  {
   "id": "form",
   "t": "Je kunt de formule van een lijn opstellen.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  },
  {
   "id": "assen",
   "t": "Je kunt snijpunten met de assen berekenen.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  },
  {
   "id": "snij",
   "t": "Je kunt het snijpunt van twee lijnen berekenen.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  },
  {
   "id": "pqr",
   "t": "Je kunt px + qy = r omzetten naar y = ax + b.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  },
  {
   "id": "stelsel",
   "t": "Je kunt een stelsel van twee vergelijkingen oplossen.",
   "lab": [
    "../wiskunde/lijnenlab.html?tab=oefen",
    "Oefen in: Lijnen en stelsels"
   ]
  }
 ],
 "dias": [
  {"ld": "fw", "titel": "Een lineaire functie", "stap": true, "punten": ["f(x) = −3x + 7 is een <b>lineaire functie</b>: de grafiek is een rechte lijn.", "f(−2) betekent: vul x = −2 in.", "f(−2) = −3 · −2 + 7 = 6 + 7 = 13."]},
  {"ld": "form", "titel": "Richtingscoëfficiënt", "stap": true, "tekst": "Een lijn gaat door (1, 3) en (4, 9).", "som": [["a = Δy : Δx", "", "Verschil y gedeeld door verschil x."], ["a = (9 − 3) : (4 − 1) = 6 : 3 = 2", "", ""], ["3 = 2 · 1 + b → b = 1", "", "Vul een punt in voor b."], ["y = 2x + 1", "", ""]], "grafiek": {"x": [-1, 6], "y": [-1, 12], "dx": 1, "dy": 1, "xnaam": "x", "ynaam": "y", "alt": "Lijn y = 2x + 1 door (1, 3) en (4, 9).", "lijnen": [{"naam": "y = 2x + 1", "punten": [[-1, -1], [5.5, 12]]}], "punt": [4, 9, "(4, 9)"]}, "lab": ["../wiskunde/lijnenlab.html?tab=oefen", "Oefen dit in: Lijnen en stelsels"]},
  {"ld": "assen", "titel": "Snijpunten met de assen", "stap": true, "tekst": "f(x) = −2x + 6", "punten": ["y-as: vul x = 0 in. f(0) = 6, dus (0, 6).", "x-as: los op f(x) = 0. −2x + 6 = 0 → x = 3, dus (3, 0)."]},
  {"ld": "snij", "titel": "Snijpunt van twee lijnen", "stap": true, "tekst": "f(x) = 2x − 3 en g(x) = −x + 3.", "som": [["2x − 3 = −x + 3", "", "Stel gelijk."], ["3x = 6", "", ""], ["x = 2, y = 2 · 2 − 3 = 1", "", ""], ["snijpunt (2, 1)", "", ""]], "grafiek": {"x": [-1, 5], "y": [-5, 7], "dx": 1, "dy": 1, "xnaam": "x", "ynaam": "y", "alt": "Twee lijnen die elkaar snijden in (2, 1).", "lijnen": [{"naam": "f", "punten": [[-1, -5], [5, 7]], "label": [4.8, 6]}, {"naam": "g", "punten": [[-1, 4], [5, -2]], "label": [4.8, -1]}], "punt": [2, 1, "(2, 1)"]}},
  {"ld": "pqr", "titel": "Van px + qy = r naar y = ax + b", "stap": true, "tekst": "Schrijf 3x − 2y = 6 als y = ax + b.", "som": [["−2y = −3x + 6", "− 3x", "Zet de y apart."], ["y = 1,5x − 3", ": −2", "Deel elke term door −2."]]},
  {"ld": "stelsel", "titel": "Een stelsel oplossen", "stap": true, "tekst": "x + y = 5 en 2x − y = 4.", "som": [["3x = 9", "", "Tel de vergelijkingen op: de y valt weg."], ["x = 3", "", ""], ["3 + y = 5 → y = 2", "", "Vul x in de eerste in."]], "regel": "De oplossing (3, 2) is het snijpunt van de twee lijnen.", "lab": ["../wiskunde/lijnenlab.html?tab=oefen", "Oefen dit in: Lijnen en stelsels"]},
  {"ld": "stelsel", "titel": "Nu jij", "vraag": ["Los op: x + 2y = 8 en x − y = 2.", "Aftrekken: 3y = 6, y = 2. Dan x = 4."]}
 ]
});
