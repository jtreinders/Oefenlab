# rk.m.002 — open schatten, afzonderlijk voorstel

Status: ontwerp, NO-GO productie. Geen nieuwe centrale antwoordengine bouwen.
De bestaande keuzevragen zijn oefenmateriaal voor referenties/bandbreedtes;
zij bewijzen geen zelfstandige schatting. Niet aan de acht kandidaten toevoegen.

## Leerling en beoordeling

De leerling typt een eigen positief getal in een decimaal veld en kiest zelf een
passende eenheid. Een korte onderbouwing kan apart gevraagd worden: “Welke
bekende maat gebruik je? Hoe vaak past die ongeveer?” Geen antwoordopties met
getallen of een vooraf verklapte vermenigvuldigingsfactor. Toon waar relevant
een beeld met schaalreferentie; beoordeel nooit een echte onbekende kamer of
persoon op een verborgen zogenaamd exact getal.

Bewaar conceptueel drie aparte oordelen: getal binnen redelijke band, juiste
dimensie/eenheid, referentie/redenering. Geen semantische automatische score van
vrije tekst via trefwoorden. Vrije toelichting is eerst formatief of door docent
te beoordelen. Een plausibel getal alleen bewijst nog geen verantwoorde strategie.
Keuze van referentie mag als gestructureerde vervolgvraag, maar vervangt geen
zelfstandig getal. Noteer of die vervolgkeuze vóór of na de eerste schatting kwam.

Per taak publiceerbaar beoordelingsmodel vastleggen: bedoelde grootheid,
toegestane eenheden, onafhankelijke herkomst van onder- en bovengrens, inclusieve
of exclusieve grenzen, maximaal zinvolle precisie, en voorbeelden van redeneringen.
Toleranties volgen de situatie en referentievariatie; nooit overal ±10%.
Eerst eenheid normaliseren, daarna exact vergelijken met de taakgrenzen. Een
numeriek passend getal met verkeerde dimensie blijft fout. Een equivalent zoals
200 cm en 2 m krijgt hetzelfde getaloordeel. Geen ongevraagde afronding. Extra decimalen verhogen het bewijs niet; een passend
getal niet alleen vanwege die notatie afkeuren.

## Voorbeelden voor review, nog geen gevalideerde normen

| Situatie | Mogelijke eigen schatting | Voorgestelde band | Verantwoording en grens |
|---|---|---|---|
| Deur op een foto met zichtbare volwassene van circa 1,8 m | 2 m of 200 cm | 1,8–2,3 m, beide grenzen inclusief | Deur iets hoger dan persoon; beeld en perspectief vooraf controleren. Zonder bruikbare referentie geen machinebeoordeling. |
| Halfvolle fles met volume 1 l; schat alleen massa water | 500 g of 0,5 kg | 0,4–0,6 kg inclusief | 1 l water ongeveer 1 kg; verpakking uitgesloten. Geen dichtheidsleerdoel als extra credit. |
| Kan op afbeelding naast een gevuld glas van circa 250 ml; ongeveer vier glazen | 1 l of 1000 ml | 0,8–1,2 l inclusief | Eigen referentieaantal benoemen; niet vooraf “vermenigvuldig met vier” geven. |
| Gang: leerling kiest zelf staplengte; 12 waargenomen stappen | 9 m | 8,4–9,6 m bij vastgelegd stapmodel 0,7–0,8 m | Alleen deze modelband automatisch; afwijkende goed onderbouwde staplengte vraagt docentreview, geen automatische foutclaim. |

Deze grenzen zijn taakvoorstellen, geen universele antropometrische waarheid.
Andere redelijke antwoorden met onderbouwing moeten in een reviewcategorie
kunnen vallen. De echte context moet een voldoende stabiele band toelaten;
anders is de taak uitsluitend formatief en levert hij geen G2-credit.

## Vijf voorlopige tiers

1. Eén zichtbaar bekend object, zelf maatgetal en eenheid kiezen.
2. Een andere passende referentie kiezen en grootteorde controleren.
3. Delen van een referentie, bijvoorbeeld halfvol; maatgetal zelf produceren.
4. Meerdere referenties of een noodzakelijke eenheidsomzetting combineren.
5. Onder- en bovengrens van een onzekere referentie combineren en kort toelichten.

Tier is niet simpelweg een grotere afwijkingsmarge of meer decimalen. Ontwerp
per tier meerdere werkelijk verschillende situaties, niet alleen objectnamen.

## Acceptatiecriteria vóór een afzonderlijke implementatieopdracht

- Docentreview van minimaal zes situaties per tier, verspreid over lengte,
  massa en inhoud; per taak redelijke grenzen en alternatieve strategieën vastgelegd.
- Getal én eigen eenheid nodig; verkeerde dimensie nooit goed. Komma/punt,
  equivalente eenheden, grenswaarden, lege invoer, nul, negatief, factor 10/1000,
  overprecisie en antwoorden net buiten de band als aparte testgevallen.
- Grenzen onafhankelijk nagerekend; referentiedata herleidbaar en realistisch.
  Leerlingproef toetst of eigen referenties niet onterecht worden afgekeurd.
- Hints geven eerst een strategie, dan een referentie, dan een voorbeeld;
  de oorspronkelijke schatting blijft bewaard. Hulp of verbeterpoging telt niet
  als zelfstandig eerste antwoord; geen retrospectieve bewijsverhoging.
- Feedback noemt afzonderlijk grootheid/eenheid, redelijkheid en onderbouwing.
  “Net buiten de band” is geen bewijs van algemeen onvermogen.
- Vooraf beslissen of alleen getal/eenheid of ook onderbouwing bewijs is.
  Geen G2 op vrije tekst zolang betrouwbare beoordeling ontbreekt. Bij menselijke
  beoordeling eerst privacy-/opslagcontract ontwerpen binnen de bestaande lokale app.
- Toekomstige adapter moet de bestaande resultaatvorm 1.0, G1/G2/G3 en oude
  sessies behouden. Ontwerpversie 0.1.0 nooit als productiesessie opslaan.

Dit voorstel autoriseert geen wijziging van check.mjs, resultaatschema,
beheersingsgrenzen, spelbeloningen of opslag. Eerst dit antwoordcontract en de
voorbeeldset accepteren; daarna een eigen opdracht en PR.
