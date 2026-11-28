/* Presentatie Ongelijkheden (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/ongelijkheden.vragen.js).
   De uitleg volgt het Ongelijkhedenlab (wiskunde/ongelijkhedenlab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "ongelijkheden",
 "vak": "wiskunde",
 "titel": "Ongelijkheden",
 "jaren": [
  3
 ],
 "omschrijving": "Lineaire en kwadratische ongelijkheden, intervalnotatie, aflezen bij grafieken en bijzondere gevallen.",
 "toets": "ongelijkheden",
 "leerdoelen": [
  {
   "id": "lin",
   "t": "Je kunt lineaire ongelijkheden oplossen.",
   "lab": [
    "../wiskunde/ongelijkhedenlab.html?tab=oefen",
    "Oefen in: Ongelijkhedenlab"
   ]
  },
  {
   "id": "int",
   "t": "Je kunt de intervalnotatie gebruiken.",
   "lab": [
    "../wiskunde/ongelijkhedenlab.html?tab=oefen",
    "Oefen in: Ongelijkhedenlab"
   ]
  },
  {
   "id": "graf",
   "t": "Je kunt oplossingen aflezen bij grafieken.",
   "lab": [
    "../wiskunde/ongelijkhedenlab.html?tab=oefen",
    "Oefen in: Ongelijkhedenlab"
   ]
  },
  {
   "id": "kw",
   "t": "Je kunt kwadratische ongelijkheden oplossen.",
   "lab": [
    "../wiskunde/ongelijkhedenlab.html?tab=oefen",
    "Oefen in: Ongelijkhedenlab"
   ]
  },
  {
   "id": "bijz",
   "t": "Je kunt bijzondere ongelijkheden oplossen.",
   "lab": [
    "../wiskunde/ongelijkhedenlab.html?tab=oefen",
    "Oefen in: Ongelijkhedenlab"
   ]
  }
 ],
 "dias": [
  {"ld": "lin", "titel": "Een ongelijkheid oplossen", "stap": true, "tekst": "Los op: −2x + 3 < 9.", "som": [["−2x < 6", "− 3", ""], ["x > −3", ": −2", "Delen door een negatief getal: het teken klapt om."]], "regel": "Vermenigvuldig of deel je door een negatief getal? Draai het teken om.", "lab": ["../wiskunde/ongelijkhedenlab.html?tab=oefen", "Oefen dit in: Ongelijkhedenlab"]},
  {"ld": "lin", "titel": "Nu jij", "vraag": ["Los op: 5x − 4 ≥ 2x + 8.", "3x ≥ 12, dus x ≥ 4."]},
  {"ld": "int", "titel": "Intervalnotatie", "tabel": {"kop": ["ongelijkheid", "interval"], "rijen": [["−2 < x ≤ 5", "⟨−2, 5]"], ["−2 ≤ x ≤ 5", "[−2, 5]"], ["x > 3", "⟨3, →⟩"], ["x ≤ 1", "⟨←, 1]"]]}, "na": "Een vierkante haak: de grens doet mee. Een punthaak: de grens doet niet mee."},
  {"ld": "graf", "titel": "Aflezen bij grafieken", "stap": true, "tekst": "f(x) = x² − 2 en g(x) = x snijden elkaar bij x = −1 en x = 2.", "punten": ["f(x) < g(x): waar ligt de grafiek van f <b>onder</b> die van g?", "Tussen de snijpunten: −1 < x < 2."], "grafiek": {"x": [-3, 3], "y": [-3, 7], "dx": 1, "dy": 1, "xnaam": "x", "ynaam": "y", "alt": "Parabool f en lijn g snijden elkaar bij x = −1 en x = 2.", "lijnen": [{"naam": "f", "punten": [[-3, 7], [-2.75, 5.56], [-2.5, 4.25], [-2.25, 3.06], [-2.0, 2.0], [-1.75, 1.06], [-1.5, 0.25], [-1.25, -0.44], [-1.0, -1.0], [-0.75, -1.44], [-0.5, -1.75], [-0.25, -1.94], [0.0, -2.0], [0.25, -1.94], [0.5, -1.75], [0.75, -1.44], [1.0, -1.0], [1.25, -0.44], [1.5, 0.25], [1.75, 1.06], [2.0, 2.0], [2.25, 3.06], [2.5, 4.25], [2.75, 5.56], [3.0, 7.0]], "label": [2.9, 6.4]}, {"naam": "g", "punten": [[-3, -3], [3, 3]], "label": [2.9, 2.2]}], "punt": [2, 2, "(2, 2)"]}},
  {"ld": "kw", "titel": "Kwadratische ongelijkheden", "stap": true, "tekst": "Los op: x² − x − 6 < 0.", "som": [["x² − x − 6 = 0", "", "Los eerst de vergelijking op."], ["(x + 2)(x − 3) = 0", "", "Ontbind."], ["x = −2 of x = 3", "", ""], ["−2 < x < 3", "", "Dalparabool: onder de x-as tussen de nulpunten."]], "grafiek": {"x": [-4, 5], "y": [-8, 8], "dx": 1, "dy": 2, "xnaam": "x", "ynaam": "y", "alt": "Dalparabool met nulpunten −2 en 3.", "lijnen": [{"naam": "y = x² − x − 6", "punten": [[-3.25, 7.81], [-3.0, 6.0], [-2.75, 4.31], [-2.5, 2.75], [-2.25, 1.31], [-2.0, 0.0], [-1.75, -1.19], [-1.5, -2.25], [-1.25, -3.19], [-1.0, -4.0], [-0.75, -4.69], [-0.5, -5.25], [-0.25, -5.69], [0.0, -6.0], [0.25, -6.19], [0.5, -6.25], [0.75, -6.19], [1.0, -6.0], [1.25, -5.69], [1.5, -5.25], [1.75, -4.69], [2.0, -4.0], [2.25, -3.19], [2.5, -2.25], [2.75, -1.19], [3.0, 0.0], [3.25, 1.31], [3.5, 2.75], [3.75, 4.31], [4.0, 6.0], [4.25, 7.81]]}]}, "lab": ["../wiskunde/ongelijkhedenlab.html?tab=oefen", "Oefen dit in: Ongelijkhedenlab"]},
  {"ld": "kw", "titel": "Nu jij", "vraag": ["Los op: x² − 4x ≥ 0.", "Nulpunten 0 en 4. De dalparabool ligt boven de x-as buiten de nulpunten: x ≤ 0 ∨ x ≥ 4."]},
  {"ld": "bijz", "titel": "Bijzondere ongelijkheden", "tabel": {"kop": ["ongelijkheid", "oplossing", "waarom"], "rijen": [["x² + 5 > 0", "elke x", "x² + 5 is altijd minstens 5"], ["x² + 5 < 0", "geen enkele x", "idem"], ["(x − 2)² > 0", "x ≠ 2", "alleen bij x = 2 is het 0"]]}},
  {"ld": "bijz", "titel": "Exact oplossen", "vraag": ["Los exact op: x² < 12.", "√12 = 2√3. Dus −2√3 < x < 2√3."]}
 ]
});
