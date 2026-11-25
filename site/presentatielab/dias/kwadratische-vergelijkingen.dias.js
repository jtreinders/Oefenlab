/* Presentatie Kwadratische vergelijkingen (wiskunde).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/kwadratische-vergelijkingen.vragen.js).
   De uitleg volgt het Lab Kwadratische vergelijkingen (wiskunde/kwadratische-vergelijkingen/index.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "kwadratische-vergelijkingen",
 "vak": "wiskunde",
 "titel": "Kwadratische vergelijkingen",
 "jaren": [
  3
 ],
 "omschrijving": "Ontbinden, (x + p)² = c, kwadraatafsplitsen, abc-formule, discriminant, methode kiezen, grafiek en context.",
 "toets": "kwadratische-vergelijkingen",
 "leerdoelen": [
  {
   "id": "factoren",
   "t": "Je kunt kwadratische vergelijkingen oplossen door te ontbinden in factoren.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "kwadraat",
   "t": "Je kunt vergelijkingen (x + p)² = c oplossen en kwadraatafsplitsen.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "abc",
   "t": "Je kunt de discriminant berekenen en de abc-formule gebruiken.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "discr",
   "t": "Je kunt met de discriminant het aantal oplossingen bepalen.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "methode",
   "t": "Je kunt de handigste oplosmethode kiezen.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "grafiek",
   "t": "Je kunt de snijpunten van een parabool met de x-as berekenen.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  },
  {
   "id": "context",
   "t": "Je kunt kwadratische vergelijkingen gebruiken in een context.",
   "lab": [
    "../wiskunde/kwadratische-vergelijkingen/index.html",
    "Oefen in: Lab Kwadratische vergelijkingen"
   ]
  }
 ],
 "dias": [
  {"ld": "factoren", "titel": "Ontbinden in factoren", "stap": true, "tekst": "Los op: x² + 3x − 18 = 0.", "som": [["(x + 6)(x − 3) = 0", "", "Zoek twee getallen: product −18, som 3."], ["x + 6 = 0 of x − 3 = 0", "", "Een product is 0 als een factor 0 is."], ["x = −6 of x = 3", "", ""]], "lab": ["../wiskunde/kwadratische-vergelijkingen/index.html", "Oefen dit in: Lab Kwadratische vergelijkingen"]},
  {"ld": "factoren", "titel": "x buiten haakjes", "stap": true, "tekst": "Los op: 2x² + 8x = 0.", "som": [["2x(x + 4) = 0", "", "Haal 2x buiten haakjes."], ["x = 0 of x = −4", "", ""]], "regel": "Deel nooit door x: dan verlies je de oplossing x = 0."},
  {"ld": "kwadraat", "titel": "(x + p)² = c", "stap": true, "tekst": "Los op: (x − 2)² = 25.", "som": [["x − 2 = 5 of x − 2 = −5", "", "Een kwadraat van 25: 5 of −5."], ["x = 7 of x = −3", "", ""]]},
  {"ld": "kwadraat", "titel": "Kwadraatafsplitsen", "stap": true, "tekst": "Los exact op: x² + 6x + 2 = 0.", "som": [["(x + 3)² − 9 + 2 = 0", "", "Half van 6 is 3; trek 9 er weer af."], ["(x + 3)² = 7", "", ""], ["x = −3 + √7 of x = −3 − √7", "", ""]], "lab": ["../wiskunde/kwadratische-vergelijkingen/index.html", "Oefen dit in: Lab Kwadratische vergelijkingen"]},
  {"ld": "abc", "titel": "De abc-formule", "stap": true, "tekst": "Los op: 2x² − 3x − 4 = 0. Hier is a = 2, b = −3, c = −4.", "som": [["D = b² − 4ac = 9 + 32 = 41", "", "Eerst de discriminant."], ["x = (3 ± √41) : 4", "", "x = (−b ± √D) : 2a"], ["x ≈ 2,35 of x ≈ −0,85", "", ""]], "regel": "x = (−b ± √D) : 2a met D = b² − 4ac."},
  {"ld": "discr", "titel": "Hoeveel oplossingen?", "tabel": {"kop": ["discriminant", "oplossingen", "parabool en x-as"], "rijen": [["D > 0", "twee", "twee snijpunten"], ["D = 0", "één", "raakt de x-as"], ["D < 0", "geen", "geen snijpunt"]]}, "vraag": ["Hoeveel oplossingen heeft x² − 4x + 5 = 0?", "D = 16 − 20 = −4 < 0: geen oplossingen."]},
  {"ld": "methode", "titel": "Welke methode kies je?", "tabel": {"kop": ["vergelijking", "handigste methode"], "rijen": [["(x − 3)(x + 5) = 0", "direct aflezen"], ["x² = 20", "worteltrekken"], ["x² + 6x − 7 = 0", "ontbinden"], ["3x² − 7x + 1 = 0", "abc-formule"]]}, "lab": ["../wiskunde/kwadratische-vergelijkingen/index.html", "Oefen dit in: Lab Kwadratische vergelijkingen"]},
  {"ld": "grafiek", "titel": "Nulpunten in de grafiek", "stap": true, "tekst": "y = x² + 2x − 15", "punten": ["De grafiek snijdt de x-as waar y = 0.", "x² + 2x − 15 = 0 → (x + 5)(x − 3) = 0.", "Snijpunten (−5, 0) en (3, 0)."], "grafiek": {"x": [-7, 5], "y": [-18, 12], "dx": 1, "dy": 3, "xnaam": "x", "ynaam": "y", "alt": "Parabool y = x² + 2x − 15 met nulpunten −5 en 3.", "lijnen": [{"naam": "y = x² + 2x − 15", "punten": [[-6.25, 11.56], [-6.0, 9.0], [-5.75, 6.56], [-5.5, 4.25], [-5.25, 2.06], [-5.0, 0.0], [-4.75, -1.94], [-4.5, -3.75], [-4.25, -5.44], [-4.0, -7.0], [-3.75, -8.44], [-3.5, -9.75], [-3.25, -10.94], [-3.0, -12.0], [-2.75, -12.94], [-2.5, -13.75], [-2.25, -14.44], [-2.0, -15.0], [-1.75, -15.44], [-1.5, -15.75], [-1.25, -15.94], [-1.0, -16.0], [-0.75, -15.94], [-0.5, -15.75], [-0.25, -15.44], [0.0, -15.0], [0.25, -14.44], [0.5, -13.75], [0.75, -12.94], [1.0, -12.0], [1.25, -10.94], [1.5, -9.75], [1.75, -8.44], [2.0, -7.0], [2.25, -5.44], [2.5, -3.75], [2.75, -1.94], [3.0, 0.0], [3.25, 2.06], [3.5, 4.25], [3.75, 6.56], [4.0, 9.0], [4.25, 11.56]]}], "punt": [3, 0, "(3, 0)"]}},
  {"ld": "context", "titel": "Een bal omhoog", "stap": true, "tekst": "h = −5t² + 20t (h in meter, t in seconden). Wanneer is de bal weer op de grond?", "som": [["−5t² + 20t = 0", "", "Op de grond: h = 0."], ["−5t(t − 4) = 0", "", ""], ["t = 0 of t = 4", "", "Na 4 seconden."]], "grafiek": {"x": [0, 5], "y": [-2, 22], "dx": 1, "dy": 4, "xnaam": "t (s)", "ynaam": "h (m)", "alt": "Bergparabool h = −5t² + 20t, van 0 tot 4 seconden.", "lijnen": [{"naam": "h", "punten": [[0, 0], [0.12, 2.42], [0.25, 4.69], [0.38, 6.8], [0.5, 8.75], [0.62, 10.55], [0.75, 12.19], [0.88, 13.67], [1.0, 15.0], [1.12, 16.17], [1.25, 17.19], [1.38, 18.05], [1.5, 18.75], [1.62, 19.3], [1.75, 19.69], [1.88, 19.92], [2.0, 20.0], [2.12, 19.92], [2.25, 19.69], [2.38, 19.3], [2.5, 18.75], [2.62, 18.05], [2.75, 17.19], [2.88, 16.17], [3.0, 15.0], [3.12, 13.67], [3.25, 12.19], [3.38, 10.55], [3.5, 8.75], [3.62, 6.8], [3.75, 4.69], [3.88, 2.42], [4.0, 0.0]]}], "punt": [4, 0, "(4, 0)"]}},
  {"ld": "context", "titel": "Nu jij", "vraag": ["Een rechthoek is 3 m langer dan breed en heeft oppervlakte 54 m². Hoe breed is hij?", "x(x + 3) = 54 → x² + 3x − 54 = 0 → (x − 6)(x + 9) = 0. Breedte 6 m."], "lab": ["../wiskunde/kwadratische-vergelijkingen/index.html", "Oefen dit in: Lab Kwadratische vergelijkingen"]}
 ]
});
