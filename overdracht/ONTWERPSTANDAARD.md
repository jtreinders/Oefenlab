# Ontwerpstandaard Oefenlab

> **Actualisatie 31 oktober 2026 — latere besluiten zijn leidend.** Voor bestaande labs geldt vanaf PR #316 standaard **Vrij proberen** als eerste werkvorm (behalve deeplinks, hervatten en expliciet beoordeelde uitzonderingen). De knopvolgorde is sinds 16 december 2026 **Vrij proberen · Uitleg · Oefenen** (besluit JT, sitebreed doorgevoerd); de eerdere voorkeur Uitleg → Oefenen → Vrij proberen hieronder is vervallen. Actiekleur = vakkleur, conform het besluit van 28 oktober; de werkvormkleuren hieronder zijn historische proefkleuren, geen huidige productienorm. Zie `LABSTIJL.md` en `AGENTS.md`. Elke oudere, hiermee strijdige passage in dit document is historisch.


Vastgelegd: 23 oktober 2026. Status: Afgesproken. Dit is de centrale bron voor ontwerpafspraken. Uitvoering en bewijs staan in [het werkregister](ONTWERP-WERKREGISTER.md); het [implementatieplan](HOMEPAGE-B-IMPLEMENTATIEPLAN.md) beschrijft fase 2. De [ontwikkelafspraken](ONTWIKKELAFSPRAKEN.md) blijven gelden voor scope en goedkeuring. Een afspraak betekent geen automatische aanpassing van bestaande apps.

## Algemene vormgeving

- Lichte achtergrond met subtiel ruitjespapier; geen donkere modus toevoegen.
- Bestaande vakkleuren behouden: Wiskunde #1d4fd8, Natuurkunde #c2410c, Scheikunde #6d28d9, Biologie #15803d, Aardrijkskunde #7a5a12 en Engels #be185d. Oefentoetsen en Presentaties behouden hun cataloguskleur #16233b. Rekenen heeft in de proef #0e7490; definitieve vastlegging hoort bij de catalogusmigratie.
- Bricolage Grotesque 600/800 voor grote koppen. Atkinson Hyperlegible voor gewone tekst, instructies, knoppen en feedback. Lettertypen lokaal via `site/gedeeld/lettertypen.css`; geen externe fontdiensten. Next is geen besloten vervanging.
- Behoud de bestaande applicatieafbeeldingen, met liggende 2:1-kaarten. Een laadfout mag de applicatielink niet onbereikbaar maken.
- Consistente kaarten, knoppen, witruimte en tekstgroottes: basis 17px, regelafstand 1,5, tekstblokken maximaal 68ch. Sluit aan bij bestaande gedeelde variabelen en componenten; voorkom een tweede concurrerend stijlsysteem.
- Responsive op digibord, laptop, tablet en telefoon, met bijzondere aandacht voor iPhone/Safari. Geen horizontale overloop in de homepage. Bedieningsdoelen minstens 44×44px, zichtbare focus, toetsenbordbediening, WCAG 2.2 AA als doel en respect voor verminderde beweging. Kleur nooit als enige betekenisdrager.

## Homepage

Homepage B is de gekozen ontwerprichting voor een professionele, herkenbare leeromgeving. Elk vak krijgt een duidelijke eigen ingang. Rekenen wordt een zelfstandig vak naast Wiskunde. Oefentoetsen en Presentaties blijven bereikbaar; geen lege vakken toevoegen.

Zoeken en filteren op vak, niveau en type horen bij de homepage. De huidige letterlijke niveaulabels in de proef zijn een tussenstap; een inhoudelijk gecontroleerde niveau-indeling is nog nodig. Behoud bestaande URL’s, varianten, functionaliteit, vaklinks, bronvermeldingen en terugnavigatie. Verplaats of hernoem geen applicatiebestanden.

De huidige homepage wordt in fase 1 niet vervangen. Een gemergede proefpagina is geen productiehomepage en geen bewijs van publicatie op de hosting.

## Individuele applicaties

Volg voor nieuwe of gewijzigde simulaties de [simulatiestandaard](../docs/SIMULATIESTANDAARD.md).

**Huidige uitvoeringsvolgorde:** eerst betrouwbare publicatie en regressiecontrole herstellen; vervolgens de negen ontbrekende bestaande ingangen naar *Zo leer je dit* en aangetoonde leerhulpfouten; daarna toestandbehoud voor NaSk Startlab Onderzoeken, Practicum en Meten; vervolgens het tijdelijke starttabscript van #316 per lab vervangen door initialisatie vóór de eerste render, met voorrang voor expliciete URL's en hervatten; pas daarna de knopvolgorde visueel/didactisch beoordelen en gefaseerd toepassen. Geen massale restyling. *Zo leer je dit* is leerstrategie, *Uitleg* vakinhoud en *Hulp* contextuele assistentie; het is geen verplicht vierde tabblad.


