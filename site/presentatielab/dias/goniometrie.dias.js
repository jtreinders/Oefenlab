/* Presentatie Goniometrie (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/goniometrie.vragen.js).
   De uitleg volgt het Goniometrielab (wiskunde/goniometrielab.html). Uitleg over de opbouw: LEESMIJ.txt.
   De grafiekpunten en tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "goniometrie",
 "vak": "wiskunde",
 "titel": "Goniometrie",
 "jaren": [
  3
 ],
 "omschrijving": "Zijden benoemen, hellingen, tangens, sinus en cosinus, hoeken berekenen, ook in een balk.",
 "toets": "goniometrie",
 "leerdoelen": [
  {
   "id": "zijden",
   "t": "Je kunt overstaande en aanliggende rechthoekszijde en schuine zijde aanwijzen.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  },
  {
   "id": "helling",
   "t": "Je kunt rekenen met hellingsgetal en hellingspercentage.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  },
  {
   "id": "tan",
   "t": "Je kunt met de tangens een zijde berekenen.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  },
  {
   "id": "sincos",
   "t": "Je kunt met sinus en cosinus een zijde berekenen.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  },
  {
   "id": "hoek",
   "t": "Je kunt een hoek berekenen met de inverse.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  },
  {
   "id": "ruimte",
   "t": "Je kunt hoeken berekenen in een balk.",
   "lab": [
    "../wiskunde/goniometrielab.html?tab=oefen",
    "Oefen in: Sinus, cosinus, tangens"
   ]
  }
 ],
 "dias": [
  {"ld": "zijden", "titel": "Zijden bij een hoek", "stap": true, "punten": ["De <b>schuine zijde</b> ligt tegenover de rechte hoek.", "De <b>overstaande</b> rechthoekszijde ligt tegenover de hoek die je bekijkt.", "De <b>aanliggende</b> rechthoekszijde zit vast aan die hoek."], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"40,250 270,70 270,250\"/><path class=\"teken\" d=\"M254.0,250.0L254.0,234.0L270.0,234.0\"/><text x=\"19.5\" y=\"265.0\" text-anchor=\"middle\">A</text><text x=\"281.8\" y=\"58.5\" text-anchor=\"middle\">B</text><text x=\"287.3\" y=\"270.6\" text-anchor=\"middle\">C</text><text x=\"147.6\" y=\"152.5\" text-anchor=\"end\" class=\"klein\">schuin</text><text x=\"282.0\" y=\"166.0\" text-anchor=\"start\" class=\"klein\">overstaand</text><text x=\"155.0\" y=\"282.0\" text-anchor=\"middle\" class=\"klein\">aanliggend</text><path class=\"teken\" d=\"M78.0,250.0A38 38 0 0 0 69.9,226.6\"/><text x=\"96.7\" y=\"236.4\" text-anchor=\"middle\" class=\"klein\">A</text>", "alt": "Driehoek ABC, rechte hoek in C. Vanuit hoek A: BC overstaand, AC aanliggend, AB schuin."}},
  {"ld": "zijden", "titel": "SOS CAS TOA", "tabel": {"kop": ["", "verhouding", "ezelsbruggetje"], "rijen": [["sin A", "overstaand : schuin", "SOS"], ["cos A", "aanliggend : schuin", "CAS"], ["tan A", "overstaand : aanliggend", "TOA"]]}, "vraag": ["Welke zijde is aanliggend bij hoek B?", "BC: die zit vast aan hoek B en aan de rechte hoek."]},
  {"ld": "helling", "titel": "Hellingsgetal en hellingspercentage", "stap": true, "punten": ["Hellingsgetal = verticaal : horizontaal.", "Een weg stijgt 18 m over 300 m: 18 : 300 = 0,06.", "Hellingspercentage: 0,06 = <b>6%</b>.", "Het hellingsgetal is de tangens van de hellingshoek."]},
  {"ld": "helling", "titel": "Van procent naar hoek", "vraag": ["Een helling is 8%. Hoe groot is de hellingshoek?", "tan α = 0,08, α = tan⁻¹(0,08) ≈ 4,6°. Dus 8% is geen 8°."]},
  {"ld": "tan", "titel": "Een zijde met de tangens", "stap": true, "tekst": "Hoek C is recht, ∠A = 35° en AC = 6. Bereken BC.", "som": [["tan A = overstaand : aanliggend", "", "BC is overstaand, AC aanliggend."], ["tan 35° = BC : 6", "", ""], ["BC = tan 35° × 6 ≈ 4,2", "", "De onbekende boven de streep: vermenigvuldig."]], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"40,250 270,70 270,250\"/><path class=\"teken\" d=\"M254.0,250.0L254.0,234.0L270.0,234.0\"/><text x=\"19.5\" y=\"265.0\" text-anchor=\"middle\">A</text><text x=\"281.8\" y=\"58.5\" text-anchor=\"middle\">B</text><text x=\"287.3\" y=\"270.6\" text-anchor=\"middle\">C</text><text x=\"282.0\" y=\"166.0\" text-anchor=\"start\" class=\"klein\">BC = ?</text><text x=\"155.0\" y=\"282.0\" text-anchor=\"middle\" class=\"klein\">6</text><path class=\"teken\" d=\"M78.0,250.0A38 38 0 0 0 69.9,226.6\"/><text x=\"96.7\" y=\"236.4\" text-anchor=\"middle\" class=\"klein\">35°</text>", "alt": "Driehoek ABC met hoek A = 35°, AC = 6."}, "lab": ["../wiskunde/goniometrielab.html?tab=oefen", "Oefen dit in: Sinus, cosinus, tangens"]},
  {"ld": "tan", "titel": "Onbekende onder de streep", "vraag": ["Hoek C is recht, ∠A = 50° en BC = 9. Bereken AC.", "tan 50° = 9 : AC, dus AC = 9 : tan 50° ≈ 7,6."]},
  {"ld": "sincos", "titel": "Sinus en cosinus", "stap": true, "tekst": "Hoek C is recht, ∠A = 40° en AB = 9.", "som": [["sin 40° = BC : 9", "", "BC overstaand, AB schuin: SOS."], ["BC = sin 40° × 9 ≈ 5,8", "", ""], ["cos 40° = AC : 9", "", "AC aanliggend: CAS."], ["AC = cos 40° × 9 ≈ 6,9", "", ""]], "figuur": {"viewBox": "0 0 400 300", "svg": "<polygon class=\"vlak\" points=\"40,250 270,70 270,250\"/><path class=\"teken\" d=\"M254.0,250.0L254.0,234.0L270.0,234.0\"/><text x=\"19.5\" y=\"265.0\" text-anchor=\"middle\">A</text><text x=\"281.8\" y=\"58.5\" text-anchor=\"middle\">B</text><text x=\"287.3\" y=\"270.6\" text-anchor=\"middle\">C</text><text x=\"147.6\" y=\"152.5\" text-anchor=\"end\" class=\"klein\">9</text><text x=\"282.0\" y=\"166.0\" text-anchor=\"start\" class=\"klein\">BC</text><text x=\"155.0\" y=\"282.0\" text-anchor=\"middle\" class=\"klein\">AC</text><path class=\"teken\" d=\"M78.0,250.0A38 38 0 0 0 69.9,226.6\"/><text x=\"96.7\" y=\"236.4\" text-anchor=\"middle\" class=\"klein\">40°</text>", "alt": "Driehoek ABC met hoek A = 40°, AB = 9."}},
  {"ld": "sincos", "titel": "Nu jij", "vraag": ["Hoek C is recht, ∠A = 25° en AC = 8. Bereken AB.", "cos 25° = 8 : AB, dus AB = 8 : cos 25° ≈ 8,8."]},
  {"ld": "hoek", "titel": "Een hoek berekenen", "stap": true, "tekst": "Hoek C is recht, BC = 4 en AB = 7. Bereken ∠A.", "som": [["sin A = 4 : 7", "", "Overstaand en schuin zijn bekend."], ["∠A = sin⁻¹(4 : 7) ≈ 34,8°", "", "Op de rekenmachine: shift sin."]], "regel": "Zijden bekend, hoek gevraagd? Gebruik sin⁻¹, cos⁻¹ of tan⁻¹.", "lab": ["../wiskunde/goniometrielab.html?tab=oefen", "Oefen dit in: Sinus, cosinus, tangens"]},
  {"ld": "hoek", "titel": "Nu jij", "vraag": ["Een ladder van 4 m staat 1,2 m van de muur. Hoe groot is de hoek met de grond?", "cos α = 1,2 : 4 = 0,3. α = cos⁻¹(0,3) ≈ 72,5°."]},
  {"ld": "ruimte", "titel": "Een hoek in een balk", "stap": true, "tekst": "Balk ABCD.EFGH: AB = 8, BC = 6, CG = 5. Bereken ∠GAC.", "punten": ["Driehoek ACG is rechthoekig in C.", "AC = √(8² + 6²) = 10.", "tan ∠GAC = CG : AC = 5 : 10.", "∠GAC = tan⁻¹(0,5) ≈ 26,6°."], "regel": "Zoek eerst de rechthoekige driehoek waar de hoek in zit."}
 ]
});
