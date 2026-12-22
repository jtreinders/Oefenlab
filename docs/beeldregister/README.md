# Beeldregister Oefenlab

**Eén register, twee verschillende functies.** De bestaande [afbeeldingenbank](../../site/img/catalogus/LEESMIJ.md) en mediabank blijven de gecontroleerde, herbruikbare selectie. Het beeldregister is een ontwikkelaarsinventaris van alle versiebeheerde beeld- en mediabestanden onder `site/` (ook bestanden in afzonderlijke labs, tegels, examenfiguren en 3D-modellen). Het geeft nooit toestemming om een bestand aan leerlingen te tonen. Geen beelden verplaatsen of kopiëren om een register te vullen.

## Gebruik

Vanaf de root van een volledige checkout:

```sh
python3 controles/afbeeldingen/beeldregister.py
python3 controles/afbeeldingen/beeldregister.py --check
python3 -m unittest discover -s controles/afbeeldingen -p test_beeldregister.py
```

Standaardbestand: `work/afbeeldingen/beeldregister.json`; alternatief pad via `--uit`. De uitvoer is stabiel voor dezelfde checkout (geen tijdstempel). Bewaar de export lokaal, niet in Git en nooit in `site/`: het is een afgeleid bestand, geen tweede catalogus. `--check` vergelijkt een eerdere export met de huidige checkout; na wijziging opnieuw genereren. De afzonderlijke oudere `inventariseer.py` blijft de extra controle voor ingebouwde base64-beelden en versiebeheerde bronbestanden buiten de site.

## Wat je ziet

- Pad (bestaande identiteit binnen repository), bestandsgrootte, type via extensie en SHA256 van de actuele bytes. Byte-identieke groepen zijn kandidaten voor hergebruik, nooit een opdracht tot verwijderen.
- Namespace: waaronder examen, gedeeld beeld, media en vak/map. Examenbeelden blijven als aparte collectie traceerbaar; de bank en de vraag/context-ID staan bij opgeloste `{img:...}`-koppelingen. Geen quiztekst of examenvragen gekopieerd.
- Letterlijke bronverwijzingen: exacte, opgeloste lokale paden en examenverwijzingen, geen bewijs dat een leerling het beeld daadwerkelijk in een bepaalde toestand ziet. Ambigue/met variabelen opgebouwde verwijzingen apart: een naamovereenkomst is niet genoeg. Dynamische SVG, canvas, data-URI en beeldselectie krijgen een signaal op bronbestandsniveau; niet ieder dynamisch getekend object heeft een eigen bestand.
- Afbeeldingen- en mediacatalogus: ID, status, grondslag, brongegevens, rechtenstatus en expliciet gedeclareerde koppelingen. Geen koppeling of status overschrijven. Rechten onbekend betekent niet automatisch dat gebruik onrechtmatig is, maar het is geen vrijgave voor nieuw hergebruik.
- Niet-gecontroleerde bestanden beginnen bij `niet_beoordeeld`; handmatige beoordelingen worden alleen gekoppeld aan exact dezelfde SHA256.
- Samenvatting per namespace; mogelijke ontbrekende catalogusbestanden en onopgeloste statische verwijzingen. Geen bewezen 404-lijst: controleer browser en dynamische toestanden voor publicatie.

Het bestaande register `controles/afbeeldingen/inventaris.json` blijft de historische broninventaris van de centrale bank. De normale selectiecode en de statische audit voor afgekeurde beelden blijven onveranderd.

## Handmatige metadata

`controles/afbeeldingen/register-notities.json` is alleen bedoeld voor aanvullende bronrechten en inhoudelijke beoordelingen van concrete bestanden buiten de bank, of controle-aantekeningen. Sleutel is de SHA256 van de bestaande bytes. Voorbeeldstructuur (fictieve waarden, niet overnemen als bewijs):

```json
{
  "<64 tekens van SHA256>": {
    "beoordeling": "herzien",
    "datum": "JJJJ-MM-DD",
    "onderwerp": "bekerglas",
    "herkomst": "eigen_foto | cc | eigen_illustratie | ai | onbekend",
    "bron_url": null,
    "auteur": null,
    "licentie": null,
    "licentiestatus": "niet_vastgelegd",
    "credit": null,
    "bewijs": "issue of PR + oorspronkelijke bron en toestemming/licentie",
    "didactische_beperking": "geschikt voor herkenning; niet voor aflezen"
  }
}
```

De notities zijn geen goedkeuring voor selectie uit de afbeeldingenbank. Bij vervanging verandert de hash, zodat een oude beoordeling niet ongemerkt overgaat naar nieuw beeld. Een oude notitie blijft historisch terugvindbaar maar wordt vermeld als zonder actuele hash. Dupliceer geen catalogusmetadata in notities. Vul ontbrekende gegevens niet op basis van bestandsnaam of uiterlijk in. Voor externe bronnen: controleer oorspronkelijke pagina, maker, licentie, bewerking en naamsvermelding; bewaar het bewijs en eventuele beperkingen.

## Werkafspraken voor Claude, Codex en dot

1. Zoek voor een nieuw beeld eerst in het register en de afbeeldingenbank. Controleer doel, schaal, wetenschappelijke juistheid, leesbaarheid op mobiel en bestaand gebruik. Vergelijk SHA256 voor duplicaten.
2. Zoek passende eigen of vrij herbruikbare bronnen en documenteer maker, bron-URL, licentie en credit. Kies een echte foto als interactie niet nodig is; SVG/canvas als meten of manipuleren essentieel is.
3. Bewaar een lab-specifiek bestand op zijn bestaande plek. Alleen beelden die aantoonbaar breder herbruikbaar zijn voegen we (na review) aan de centrale selectie toe volgens de bankprocedure. Onbekende rechten of afgekeurde beelden nooit opwaarderen door inventarisatie.
4. Registreer een concrete verbeterbevinding in het bestaande GitHub-issue of één samenhangend labissue; voeg pad, hash, bron/credit, gewenste verbetering en testcriteria toe. GitHub Issues blijft het enige werkregister.
5. Bij beeld-PR: genereer deze inventaris en vergelijk de betrokken bestanden; voer bestaande beeldbankcontrole en toepasselijke regressietest uit, bekijk gewijzigde schermen. Geen globale browserloop forceren voor elke afbeelding. Na merge live controleren, inclusief dynamische beeldstatus.
6. Regie: periodiek (bijvoorbeeld maandelijks) vernieuwde lokale export, vergelijk onbekende rechten, onbeoordeelde bruikbare beelden, duplicaten, onzekere paden en open issues. Eerst handmatig verifiëren, daarna gericht herstel per lab. Voeg geen automatisch gegenereerd reusachtig inventarisbestand aan Git toe.

De bron en rechten kunnen ook naast een lab al gedocumenteerd zijn. Het register importeert de twee gedeelde catalogi en losse hash-notities; andere bronvermeldingen zijn nog niet automatisch geïnterpreteerd. Publicatiebestanden die los van Git via hosting zijn toegevoegd vallen buiten de scan. Een controle van de daadwerkelijke live site blijft afzonderlijk nodig.
