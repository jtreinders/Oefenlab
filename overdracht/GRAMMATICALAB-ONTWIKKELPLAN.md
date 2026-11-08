# Grammaticlab Nederlands — implementatieplan

Status: werkende eerste proefversie; zie implementatieverslag ontwikkelfase 1 onderaan. De oorspronkelijke specificatie hieronder blijft als uitgangspunt bewaard.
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

---

## Implementatie ontwikkelfase 1 — 8 november 2026

**Actuele status:** een functionerende eerste applicatie is toegevoegd op dezelfde
branch en concept-PR #420. De status bovenaan beschreef de oorspronkelijke
ontwerpfase. Niet gemergd of gepubliceerd. Browserweergave en vakinhoudelijke
beoordeling door een docent blijven expliciete vervolgstappen.

### Openen

```sh
python3 -m http.server 8000 --directory site
```

Open `http://localhost:8000/nederlands/grammaticalab/`. Er is geen bouwstap.
Gebruik HTTP, niet `file://`, vanwege de modulebeveiliging van browsers.
`?tab=oefen`, `?tab=vrij` en `?tab=uitleg` zijn expliciete ingangen. Anders gaat
hervatten vóór de standaardstart Vrij proberen. Knopvolgorde blijft
Oefenen · Vrij proberen · Uitleg.

### Bestanden en architectuur

| Bestand | Verantwoordelijkheid |
| --- | --- |
| `site/nederlands/grammaticalab/index.html` | Labkop, tabs, panelen, docentblok, lokale scripts en gedeelde stijl |
| `grammaticalab.css` in dezelfde map | Klikbare zinnen, twee selectievakken, responsieve opdrachtkaart |
| `engine.mjs` | Gesloten lexicon, 24 bouwplannen, reproduceerbare generatie, antwoordsets en exacte tokencontrole |
| `theory.mjs` | Negen uitlegteksten, herkenningsstrategieën, minimaal drie voorbeelden per onderwerp, valkuilen en beperkingen |
| `session.mjs` | Drie hulpstanden en fouttolerante lokale opslag |
| `app.mjs` | Instellingen, selectie, begeleide tussenstappen, feedback, resultaten, tabwisseling en hervatten |
| `bronnen/grammaticalab/tests/model.test.mjs` | Snelle tests zonder packages of browser |
| `bronnen/grammaticalab/tests/bediening-dom.mjs` | Optionele snelle DOM-simulatie met een uitsluitend lokale ontwikkeldependency |
| `bronnen/grammaticalab/README.md` | Test- en startcommando's, openstaande browsercontroles |
| `site/img/grammaticalab.jpg` | Tegel van 480 × 240 met de kenmerkende tokeninteractie, getekend met lokaal Atkinson-lettertype |

