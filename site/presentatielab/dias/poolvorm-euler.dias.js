/* Presentatie Poolvorm en Euler (wiskunde, vwo wiskunde D en hoger onderwijs).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/poolvorm-euler.vragen.js).
   De uitleg volgt het lab Poolvorm en Euler (wiskunde/poolvorm-euler.html). Uitleg over de opbouw: LEESMIJ.txt.
   De tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "poolvorm-euler",
 "vak": "wiskunde",
 "titel": "Poolvorm en Euler",
 "jaren": [
  5,
  6
 ],
 "omschrijving": "Poolvorm r · e^(iφ), de formule van Euler, rekenen in poolvorm, De Moivre en n-de-machtswortels.",
 "toets": "poolvorm-euler",
 "leerdoelen": [
  {
   "id": "pool",
   "t": "Je kunt een complex getal omzetten naar poolvorm r · e^(iφ) en terug naar a + bi.",
   "lab": [
    "../wiskunde/poolvorm-euler.html?tab=oefen",
    "Oefen in: Poolvorm en Euler"
   ]
  },
  {
   "id": "euler",
   "t": "Je kent de formule van Euler, e^(iφ) = cos φ + i · sin φ, en je weet dat e^(iπ) = −1.",
   "lab": [
    "../wiskunde/poolvorm-euler.html?tab=oefen",
    "Oefen in: Poolvorm en Euler"
   ]
  },
  {
   "id": "maal",
   "t": "Je kunt in poolvorm vermenigvuldigen en delen.",
   "lab": [
    "../wiskunde/poolvorm-euler.html?tab=oefen",
    "Oefen in: Poolvorm en Euler"
   ]
  },
  {
   "id": "macht",
   "t": "Je kunt machten berekenen met De Moivre.",
   "lab": [
    "../wiskunde/poolvorm-euler.html?tab=oefen",
    "Oefen in: Poolvorm en Euler"
   ]
  },
  {
   "id": "wortel",
   "t": "Je kunt de n oplossingen van zⁿ = w vinden.",
   "lab": [
    "../wiskunde/poolvorm-euler.html?tab=oefen",
    "Oefen in: Poolvorm en Euler"
   ]
  }
 ],
 "dias": [
  {"ld": "pool", "titel": "Afstand en hoek", "stap": true, "punten": ["r = |z| is de afstand tot 0, φ = arg(z) de hoek.", "a = r · cos φ en b = r · sin φ.", "Voorbeeld: 1 + i = √2 · e^(i·π/4)."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"240.0,150.0 240.0,149.0 239.9,147.9 239.9,146.9 239.8,145.8 239.7,144.8 239.5,143.7 239.3,142.7 239.1,141.7 238.9,140.7 238.6,139.6 238.4,138.6 238.0,137.6 237.7,136.6 237.3,135.7 237.0,134.7 236.5,133.7 236.1,132.8 235.6,131.8 235.2,130.9 234.6,130.0 234.1,129.1 233.5,128.2 233.0,127.3 232.4,126.5 231.7,125.6 231.1,124.8 230.4,124.0 229.7,123.2 229.0,122.5 228.3,121.7\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"280.0\" y2=\"70.0\"/><circle class=\"vlak\" cx=\"280.0\" cy=\"70.0\" r=\"6\"/><text x=\"290.0\" y=\"60.0\" text-anchor=\"start\">1 + i</text>", "alt": "1 + i met afstand √2 en hoek 45°"}, "lab": ["../wiskunde/poolvorm-euler.html?tab=oefen", "Oefen dit in: Poolvorm en Euler"]},
  {"ld": "pool", "titel": "Terug naar a + bi", "vraag": ["Schrijf 2 · e^(i·π/3) als a + bi.", "a = 2 · cos 60° = 1 en b = 2 · sin 60° ≈ 1,73. Dus 1 + 1,73i."]},
  {"ld": "euler", "titel": "De formule van Euler", "regel": "e^(iφ) = cos φ + i · sin φ", "tekst": "e^(iφ) ligt op de eenheidscirkel, onder hoek φ. Met φ = π: <b>e^(iπ) = −1</b>.", "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"290.0,150.0 289.5,140.6 288.0,131.3 285.6,122.2 282.2,113.4 277.9,105.0 272.8,97.1 266.9,89.8 260.2,83.1 252.9,77.2 245.0,72.1 236.6,67.8 227.8,64.4 218.7,62.0 209.4,60.5 200.0,60.0 190.6,60.5 181.3,62.0 172.2,64.4 163.4,67.8 155.0,72.1 147.1,77.2 139.8,83.1 133.1,89.8 127.2,97.1 122.1,105.0 117.8,113.4 114.4,122.2 112.0,131.3 110.5,140.6 110.0,150.0\"/><circle class=\"vlak\" cx=\"290.0\" cy=\"150.0\" r=\"6\"/><text x=\"300.0\" y=\"140.0\" text-anchor=\"start\">1</text><circle class=\"vlak\" cx=\"200.0\" cy=\"60.0\" r=\"6\"/><text x=\"210.0\" y=\"50.0\" text-anchor=\"start\">i</text><circle class=\"vlak\" cx=\"110.0\" cy=\"150.0\" r=\"6\"/><text x=\"100.0\" y=\"140.0\" text-anchor=\"end\">e^(iπ) = −1</text><circle class=\"vlak\" cx=\"200.0\" cy=\"240.0\" r=\"6\"/><text x=\"210.0\" y=\"230.0\" text-anchor=\"start\">−i</text>", "alt": "Een halve draai op de eenheidscirkel: e^(iπ) = −1"}, "klasvraag": {"vraag": "Hoeveel is e^(i·π/2)?", "opties": ["1", "i", "−1", "−i"], "juist": 1, "uitleg": "π/2 is 90°: een kwartslag, dus i."}},
  {"ld": "maal", "titel": "Rekenen in poolvorm", "stap": true, "som": [["r₁e^(ia) · r₂e^(ib) = r₁r₂ · e^(i(a + b))", "", "moduli keer, argumenten plus"], ["r₁e^(ia) : r₂e^(ib) = (r₁ : r₂) · e^(i(a − b))", "", "moduli delen, argumenten min"]], "lab": ["../wiskunde/poolvorm-euler.html?tab=oefen", "Oefen dit in: Poolvorm en Euler"]},
  {"ld": "macht", "titel": "De Moivre", "regel": "(r · e^(iφ))ⁿ = rⁿ · e^(inφ)", "stap": true, "som": [["(1 + i)⁸ = (√2 · e^(i·π/4))⁸", "", ""], ["= (√2)⁸ · e^(i·2π)", "", ""], ["= 16", "", "e^(i·2π) = 1"]], "lab": ["../wiskunde/poolvorm-euler.html?tab=oefen", "Oefen dit in: Poolvorm en Euler"]},
  {"ld": "wortel", "titel": "n oplossingen", "stap": true, "punten": ["z³ = 8 heeft drie oplossingen: 2, 2e^(i·2π/3) en 2e^(i·4π/3).", "Ze liggen allemaal op afstand ³√8 = 2 van 0.", "Om de 360° : 3 = 120°: een regelmatige driehoek."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><line class=\"stip\" x1=\"310.0\" y1=\"150.0\" x2=\"145.0\" y2=\"54.7\"/><line class=\"stip\" x1=\"145.0\" y1=\"54.7\" x2=\"145.0\" y2=\"245.3\"/><line class=\"stip\" x1=\"145.0\" y1=\"245.3\" x2=\"310.0\" y2=\"150.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"310.0\" y2=\"150.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"145.0\" y2=\"54.7\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"145.0\" y2=\"245.3\"/><circle class=\"vlak\" cx=\"310.0\" cy=\"150.0\" r=\"6\"/><text x=\"320.0\" y=\"140.0\" text-anchor=\"start\">2</text><circle class=\"vlak\" cx=\"145.0\" cy=\"54.7\" r=\"6\"/><circle class=\"vlak\" cx=\"145.0\" cy=\"245.3\" r=\"6\"/>", "alt": "De drie oplossingen van z³ = 8 vormen een gelijkzijdige driehoek"}, "lab": ["../wiskunde/poolvorm-euler.html?tab=oefen", "Oefen dit in: Poolvorm en Euler"]},
  {"ld": "wortel", "titel": "Eenheidswortels", "klasvraag": {"vraag": "Hoeveel graden liggen de oplossingen van z⁶ = 1 uit elkaar?", "opties": ["6°", "30°", "60°", "360°"], "juist": 2, "uitleg": "Zes oplossingen over 360°: 360° : 6 = 60°."}}
 ]
});
