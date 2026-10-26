# Oefenlab — sitebreed vervolgplan na Homepage B2

Datum: 26 oktober 2026. Status: **uitvoeringsvoorstel; geen toestemming voor wijzigingen aan bestaande labs**.

## Bron en uitgangspunten

Dit plan concretiseert de bestaande afspraken in [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md), [ONTWERP-WERKREGISTER.md](ONTWERP-WERKREGISTER.md) en [HOMEPAGE-B2-STATUS-EN-ACCEPTATIE-20261024.md](HOMEPAGE-B2-STATUS-EN-ACCEPTATIE-20261024.md). AGENTS.md blijft gelden. De historische kleurcodes in de ontwerpstandaard zijn voor de homepage inmiddels ingehaald door het B2-besluit en de gemergede PR #188; geen terugdraaiing. B2 is door de eigenaar afgerond en de zichtbaarheid van kwaliteitslabels live bevestigd.

## Fasen, resultaat en acceptatie

| Stap | Werk | Concrete oplevering | Acceptatie |
|---|---|---|---|
| B3 | Navigatie en oriëntatie | Inventaris van teruglinks, vakinformatiepagina's en app-overgangen; kleine afzonderlijke correcties | Bestaande URLs werken, vakfilter klopt, toetsenbord en mobiele bediening getest |
| D1 | Ontwerpstandaard toepasbaar maken | Checklist en componentinventaris op basis van bestaande standaard, **geen nieuwe stijl** | Drie tabs Uitleg → Oefenen → Vrij proberen (geen verplichte route); voorbeelden en begeleid/zelfstandig oefenen vallen binnen de tabs, naast Hulp, feedback en voortgang |
| D2 | Pilot NaSk Startlab | Analyse van actuele app + overdracht, verschillenlijst, afgebakende wijzigingsvoorstellen | Afzonderlijk scope-akkoord vóór code; didactiek en toegankelijkheid aantoonbaar verbeterd |
| D3 | Andere labs | Per lab inventaris, prioriteit, eigen PR | Bestaande functies en routes behouden, gerichte regressietests groen |
| I1 | Uitleg- en vakpagina's | Inventaris per vak: aanwezig, correct, niveau, links, kwaliteitsstatus | Uitleg inhoudelijk gecontroleerd en terugnavigatie werkt |
| S1 | Vindbaarheid en bereik | SEO-nulmeting, Search Console-verificatieplan, meetplan met privacytoets | Indexering en zoekprestaties aantoonbaar, geen ongeautoriseerde tracking |
| R1 | Publicatie en kwaliteit | Releasechecklist: CI, ZIP, hostingversie, cache, mobiele steekproef | Live-versie gecontroleerd; merge is niet hetzelfde als publicatie |

## Eerste uitvoeringsronde

1. **B3 verifiëren:** PR #225 is op 26 oktober gemerged; controleer de actuele implementatie en testbewijs, vooral teruglink `#vak-...`, uitzonderingen voor Rekenen en browsergeschiedenis. Start geen duplicaat-PR.
2. **D1 checklist:** inventariseer bestaande gedeelde componenten en afwijkingen, maar pas `site/gedeeld/`, `site/terug.js`, `site/index.html` of apps niet zonder specifiek akkoord aan.
3. **D2 Startlab-analyse:** lees actuele appbestanden én bijbehorende overdracht; lever per werkvorm een bevinding, prioriteit, risico en voorstel. Vraag afzonderlijk akkoord voor implementatie.
4. **I1/SEO:** maak een feitelijke lijst van vak- en uitlegpagina's en bestaande SEO-middelen. Maak onderscheid tussen GitHub-code, live hosting en gemeten zoekverkeer.

## Vaste kwaliteitscheck per lab

- Leerdoel, doelgroep en vaktaal expliciet; inhoud wetenschappelijk correct.
- Drie rechtstreeks toegankelijke tabs in vaste volgorde: Uitleg → Oefenen → Vrij proberen, zonder verplichte leerroute; vrij wisselen met behoud van invoer/voortgang. Voorbeelden en begeleid/zelfstandig oefenen zijn onderdelen van deze werkvormen, geen extra tabs.
- Uitleg met voorbeelden, Hulp bereikbaar, hints en feedback nabij het antwoord, en concrete vervolgstap.
- Neutrale opdrachtkaarten en afgesproken werkvormkleuren; geen tweede stijlsysteem of algemene kleurmigratie.
- Toegankelijkheid: toetsenbord, focus, 44×44px, tekstcontrast, schermlezer, mobiele breedtes en verminderde beweging.
- Afbeeldingen didactisch juist en volgens de goedgekeurde beeldbank; geen wijziging aan referentielabs zonder toestemming.
- Testen en documenteren: onafhankelijke werking, geen regressies, bronbestanden synchroon met `site/`, CI en publicatiecontrole.

## Beschermde scope en besluitpunten

Straling en Reflections niet aanpassen. Stoffenlab, Formulelab en Reactielab zijn referenties en worden niet zonder aparte toestemming gewijzigd. Geen labcode, URL's, merknamen, workflows of hostingconfiguratie veranderen via dit document. Prioritering en uitvoering per lab vereisen inhoudelijke afstemming. De centrale ontwerpstandaard blijft leidend; dit plan is een werkplanning, geen vervangende ontwerpstandaard.

## Verduidelijking didactische standaard (26 oktober 2026)

De eerder in gesprek gebruikte vijfdelige leerlijn (Uitleg → Voorbeeld → Begeleid oefenen → Zelfstandig oefenen → Toepassen) is **geen** afgesproken sitebrede tabstructuur. De bindende afspraak uit 23 oktober en `ONTWERPSTANDAARD.md` is precies drie werkvormen: **Uitleg**, **Oefenen**, **Vrij proberen**. De leerling mag direct in iedere werkvorm beginnen. Stapsgewijze voorbeelden, hints en zelfstandig oefenen kunnen binnen de werkvormen worden uitgewerkt; niet als extra hoofdnavigatie. Kleuren: uitleg blauw, oefenen groen, vrij proberen amber/oranje, onafhankelijk van vakkleur en feedbackkleur. Bestaande labs worden niet automatisch aangepast.