Standaardvolgorde (besluit JT 16-12-2026): **Vrij proberen → Uitleg → Oefenen**. De leerling mag vrij wisselen; de eerst geopende werkvorm mag per lab verschillen. Bewaar invoer en voortgang bij wisselen. Een waarschuwing voor verlies is geen vervanging voor dit bewaarvereiste.

- Uitleg: blauw; proefkleuren #2766ad / #eaf3ff.
- Oefenen: groen; proefkleuren #18744a / #e7f5ec.
- Vrij proberen: amber/oranje; proefkleuren #965516 / #fff1dc.
- Deze werkvormkleuren staan los van vakkleur en goed/foutfeedback.
- Toon boven de inhoud een korte zichtbare beschrijving en een uitklapbare knop **Hulp** met toegankelijke naam en open/dicht-status. Een semantische details/summary-bediening is mogelijk.
- Gebruik neutrale opdrachtkaarten. Onderscheid uitleg-, hint- en feedbackblokken. Feedback staat bij de invoer en bevat oordeel, tekst/symbool en volgende stap; niet uitsluitend een kleur.
- Gebruik Controleer als primaire actie; Hint, Opnieuw en Volgende als secundaire acties waar toepasselijk. Behoud de diepgang en bestaande vrije simulaties.

De labdemo is alleen demonstratiemateriaal. De groene opdrachtachtergrond (`.content-o`) wijkt nog af van de afgesproken neutrale opdrachtkaart. Er is geen toestemming om deze standaard automatisch op bestaande applicaties toe te passen.

## Aanvullende didactische navigatieafspraken (26 oktober 2026)

- De drie werkvormknoppen staan consequent in de volgorde **Vrij proberen → Uitleg → Oefenen**. De volgorde is geen verplichte leerroute: leerlingen mogen vrij wisselen.
- **Zo leer je dit** is een aparte, herkenbare ingang naar de bestaande centrale leerhulp in `site/leren/`, geen vierde werkvormtab. Toon de knop waar een inhoudelijk passende, werkende labkoppeling bestaat; controleer de koppeling per lab.
- De standaard geopende werkvorm verschilt per lab. **Vrij proberen** heeft de voorkeur bij een direct begrijpelijke onderzoekende simulatie, met korte startinstructie en verwijzing naar Uitleg. **Uitleg** kan passender zijn bij begripsgerichte labs en **Oefenen** bij vaardigheidslabs. Een bestaande goed werkende startpagina mag voorlopig behouden blijven. Geen verplichte universele tussenpagina.
- **Behoud de labs zoveel mogelijk intact.** Corrigeer bij afwijkende volgorde bij voorkeur de zichtbare knoppen en hun koppelingen, niet de onderliggende simulaties, oefenlogica of inhoud. Behoud invoer, voortgang en bestaande functionaliteit.
- Beoordeel startwerkvorm, navigatie, leerhulpkoppeling en regressierisico per lab. Deze afspraak is **geen** toestemming voor een automatische sitebrede codewijziging; de bestaande scope-, test- en goedkeuringsregels blijven gelden.

## Hulp bij de uitleg (besluit JT, 24 december 2026)

In *Uitleg* kiest de leerling zelf hoeveel hulp hij wil. Onder een stap staan *Ik snap het nog niet* (dezelfde stof anders uitgelegd) en, waar er echte verdieping is, *Leg me meer uit*. De hulp is vooraf geschreven, vrijwillig en standaard dicht. De uitwerking staat in `LABSTIJL.md` §7a.

## Uitzonderingen en uitvoering

Straling en Reflections mogen niet worden aangepast. Stoffenlab, Formulelab en Reactielab blijven referentieapplicaties: geen wijziging zonder afzonderlijke toestemming. Toetslab-afbeeldingen houden lage prioriteit.

Per lab: actuele analyse, concreet voorstel, afzonderlijk scope-akkoord, eigen branch/PR, tests en expliciet release-akkoord volgens de ontwikkelafspraken. NaSk Startlab blijft eerste analysekandidaat. Deze opdracht wijzigt geen lab, gedeelde CSS of productiehomepage.

## Open besluiten

De naam Oefenlab en het gebruik van het achtervoegsel **-lab** moeten nog worden onderzocht op leerlingbegrip, herkenbaarheid en vindbaarheid. Geen branding, titels, bestandsnamen of URL’s hernoemen op basis van dit document. Atkinson Hyperlegible Next en nieuwe vakken zonder inhoud zijn eveneens geen vastgestelde implementatiekeuzes.

## Verhouding tot oudere documenten

`ONTWERPSTANDAARD-VOORSTEL.md` en `ONTWERPSTUDIE-TOETSPLAN.md` blijven als historische bronnen bewaard. Hun eerdere vragen over A/B en zelfstandig Rekenen zijn beantwoord. `AGENTS.md` §6 noemt nog Oefenen · Vrij proberen · Uitleg en andere titelfonts; voor deze nieuwe ontwerprichting geldt de hierboven door de eigenaar opgedragen volgorde en typografie. De overige repositoryregels blijven gelden. Pas AGENTS.md en gedeelde code pas gericht aan in de bevoegde implementatiefase; deze documentatieopdracht voert geen brede migratie uit.
