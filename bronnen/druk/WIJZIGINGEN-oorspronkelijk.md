# Druk — aanvulling krachtenapps

## Plaatsen door Claude
Plaats `natuurkunde/druk.html` op de bestaande site. De pagina gebruikt de bestaande `gedeeld/oefenlab.css` en `terug.js`. Deze gedeelde bestanden worden niet aangepast. De HTML bevat de eigen CSS, JavaScript, opdrachten en SVG-tekeningen; er zijn geen externe pakketten, afbeeldingen of netwerkverzoeken nodig.

Voeg desgewenst in het bestaande overzicht een kaart toe met titel **Druk**, beschrijving **Onderzoek kracht en contactoppervlakte. Oefen druk berekenen en eenheden omrekenen.**, vak **Natuurkunde**, hoofdstuk **H14.4**, link **natuurkunde/druk.html**. Pas het overzicht aan volgens de bestaande kaartstructuur. Overzichten zijn niet in deze levering gewijzigd. De pagina verwijst terug naar de bestaande hefbomen- en krachtentekenapp.

## Inhoud en dekking
Bron: aangeleverd Nova Nask 1, 4 vmbo-GT, leerdoelen H14.4, boekpagina 109 (PDF-pagina 111), samenvatting boekpagina 130.

| Leerdoel | Invulling |
|---|---|
| 14.4.1 Kracht, oppervlakte en vervorming | Twee proeven vergelijken; kracht en oppervlakte onafhankelijk wijzigen; grotere kracht, groter oppervlak en beide verdubbelen. |
| 14.4.2 Druk en eenheden | Kracht per oppervlakte-eenheid; N/cm² en Pa = N/m². |
| 14.4.3 Rekenen | p = F/A, F = p·A, A = F/p; ook massa naar kracht en totale oppervlakte van twee voeten. |
| 14.4.4 Omrekenen | N/cm² ↔ Pa met factor 10.000; cm² ↔ m². |
| 14.4.5 Toepassingen | Sneeuwschoenen, fundering, mes, punt en extra banden. |

## Functionaliteit
- Dezelfde tabindeling: **Oefenen**, **Vrij proberen**, **Uitleg**.
- Vier onderwerpen, elk vier automatisch afspeelbare tekststappen met aanduiding in de tekening, pauze, volgende stap en opnieuw. Dit is visuele uitleg; geen ingesproken audio.
- 22 vaste oefenvarianten met hint, uitwerking, invoercontrole en feedback. Na een ronde komen opdrachten terug. In oefenmodus toont de illustratie geen antwoorden; de opdrachttekst bevat de gegevens.
- Zelfstandig goed telt alleen zonder hint, uitwerking of eerdere fout. Tellers tellen geslaagde pogingen, geen unieke leerdoelen. Het wijzigen van hulpniveau geldt voor een nieuwe zelfstandige poging pas bij Volgende. Voortgang gebruikt uitsluitend localStorage `druk_progress`; blokkering daarvan wordt opgevangen.
- Vrij vergelijken: verschillende krachten of dezelfde kracht; oppervlak in cm²/m²; optioneel massa met g = 10 N/kg. Eenhedenwissels behouden de fysieke waarde. Massa-invoer is niet beschikbaar bij mes en punt.
- Vijf contexten met beginwaarden; contextwisseling zet de vergelijking terug naar het betreffende voorbeeld.
- Schematische animatie van indrukken met pauze en beginstand, en een tabel met maximaal vijf vergelijkingen gedurende de sessie.
- Gewijzigde invoer moet eerst met **Pas proef toe** worden bevestigd. Animatie en bewaren zijn tot die tijd geblokkeerd.
- Toetsenbordbediening, zichtbare focus, statusfeedback, tabpijltjestoetsen en ondersteuning voor minder beweging. Op smalle schermen schuift de tekening horizontaal zodat labels leesbaar blijven.

## Natuurkundige afspraken
De druk is gemiddelde contactdruk. Massa wordt alleen omgerekend voor een voorwerp in rust op een horizontale ondergrond zonder andere verticale krachten. Gebruik de totale contactoppervlakte. De schematische indrukdiepte is geen materiaalmodel of voorspelling: werkelijke vervorming hangt ook af van materiaal en omstandigheden. De pagina vermeldt deze beperking. De geometrie is geen schaaltekening.

## Controle en resterende integratietest
Zes geautomatiseerde testgroepen geslaagd: referentieberekeningen en invoer, alle 22 opdrachten, scoring bij hulp/fouten, vrije invoer en eenheden/massa, animatie/pauze en verminderde beweging, contexten/tabel/toetsenbord. JavaScript-syntaxis gecontroleerd. SVG-tekeningen als afbeeldingen geïnspecteerd.

Er is geen volledige browsercontrole uitgevoerd. Controleer na plaatsing de bestaande gedeelde stijlen, terugknop, interne links en tab-/toetsenbordbediening bij 390, 1280 en 1920 pixels. De diagrammen zijn gecontroleerd, maar dit vervangt geen controle van de volledige pagina op de site.

## Bestanden
- `natuurkunde/druk.html` — nieuwe pagina.
- `WIJZIGINGEN.md` — deze overdracht (in de zip).

Geen andere apps of sitebestanden gewijzigd. Verkeerslab blijft geparkeerd.
