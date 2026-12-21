/* Presentatie Imaginaire getallen (wiskunde, instap complexe getallen).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/imaginaire-getallen.vragen.js).
   De uitleg volgt het lab Imaginaire getallen (wiskunde/imaginaire-getallen.html). Uitleg over de opbouw: LEESMIJ.txt.
   De tekeningen zijn vooraf uitgerekend. Pas dit bestand gerust met de hand aan. */
PRESENTATIELAB.add({
 "id": "imaginaire-getallen",
 "vak": "wiskunde",
 "titel": "Imaginaire getallen",
 "jaren": [
  3,
  4,
  5,
  6
 ],
 "omschrijving": "Vermenigvuldigen is rekken en draaien. i is een kwartslag, dus i · i = −1.",
 "toets": "imaginaire-getallen",
 "leerdoelen": [
  {
   "id": "rek",
   "t": "Je kunt vermenigvuldigen met een positief getal zien als rekken of krimpen vanuit 0, en keer −1 als een halve slag om 0.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  },
  {
   "id": "kwart",
   "t": "Je weet dat vermenigvuldigen met i een kwartslag linksom is, en dat i² = −1.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  },
  {
   "id": "macht",
   "t": "Je kunt machten van i uitrekenen met kwartslagen.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  },
  {
   "id": "vlak",
   "t": "Je kunt een complex getal a + bi als punt in het vlak zetten en aflezen.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  },
  {
   "id": "keeri",
   "t": "Je kunt een complex getal met i vermenigvuldigen, in het beeld en met i² = −1.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  },
  {
   "id": "eenplusi",
   "t": "Je weet dat keer (1 + i) 45° draait en rekt met factor √2 ≈ 1,41, en je kunt ermee rekenen.",
   "lab": [
    "../wiskunde/imaginaire-getallen.html?tab=oefen",
    "Oefen in: Imaginaire getallen"
   ]
  }
 ],
 "dias": [
  {"ld": "rek", "titel": "Keer 2, keer ½", "stap": true, "punten": ["Keer 2: elk getal komt <b>twee keer zo ver</b> van 0. De getallenlijn rekt uit.", "Keer ½: elk getal komt <b>half zo ver</b> van 0. De lijn krimpt.", "0 blijft altijd staan."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"230.0,150.0 230.1,148.4 230.3,146.9 230.7,145.4 231.3,143.9 232.0,142.5 232.9,141.2 233.9,140.0 235.0,138.9 236.2,137.9 237.5,137.0 238.9,136.3 240.4,135.7 241.9,135.3 243.4,135.1 245.0,135.0 246.6,135.1 248.1,135.3 249.6,135.7 251.1,136.3 252.5,137.0 253.8,137.9 255.0,138.9 256.1,140.0 257.1,141.2 258.0,142.5 258.7,143.9 259.3,145.4 259.7,146.9 259.9,148.4 260.0,150.0\"/><circle class=\"vlak\" cx=\"230.0\" cy=\"150.0\" r=\"6\"/><text x=\"240.0\" y=\"140.0\" text-anchor=\"start\">1</text><circle class=\"vlak\" cx=\"260.0\" cy=\"150.0\" r=\"6\"/><text x=\"270.0\" y=\"140.0\" text-anchor=\"start\">2</text>", "alt": "1 gaat naar 2 bij keer 2"}, "lab": ["../wiskunde/imaginaire-getallen.html?tab=oefen", "Oefen dit in: Imaginaire getallen"]},
  {"ld": "rek", "titel": "Keer −1", "tekst": "Keer −1 maakt van 1 het getal −1, en van 3 het getal −3. Je kunt dat zien als een <b>halve slag</b> om 0.", "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"230.0,150.0 229.8,146.9 229.3,143.8 228.5,140.7 227.4,137.8 226.0,135.0 224.3,132.4 222.3,129.9 220.1,127.7 217.6,125.7 215.0,124.0 212.2,122.6 209.3,121.5 206.2,120.7 203.1,120.2 200.0,120.0 196.9,120.2 193.8,120.7 190.7,121.5 187.8,122.6 185.0,124.0 182.4,125.7 179.9,127.7 177.7,129.9 175.7,132.4 174.0,135.0 172.6,137.8 171.5,140.7 170.7,143.8 170.2,146.9 170.0,150.0\"/><circle class=\"vlak\" cx=\"230.0\" cy=\"150.0\" r=\"6\"/><text x=\"240.0\" y=\"140.0\" text-anchor=\"start\">1</text><circle class=\"vlak\" cx=\"170.0\" cy=\"150.0\" r=\"6\"/><text x=\"160.0\" y=\"140.0\" text-anchor=\"end\">−1</text>", "alt": "Een halve slag van 1 naar −1"}, "klasvraag": {"vraag": "Waar komt 3 terecht bij keer −2?", "opties": ["6", "−6", "−3"], "juist": 1, "uitleg": "Halve slag (−) en twee keer zo ver (2): −6."}},
  {"ld": "kwart", "titel": "Wat keer zichzelf is −1?", "stap": true, "punten": ["Twee keer hetzelfde doen geeft een halve slag.", "Dat is twee keer een <b>kwartslag</b>.", "Een kwartslag linksom brengt 1 naar boven. Dat punt heet <b>i</b>."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"260.0,150.0 259.9,146.9 259.7,143.7 259.3,140.6 258.7,137.5 258.0,134.5 257.1,131.5 256.0,128.5 254.8,125.6 253.5,122.8 252.0,120.0 250.3,117.3 248.5,114.7 246.6,112.2 244.6,109.9 242.4,107.6 240.1,105.4 237.8,103.4 235.3,101.5 232.7,99.7 230.0,98.0 227.2,96.5 224.4,95.2 221.5,94.0 218.5,92.9 215.5,92.0 212.5,91.3 209.4,90.7 206.3,90.3 203.1,90.1 200.0,90.0\"/><polyline class=\"dik\" points=\"200.0,90.0 196.9,90.1 193.7,90.3 190.6,90.7 187.5,91.3 184.5,92.0 181.5,92.9 178.5,94.0 175.6,95.2 172.8,96.5 170.0,98.0 167.3,99.7 164.7,101.5 162.2,103.4 159.9,105.4 157.6,107.6 155.4,109.9 153.4,112.2 151.5,114.7 149.7,117.3 148.0,120.0 146.5,122.8 145.2,125.6 144.0,128.5 142.9,131.5 142.0,134.5 141.3,137.5 140.7,140.6 140.3,143.7 140.1,146.9 140.0,150.0\"/><circle class=\"vlak\" cx=\"260.0\" cy=\"150.0\" r=\"6\"/><text x=\"270.0\" y=\"140.0\" text-anchor=\"start\">1</text><circle class=\"vlak\" cx=\"200.0\" cy=\"90.0\" r=\"6\"/><text x=\"210.0\" y=\"80.0\" text-anchor=\"start\">i</text><circle class=\"vlak\" cx=\"140.0\" cy=\"150.0\" r=\"6\"/><text x=\"130.0\" y=\"140.0\" text-anchor=\"end\">−1</text>", "alt": "Twee kwartslagen: 1 via i naar −1"}, "lab": ["../wiskunde/imaginaire-getallen.html?tab=oefen", "Oefen dit in: Imaginaire getallen"]},
  {"ld": "kwart", "titel": "i · i = −1", "regel": "i² = −1", "tekst": "Vermenigvuldigen met i is een kwartslag linksom. Twee keer i is een halve slag: keer −1.", "vraag": ["Waar komt 3 terecht bij keer i?", "3i: een kwartslag linksom, recht boven 0."]},
  {"ld": "macht", "titel": "Machten van i", "tabel": {"kop": ["macht", "kwartslagen", "uitkomst"], "rijen": [["i¹", "1", "i"], ["i²", "2", "−1"], ["i³", "3", "−i"], ["i⁴", "4", "1"]]}, "na": "Vier kwartslagen is een heel rondje. Deel de exponent door 4: alleen de rest telt.", "klasvraag": {"vraag": "Hoeveel is i¹⁰?", "opties": ["1", "i", "−1", "−i"], "juist": 2, "uitleg": "10 = 2 × 4 + 2, dus i¹⁰ = i² = −1."}},
  {"ld": "vlak", "titel": "Elk punt is een getal", "tekst": "Het punt 3 + 2i ligt 3 naar rechts en 2 omhoog. 3 is het <b>reële deel</b>, 2 het <b>imaginaire deel</b>.", "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><line class=\"stip\" x1=\"290.0\" y1=\"150.0\" x2=\"290.0\" y2=\"90.0\"/><line class=\"stip\" x1=\"200.0\" y1=\"90.0\" x2=\"290.0\" y2=\"90.0\"/><line class=\"stip\" x1=\"140.0\" y1=\"150.0\" x2=\"140.0\" y2=\"180.0\"/><line class=\"stip\" x1=\"200.0\" y1=\"180.0\" x2=\"140.0\" y2=\"180.0\"/><circle class=\"vlak\" cx=\"290.0\" cy=\"90.0\" r=\"6\"/><text x=\"300.0\" y=\"80.0\" text-anchor=\"start\">3 + 2i</text><circle class=\"vlak\" cx=\"140.0\" cy=\"180.0\" r=\"6\"/><text x=\"130.0\" y=\"170.0\" text-anchor=\"end\">−2 − i</text>", "alt": "De punten 3 + 2i en −2 − i"}, "lab": ["../wiskunde/imaginaire-getallen.html?tab=oefen", "Oefen dit in: Imaginaire getallen"]},
  {"ld": "keeri", "titel": "Keer i in het vlak", "stap": true, "som": [["(3 + 2i) · i = 3i + 2i²", "", "haakjes uitwerken"], ["= 3i − 2", "i² = −1", ""], ["= −2 + 3i", "", "het punt draait een kwartslag"]], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"232.4,128.4 231.3,126.7 230.0,125.1 228.7,123.6 227.2,122.1 225.7,120.7 224.2,119.4 222.5,118.2 220.8,117.0 219.1,116.0 217.3,115.0 215.4,114.2 213.5,113.4 211.6,112.8 209.6,112.2 207.6,111.8 205.6,111.4 203.6,111.2 201.6,111.0 199.5,111.0 197.5,111.1 195.4,111.3 193.4,111.6 191.4,112.0 189.4,112.5 187.5,113.1 185.6,113.8 183.7,114.6 181.9,115.5 180.1,116.5 178.4,117.6\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"290.0\" y2=\"90.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"140.0\" y2=\"60.0\"/><circle class=\"vlak\" cx=\"290.0\" cy=\"90.0\" r=\"6\"/><text x=\"300.0\" y=\"80.0\" text-anchor=\"start\">3 + 2i</text><circle class=\"vlak\" cx=\"140.0\" cy=\"60.0\" r=\"6\"/><text x=\"130.0\" y=\"50.0\" text-anchor=\"end\">−2 + 3i</text>", "alt": "3 + 2i draait een kwartslag naar −2 + 3i"}, "lab": ["../wiskunde/imaginaire-getallen.html?tab=oefen", "Oefen dit in: Imaginaire getallen"]},
  {"ld": "eenplusi", "titel": "Keer 1 + i", "stap": true, "punten": ["1 + i ligt 45° boven de reële as, op afstand √2 ≈ 1,41.", "Keer (1 + i): elk punt draait <b>45°</b> en komt <b>1,41 keer</b> zo ver.", "(1 + i)(1 + i) = 1 + 2i + i² = <b>2i</b>: 90° en × 2."], "figuur": {"viewBox": "0 0 400 300", "svg": "<line class=\"lijn\" x1=\"10\" y1=\"150\" x2=\"390\" y2=\"150\"/><line class=\"lijn\" x1=\"200\" y1=\"8\" x2=\"200\" y2=\"292\"/><text class=\"klein\" x=\"388\" y=\"142\" text-anchor=\"end\">reëel</text><text class=\"klein\" x=\"208\" y=\"22\">imaginair</text><polyline class=\"dik\" points=\"240.0,150.0 240.0,149.0 239.9,147.9 239.9,146.9 239.8,145.8 239.7,144.8 239.5,143.7 239.3,142.7 239.1,141.7 238.9,140.7 238.6,139.6 238.4,138.6 238.0,137.6 237.7,136.6 237.3,135.7 237.0,134.7 236.5,133.7 236.1,132.8 235.6,131.8 235.2,130.9 234.6,130.0 234.1,129.1 233.5,128.2 233.0,127.3 232.4,126.5 231.7,125.6 231.1,124.8 230.4,124.0 229.7,123.2 229.0,122.5 228.3,121.7\"/><polyline class=\"dik\" points=\"242.4,107.6 241.3,106.5 240.1,105.4 239.0,104.4 237.8,103.4 236.5,102.4 235.3,101.5 234.0,100.6 232.7,99.7 231.3,98.8 230.0,98.0 228.6,97.3 227.2,96.5 225.8,95.8 224.4,95.2 223.0,94.6 221.5,94.0 220.0,93.4 218.5,92.9 217.0,92.5 215.5,92.0 214.0,91.7 212.5,91.3 210.9,91.0 209.4,90.7 207.8,90.5 206.3,90.3 204.7,90.2 203.1,90.1 201.6,90.0 200.0,90.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"250.0\" y2=\"100.0\"/><line class=\"dik\" x1=\"200\" y1=\"150\" x2=\"200.0\" y2=\"50.0\"/><circle class=\"vlak\" cx=\"250.0\" cy=\"150.0\" r=\"6\"/><text x=\"260.0\" y=\"140.0\" text-anchor=\"start\">1</text><circle class=\"vlak\" cx=\"250.0\" cy=\"100.0\" r=\"6\"/><text x=\"260.0\" y=\"90.0\" text-anchor=\"start\">1 + i</text><circle class=\"vlak\" cx=\"200.0\" cy=\"50.0\" r=\"6\"/><text x=\"190.0\" y=\"40.0\" text-anchor=\"end\">2i</text>", "alt": "1 naar 1 + i naar 2i: steeds 45° en × 1,41"}, "lab": ["../wiskunde/imaginaire-getallen.html?tab=oefen", "Oefen dit in: Imaginaire getallen"]}
 ]
});
