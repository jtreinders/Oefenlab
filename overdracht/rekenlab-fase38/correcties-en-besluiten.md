# Correcties, beslissingen en verfijningen

De [162 individuele beoordelingen](vaardighedenbeoordeling.md) en [44 familiebeoordelingen](familiebeoordeling.md) verwijzen naar onderstaande werkpunten. Een noodzakelijke beslissing blokkeert de betreffende latere bouw, niet het documenteren van het ontwerp. Geen van de voorstellen geeft nu toestemming tot productie-import.

## Aantoonbare fouten

| ID | Bewijs op onderzoeksbasis | Actie/status |
|---|---|---|
| F01 | `bronnen.json`: `sources[wet2026].locator` noemt artikel II C; de [regeling](https://zoek.officielebekendmakingen.nl/stb-2026-198.pdf) p. 24 heeft C=overgangsrecht en F=invoegen nieuwe bijlage. De eigen afzonderlijke VO-ankers noemen F al | **Documentatie gecorrigeerd.** Bronrecord, afgeleide bronnen.md en manifesthash bijgewerkt; alle 162 skillrecords gelijk gebleven |
| F02 | rk.b.012 bevat taaktype `periodiek` en description “... en periodiek”, maar `proposedFamilyIds=[gf.b.03]`; gf.b.03 heet lineaire representaties en heeft evenredig/startwaarde/dalend als structuurtypen. Een niet-constante periodieke functie is geen lijn | **Inhoudelijk besluit nodig.** Voorstel: lineaire variant behouden en periodieke variant aanvullend bij het niet-lineaire model. Alternatief: de eerste centrale scope beperken. Geen productie- of stille ID-wijziging |

Dit zijn fouten in bron-/familiespecificatie, geen aangetoonde fout in de berekende antwoorden van de twintig huidige generatoren.

## Noodzakelijke besluiten vóór de betreffende implementatie

| ID | Besluit en aanbevolen richting | Waarom / betrokken scope |
|---|---|---|
| B01 | Voorwaardelijke voorkennis per concrete variant/features vastleggen. Ondersteunend maken waar een andere correcte aanpak bestaat | Bijvoorbeeld g.010→g.008; g.017→g.016 als rest al gegeven; m.012→m.006 bij dezelfde eenheid; m.023→g.039 bij centenroute. Alleen een acyclische graph bewijst geen noodzaak |
| B02 | Bundels voorlopig behouden, maar vereiste deelhandelingen expliciet meten; pas later eventueel splitsen | Onder meer g.004, g.007, g.023, g.031/032, g.039, m.020, m.039, b.028. Mediaan goed is geen modusbewijs; breuk-plus goed is geen breuk-minbewijs |
| B03 | Score beperken tot werkelijk waargenomen antwoord/handeling | g.011 geen paraatheid uit ongetimed antwoord; g.018 geen strategieclaim; b.034 geen zelf ontworpen algoritme uit uitvoeren; eigen redenering vraagt meer dan een juiste keuze |
| B04 | Eerste concrete kennismaking, onderhoud en formele verdieping per variant onderscheiden | Negatieve thermometer in PO versus formele tekenbank VO; miljoen versus wetenschappelijke notatie; geometrische herkenning eerder dan volledige formele profielplaatsing. Geen leerjaar als toegangspoort |
| B05 | BB/KB/GT-toelating per variant en bron-subonderdeel, niet één generieke norm | BB woordformules/gegeven simpele formules, KB/GT andere verbanden en formalisering. Pythagoras/trig geen uniforme BB-plicht. Wetenschappelijke notatie, gewogen gemiddelde en binair opslagrekenen als eigen verdieping markeren |
| B06 | Herkennen versus produceren/tekenen/instrument bedienen uit elkaar houden | `choice` en `number` kunnen een constructie niet integraal controleren. Gemengde breuknotatie wordt door de parser al ondersteund, maar een opgave moet omzetting zelf vragen om die te meten. Nieuwe weergave is evenmin automatisch een nieuwe corrector |
| B07 | Historische IDs en feiten behouden; nieuwe primaire handeling krijgt alleen eigen direct bewijs | Geen c.graph-component als los antwoord/nieuw eerste feit; geen b.add of b.subtract elk volledige gecombineerde centrale credit. Indirecte links b.recognize→g.026 en c.fill→b.009 niet als bewezen zelfstandige taak presenteren |
| B08 | Eerste code-PR beperken tot de zes 1a-IDs; inverse plus/min als varianten | Bestaande kleine-feitenbereiken afbakenen van grotere procedures. Technisch één add/sub-casehelper, geen generator per context of vraagtekenpositie |
| B09 | Toegelaten antwoorden en contextmodel expliciet maken | Afrondingsconventie; onderbepaalde getalrij; meerdere goede rekenwijzen; gelijke waarden; modus met ties; meetmarge. Een andere geldige strategie mag geen fout worden |
| B10 | Versie-uitbreiding en gekalibreerd bewijs expliciet ontwerpen en toetsen | `adaptive.mjs` bevat exacte `2.0.0`-guards; `check.mjs` heeft een versiegebonden diagnoseguard. Een blind gewijzigde globale versie kan inhoudsdekking/legacybridge omzeilen. Voorstel: versie 2.1.0, expliciete geteste versies en behoud oude dispatch/variantlijsten |
| B11 | Nieuwe primary IDs pas na scopegoedkeuring registreren; geen gehele catalogus activeren | Alleen zes nieuwe rk.g.-IDs in 1a. Recovery/skillselectie/coveragePolicies samen uitbreiden, twintig bestaande IDs/feiten ongewijzigd. Rekenhuis accepteert string-IDs, maar de rekenmodule kent nu een eigen whitelist |

B10 en B11 zijn technische inpassingsbesluiten. Zij veranderen de huidige architectuur of het resultaatcontract niet, maar vragen wel gerichte wijzigingen in de latere code-PR. Als een implementatie meer nodig blijkt te hebben dan deze begrensde uitbreiding, moet die scope eerst terug naar de eigenaar.

## Latere verfijningen

| ID | Werkpunt | Grens nu |
|---|---|---|
| V01 | Praktijkkalibratie van taken, taal, toegankelijkheid, minimumdekking en routes met docent/leerlingen | De analyse is geen onafhankelijke onderwijskundige validatie; geen officiële onderwijsnorm uit de voorlopige drempels |
| V02 | 3D-coördinaten voor passende KB/GT-scope | De syllabus WI/K/6 noemt ruimtecoördinaten; huidige b.006/b.007 en XY-UI dekken die niet. Niet stilzwijgend volledig gedekt verklaren; geen nieuwe component of ID in ronde 1 |
| V03 | Latere subdoelen-/jaarvariantmatrix en fijnere bronankers | Voor ronde 1 nu taakgrenzen/tierproposities; geen 348 verdwenen jaarrecordteksten reconstrueren of nieuwe aantallen verplichten |

De 162 centrale vaardigheids-IDs en 44 familie-IDs blijven in deze PR behouden. Buiten F01 zijn voorstellen zichtbaar gemaakt in deze reviewlaag, zonder de oorspronkelijke voorlopige bank stilzwijgend tot beoordeelde runtimeconfiguratie te veranderen.
