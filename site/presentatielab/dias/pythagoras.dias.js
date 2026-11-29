/* Presentatie Stelling van Pythagoras (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/pythagoras.vragen.js).
   De uitleg volgt het Pythagoraslab (wiskunde/pythagoraslab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "pythagoras",
 "vak": "wiskunde",
 "titel": "Stelling van Pythagoras",
 "jaren": [
  3
 ],
 "omschrijving": "De schuine zijde, rekenen met de stelling, controleren of een driehoek rechthoekig is, toepassen in het vlak en in de ruimte.",
 "toets": "pythagoras",
 "leerdoelen": [
  {
   "id": "schuin",
   "t": "Je kunt de schuine zijde aanwijzen en de stelling opschrijven.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  },
  {
   "id": "c",
   "t": "Je kunt de schuine zijde berekenen.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  },
  {
   "id": "a",
   "t": "Je kunt een rechthoekszijde berekenen.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  },
  {
   "id": "recht",
   "t": "Je kunt controleren of een driehoek rechthoekig is.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  },
  {
   "id": "toep",
   "t": "Je kunt de stelling toepassen.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  },
  {
   "id": "ruimte",
   "t": "Je kunt de lichaamsdiagonaal van een balk berekenen.",
   "lab": [
    "../wiskunde/pythagoraslab.html?tab=oefen",
    "Oefen in: Stelling van Pythagoras"
   ]
  }
 ],
 "dias": [
  {"ld": "schuin", "titel": "De schuine zijde", "stap": true, "punten": ["Een <b>rechthoekige driehoek</b> heeft een hoek van 90°.", "De zijde <b>tegenover</b> de rechte hoek is de <b>schuine zijde</b>. Dat is altijd de langste zijde.", "De andere twee zijden heten <b>rechthoekszijden</b>."], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"340,250 60,60 60,250\"/><path class=\"teken\" d=\"M76.0,250.0L76.0,234.0L60.0,234.0\"/><text x=\"360.8\" y=\"264.1\" text-anchor=\"middle\">B</text><text x=\"46.9\" y=\"49.3\" text-anchor=\"middle\">C</text><text x=\"41.8\" y=\"269.4\" text-anchor=\"middle\">A</text><text x=\"206.7\" y=\"147.1\" text-anchor=\"start\" class=\"klein\">schuine zijde</text>", "alt": "Rechthoekige driehoek ABC met de rechte hoek in A. BC is de schuine zijde."}},
  {"ld": "schuin", "titel": "De stelling van Pythagoras", "tekst": "In driehoek ABC is hoek A recht. Dan geldt:", "regel": "AB² + AC² = BC²", "na": "Zeg het in woorden: de twee rechthoekszijden in het kwadraat opgeteld, is de schuine zijde in het kwadraat.", "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"340,250 60,60 60,250\"/><path class=\"teken\" d=\"M76.0,250.0L76.0,234.0L60.0,234.0\"/><text x=\"360.8\" y=\"264.1\" text-anchor=\"middle\">B</text><text x=\"46.9\" y=\"49.3\" text-anchor=\"middle\">C</text><text x=\"41.8\" y=\"269.4\" text-anchor=\"middle\">A</text><text x=\"206.7\" y=\"147.1\" text-anchor=\"start\" class=\"klein\">BC</text><text x=\"48.0\" y=\"161.0\" text-anchor=\"end\" class=\"klein\">AC</text><text x=\"200.0\" y=\"282.0\" text-anchor=\"middle\" class=\"klein\">AB</text>", "alt": "Driehoek ABC, rechte hoek in A."}},
  {"ld": "schuin", "titel": "Welke zijde is schuin?", "vraag": ["In driehoek PQR is hoek R recht. Schrijf de stelling op.", "PQ ligt tegenover hoek R. Dus PR² + QR² = PQ²."]},
  {"ld": "c", "titel": "De schuine zijde berekenen", "stap": true, "tekst": "Hoek C is recht, AC = 6 en BC = 8. Bereken AB.", "som": [["AB² = AC² + BC²", "", "Schrijf de stelling op."], ["AB² = 6² + 8² = 36 + 64 = 100", "", "Vul in en reken uit."], ["AB = √100 = 10", "", "Neem de wortel."]], "regel": "Schuine zijde zoeken? Kwadraten optellen, dan de wortel.", "lab": ["../wiskunde/pythagoraslab.html?tab=oefen", "Oefen dit in: Stelling van Pythagoras"]},
  {"ld": "c", "titel": "Nu jij", "vraag": ["Hoek C is recht, AC = 5 en BC = 7. Bereken AB op één decimaal.", "AB² = 25 + 49 = 74. AB = √74 ≈ 8,6."]},
  {"ld": "a", "titel": "Een rechthoekszijde berekenen", "stap": true, "tekst": "Hoek C is recht, AB = 13 en BC = 5. Bereken AC.", "som": [["AC² + BC² = AB²", "", "AB is de schuine zijde."], ["AC² + 25 = 169", "− 25", ""], ["AC² = 144", "", ""], ["AC = √144 = 12", "", "Neem de wortel."]], "regel": "Rechthoekszijde zoeken? Kwadraten aftrekken: groot min klein."},
  {"ld": "a", "titel": "Nu jij", "vraag": ["Hoek R is recht, PQ = 10 en QR = 7. Bereken PR op één decimaal.", "PR² = 100 − 49 = 51. PR = √51 ≈ 7,1."]},
  {"ld": "recht", "titel": "Is de driehoek rechthoekig?", "stap": true, "tekst": "Een driehoek heeft zijden 7, 24 en 25.", "punten": ["De langste zijde zou de schuine zijde zijn: 25.", "7² + 24² = 49 + 576 = 625.", "25² = 625. Dat is gelijk, dus de driehoek is <b>wel</b> rechthoekig."], "regel": "Gelijk: rechthoekig. Niet gelijk: niet rechthoekig."},
  {"ld": "recht", "titel": "Nu jij", "vraag": ["Een driehoek heeft zijden 6, 9 en 11. Is hij rechthoekig?", "36 + 81 = 117 en 11² = 121. Niet gelijk, dus niet rechthoekig."]},
  {"ld": "toep", "titel": "Een ladder tegen de muur", "stap": true, "tekst": "Een ladder van 5 m staat tegen een muur. De voet staat 1,4 m van de muur.", "som": [["h² + 1,4² = 5²", "", "De ladder is de schuine zijde."], ["h² = 25 − 1,96 = 23,04", "", ""], ["h = √23,04 = 4,8 m", "", ""]], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"300,270 300,40 230,270\"/><path class=\"teken\" d=\"M300.0,254.0L284.0,254.0L284.0,270.0\"/><text x=\"306.4\" y=\"298.0\" text-anchor=\"middle\"></text><text x=\"303.3\" y=\"25.3\" text-anchor=\"middle\"></text><text x=\"218.6\" y=\"295.8\" text-anchor=\"middle\"></text><text x=\"312.0\" y=\"161.0\" text-anchor=\"start\" class=\"klein\">h</text><text x=\"253.5\" y=\"157.5\" text-anchor=\"end\" class=\"klein\">5 m</text><text x=\"265.0\" y=\"302.0\" text-anchor=\"middle\" class=\"klein\">1,4 m</text>", "alt": "Ladder van 5 m tegen een muur, voet 1,4 m van de muur."}},
  {"ld": "toep", "titel": "Afstand tussen twee punten", "stap": true, "tekst": "Bereken de afstand tussen A(1, 2) en B(4, 6).", "punten": ["Teken de rechthoekige driehoek met horizontale en verticale zijden.", "Horizontaal: 4 − 1 = 3. Verticaal: 6 − 2 = 4.", "AB = √(3² + 4²) = √25 = 5."], "grafiek": {"x": [0, 6], "y": [0, 7], "dx": 1, "dy": 1, "xnaam": "x", "ynaam": "y", "alt": "Punten A(1, 2) en B(4, 6) met een rechthoekige driehoek ertussen.", "lijnen": [{"naam": "AB", "punten": [[1, 2], [4, 6]], "stippen": true, "label": [2.4, 4.6]}, {"naam": "3 en 4", "punten": [[1, 2], [4, 2], [4, 6]], "label": [5.6, 1.4]}]}},
  {"ld": "ruimte", "titel": "De lichaamsdiagonaal van een balk", "stap": true, "tekst": "Balk ABCD.EFGH met AB = 4, BC = 3 en BF = 12. Bereken AG.", "som": [["AC² = 4² + 3² = 25", "", "Eerst de diagonaal van het grondvlak."], ["AG² = AC² + CG² = 25 + 144 = 169", "", "Driehoek ACG is rechthoekig in C."], ["AG = √169 = 13", "", ""]], "regel": "In de ruimte: zoek een rechthoekige driehoek met de lijn die je zoekt.", "lab": ["../wiskunde/pythagoraslab.html?tab=oefen", "Oefen dit in: Stelling van Pythagoras"]}
 ]
});
