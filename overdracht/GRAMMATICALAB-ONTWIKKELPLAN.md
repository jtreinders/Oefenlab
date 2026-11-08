# Grammaticlab Nederlands — implementatieplan

Status: ontwerp en technische specificatie, nog geen werkende applicatie.
Branch: `feat/nederlands-grammaticalab`.

## Doel
Een zelfstandig, offline werkend Grammaticlab voor de website Oefenlab. Drie werkvormen: Oefenen, Vrij proberen en Uitleg. De startwerkvorm is Vrij proberen. In alle drie staat een onderwerpkeuzelijst met dezelfde negen onderwerpen:
1. Werkwoordelijk gezegde
2. Zelfstandig naamwoord
3. Lidwoord
4. Bijvoeglijk naamwoord
5. Voornaamwoord
6. Onderwerp en gezegde
7. Persoonsvorm
8. Lijdend voorwerp
9. Meewerkend voorwerp

Woordsoorten en zinsdelen intern apart modelleren. Onderwerp en gezegde als gecombineerde oefenvorm met afzonderlijke antwoordannotaties.

## Gebruikersstromen
- Uitleg: kies onderwerp, lees definitie, correcte voorbeelden, herkenningsmethode, uitzonderingen en valkuilen. Interactieve voorbeeldzin met markering, maar geen antwoord prijsgeven in andere werkvormen.
- Vrij proberen: kies onderwerp, niveau 1F/2F/3F, aantal vragen (5/10/15/20/30). Genereer een reeks; klik woorden aan, meerdere selecties mogelijk, wijzig selectie, controleer, volgende. Toon voortgang en feedback, geen beheersingsscore. Behoud sessie bij tabwisseling.
- Oefenen: kies onderwerp en niveau, begeleide vragen met stapsgewijze oplossingsstrategie, hints, afnemende hulp, herstel na fout en een ronde-resultaat. Bewaar voortgang en pogingen bij tabwisseling. Stel de leerling niet bloot aan antwoorden vóór eigen poging.

## Generator en antwoordcontrole
Geen willekeurige woordcombinaties of onbeperkte online AI-aanroepen. Gebruik lokaal gecontroleerde lexicons, zinsbouwpatronen en grammaticale annotaties. Scheid generator van UI. Iedere gegenereerde zin bevat:
- unieke seed en zins-id;
- zichtbare tokens met stabiele token-id, spaties en leestekens;
- woordsoortannotaties per token (inclusief subtypen van voornaamwoorden);
- zinsdeelannotaties als tokenreeksen, inclusief hoofdzin/bijzin;
- expliciet correcte antwoordsets per onderwerp;
- niveau, zinsbouwpatroon en controleerbare moeilijkheidskenmerken.

Ondersteun woordselecties én meerwoordige, eventueel niet-aaneengesloten werkwoordelijke gezegdes. Controleer exacte sets van token-id's, niet tekstvergelijking. Bewaak meerdere geldige analyses; ambigue zinnen afwijzen of meerdere antwoorden expliciet accepteren. Vermijd samengestelde zinnen bij onderwerpen waarvoor de hoofdzin/bijzin nog niet expliciet is uitgewerkt.

Voorbeelden:
- 1F: 'De jongen koopt een fiets.'
- 2F: 'Gisteren heeft de jongen voor zijn zus een fiets gekocht.'
- 3F: 'Hoewel de winkel bijna gesloten was, heeft de jongen toch een fiets gekocht.'
Dit zijn illustraties van complexiteit, geen formele referentieniveau-certificering. Definieer per niveau eigen criteria; referentieniveaus 1F/2F/3F zijn geen officiële grammatica-schaal.

## Didactische kwaliteit
Persoonsvorm: tijdproef en getalsproef met uitleg van beperkingen.
Onderwerp: wie/wat + persoonsvorm, met waarschuwing voor uitzonderingen.
Werkwoordelijk gezegde: alle werkwoordelijke delen, ook gescheiden.
Lijdend voorwerp: wie/wat + onderwerp + werkwoordelijk gezegde; vermijd zinnen zonder LV in instapvragen.
Meewerkend voorwerp: aan/voor wie + onderwerp + werkwoordelijk gezegde + lijdend voorwerp, met aandacht voor voorzetselconstructies en betekenisverschillen.
Woordsoorten: benoem woorden in context; lidwoorden de/het/een, bijvoeglijke naamwoorden, zelfstandige naamwoorden en voornaamwoorden met typen. Zorg dat 'een' als lidwoord correct wordt geannoteerd.
Toon gerichte feedback per fouttype, niet alleen goed/fout.

## Repositoryintegratie
Lees vóór implementatie de actuele `AGENTS.md`, `LABSTIJL.md`, `overdracht/ONTWERPSTANDAARD.md`, `site/onderdelen.js`, `site/gedeeld/oefenlab.css`, `site/gedeeld/lab.css`, `site/terug.js`, `bronnen/lab-sjabloon/index.html` en de homepage-renderlogica. Zoek ook eventuele recentere Nederlands-implementaties en parallelle PR's. Geen bestaande code overschrijven.

Maak een zelfstandige map `site/nederlands/grammaticalab/` met `index.html`, CSS, modules voor data/generator/controle/leerstrategie en tests. Geen externe dependencies of API's; geen account of serveropslag. Integreer Nederlands als nieuw vak en een tegel in `site/onderdelen.js`, conform de werkelijke actuele datastructuur; pas alleen noodzakelijke homepage-onderdelen aan. Kies een herkenbare vakkleur passend bij het huidige palet. Geen wijzigingen aan andere labs. Geen onterechte koppeling naar 'Zo leer je dit' zonder bestaande werkende leerdoelen.

## Acceptatie
- Negen onderwerpen in alle drie de werkvormen, functionele keuzelijsten.
- Aantal opgaven in Vrij proberen instelbaar; elke opgave heeft een correct, vooraf geannoteerd antwoord.
- Klikbare tokens met meervoudige selectie en toetsenbordbediening; feedback en voortgang.
- Oefenen toont stapsgewijze strategie, hulp neemt af bij beheersing en neemt toe bij fouten.
- Voortgang en instellingen blijven behouden bij tabwisseling.
- Test per onderwerp 1F/2F/3F; seed-reproduceerbare generatie, flexibele zinsdelen, geen onbedoelde ambiguïteit, juiste antwoordcontrole.
- 390px en desktop; WCAG-focus, voldoende contrast, geen horizontale overflow.
- `python3 tools/controleer.py` en snelle unit-tests slagen. Browserproeven alleen na expliciete toestemming volgens AGENTS.md.
- Open een draft-PR; niet mergen of publiceren vóór controle van de daadwerkelijke applicatie.

## Werkvolgorde
1. Bestaande repository en labtemplate inspecteren; kleine technische architectuur vastleggen.
2. Generator, lexicon, grammatica-annotaties en unit-tests realiseren.
3. Werkende Vrij proberen-UI en antwoordcontrole.
4. Uitleg voor alle negen onderwerpen.
5. Begeleid Oefenen, hints en voortgang.
6. Catalogusintegratie, toegankelijkheid, regressiechecks en PR.

De generator is het grootste kwaliteitsrisico: liever minder aantoonbaar correcte zinsstructuren dan veel twijfelachtige zinnen.
