# Weerlab — overdracht (stand 31 oktober 2026)


## Actueel: A4d, 6 november 2026

Zie [A4d-eindrapport](fase-a4d/EINDRAPPORT.md) voor de afgeronde ontwikkelronde,
PR’s, wetenschappelijke grenzen, tests, prestatievergelijking en drie screenshotbladen.
De regionale functies blijven in de expliciete waterbalansproef. Geen handmatige
productiepublicatie gestart; main en de live hosting zijn afzonderlijk benoemd.

## Publicatiecontrole 5 november 2026

Zie [publicatierapport, resultaten en vergelijkingsbeelden](publicatie-2026-11-05/LEESMIJ.md).
#313 en #314 zijn aanwezig; #345 is daadwerkelijk getest en gemergd. #346
herstelt de mobiele regiovergelijking en voegt reproduceerbare regionale
browser- en prestatiecontroles toe. Oudere fasebeschrijvingen hieronder zijn
historische context. De automatische nachtpublicatie staat uit; een merge
publiceert niet vanzelf. Handmatige productiepublicatie is niet gestart.

## Actueel: A4b regionale scènegenerator (Claude)

A4a (#293) is gemerged. A4b.1 legt een profielcontract en een scènegenerator vast: één scène met vijf gescheiden delen (geo, illustratie, model, animatie, didactiek); de bestaande lagen kiezen per regio een tekenaar. Het gematigde landschap is pixelgelijk gebleven. Daarna (ronde 2–4) vijf regio's (Griekenland en Canada met zomer en winter) als getekende, schematische landschappen, en de route wereldkaart → regiopagina met landschap, seizoen, lagen en vergelijken → terug. Het model rekent in de regio's niet. Zie [architectuur en open vragen](fase-a4b/ARCHITECTUUR.md), [ronde 2](fase-a4b/RONDE2-AMAZONE-SAHARA.md), [ronde 3](fase-a4b/RONDE3-GRIEKENLAND-CANADA-GROENLAND.md) en [ronde 4](fase-a4b/RONDE4-INTEGRATIE.md). Draft-PR's #298 → #299 → #300 → ronde 4, in die volgorde.


## Historisch: A3.1-landschap (gemerged als #287)

Na drie concepten gaf JT akkoord op A als basis, bergdetail van B en dieptewerking van C. Draft-PR #287 integreert dit in dezelfde proefroute, met losse reliëf-, kust-, water-, vegetatie- en bodemlagen. Alle bestaande hoogtes hebben een beeld. Het panoramische terrein is expliciet schematisch; de hoogste elevatie volgt de invoer, de exacte rekenkundige doorsnede blijft beschikbaar. Geen nieuwe kern, hydrologie of sneeuwvoorraad.

Zie [A3.1-implementatie, architectuur voor A4, screenshots op drie breedtes, tests en GO/NO-GO](fase-a3-1/implementatie/LEESMIJ.md). Bestaande A3-functionaliteit gecontroleerd; de gewone route is pixelgelijk aan de A3-basis op desktop en mobiel. PR #283 is als `26061e9` gesquasht naar main. De twee nieuwe A3.1-commits zijn gecontroleerd gecherry-pickt op main `b6742b0`; bestaande A3-bestanden zijn niet opnieuw toegevoegd. Zie [conflictherstel en herhaalde controles](fase-a3-1/conflictherstel/LEESMIJ.md). Geen merge/publicatie door de agent. GO voor beoordeling in proefmodus en A4a/profielontwerp; geen publicatie of nieuwe regionale modelclaims zonder de afzonderlijke A4-validatie.


## Historisch: A4a-wereldkaart (gemerged als #293)

A3 (#283) en A3.1 (#287) zijn gemerged. A4a bouwt op main `f0ba571` en voegt een afzonderlijke klimaatatlas toe via `wereld.html`: echte kustlijnen, onafhankelijke klimaat-/wind-/neerslaglagen, vijf getoetste voorbeeldlocaties, regionale profielroute en eerste oefeningen. Bestaande normale en landschapsroutes blijven behouden. Regionale fysica is nog niet geïmplementeerd; het gematigde voorbeeld krijgt bij bezoek vanuit de atlas een zichtbare afbakening.

Zie [A4a-overdracht, bronnen, screenshots, tests en voorwaardelijk A4b-advies](fase-a4a/LEESMIJ.md). Eigen branch en draft-PR; eerst visuele/geografische beoordeling door JT. Geen merge of publicatie door de agent.

## Historisch: A3-waterkringloop ter beoordeling

A2.1 is gemerged met PR #281, main `c280fa2`. A3 bouwt daarop voort in dezelfde proefroute `?proef=landschap`: onafhankelijke procespijlen en labels, bestaande kernvariabelen, eerste leerlinguitleg en vier voorspelopdrachten. Eén simulatie voor Uitleg, Oefenen en Vrij proberen; tabwisselingen behouden de instellingen. Hydrologie en transpiratie blijven expliciet schematisch. Geen nieuw fysisch model of merge/publicatie door de agent.

Zie [A3-overdracht, modelafbakening, screenshots, tests en GO/NO-GO](fase-a3/LEESMIJ.md). De normale route blijft behouden. Inhoudelijke en visuele beoordeling door JT staat open.

## Historisch: A2-integratie ter beoordeling

PR #262 (A1.3) is gemerged in main `612d67d`. De primaire visuele referentie is inmiddels gearchiveerd; de eerdere melding dat die ontbreekt is achterhaald.

A2 voegt de illustraties en modeladapter toe aan de bestaande applicatie via `?proef=landschap`. De gewone versie en rekenkern blijven behouden. Geen merge of publicatie door de agent. Zie [A2-overdracht, vergelijking, screenshots, tests en resterende verbeterpunten](fase-a2/LEESMIJ.md).

Belangrijkste resterende punten: vloeiendere kust/riviercompositie, grotere leesbaarheid neerslag, meer hoogtevarianten en directe didactische hotspots in de illustratie. De proef gebruikt exacte assets bij 500/3000 m; andere hoogtes blijven correct in de modeldoorsnede. Visuele acceptatie door JT staat open.

---

Onderstaande fase-2-informatie is historische context (24 oktober):

Voor ChatGPT, Codex, Claude of wie hierna verder werkt. Lees eerst `AGENTS.md`, daarna dit bestand.

## Waar staan we

| Onderdeel | Stand | Waar |
|---|---|---|
| Ontwerp (delen 1–8), besluiten B1–B9 | Goedgekeurd door JT op 23 okt | `overdracht/weerlab/LEESMIJ.md` en `01`–`08` |
| Visuele route naar de referentie | Plan, nog geen akkoord om te bouwen | `09-visuele-route.md` |
| Fase 1: rekenkern + tests | Klaar, ongewijzigd uit #127 | `bronnen/weerlab/kern/`, `overdracht/weerlab/fase1/` |
| Fase 2: landschap, Uitleg, Vrij proberen (Basis), tegel | Klaar, ter controle | PR **#135**, `overdracht/weerlab/fase2/LEESMIJ.md` |
| Fase 2b (visuele kwaliteit), 3, 4, 5 | Niet begonnen | — |

**PR #135** gaat naar `main` en bevat ontwerpgoedkeuring + fase 1 + fase 2. PR #127 is per ongeluk in de branch `ontwerp/weerlab` gemerged in plaats van in `main`; die branch kan na de merge van #135 weg. **Bij elke merge controleren dat er "into main" staat.**

## Vaste besluiten (niet opnieuw openen zonder JT)

- B1 Doelgroep vmbo 1 – vwo 6; niveaus **Basis · Gevorderd · Verdieping** (B3).
- B2 Tabbladen **Uitleg · Oefenen · Vrij proberen** (ontwerpstandaard 23 okt; AGENTS.md §6 noemt nog de oude volgorde).
- B4 Teksten gebruiken 1,0 en 0,5 °C per 100 m; de kern rekent de echte, temperatuurafhankelijke waarde.
- B5/B9 Landschap uit losse elementen, getekend uit het model; geen vaste achtergrondafbeelding. 3D-blok mag (zie `09`).
- B6 Eerst een wereldkaart met vier gebieden, geen draaiende bol.
- B7 `site/aardrijkskunde/weerlab/`, onderwerp "Weer en klimaat". B8 eerst model, dan scherm.
- **Geen getal zonder soort:** berekend / klimaatgemiddelde / schematisch. Geen schuif die niets doet.

## Werkwijze in deze app

- Bron in `bronnen/weerlab/`, nooit direct in `site/` werken. `python3 bronnen/weerlab/build.py` kopieert en maakt van `.mjs` `.js`.
- Indeling: `kern/` rekent (geen `document`), `beeld/` tekent (verandert niets aan het model), `didactiek/` bevat alleen teksten, `app.mjs` verbindt.
- Wijzig je de kern: eerst `node bronnen/weerlab/tests/model.mjs` groen. Referentiewaarden staan in `referentie-regenschaduw.md`.
- Tests vóór een PR (zie `bronnen/weerlab/BOUWEN.md`): `model.mjs`, `structure.py` (ook syntaxcontrole), `run-browser.py`, `tools/controleer.py`, `tools/browsertest.py`.
- Opslag: alleen `weerlab_v1` in `localStorage`, altijd in `try`.

## Valkuilen die al zijn tegengekomen

1. **Pauzeknop verdwijnt.** `gedeeld/animatie-bediening.js` onthoudt na Pauzeren geen CSS-animaties; dan verbergt de bediening zich. Het Weerlab houdt haar zichtbaar met een lege `OefenlabAnimatie.interval`. Niet weghalen tot het gedeelde bestand is gerepareerd (issue).
2. **Klif bij de kust** gaf regen boven zee. Het terrein begint nu precies op 0 m bij de kust; test bewaakt dit.
3. **Losse accolade na een bewerking** liet de hele app niet laden, zonder consolefout (de laadfout wordt opgevangen). `structure.py` draait nu `node --check` op alle modules.
4. Sneeuw wordt getekend waar het pakketje ≤ 0 °C is; de kern heeft geen ijsfase. Zeg dan "sneeuw", niet "regen".
5. Föhn is maximaal bij neerslagefficiëntie 1 (bij 30 °C: 39 °C aan de lijzijde). Klassiek schoolvoorbeeld; in Verdieping de efficiëntie laten onderzoeken.

## Open punten (ook als GitHub-issue)

- Gedeelde animatiebediening: volgorde in `pause()` omdraaien (gedeeld bestand, alleen op verzoek van JT).
- Niveaulabel "Onderbouw" ontbreekt in `site/homepage-niveaus.js`.
- Weerlab in `sitemap.xml` zodra de publicatie bewezen is (SEO-plan).

## Volgende stap (wacht op akkoord JT)

Fase 2b, stap 1 uit `09-visuele-route.md`: drie stijlproeven (A SVG-illustratie, B geschilderde Canvas-stijl, C 3D-blok) van dezelfde situatie, als voorbeeld buiten `site/`. JT kiest; daarna stijlgids (stap 2).

Een losse voorproef van fase 2 en van een vroege schets bestaat als privé Claude-artefact van JT; die is niet in de repository en hoeft niet bijgehouden te worden.
