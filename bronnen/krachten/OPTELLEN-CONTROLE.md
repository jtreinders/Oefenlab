# Controle fase 3 — Krachten optellen

Datum: 20 oktober 2026. Status: ter controle, niet gemerged.

## Model en afbakening

Nieuw zesde niveau in Krachten tekenen, naast de ongewijzigde vijf bestaande
niveaus. Twee gegeven krachten werken op hetzelfde knooppunt P, in hetzelfde
vlak. Alleen hun resultante wordt gevraagd; geen uitspraak over alle overige
krachten, beweging of evenwicht van een volledig voorwerp. Door het gezamenlijke
aangrijpingspunt is geen apart krachtenkoppel nodig.

Acht opgavevormen: dezelfde zin horizontaal/verticaal, tegengestelde zin
horizontaal/verticaal, gelijke tegengestelde krachten (0 N), loodrechte krachten,
schuine krachten met een scherpe of stompe openingshoek. Alle kwadranten komen
voor. De keuzelijst biedt afwisselend, op één lijn en schuin. Een vaste cyclus
wisselt vormen af; iedere opgave krijgt willekeurige nieuwe lengtes, schaal en
oriëntatie. Een toevallig identiek stel getallen wordt niet volledig uitgesloten.

Bij krachten op één lijn geldt optellen bij gelijke zin en verschil bij
tegengestelde zin. Intern controleert vectoroptelling ook deze uitkomst.
Bij schuine krachten geldt x = Σ F cos(hoek), y = Σ F sin(hoek),
Fres = √(x² + y²). De leerling gebruikt uitsluitend de parallellogrammethode:
twee eigen hulplijnen, diagonaal meten, schaal toepassen en resultante tekenen.
Componenten en goniometrie worden niet als leerlingopdracht aangeboden.
Bij 0 N kiest de leerling expliciet geen pijl en vult 0 N in; er wordt geen
willekeurige zin beoordeeld. Hints geven geen antwoord. Alleen de bestaande
uitwerking en demonstratie tonen de oplossing.

## Schalen en geometrie

Schalen: 2, 5, 10, 20 of 50 N per cm. Gegeven pijlen zijn 1–3 cm lang,
in stappen van 1 mm. Niet-nulresultanten zijn 0,8–5,5 cm lang. Alle gegeven
pijlen, hulplijnsnijpunten en resultanten passen binnen het tekenveld en zijn
met de bestaande geodriehoek te meten. Modelconversie: 32 SVG-eenheden per cm.
Bij de generatie worden alleen eindige combinaties uit een vooraf gecontroleerde
kandidatenlijst gekozen; er is geen onbeperkte afwijzingslus.

## Corrector en tolerantie

De toleranties van niveaus 1–5 zijn niet aangepast. Niveau 6 controleert:

- Aangrijpingspunt maximaal 6 SVG-eenheden van P.
- Resultanthoek maximaal 4° verschil, inclusief correcte zin.
- Resultantlengte maximaal 1 mm verschil.
- Getal bij collineaire krachten maximaal 0,01 N verschil, zodat exacte
  decimalen geen last hebben van binaire afronding.
- Getal bij schuine krachten maximaal schaal × 0,1 N verschil: dit komt
  overeen met 1 mm meetruimte. Afronden op 0,1 N blijft altijd mogelijk.
- Twee verschillende hulplijnen, ieder evenwijdig aan de andere gegeven
  kracht (maximaal 2,5°), maximaal 6 SVG-eenheden van de bronpuntwerklijn.
  Het getekende segment moet de betreffende pijlpunt binnen 8 SVG-eenheden
  en het verwachte snijpunt binnen 10 SVG-eenheden bereiken. Een korte,
  verschoven of tweemaal gebruikte lijn wordt afgekeurd. De tekenvolgorde
  en tekenzin van het segment zijn vrij.

Alle onderdelen moeten tegelijk goed zijn. De extra hoekcontrole voorkomt
dat een schuine, lange hulplijn alleen door een ruime eindpunttolerantie slaagt.
Geen automatische evenwijdige lijnen of magnetische oplossing tijdens oefenen.

## Bediening en regressies

Hulplijnen tekenen met slepen, twee tikken of toetsen (pijltjes, Shift voor
10 eenheden, Enter/spatie voor punt, Escape stoppen). Alleen de actieve
tekenlaag blokkeert standaard touchgebaren. Na tekenen gaat de focus naar de
tekenknop. Annuleren, vensterfocus verliezen, niveau/modus wisselen en opnieuw
beginnen ruimen de tekenlaag op. Bij het starten van een constructie wordt P
in beeld geplaatst, ook op een liggende telefoon. Nieuwe opgaven centreren
het werkgebied en parkeren de leerlingpijl bovenin het zichtbare deel.
De geodriehoek blijft in het horizontaal verschuifbare werkgebied beschikbaar.

Op aanvullend verzoek zijn de losse cirkel-/vierkanthandvatten en de
gestippelde pijlpuntcirkel verwijderd. De pijl wordt rechtstreeks bediend
via onzichtbare aanraakvlakken; toetsen en focusmarkering blijven.
Fijnregeling, geodriehoek, vergrootglas, score,
uitleg en vrije modus blijven behouden. De bootsimulatie en waterdichtheid
zijn inhoudelijk niet gewijzigd. Demonstraties gebruiken de bestaande gedeelde
animatieklok en pauzebediening. Geen einduitdaging toegevoegd.

## Reproduceerbare tests

Vanaf de repositoryroot, met Node en Python/Playwright plus Chromium:

```
node bronnen/krachten/tests/optellen-model.cjs
python bronnen/krachten/tests/optellen-browser.py
python bronnen/krachten/tests/generator.py
python bronnen/krachten/tests/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

De modeltest genereert 3.000 opgaven (1.000 per oefenvorm), controleert alle
acht vormen, vier kwadranten, vijf schalen, eindige waarden, onafhankelijke
vectorsommen, tekenveldgrenzen en correcte antwoorden. Daarnaast 27.000
foutcontroles: verkeerde kracht, punt, hoek, zin, lengte, nulkeuze en hulplijnen.
De browsertest gebruikt echte Chromium-invoer (muis en CDP-touch), toetsen,
annuleren, wissen, score, niveauwissels, alle acht demonstraties en dieplink.
Formaten: 1280×900, 768×1024, 1024×768, 390×844, 844×390.
De bestaande generatortest behoudt alle 1.000 opgaven en 3.800 goede/7.000
foute antwoorden; alleen de aanname van precies vijf knoppen is vervangen
door de controle dat de eerste vijf niveaus behouden zijn.

Touch is uitsluitend geëmuleerd. Geen fysieke iPad, tablet, telefoon of
Chromebook, geen afzonderlijke Safari-/Firefox- of schermlezerproef.
Het werkgebied blijft horizontaal verschuifbaar; de pagina zelf loopt niet over.