Nederlands/Grammatica en één tegel staan in `site/onderdelen.js`. De huidige
homepage leest dit dynamisch; geen wijziging van `site/index.html` nodig.
Noodzakelijke vakregistratie is beperkt tot één CSS-regel in
`site/gedeeld/oefenlab.css` (kleur #9a3412) en één naam in `site/terug.js`.
Bestaande labs zijn niet aangepast. De tegel is een getekende weergave van de
zininteractie, geen browserscreenshot. Er zijn geen workflows gewijzigd.

### Generator en grammaticale begrenzing

Geen parser van willekeurige invoer en geen verzameling vaste complete zinnen.
Een zinsbouwplan kiest alleen uit compatibele lexicale kaders. Mensen verrichten
handelingen met passende lees-/maakproducten: boek, schrift, brief, tekening,
kaart, foto, verslag en verhaal. Overgankelijke werkwoorden: bekijken, maken,
bewaren en zoeken. Ontvangerconstructies: geven, tonen en sturen. Lachen is
expliciet onovergankelijk. Vervoegingen en voltooid deelwoorden zijn vastgelegd,
geen onbetrouwbare automatische stamafleiding.

Er zijn **24 geconfigureerde bouwplannen**, acht per niveau. Dat zijn acht
basiskaders met gecontroleerde combinaties van tijd, woordgroep, volgorde,
hulpwerkwoord en deelzin; geen claim van 24 volledig onafhankelijke taalregels.

| Basis | 1F | 2F | 3F |
| --- | --- | --- | --- |
| Overgankelijk | p1: tegenwoordige tijd | p9: perfectum met inversie | p17: perfectum met inversie en bijzin achteraan |
| Tijd/volgorde | p2: verleden tijd | p10: perfectum, gewone volgorde | p18: bijzin voorop en inversie |
| Eigenschappen | p3: bijvoeglijke naamwoorden | p11: attributen, perfectum en inversie | p19: attributen, modaal werkwoord en bijzin |
| Meervoud | p4: meervoudige persoonsvorm | p12: meervoudig hulpwerkwoord | p20: meervoudige hoofdzin na een bijzin |
| Persoonlijk voornaamwoord | p5: hij als onderwerp | p13: persoonlijk onderwerp, perfectum en inversie | p21: persoonlijk onderwerp met bijzin |
| Bezittelijk voornaamwoord | p6: mijn bij een zelfstandig naamwoord | p14: bezit met attribuut en perfectum | p22: modaal gezegde na een bijzin |
| Ontvanger | p7: onderwerp–PV–MV–LV | p15: perfectum en inversie met MV en LV | p23: inversie, MV, LV en bijzin |
| Geen object | p8: lachen zonder LV/MV | p16: hebben gelachen met bijwoord | p24: hoofdzin zonder object na een bijzin |

3F-bijzinnen zijn temporele nadat-zinnen: de bel heeft geklonken, de les is
begonnen, de docent heeft gesproken of de klas heeft gezongen. Dit biedt
hulpwerkwoorden hebben én zijn zonder een naamwoordelijk gezegde te introduceren.
Alleen de hoofdzin is ontleeddoel; de vraag vermeldt dit. Woordsoorten worden in
de hele samengestelde zin geselecteerd. Ook de bijzin heeft onafhankelijke
annotaties en is via `answer(zin, onderwerp, 'bijzin')` te controleren.

Ieder token heeft een stabiel uniek ID binnen de zin, tekst, woordsoort, zo nodig
subtype, deelzin-ID en rol. Leestekens zijn afzonderlijke tokens. De zinstekst
bewaart correcte spaties en interpunctie. Iedere deelzin bewaart afzonderlijke
ID-arrays voor onderwerp, persoonsvorm, werkwoordelijk gezegde, LV en MV, plus
alle eigen tokens. `answers` bevat antwoordsets voor alle negen onderwerpen.
Bij onderwerp en gezegde zijn er twee afzonderlijke antwoordsets. Sets zijn
exact; ontbrekende en extra ID's worden apart teruggegeven. Woordvolgorde van
de selectie speelt geen rol. Niet-aaneengesloten gezegdes worden ondersteund.

Ambiguïteit wordt voorkomen door het gesloten vocabulaire en de uitgesloten
constructies, niet door achteraf een algemene Nederlandse parser te simuleren.
Er worden nu geen alternatieve correcte analyses gegenereerd. Bij uitbreiding
moet een mogelijk dubbelzinnige constructie buiten de selectie blijven totdat
inhoudelijk gecontroleerde analyses en onafhankelijke fixtures zijn toegevoegd.

`series()` filtert op onderwerpgeschiktheid en weigert tekstherhaling binnen de
reeks. 1F-LV/MV bevat altijd een aanwezig antwoord; vanaf 2F oefen je ook
gecontroleerde afwezigheid (lege selectie). BN/VN-opgaven bevatten altijd een
voorbeeld van de gevraagde woordsoort. De generator breekt met een fout af als
een gevraagd aantal unieke geschikte zinnen niet beschikbaar is; de interface
biedt maximaal 30 opgaven, ruim binnen de geteste capaciteit.

### Didactiek en bediening

Alle negen onderwerpen werken in alle drie de werkvormen en op alle drie de
praktische niveaus, binnen de hierboven genoemde grammaticale grenzen.

Vrij proberen: 5/10/15/20/30 opgaven, één zin per opgave, aan-/uitklikbare tokens,
Controleer, Hint, Volgende, teller en inhoudelijke feedback. Geen beheersingslabel.
Onderwerp/gezegde heeft twee afzonderlijke selectievakken. Correcte woorden
krijgen na controle een stippelrand én vinkje; selectie is een aparte vormgeving.
Native knoppen bieden toetsenbordselectie; tabnavigatie ondersteunt pijlen,
Home en End. Knoppen zijn minstens 44 pixels; tokens minstens 44 × 48 pixels.
De zin vervangt de grote illustratie uit het sjabloon, met strategie links en
zin rechts; op smalle schermen staan beide onder elkaar.

Oefenen: tien opgaven, tussenstappen met eigen selecties en eigen controle.
Bij LV: PV → onderwerp → WG → LV. Bij MV komt LV vóór MV. Woordsoorten hebben
passende herkenningsstappen, bijvoorbeeld eerst zelfstandige naamwoorden bij
lidwoorden of bijvoeglijke naamwoorden. Onderwerp/gezegde eindigt met twee
selecties. Volledige begeleiding toont strategie en tussenstappen. Beperkte
begeleiding houdt een PV-stap waar passend; zelfstandig vraagt alleen het doel.
Na twee schone opgaven neemt de hulp af; daarna zijn drie nodig. Een fout of
opgevraagde hint geeft opnieuw meer hulp bij de volgende opgave. Acht van tien
volledig foutloze opgaven zonder opgevraagde hint betekent onderdeel gehaald in
deze ronde. Dit wordt per onderwerp/niveau lokaal onthouden. Tussenstapfouten
tellen mee, ook als het eindantwoord goed is. Het scherm noemt dit een
ronde-indicatie, geen officiële referentieniveaudiagnose.

Uitleg: definitie, herkenning, stappenplan, drie voorbeelden, fouten en
uitzonderingen voor ieder onderwerp; daarnaast een stapnavigator en een
interactief voorbeeld met aan-/uitzetbare markering en antwoordlabels.
Woordsoorten en zinsdelen worden expliciet onderscheiden. Geen autoplay:
deze tekstvoorbeelden werken volledig op eigen tempo.

Toestand: instellingen per werkvorm, antwoorden, stap, hint, feedback,
ronderesultaten, hulpstand, tab en uitlegselectie staan samen onder
`grammaticalab-sessie-v1` in localStorage. Tabwisseling reset niets. Stoppen
bewaart een hervatbare reeks; een nieuwe reeks vervangt de lopende reeks in die
werkvorm, met zichtbare toelichting. Een geblokkeerde opslag valt terug op
geheugen; dan blijft tabwisseling werken, maar herladen kan niet hervatten.
Een wis-knop onder Voor de docent verwijdert uitsluitend de labtoestand door
vervanging met de beginstaat. Er worden geen gegevens verstuurd.

### Testresultaten

- `node --test bronnen/grammaticalab/tests/model.test.mjs`: **26 tests geslaagd**,
  circa 0,3 seconde. 1.002 gevallen per onderwerp (334 per niveau), in totaal
  **9.018 onderwerpgevallen**, plus aparte controles.
- Elf handmatig vastgelegde voorbeeldanalyses: woordsoorten, PV, onderwerp, WG,
  LV, MV, inversie, meervoud, verleden tijd, bezit, afwezige objecten, twee
  selecties, hoofdzin/bijzin en gescheiden gezegdes. Dit bewijs staat los van
  het vergelijken van gegenereerde antwoorden met eigen annotaties.
- Daarnaast 3.000 gevallen met een afzonderlijk vastgelegde vervoegingstabel:
  alle 24 patronen en acht lexicale hoofdwerkwoorden worden geraakt;
  enkelvoud/meervoud en werkwoordsvormen worden apart gecontroleerd.
- Vaste seed, unieke reeksen van 30 voor alle 27 combinaties, ontbrekende/extra
  tokens, verkeerde deelzin, adaptatie en falende opslag geslaagd.
- Optionele DOM-simulatie zonder browser: **geslaagd** voor alle 27 combinaties,
  volledige ronde, tussenstapfouten, twee vakken, tabbehoud, stoppen/hervatten,
  herladen en opslagweigering. LinkeDOM is uitsluitend buiten de repository
  geïnstalleerd voor deze ontwikkeltest; geen applicatieafhankelijkheid.
- `python3 tools/controleer.py`: **Alles in orde**.
- Geen Playwright, Chromium, Safari of andere browsercontrole uitgevoerd,
  conform AGENTS.md en de opdracht. Dus geen claim dat mobiele layout,
  browserfocus, schermlezers en console daadwerkelijk zijn bekeken.

### Grenzen en volgende stap naar stabiele bèta

Hoogste prioriteit: vakinhoudelijke docentbeoordeling van gegenereerde zinnen en
uitleg, gevolgd door toegestane browser-/toegankelijkheidscontroles op iPhone,
tablet, laptop en digibord. Checklist staat bij de tests. De nachtpublicatie
staat volgens de actuele workflow uit; er is geen automatische browsercontrole
voor dit nieuwe lab toegevoegd of verondersteld.

Nog niet betrouwbaar gegenereerd en dus uitgesloten: naamwoordelijke gezegdes,
lijdende vorm, scheidbare werkwoorden, wederkerende werkwoorden, werkwoordelijke
uitdrukkingen, gebiedende wijs, nevenschikking, betrekkelijke/ingebedde bijzinnen,
meerdere bijzinnen, voorzetselvoorwerpen, voor-groepen als begunstigde,
naamwoordgroepen met eigen bijzinnen, zelfstandig gebruikte bijvoeglijke
naamwoorden en grensgevallen tussen bijwoord en bijvoeglijk naamwoord.
Voornaamwoorden zijn in de generator beperkt tot persoonlijk hij en bezittelijk
mijn; de uitleg noemt ook andere soorten. Geen vrije eigen-zininvoer.

Variatie is eindig en het lexicon bewust klein; vooral persoonlijke en
bezittelijke voornaamwoorden en de vier nadat-bijzinnen mogen na inhoudelijke
review uitgebreid worden. Voeg nieuwe onderwerpen toe aan `topics`, `theory`
en de antwoordfunctie; UI-keuzelijsten volgen automatisch. Voeg nieuwe
constructies alleen toe met passend valentieframe, getals-/tijdvormen,
deelzinannotaties en vooraf geschreven onafhankelijke goudvoorbeelden.

De DOM-simulatie vervangt geen browsercontrole. De eerste versie is daarom
**proefversie**, geen stabiele bèta en geen volledige Nederlandse ontleedmachine.
