# Verschillen ten opzichte van de oorspronkelijke ontwerpgetallen

De historische herkomst is op 21 oktober 2026 door de opdrachtgever verduidelijkt. De oorspronkelijke records uit ChatGPT-fases 18–20 zijn niet beschikbaar in Git. Dit verslag vergelijkt daarom aantallen en ontwerpstructuur; het kan geen oude vaardigheid als toegevoegd, verwijderd of inhoudelijk gelijkwaardig identificeren. Het eerdere bestand met 152 is niet zonder bewijs aan één precieze fase toegeschreven.

## Vaardigheden

| Domein | Eerdere inventarisatie | Nieuw ontwerp | Aantalsverschil |
|---|---:|---:|---:|
| Getallen | 50 | 54 | +4 |
| Verhoudingen | 32 | 26 | −6 |
| Meten en meetkunde | 40 | 42 | +2 |
| Verbanden | 30 | 40 | +10 |
| Totaal | 152 | 162 | +10 |

Ten opzichte van het latere voorlopige **157** is het verschil **+5**. De domeinverdeling van die tussenversie is niet aangeleverd, dus daar worden geen domeindelta’s voor berekend. Deze verschillen bewijzen niet welke vijf of tien oude vaardigheden zouden ontbreken of extra zijn. Het nieuwe ontwerp heeft eigen grenzen en IDs.

In de nieuwe indeling worden bijvoorbeeld breuk als deel-geheel, breuk als getal op een lijn, breuk als deling en breukoperator zichtbaar onderscheiden. Bewerkingskeuze, uitvoeren en restinterpretatie krijgen afzonderlijke afbakeningen. Gelijknamig/ongelijknamig optellen en aftrekken zijn daarentegen ieder een gecombineerd bewerkingsrecord met expliciete opgavensoorten; deze granulariteit moet nog inhoudelijk worden beoordeeld. Een andere teller, presentatie of groep voegt geen record toe. De eerste volledige versie is niet op een gewenst totaal uitgerekend.

De vier projectdomeinen krijgen aanvullend elf proces-/schoolfacetten, onder andere modelleren, redeneren, instrumentgebruik, attitude en andere leergebieden. Zij worden niet bij de 162 opgeteld als extra rekenvaardigheden. Daarmee wordt brede curriculumdekking zichtbaar zonder een attitudescore uit een reeks sommen te verzinnen.

## Leerjaardoelen

Historisch: **348**, waarvan **216 voor groep 5–8** en **132 voor vmbo**, met nog niet volledig gevalideerde vmbo-definities. De oude doelteksten, IDs en relaties zijn niet teruggevonden.

Nieuw: **162 genormaliseerde vaardigheidsrecords met acht eigen plaatsingsprofielen**, waarin introductie, consolidatie en herhaling voor groep 5–8 en vmbo 1–4 expliciet zijn. Per vaardigheid zijn de jaarcodes in de CSV uitgeklapt. Er zijn **geen afzonderlijke jaar-doelrecords aangemaakt**. Meermalen aanbieden van dezelfde vaardigheid maakt geen nieuwe beheersingsidentiteit.

Het verschil is dus een andere gegevensstructuur, niet “348 doelen verwijderd” of “162 jaar-doelen in plaats van 348”. Een telling van vaardigheid-jaar-plaatsingen zou een ander object tellen. Een gecontroleerde, zelfstandige doelenmatrix met jaargebonden getalgebieden/complexiteit kan later aan dezelfde IDs worden gekoppeld. De bron/SLO-uitwerking en de eigen jaarkeuze moeten dan per relatie apart blijven. Het huidige ontwerp voldoet aan relevante leerjaren per vaardigheid zonder onbekende officiële of oude jaarverplichtingen te reconstrueren.

## Generatorfamilies

| Domein | Historisch gepland | Nieuwe kandidaatclusters | Aantalsverschil |
|---|---:|---:|---:|
| Getallen | 10 | 15 | +5 |
| Verhoudingen | 7 | 8 | +1 |
| Meten en meetkunde | 10 | 11 | +1 |
| Verbanden | 8 | 10 | +2 |
| Totaal | 35 | 44 | +9 |

De 44 families zijn **een nieuw technisch/didactisch voorstel**, niet de teruggevonden 35 plus negen bewezen toevoegingen. In Getallen worden bijvoorbeeld notatie, tafelverbanden, productprocedures, breukmodellen, breukequivalentie en controle onderscheiden. Bij Verbanden zijn diagrammen, statistische samenvattingen, kans en netwerken expliciet. Of enkele kandidaatclusters technisch één module moeten worden, blijft een implementatiebesluit. Eén technische fabriek kan meerdere clusters bedienen; één cluster kan verschillende presentaties nodig hebben.

De huidige drie technische A/B/C-fabrieken en twintig skillIds kunnen niet één-op-één van 44 of 35 worden afgetrokken om resterend programmeerwerk te berekenen. De catalogus toont waar gedeeltelijk hergebruik aannemelijk is en waar nog geen lokale binding bestaat. Geen nieuwe generator wordt hier geïmplementeerd.

## Huidige twintig proefvaardigheden

**20 behouden, 0 hernoemd, 0 gesplitst in productie, 0 voortgangsmigraties.** Alle code-identiteiten zijn bevestigd. Alle exacte nieuwe centrale relaties zijn voorlopig/gedeeltelijk; er zijn nul bevestigde volledige één-op-één-gelijkwaardigheden. Dat is een bewuste bewijsgrens bij een nieuwe, nog te beoordelen indeling, geen verlies van de bestaande functionaliteit.

## Wat blijft onbevestigd?

- Welke oorspronkelijke recordteksten achter 152/157/348/35 stonden: een echte recordvergelijking blijft onmogelijk zonder die bron.
- De eigen granulariteit en minimumdekking per nieuwe vaardigheid; de voorbeelden zijn geen gevalideerde toetsbank.
- Exacte bron-subonderdelen, leerwegvarianten en plaatsing per schooljaar; verwijzingen naar brede doelen zijn geen officiële toekenning van een eigen ID.
- De splitsings-/overlapbesluiten en het onderscheid tussen zelfstandig procedureel antwoord, werkelijk gebruikte strategie en paraatheid.
- De definitieve familiegrenzen en eventuele nieuwe invoer voor meten, constructies, symbolische notatie of uitleg.

Deze onzekerheden zijn per record als status opgeslagen en zijn geen reden om aantallen met verzonnen records passend te maken. Goedkeuring van deze ontwerpinventarisatie moet voorafgaan aan een beperkte, afzonderlijke technische bouwopdracht.
