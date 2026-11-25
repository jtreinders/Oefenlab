/* Presentatie Herleiden (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/herleiden.vragen.js).
   De uitleg volgt het Herleidlab (wiskunde/herleidlab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "herleiden",
 "vak": "wiskunde",
 "titel": "Herleiden",
 "jaren": [
  3
 ],
 "omschrijving": "Haakjes, merkwaardige producten, breuken met letters, gebroken vergelijkingen, wortels en kwadraatafsplitsen.",
 "toets": "herleiden",
 "leerdoelen": [
  {
   "id": "haak",
   "t": "Je kunt haakjes wegwerken.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "twee",
   "t": "Je kunt twee haakjes uitwerken.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "merk",
   "t": "Je kunt merkwaardige producten gebruiken.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "breuk",
   "t": "Je kunt breuken met letters vereenvoudigen.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "gebr",
   "t": "Je kunt gebroken vergelijkingen oplossen.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "wortel",
   "t": "Je kunt wortels herleiden.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "wvgl",
   "t": "Je kunt wortelvergelijkingen oplossen.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  },
  {
   "id": "afspl",
   "t": "Je kunt kwadraatafsplitsen.",
   "lab": [
    "../wiskunde/herleidlab.html?tab=oefen",
    "Oefen in: Herleidlab"
   ]
  }
 ],
 "dias": [
  {"ld": "haak", "titel": "Haakjes wegwerken", "stap": true, "som": [["3(x − 4) = 3x − 12", "", "Vermenigvuldig elke term met 3."], ["−2(x − 5) = −2x + 10", "", "Min keer min is plus."], ["x(x + 3) = x² + 3x", "", ""]], "regel": "Het getal voor de haakjes gaat keer elke term binnen de haakjes.", "lab": ["../wiskunde/herleidlab.html?tab=oefen", "Oefen dit in: Herleidlab"]},
  {"ld": "twee", "titel": "Twee haakjes", "stap": true, "tekst": "(x + 2)(x − 5)", "som": [["x · x + x · −5 + 2 · x + 2 · −5", "", "Elke term keer elke term."], ["x² − 5x + 2x − 10", "", ""], ["x² − 3x − 10", "", "Neem samen."]]},
  {"ld": "merk", "titel": "Merkwaardige producten", "tabel": {"kop": ["product", "uitkomst"], "rijen": [["(a + b)²", "a² + 2ab + b²"], ["(a − b)²", "a² − 2ab + b²"], ["(a + b)(a − b)", "a² − b²"]]}, "na": "Let op: (x + 3)² is <b>niet</b> x² + 9. Het dubbele product 6x hoort erbij."},
  {"ld": "merk", "titel": "Nu jij", "vraag": ["Werk uit: (x − 7)² en (x + 6)(x − 6).", "(x − 7)² = x² − 14x + 49. (x + 6)(x − 6) = x² − 36."]},
  {"ld": "breuk", "titel": "Breuken met letters vereenvoudigen", "stap": true, "tekst": "(x² − 9) / (x − 3)", "som": [["x² − 9 = (x + 3)(x − 3)", "", "Ontbind de teller."], ["(x + 3)(x − 3) / (x − 3)", "", ""], ["= x + 3", "", "Deel teller en noemer door (x − 3)."]], "regel": "Je mag alleen wegdelen wat in teller én noemer als factor staat."},
  {"ld": "gebr", "titel": "Gebroken vergelijkingen", "stap": true, "tekst": "Los op: 20 / (x + 2) = 4.", "som": [["20 = 4(x + 2)", "", "Vermenigvuldig met de noemer."], ["20 = 4x + 8", "− 8", ""], ["12 = 4x", ": 4", ""], ["x = 3", "", "Controleer: 20 / 5 = 4 ✓"]], "lab": ["../wiskunde/herleidlab.html?tab=oefen", "Oefen dit in: Herleidlab"]},
  {"ld": "wortel", "titel": "Wortels herleiden", "stap": true, "som": [["√72 = √(36 · 2) = 6√2", "", "Zoek het grootste kwadraat dat erin past."], ["6 / √3 = 6√3 / 3 = 2√3", "", "Wortel uit de noemer: teller en noemer keer √3."]]},
  {"ld": "wortel", "titel": "Nu jij", "vraag": ["Herleid √50 en 10 / √5.", "√50 = √(25 · 2) = 5√2. 10 / √5 = 10√5 / 5 = 2√5."]},
  {"ld": "wvgl", "titel": "Wortelvergelijkingen", "stap": true, "tekst": "Los op: √(x + 3) = 5.", "som": [["x + 3 = 25", "", "Kwadrateer beide kanten."], ["x = 22", "", ""], ["√(22 + 3) = √25 = 5 ✓", "", "Altijd controleren!"]], "regel": "Een wortel is nooit negatief. √(x + 1) = −4 heeft geen oplossing."},
  {"ld": "afspl", "titel": "Kwadraatafsplitsen", "stap": true, "tekst": "Schrijf x² + 8x + 5 als (x + p)² + q.", "som": [["(x + 4)² = x² + 8x + 16", "", "p is de helft van 8."], ["x² + 8x + 5 = (x + 4)² − 16 + 5", "", "Trek de 16 er weer af."], ["= (x + 4)² − 11", "", ""]], "lab": ["../wiskunde/herleidlab.html?tab=oefen", "Oefen dit in: Herleidlab"]}
 ]
});
