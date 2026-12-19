/* Presentatie Vergelijkingen met complexe oplossingen (wiskunde, vwo wiskunde D en hoger onderwijs).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/complexe-vergelijkingen.vragen.js).
   De uitleg volgt het lab Vergelijkingen met complexe oplossingen (wiskunde/complexe-vergelijkingen.html). Uitleg over de opbouw: LEESMIJ.txt.
   De tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "complexe-vergelijkingen",
 "vak": "wiskunde",
 "titel": "Vergelijkingen met complexe oplossingen",
 "jaren": [
  4,
  5,
  6
 ],
 "omschrijving": "De abc-formule als de discriminant negatief is, kwadraat afsplitsen, geconjugeerde paren en de parabool.",
 "toets": "complexe-vergelijkingen",
 "leerdoelen": [
  {
   "id": "neg",
   "t": "Je kunt z² = −k oplossen met i.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  },
  {
   "id": "disc",
   "t": "Je kunt met de discriminant bepalen of de oplossingen reëel of complex zijn.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  },
  {
   "id": "abc",
   "t": "Je kunt de abc-formule gebruiken als D negatief is.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  },
  {
   "id": "afsplits",
   "t": "Je kunt kwadraat afsplitsen met een complexe uitkomst.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  },
  {
   "id": "paar",
   "t": "Je weet dat complexe oplossingen in geconjugeerde paren komen en je kunt de vergelijking opstellen.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  },
  {
   "id": "grafiek",
   "t": "Je kunt de oplossingen koppelen aan de top van de parabool.",
   "lab": [
    "../wiskunde/complexe-vergelijkingen.html?tab=oefen",
    "Oefen in: Vergelijkingen met complexe oplossingen"
   ]
  }
 ],
 "dias": [
  {"ld": "neg", "titel": "z² = −9", "stap": true, "punten": ["Een gewoon kwadraat is nooit negatief.", "Met i wel: (3i)² = 9 · i² = −9.", "Dus z = 3i of z = −3i."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"teken\" points=\"132.7,-12.0 134.5,-3.3 136.3,5.1 138.1,13.2 139.9,21.2 141.8,28.9 143.6,36.3 145.4,43.5 147.2,50.5 149.0,57.3 150.9,63.8 152.7,70.0 154.5,76.1 156.3,81.9 158.1,87.4 160.0,92.7 161.8,97.8 163.6,102.7 165.4,107.3 167.2,111.7 169.1,115.8 170.9,119.7 172.7,123.4 174.5,126.8 176.3,130.0 178.2,133.0 180.0,135.7 181.8,138.2 183.6,140.4 185.4,142.4 187.3,144.2 189.1,145.7 190.9,147.0 192.7,148.1 194.5,148.9 196.4,149.5 198.2,149.9 200.0,150.0 201.8,149.9 203.6,149.5 205.5,148.9 207.3,148.1 209.1,147.0 210.9,145.7 212.7,144.2 214.6,142.4 216.4,140.4 218.2,138.2 220.0,135.7 221.8,133.0 223.7,130.0 225.5,126.8 227.3,123.4 229.1,119.7 230.9,115.8 232.8,111.7 234.6,107.3 236.4,102.7 238.2,97.8 240.0,92.7 241.9,87.4 243.7,81.9 245.5,76.1 247.3,70.0 249.1,63.8 251.0,57.3 252.8,50.5 254.6,43.5 256.4,36.3 258.2,28.9 260.1,21.2 261.9,13.2 263.7,5.1 265.5,-3.3 267.3,-12.0\"/><circle class=\"vlak\" cx=\"200.0\" cy=\"66.0\" r=\"6\"/><text x=\"210.0\" y=\"56.0\" text-anchor=\"start\">3i</text><circle class=\"vlak\" cx=\"200.0\" cy=\"234.0\" r=\"6\"/><text x=\"210.0\" y=\"224.0\" text-anchor=\"start\">−3i</text>", "alt": "De parabool y = x² en de oplossingen ±3i"}, "lab": ["../wiskunde/complexe-vergelijkingen.html?tab=oefen", "Oefen dit in: Vergelijkingen met complexe oplossingen"]},
  {"ld": "disc", "titel": "De discriminant", "tabel": {"kop": ["D = b² − 4ac", "oplossingen"], "rijen": [["D > 0", "twee reële"], ["D = 0", "één"], ["D < 0", "twee complexe"]]}, "klasvraag": {"vraag": "Wat voor oplossingen heeft z² + 2z + 5 = 0?", "opties": ["twee reële", "één", "twee complexe"], "juist": 2, "uitleg": "D = 4 − 20 = −16 < 0."}},
  {"ld": "abc", "titel": "abc-formule met D < 0", "stap": true, "som": [["z² + 2z + 5 = 0", "", "D = −16"], ["z = (−2 ± √−16) / 2", "", ""], ["z = (−2 ± 4i) / 2", "√−16 = 4i", ""], ["z = −1 ± 2i", "", ""]], "lab": ["../wiskunde/complexe-vergelijkingen.html?tab=oefen", "Oefen dit in: Vergelijkingen met complexe oplossingen"]},
  {"ld": "afsplits", "titel": "Kwadraat afsplitsen", "stap": true, "som": [["z² + 2z + 5 = 0", "", ""], ["(z + 1)² + 4 = 0", "", ""], ["(z + 1)² = −4", "", ""], ["z + 1 = ±2i", "", ""], ["z = −1 ± 2i", "", ""]], "lab": ["../wiskunde/complexe-vergelijkingen.html?tab=oefen", "Oefen dit in: Vergelijkingen met complexe oplossingen"]},
  {"ld": "paar", "titel": "Geconjugeerde paren", "stap": true, "punten": ["Met gewone coëfficiënten komen complexe oplossingen in paren: z en z̄.", "Oplossingen 2 + i en 2 − i: z² − 4z + 5 = 0.", "b = −(z₁ + z₂) = −4 en c = z₁ · z₂ = 4 + 1 = 5."], "vraag": ["Een oplossing is −1 + 3i. Wat is de andere?", "−1 − 3i, de geconjugeerde."], "lab": ["../wiskunde/complexe-vergelijkingen.html?tab=oefen", "Oefen dit in: Vergelijkingen met complexe oplossingen"]},
  {"ld": "grafiek", "titel": "Boven en onder de top", "tekst": "y = x² + 2x + 5 heeft top (−1, 4) en raakt de x-as niet. De oplossingen −1 ± 2i liggen <b>recht boven en onder de top</b>: reëel deel = x van de top, imaginair deel = ±√4.", "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"teken\" points=\"137.5,-5.3 139.2,-0.7 140.8,3.7 142.5,7.9 144.2,11.9 145.9,15.7 147.6,19.2 149.3,22.5 151.0,25.6 152.7,28.5 154.4,31.2 156.1,33.6 157.8,35.8 159.4,37.8 161.1,39.6 162.8,41.2 164.5,42.5 166.2,43.7 167.9,44.6 169.6,45.2 171.3,45.7 173.0,46.0 174.7,46.0 176.3,45.8 178.0,45.4 179.7,44.7 181.4,43.9 183.1,42.8 184.8,41.5 186.5,40.0 188.2,38.3 189.9,36.3 191.5,34.2 193.2,31.8 194.9,29.2 196.6,26.3 198.3,23.3 200.0,20.0 201.7,16.5 203.4,12.8 205.1,8.9 206.8,4.7 208.5,0.4 210.1,-4.2\"/><line class=\"stip\" x1=\"174.0\" y1=\"98.0\" x2=\"174.0\" y2=\"202.0\"/><circle class=\"vlak\" cx=\"174.0\" cy=\"46.0\" r=\"6\"/><text x=\"164.0\" y=\"36.0\" text-anchor=\"end\">top</text><circle class=\"vlak\" cx=\"174.0\" cy=\"98.0\" r=\"6\"/><text x=\"184.0\" y=\"88.0\" text-anchor=\"start\">−1 + 2i</text><circle class=\"vlak\" cx=\"174.0\" cy=\"202.0\" r=\"6\"/><text x=\"184.0\" y=\"192.0\" text-anchor=\"start\">−1 − 2i</text>", "alt": "Parabool met top (−1, 4) en de oplossingen −1 ± 2i"}, "lab": ["../wiskunde/complexe-vergelijkingen.html?tab=oefen", "Oefen dit in: Vergelijkingen met complexe oplossingen"]}
 ]
});
