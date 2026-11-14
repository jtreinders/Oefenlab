# Kwaliteitsaudit op de geïntegreerde Grammaticalab

De audit van PR #423 (fase 8, 18 bevindingen) meet een andere app dan die op `main` staat. Daarom is hij hier opnieuw gedaan
op de geïntegreerde code (main + eigennamen uit #478 + uitleg per niveau uit #420).

## Wat is gemeten

Chromium (Playwright), schermbreedtes 390, 768 en 1280 px, hoofdpagina en alle negen deellabs:

- Uitleg per niveau: 9 onderwerpen × 3 niveaus = 27 cellen. Per cel: 3 antwoordopties, twee voorbeelden open te klappen met
  markering, feedback na een keuze, geen horizontale scroll. Resultaat: 81 van 81 in orde, na de reparatie hieronder.
- Alle negen deellabs: niveau wisselen, antwoord geven, feedback, geen overflow, geen keuzelijst voor onderwerp.
- Niveau, geopende voorbeelden en antwoorden blijven na herladen staan.
- Kapotte of oude opgeslagen staat en een browser die opslaan weigert: geen crash; de voortgangstabel waarschuwt dan.
- Geen consolefouten, geen externe verzoeken.

**Gevonden en opgelost tijdens de audit:** bij het wisselen van onderwerp op de Uitleg-tab raakten niveau en antwoorden kwijt
(`S.uitleg` werd vervangen). Nu blijven ze behouden.

## Bevindingen van #423

| # | Bevinding | Status op de geïntegreerde app |
|---|---|---|
| F8-01 | Geen verbeterpoging na een fout | Opgelost op main: opnieuw proberen met stijgende hints |
| F8-02 | Hint helpt niet naar de volgende stap | Opgelost op main (hints in stappen) |
| F8-03 | Stap voor stap toont geen ontleding | Opgelost op main (stappenroute per onderwerp) |
| F8-04 | Niveauverdieping niet in oefenen | Opgelost: elk niveau heeft een eigen bank |
| F8-05 | Onderwerp/gezegde niet te onderscheiden | Vervallen: aparte onderwerpen (pv, wg, og, …) met eigen kleur en label |
| F8-06 | Uitleg heeft geen ingang naar oefenen | Opgelost: knop "Oefen … →" |
| F8-07 | Mobiele feedback buiten beeld | Geen overflow op 390 px gemeten; focusroute alleen met browser, niet met schermlezer getest |
| F8-08 | Opslagweigering stil | Opgelost: waarschuwing in de voortgangstabel |
| F8-09 | Ongeldige opgeslagen sessie | Opgelost: standaardwaarden, geen crash |
| F8-10 | Persoonsvorm als zinsdeel gelabeld | Vervallen (andere UI); pv is een eigen onderwerp |
| F8-11 | Hint verwijst naar niet bestaand vak | Vervallen (andere UI) |
| F8-12 | Controleantwoorden voorspelbaar | Opgelost voor de nieuwe controlevragen: goede optie staat niet altijd op dezelfde plek (test) |
| F8-13 | Contextarme zinnen | Vervallen: de oude oefenbank is niet overgenomen; de zinnen komen uit het corpus |
| F8-14 | Bank raakt uitgeput | Vervallen: bank van duizenden zinnen per niveau |
| F8-15 | Docentkeuze zonder dekking | Vervallen (functie hoort bij de oude engine) |
| F8-16 | Voorkennis onvoldoende opgebouwd | Deels: uitleg per niveau noemt voorbeelden en fouten; geen aparte voorkennistoets |
| F8-17 | Volumetest faalt op lexicon | Vervallen: de lexicon-engine is niet overgenomen |
| F8-18 | Uitlegbediening verliest toetsenbordfocus | Opgelost voor de nieuwe uitlegbediening: focus keert terug naar de gekozen niveau- of antwoordknop |

## Niet gemeten

Safari/iPhone, schermlezer, toetsenbord-volgorde in alle details en praktijkvalidatie met leerlingen. Dat blokkeert niets
(zie AGENTS.md), maar is nog niet gedaan.
