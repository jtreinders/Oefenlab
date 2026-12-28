/* Presentatie Allerlei verbanden (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/verbanden.vragen.js).
   De uitleg volgt het Verbandenlab (wiskunde/verbandenlab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "verbanden",
 "vak": "wiskunde",
 "titel": "Allerlei verbanden",
 "jaren": [
  3
 ],
 "omschrijving": "Periodieke verbanden, machtsfuncties, wortelverbanden en vergelijkingen xⁿ = c.",
 "toets": "verbanden",
 "leerdoelen": [
  {
   "id": "per",
   "t": "Je kunt periode, evenwichtsstand en amplitude bepalen.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  },
  {
   "id": "vooruit",
   "t": "Je kunt met de periode vooruit rekenen.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  },
  {
   "id": "vorm",
   "t": "Je kunt de grafiek van een machtsfunctie herkennen.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  },
  {
   "id": "top",
   "t": "Je kunt de top of het symmetriepunt van y = a(x − p)ⁿ + q geven.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  },
  {
   "id": "vgl",
   "t": "Je kunt vergelijkingen xⁿ = c oplossen.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  },
  {
   "id": "wortel",
   "t": "Je kunt rekenen met een wortelverband.",
   "lab": [
    "../wiskunde/verbandenlab.html?tab=oefen",
    "Oefen in: Periodieke functies en machten"
   ]
  }
 ],
 "dias": [
  {"ld": "per", "titel": "Periodieke grafiek", "stap": true, "punten": ["Het patroon herhaalt zich. De lengte van één herhaling is de <b>periode</b>: 4.", "Evenwichtsstand: (hoogste + laagste) : 2 = (14 + 2) : 2 = 8.", "Amplitude: hoogste − evenwichtsstand = 14 − 8 = 6."], "grafiek": {"x": [0, 12], "y": [0, 16], "dx": 1, "dy": 2, "xnaam": "t", "ynaam": "y", "alt": "Periodieke grafiek met periode 4, hoogste punt 14 en laagste punt 2.", "lijnen": [{"naam": "grafiek", "punten": [[0, 8.0], [0.25, 10.3], [0.5, 12.24], [0.75, 13.54], [1.0, 14.0], [1.25, 13.54], [1.5, 12.24], [1.75, 10.3], [2.0, 8.0], [2.25, 5.7], [2.5, 3.76], [2.75, 2.46], [3.0, 2.0], [3.25, 2.46], [3.5, 3.76], [3.75, 5.7], [4.0, 8.0], [4.25, 10.3], [4.5, 12.24], [4.75, 13.54], [5.0, 14.0], [5.25, 13.54], [5.5, 12.24], [5.75, 10.3], [6.0, 8.0], [6.25, 5.7], [6.5, 3.76], [6.75, 2.46], [7.0, 2.0], [7.25, 2.46], [7.5, 3.76], [7.75, 5.7], [8.0, 8.0], [8.25, 10.3], [8.5, 12.24], [8.75, 13.54], [9.0, 14.0], [9.25, 13.54], [9.5, 12.24], [9.75, 10.3], [10.0, 8.0], [10.25, 5.7], [10.5, 3.76], [10.75, 2.46], [11.0, 2.0], [11.25, 2.46], [11.5, 3.76], [11.75, 5.7], [12.0, 8.0]], "label": [1.6, 15.4]}, {"naam": "y = 8", "punten": [[0, 8], [12, 8]], "label": [3.8, 8.7]}]}, "lab": ["../wiskunde/verbandenlab.html?tab=oefen", "Oefen dit in: Periodieke functies en machten"]},
  {"ld": "vooruit", "titel": "Vooruit rekenen", "stap": true, "tekst": "Een patroon heeft periode 5 en y(2) = 7. Wat is y(47)?", "som": [["47 = 9 × 5 + 2", "", "Haal zo vaak mogelijk de periode eraf."], ["y(47) = y(2) = 7", "", ""]]},
  {"ld": "vorm", "titel": "Machtsfuncties", "stap": true, "punten": ["y = xⁿ met een <b>even</b> n (2, 4, 6): een dal, zoals een parabool.", "y = xⁿ met een <b>oneven</b> n (3, 5): een S-vorm.", "Een min ervoor spiegelt de grafiek in de x-as."], "grafiek": {"x": [-2, 2], "y": [-6, 6], "dx": 1, "dy": 1, "xnaam": "x", "ynaam": "y", "alt": "Grafiek van y = x⁴ (dal) en y = x³ (S-vorm).", "lijnen": [{"naam": "y = x³", "punten": [[-1.8, -5.83], [-1.7, -4.91], [-1.6, -4.1], [-1.5, -3.37], [-1.4, -2.74], [-1.3, -2.2], [-1.2, -1.73], [-1.1, -1.33], [-1.0, -1.0], [-0.9, -0.73], [-0.8, -0.51], [-0.7, -0.34], [-0.6, -0.22], [-0.5, -0.12], [-0.4, -0.06], [-0.3, -0.03], [-0.2, -0.01], [-0.1, -0.0], [0.0, 0.0], [0.1, 0.0], [0.2, 0.01], [0.3, 0.03], [0.4, 0.06], [0.5, 0.13], [0.6, 0.22], [0.7, 0.34], [0.8, 0.51], [0.9, 0.73], [1.0, 1.0], [1.1, 1.33], [1.2, 1.73], [1.3, 2.2], [1.4, 2.74], [1.5, 3.38], [1.6, 4.1], [1.7, 4.91], [1.8, 5.83]], "label": [-0.6, -4.5]}, {"naam": "y = x⁴", "punten": [[-1.55, 5.77], [-1.5, 5.06], [-1.45, 4.42], [-1.4, 3.84], [-1.35, 3.32], [-1.3, 2.86], [-1.25, 2.44], [-1.2, 2.07], [-1.15, 1.75], [-1.1, 1.46], [-1.05, 1.22], [-1.0, 1.0], [-0.95, 0.81], [-0.9, 0.66], [-0.85, 0.52], [-0.8, 0.41], [-0.75, 0.32], [-0.7, 0.24], [-0.65, 0.18], [-0.6, 0.13], [-0.55, 0.09], [-0.5, 0.06], [-0.45, 0.04], [-0.4, 0.03], [-0.35, 0.02], [-0.3, 0.01], [-0.25, 0.0], [-0.2, 0.0], [-0.15, 0.0], [-0.1, 0.0], [-0.05, 0.0], [0.0, 0.0], [0.05, 0.0], [0.1, 0.0], [0.15, 0.0], [0.2, 0.0], [0.25, 0.0], [0.3, 0.01], [0.35, 0.02], [0.4, 0.03], [0.45, 0.04], [0.5, 0.06], [0.55, 0.09], [0.6, 0.13], [0.65, 0.18], [0.7, 0.24], [0.75, 0.32], [0.8, 0.41], [0.85, 0.52], [0.9, 0.66], [0.95, 0.81], [1.0, 1.0], [1.05, 1.22], [1.1, 1.46], [1.15, 1.75], [1.2, 2.07], [1.25, 2.44], [1.3, 2.86], [1.35, 3.32], [1.4, 3.84], [1.45, 4.42], [1.5, 5.06], [1.55, 5.77]], "label": [-1.1, 5.5]}]}},
  {"ld": "top", "titel": "Top of symmetriepunt", "tabel": {"kop": ["formule", "macht", "bijzonder punt"], "rijen": [["y = −(x + 2)⁴ − 3", "even", "top (−2, −3)"], ["y = 2(x − 1)³ + 4", "oneven", "symmetriepunt (1, 4)"]]}, "regel": "Bij y = a(x − p)ⁿ + q is het bijzondere punt altijd (p, q).", "lab": ["../wiskunde/verbandenlab.html?tab=oefen", "Oefen dit in: Periodieke functies en machten"]},
  {"ld": "vgl", "titel": "Vergelijkingen xⁿ = c", "tabel": {"kop": ["vergelijking", "oplossing", "waarom"], "rijen": [["x⁴ = 81", "x = 3 of x = −3", "even macht, c > 0: twee"], ["x³ = −64", "x = −4", "oneven macht: één"], ["x⁶ = −5", "geen oplossing", "even macht is nooit negatief"]]}},
  {"ld": "vgl", "titel": "Nu jij", "vraag": ["Los op: 2x⁴ = 162.", "x⁴ = 81, dus x = 3 of x = −3."]},
  {"ld": "wortel", "titel": "Wortelverband", "stap": true, "punten": ["Bij een <b>wortelverband</b> staat de variabele onder het wortelteken: v = 4√h.", "Reken eerst de wortel uit: bij h = 9 is v = 4 × √9 = 4 × 3 = 12.", "De grafiek begint steil en wordt steeds vlakker."], "grafiek": {"x": [0, 20], "y": [0, 20], "dx": 2, "dy": 2, "xnaam": "h", "ynaam": "v", "alt": "Grafiek van v = 4√h: begint steil in de oorsprong en wordt steeds vlakker.", "lijnen": [{"naam": "v = 4√h", "punten": [[0.0, 0.0], [0.5, 2.83], [1.0, 4.0], [1.5, 4.9], [2.0, 5.66], [2.5, 6.32], [3.0, 6.93], [3.5, 7.48], [4.0, 8.0], [4.5, 8.49], [5.0, 8.94], [5.5, 9.38], [6.0, 9.8], [6.5, 10.2], [7.0, 10.58], [7.5, 10.95], [8.0, 11.31], [8.5, 11.66], [9.0, 12.0], [9.5, 12.33], [10.0, 12.65], [10.5, 12.96], [11.0, 13.27], [11.5, 13.56], [12.0, 13.86], [12.5, 14.14], [13.0, 14.42], [13.5, 14.7], [14.0, 14.97], [14.5, 15.23], [15.0, 15.49], [15.5, 15.75], [16.0, 16.0], [16.5, 16.25], [17.0, 16.49], [17.5, 16.73], [18.0, 16.97], [18.5, 17.2], [19.0, 17.44], [19.5, 17.66], [20.0, 17.89]], "label": [13, 17]}]}, "lab": ["../wiskunde/verbandenlab.html?tab=oefen", "Oefen dit in: Periodieke functies en machten"]},
  {"ld": "wortel", "titel": "Terugrekenen bij een wortel", "stap": true, "tekst": "v = 4√h. Bij welke h is v = 20?", "som": [["4√h = 20", "", "Deel beide kanten door 4."], ["√h = 5", "", "Doe het omgekeerde van worteltrekken: kwadrateren."], ["h = 5² = 25", "", ""]]}
 ]
});
