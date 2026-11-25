/* Presentatie Exponentiële groei (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/groei.vragen.js).
   De uitleg volgt het Groeilab (wiskunde/groeilab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "groei",
 "vak": "wiskunde",
 "titel": "Exponentiële groei",
 "jaren": [
  3
 ],
 "omschrijving": "Groeifactor, de formule N = b · g^t, een andere tijdseenheid, lineair of exponentieel en een grens halen.",
 "toets": "groei",
 "leerdoelen": [
  {
   "id": "factor",
   "t": "Je kunt bij een procentuele verandering de groeifactor bepalen.",
   "lab": [
    "../wiskunde/groeilab.html?tab=oefen",
    "Oefen in: Groeilab"
   ]
  },
  {
   "id": "formule",
   "t": "Je kunt de formule N = b · g^t opstellen en gebruiken.",
   "lab": [
    "../wiskunde/groeilab.html?tab=oefen",
    "Oefen in: Groeilab"
   ]
  },
  {
   "id": "eenheid",
   "t": "Je kunt de groeifactor bij een andere tijdseenheid berekenen.",
   "lab": [
    "../wiskunde/groeilab.html?tab=oefen",
    "Oefen in: Groeilab"
   ]
  },
  {
   "id": "tabel",
   "t": "Je kunt lineaire en exponentiële groei herkennen in een tabel.",
   "lab": [
    "../wiskunde/groeilab.html?tab=oefen",
    "Oefen in: Groeilab"
   ]
  },
  {
   "id": "wanneer",
   "t": "Je kunt berekenen wanneer een grens wordt gehaald.",
   "lab": [
    "../wiskunde/groeilab.html?tab=oefen",
    "Oefen in: Groeilab"
   ]
  }
 ],
 "dias": [
  {"ld": "factor", "titel": "De groeifactor", "tabel": {"kop": ["verandering", "groeifactor"], "rijen": [["+ 4%", "1,04"], ["+ 25%", "1,25"], ["− 15%", "0,85"], ["− 8%", "0,92"]]}, "na": "Groeifactor = (100 + p) : 100. Bij afname trek je af."},
  {"ld": "formule", "titel": "De formule N = b · g^t", "stap": true, "tekst": "Je zet € 2000 op de bank tegen 3% rente per jaar.", "punten": ["Beginwaarde b = 2000. Groeifactor g = 1,03.", "N = 2000 · 1,03^t.", "Na 10 jaar: N = 2000 · 1,03^10 ≈ € 2687,83."], "grafiek": {"x": [0, 25], "y": [0, 4500], "dx": 5, "dy": 500, "xnaam": "t (jaar)", "ynaam": "N (euro)", "alt": "Exponentiële groei van 2000 euro bij 3% per jaar.", "lijnen": [{"naam": "N = 2000 · 1,03^t", "punten": [[0, 2000.0], [1, 2060.0], [2, 2121.8], [3, 2185.45], [4, 2251.02], [5, 2318.55], [6, 2388.1], [7, 2459.75], [8, 2533.54], [9, 2609.55], [10, 2687.83], [11, 2768.47], [12, 2851.52], [13, 2937.07], [14, 3025.18], [15, 3115.93], [16, 3209.41], [17, 3305.7], [18, 3404.87], [19, 3507.01], [20, 3612.22], [21, 3720.59], [22, 3832.21], [23, 3947.17], [24, 4065.59], [25, 4187.56]]}], "punt": [10, 2687.83, "(10; 2687,83)"]}, "lab": ["../wiskunde/groeilab.html?tab=oefen", "Oefen dit in: Groeilab"]},
  {"ld": "eenheid", "titel": "Een andere tijdseenheid", "stap": true, "som": [["per dag 1,1 → per week 1,1^7 ≈ 1,949", "", "Een week is 7 dagen: 7 keer vermenigvuldigen."], ["per jaar 1,5 → per maand 1,5^(1/12) ≈ 1,0344", "", "Een maand is 1/12 jaar."]], "regel": "Nooit delen of vermenigvuldigen met de tijd: gebruik een macht."},
  {"ld": "tabel", "titel": "Lineair of exponentieel?", "stap": true, "tabel": {"liggend": true, "rijen": [["t", 0, 1, 2, 3], ["A", 20, 26, 32, 38], ["B", 20, 30, 45, "67,5"]]}, "punten": ["A: steeds + 6. Gelijke verschillen: <b>lineair</b>, A = 20 + 6t.", "B: steeds × 1,5. Gelijke quotiënten: <b>exponentieel</b>, B = 20 · 1,5^t."]},
  {"ld": "wanneer", "titel": "Wanneer wordt een grens gehaald?", "stap": true, "tekst": "N = 500 · 1,2^t. Wanneer is N voor het eerst meer dan 1000?", "tabel": {"liggend": true, "rijen": [["t", 2, 3, 4], ["N", 720, 864, "1036,8"]]}, "na": "Na 4 jaar is N voor het eerst meer dan 1000.", "lab": ["../wiskunde/groeilab.html?tab=oefen", "Oefen dit in: Groeilab"]},
  {"ld": "wanneer", "titel": "Nu jij", "vraag": ["N = 200 · 1,5^t. Wanneer is N voor het eerst meer dan 600?", "t = 2: 450. t = 3: 675. Dus na 3 jaar."]}
 ]
});
