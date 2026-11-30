# Rekenlab-overdracht 4S–4V

## Actuele productiestand

De vrijgegeven 4V-integratie biedt generator **2.20.0** met **115 actieve vaardigheden** en **74 volledig gedekte doelen van 162**. De dekkingsmatrix telt ook 21 gedeeltelijk actieve doelen, 20 doelen met gedeeltelijke runtimeoverlap, 3 bronprototypes en 44 ontbrekende doelen.

Het voorafgaande ijkpunt op `main` was generator 2.19.0 met 109 vaardigheden en 66 volledig gedekte doelen. De volledige regressie slaagde op `976d16caced5e4026293888246e8671f28e26b23`. [Regressie 2.19.0](https://github.com/jtreinders/Oefenlab/actions/runs/46181903245)

## Gemergde bronpakketten

| PR | Bronacceptatie | PR-head | Mergecommit |
| --- | --- | --- | --- |
| [#701](https://github.com/jtreinders/Oefenlab/pull/701) | GO, 42 modeltests | `f0946a66` | `696e8435` |
| [#702](https://github.com/jtreinders/Oefenlab/pull/702) | GO, 42 modeltests | `1cf51afb` | `340596d2` |
| [#704](https://github.com/jtreinders/Oefenlab/pull/704) | GO, 40 modeltests | `f98163bb` | `5d425563` |
| [#705](https://github.com/jtreinders/Oefenlab/pull/705) | GO voor drie kandidaten, 31 modeltests | `48d3272d` | `a0223ae2` |
| [#708](https://github.com/jtreinders/Oefenlab/pull/708) | GO, 40 modeltests | `be409f4b` | `188dba94` |
| [#709](https://github.com/jtreinders/Oefenlab/pull/709) | GO, 40 modeltests | `fb3f8177` | `94957acd` |

Elk bronpakket doorliep Chromium en WebKit op 390 en 1280 px met de eigen bronproeven. De snelle Rekenlab- en basiscontroles op de getoonde PR-heads slaagden. De standaard PR-run slaat de zware productieproeven over.

## Integraties en bewijs

| Ronde | PR en commits | Acceptatie |
| --- | --- | --- |
| 4S | [#700](https://github.com/jtreinders/Oefenlab/pull/700), head `904c546e`, merge `b2f6994f` | Volledige [run 45580444378](https://github.com/jtreinders/Oefenlab/actions/runs/45580444378) groen met 1.037 modeltests en alle drie browsersuites. 94 vaardigheden, 51 volledig gedekte doelen, versie 2.17.0. |
| 4T | [#706](https://github.com/jtreinders/Oefenlab/pull/706), head `f5bf4c9e`, merge `d24ea3a1` | 1.056 modellen en alle acht gerichte leerlingroutes geslaagd. De laatste suite van de [oorspronkelijke volledige run](https://github.com/jtreinders/Oefenlab/actions/runs/45665631175) faalde. [#763](https://github.com/jtreinders/Oefenlab/pull/763) en [#777](https://github.com/jtreinders/Oefenlab/pull/777) leverden de vervolgregressie. 102 vaardigheden, 59 volledig gedekte doelen, versie 2.18.0. |
| 4U | [#762](https://github.com/jtreinders/Oefenlab/pull/762), head `6562172c`, merge `5140e74e` | 1.072 modellen en veertien gerichte leerlingvormen geslaagd. De oorspronkelijke volledige run haalde de limiet in de eerste browserstap. De herstelrun uit #777 bevestigt de integratie. Zeven nieuwe vaardigheden, 66 volledig gedekte doelen, versie 2.19.0. |
| Herstel 4T en 4U | [#777](https://github.com/jtreinders/Oefenlab/pull/777), head `179395381`, merge `976d16ca` | [Volledige run 45894968179](https://github.com/jtreinders/Oefenlab/actions/runs/45894968179) groen op `c39acfb00282f7d4e8965a93eccd85a4312f4c07`. De modellen, historie, mobiele en desktopproeven, Chromium en WebKit en Rekenhuis-koppeling slaagden. Rekenlab, Rekenhuis, hun tests en de workflow zijn op de mergecommit gelijk aan de geteste commit. De gewijzigde homepage is apart met de relevante uitgangen en terugkeerroutes getoetst. |
| 4V | [#778](https://github.com/jtreinders/Oefenlab/pull/778), 2.20.0, vrijgave getest op `d959c38a` | 1.093 modeltests, historische sessies, statische bouw en alle drie browsersuites geslaagd. 115 actieve vaardigheden en 74 volledig gedekte doelen, met zes nieuwe vaardigheids-ID's en twee uitbreidingen. [Vrijgavecontrole 46302019835](https://github.com/jtreinders/Oefenlab/actions/runs/46302019835) |

De historische ijkpunten bewaren achtereenvolgens 61.760 modellen en 86 sessies (2.16.0), 66.880 modellen en 94 sessies (2.17.0), 72.000 modellen en 102 sessies (2.18.0) en 76.480 modellen en 109 sessies (2.19.0). De sessieversie bepaalt de vraagvorm en beheersingsgrens. De eerste antwoorden, hulpstatus, oude G1/G2/G3-registratie en resultaatcontract 1.0 blijven behouden.

Op `acd4cedc` slaagden 948 snelle Rekenlab-tests, beide bouwcontroles, de matrixcontrole, 101 Rekenhuis-modeltests en alle zestien 4V-vormen via Chromium en WebKit op 390 en 1280 px. De [volledige run op die commit](https://github.com/jtreinders/Oefenlab/actions/runs/46207683775) strandde bij de mobiele Chromium-start. Voor `b834d485` zijn 4V-opstart en herladen vóór de 4L-rekenmatrix gezet. De gerichte leerlingroutes slaagden daarna in beide engines. De meetprecisieproef hergebruikt per breedte de modulecache en begint elk geval met lege opslag. Vanaf `7bfd1f34` wacht ook de 4S-fixture op herstel door de lege worker vóór het klaarzetten van een opgave.

## Vrijgavecontrole met parallelle browsersuites

De 4V-branch is bijgewerkt met `main`, inclusief de testreparaties uit [#777](https://github.com/jtreinders/Oefenlab/pull/777) en de workflow uit [#785](https://github.com/jtreinders/Oefenlab/pull/785). De 948 snelle Rekenlab-tests, 101 Rekenhuis-modeltests, bouwcontroles en matrixcontrole zijn geslaagd. De basiscontrole meldde één waarschuwing voor de pauzeknop van Stereolab.

Op `554041b2` slaagde **Vier modules en bediening** in Chromium en WebKit. In **Mobiel starten, afronden en drie tabbladen** slaagden alle zestien 4V-vormen op 390 en 1280 px in beide browsers. De suite bereikte de grens van 15 minuten nadat de WebKit-antwoordtoestanden waren afgerond. Voor het daaropvolgende WebKit-onderdeel `4L basis-tweede` staat geen eindresultaat in de log. In **Antwoordvormen, delen met rest en toetsenbord** verscheen na het klaarzetten van een 4Q-proefopgave in WebKit op 1280 px het statistiekpaneel binnen 30 seconden niet. De WebKit-4S-proef werd daardoor niet bereikt. De diagnose staat in [#780](https://github.com/jtreinders/Oefenlab/issues/780).

Een gerichte proef op 1280 px hield het eerste antwoord van de echte worker tegen. Het lege herstel overschreef de klaargezette opgave in Chromium en WebKit. De 4Q-test wacht nu op de gereedstaande startknop voordat hij de eerste proefopgave schrijft. De afzonderlijke 4Q-proef slaagde daarna in WebKit met Playwright 1.47.0 op 390 en 1280 px, met veertig vormen per breedte.

In de mobiele suite restten eerder 42 seconden toen WebKit aan de 4L-matrix kon beginnen. De suite rondt nu aan het begin van elke browserreeks de 4V-opstart en herlaadproeven af. Daarna draait de bestaande 4L-matrix naast de overige mobiele proeven op dezelfde runner. Zo hoeft 4L niet meer te wachten op de antwoordtoestanden. De browsergevallen, echte leerlingacties, assertions en tijdslimieten blijven gelijk.

De gerichte mobiele suite slaagde lokaal in 11m04 op Ubuntu 24.04 met Node 22 en Playwright 1.47.0. Chromium doorliep de 40 4L-gevallen tussen 0m15 en 2m14. WebKit doorliep ze tussen 6m22 en 8m54. In beide browsers slaagden de zestien 4V-vormen op 390 en 1280 px.

De volledige vrijgavecontrole met `browsertests=true` op `d959c38a` slaagde in één poging. De drie browsersuites liepen parallel op aparte runners. De tijden hieronder zijn die van de teststappen. [Run 46302019835](https://github.com/jtreinders/Oefenlab/actions/runs/46302019835)

| Controle | Resultaat |
| --- | --- |
| Volledige modellen en historie | 1.093 geslaagd. Het 2.19.0-ijkpunt bevestigt 76.480 historische modellen en 109 hervatbare sessies. |
| Statische bouw | 151 bron-/distributiebestanden en 167 browsermodules gecontroleerd. |
| Vier modules en bediening | Geslaagd in 10m49. |
| Mobiel starten, afronden en drie tabbladen | Geslaagd in 10m52. De 40 4L-gevallen en zestien 4V-vormen slaagden in beide browsers. |
| Antwoordvormen, delen met rest en toetsenbord | Geslaagd in 11m36. Ook de 4Q- en 4S-proeven op 390 en 1280 px in Chromium en WebKit zijn groen. |

De vrijgave dekt de acht ontwerpdoelen uit [#707](https://github.com/jtreinders/Oefenlab/issues/707) en de zelfstandige deelprocedure uit [#583](https://github.com/jtreinders/Oefenlab/issues/583). De resultaten voor het browserherstel staan bij [#780](https://github.com/jtreinders/Oefenlab/issues/780).

## Openstaand werk

- [#584](https://github.com/jtreinders/Oefenlab/issues/584) blijft open voor `rk.m.001`. Het T5-meetplan vraagt een beoordeling per antwoordversie van aanpak, aannamen, foutgrenzen en conclusie. De automatische controleberekening levert bewijs voor die berekening. De zeven andere 4U-doelen zijn geïntegreerd.
- [#585](https://github.com/jtreinders/Oefenlab/issues/585) vraagt zelfstandige interpretatie van de eenheden op beide assen. 4T dekt de numerieke stapgrootte, oorsprong, bereik en schaalkeuze.
- [#699](https://github.com/jtreinders/Oefenlab/issues/699) bevat de nog uit te voeren leerlingproef voor 4S. De geïntegreerde ronde-issues #653, #698 en #703 zijn gesloten.
