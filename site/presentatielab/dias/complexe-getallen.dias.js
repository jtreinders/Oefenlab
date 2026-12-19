/* Presentatie Rekenen met complexe getallen (wiskunde, vwo wiskunde D).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/complexe-getallen.vragen.js).
   De uitleg volgt het lab Rekenen met complexe getallen (wiskunde/complexe-getallen.html). Uitleg over de opbouw: LEESMIJ.txt.
   De tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "complexe-getallen",
 "vak": "wiskunde",
 "titel": "Rekenen met complexe getallen",
 "jaren": [
  4,
  5,
  6
 ],
 "omschrijving": "Optellen, vermenigvuldigen en delen met a + bi, de geconjugeerde, de modulus en het argument.",
 "toets": "complexe-getallen",
 "leerdoelen": [
  {
   "id": "optel",
   "t": "Je kunt complexe getallen optellen en aftrekken, en dat in het vlak zien als verschuiven.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "maal",
   "t": "Je kunt complexe getallen vermenigvuldigen met i² = −1.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "conj",
   "t": "Je kunt de geconjugeerde bepalen en z · z̄ berekenen.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "mod",
   "t": "Je kunt de modulus berekenen.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "arg",
   "t": "Je kunt het argument berekenen, ook links van de imaginaire as.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "deel",
   "t": "Je kunt delen door een complex getal.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  },
  {
   "id": "pool",
   "t": "Je weet dat vermenigvuldigen de moduli vermenigvuldigt en de argumenten optelt.",
   "lab": [
    "../wiskunde/complexe-getallen.html?tab=oefen",
    "Oefen in: Rekenen met complexe getallen"
   ]
  }
 ],
 "dias": [
  {"ld": "optel", "titel": "Optellen is verschuiven", "som": [["(2 + i) + (1 + 3i)", "", ""], ["= (2 + 1) + (1 + 3)i", "", "reëel bij reëel, imaginair bij imaginair"], ["= 3 + 4i", "", ""]], "stap": true, "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><line class=\"stip\" x1=\"260.0\" y1=\"120.0\" x2=\"290.0\" y2=\"30.0\"/><line class=\"stip\" x1=\"230.0\" y1=\"60.0\" x2=\"290.0\" y2=\"30.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"260.0\" y2=\"120.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"230.0\" y2=\"60.0\"/><circle class=\"vlak\" cx=\"260.0\" cy=\"120.0\" r=\"6\"/><text x=\"270.0\" y=\"110.0\" text-anchor=\"start\">2 + i</text><circle class=\"vlak\" cx=\"230.0\" cy=\"60.0\" r=\"6\"/><text x=\"220.0\" y=\"50.0\" text-anchor=\"end\">1 + 3i</text><circle class=\"vlak\" cx=\"290.0\" cy=\"30.0\" r=\"6\"/><text x=\"300.0\" y=\"20.0\" text-anchor=\"start\">3 + 4i</text>", "alt": "Parallellogram: 2 + i plus 1 + 3i is 3 + 4i"}, "lab": ["../wiskunde/complexe-getallen.html?tab=oefen", "Oefen dit in: Rekenen met complexe getallen"]},
  {"ld": "optel", "titel": "Aftrekken", "tekst": "Trek ook de imaginaire delen af.", "klasvraag": {"vraag": "(3 + 2i) − (1 + 3i) = ?", "opties": ["2 + 5i", "2 − i", "4 − i"], "juist": 1, "uitleg": "(3 − 1) + (2 − 3)i = 2 − i."}},
  {"ld": "maal", "titel": "Vermenigvuldigen", "stap": true, "som": [["(2 + i)(1 + 3i) = 2 + 6i + i + 3i²", "", "vier termen"], ["= 2 + 7i − 3", "i² = −1", ""], ["= −1 + 7i", "", ""]], "lab": ["../wiskunde/complexe-getallen.html?tab=oefen", "Oefen dit in: Rekenen met complexe getallen"]},
  {"ld": "conj", "titel": "De geconjugeerde", "stap": true, "punten": ["z = 3 + 2i, dan z̄ = 3 − 2i: spiegelen in de reële as.", "z · z̄ = 9 − 4i² = 9 + 4 = <b>13</b>.", "Altijd: z · z̄ = a² + b², een gewoon getal."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><line class=\"stip\" x1=\"290.0\" y1=\"90.0\" x2=\"290.0\" y2=\"210.0\"/><circle class=\"vlak\" cx=\"290.0\" cy=\"90.0\" r=\"6\"/><text x=\"300.0\" y=\"80.0\" text-anchor=\"start\">z</text><circle class=\"vlak\" cx=\"290.0\" cy=\"210.0\" r=\"6\"/><text x=\"300.0\" y=\"200.0\" text-anchor=\"start\">z̄</text>", "alt": "z en z̄ gespiegeld in de reële as"}, "lab": ["../wiskunde/complexe-getallen.html?tab=oefen", "Oefen dit in: Rekenen met complexe getallen"]},
  {"ld": "mod", "titel": "De modulus", "regel": "|a + bi| = √(a² + b²)", "tekst": "De modulus is de afstand tot 0. Met Pythagoras: |3 + 4i| = √(9 + 16) = 5.", "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><line class=\"stip\" x1=\"290.0\" y1=\"150.0\" x2=\"290.0\" y2=\"30.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"290.0\" y2=\"30.0\"/><circle class=\"vlak\" cx=\"290.0\" cy=\"30.0\" r=\"6\"/><text x=\"300.0\" y=\"20.0\" text-anchor=\"start\">3 + 4i</text>", "alt": "Rechthoekige driehoek met zijden 3, 4 en 5"}, "vraag": ["Bereken |−6 + 8i|.", "√(36 + 64) = √100 = 10."]},
  {"ld": "arg", "titel": "Het argument", "stap": true, "punten": ["Het argument is de hoek met de positieve reële as. Linksom is positief.", "arg(3 + 2i) = tan⁻¹(2/3) ≈ 33,7°.", "Links van de imaginaire as: tel 180° erbij. arg(−3 + 3i) = −45° + 180° = <b>135°</b>."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"230.0,150.0 229.9,147.6 229.6,145.3 229.2,143.0 228.5,140.7 227.7,138.5 226.7,136.4 225.6,134.3 224.3,132.4 222.8,130.5 221.2,128.8 219.5,127.2 217.6,125.7 215.7,124.4 213.6,123.3 211.5,122.3 209.3,121.5 207.0,120.8 204.7,120.4 202.4,120.1 200.0,120.0 197.6,120.1 195.3,120.4 193.0,120.8 190.7,121.5 188.5,122.3 186.4,123.3 184.3,124.4 182.4,125.7 180.5,127.2 178.8,128.8\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"110.0\" y2=\"60.0\"/><circle class=\"vlak\" cx=\"110.0\" cy=\"60.0\" r=\"6\"/><text x=\"100.0\" y=\"50.0\" text-anchor=\"end\">−3 + 3i</text>", "alt": "Het argument van −3 + 3i is 135°"}, "lab": ["../wiskunde/complexe-getallen.html?tab=oefen", "Oefen dit in: Rekenen met complexe getallen"]},
  {"ld": "deel", "titel": "Delen", "stap": true, "som": [["(5 + 5i) : (1 + 2i)", "", ""], ["= (5 + 5i)(1 − 2i) : ((1 + 2i)(1 − 2i))", "× (1 − 2i)", "teller en noemer keer de geconjugeerde"], ["= (15 − 5i) : 5", "", ""], ["= 3 − i", "", ""]], "lab": ["../wiskunde/complexe-getallen.html?tab=oefen", "Oefen dit in: Rekenen met complexe getallen"]},
  {"ld": "pool", "titel": "Vermenigvuldigen in het vlak", "regel": "moduli vermenigvuldigen, argumenten optellen", "tekst": "Dat is het draaien en rekken van Imaginaire getallen.", "klasvraag": {"vraag": "|z| = 2, arg z = 30°; |w| = 3, arg w = 45°. Wat is z · w?", "opties": ["modulus 5, argument 75°", "modulus 6, argument 75°", "modulus 6, argument 1350°"], "juist": 1, "uitleg": "2 × 3 = 6 en 30° + 45° = 75°."}}
 ]
});
