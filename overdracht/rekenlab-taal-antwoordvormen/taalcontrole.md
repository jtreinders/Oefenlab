# Taalcontrole van de 28 werkende vaardigheden

Gecontroleerd tegen GitHub-main `bf43fdd` en de canonieke generatoren 1.0.0,
2.0.0, 2.1.0 en 2.2.0. PR #77 (feedback) is via `1ea71f7` opgenomen in main.
Bij aanvang waren er geen open PR's; er was geen andere open feedbackbranch.
De branch van #77 is niet hergebruikt. Bij hervatten op 23 oktober is opnieuw
main opgehaald (`bc861e8`); de nieuwe wijzigingen betroffen uitsluitend Rekenhuis.
Deze Rekenlab-branch is daarop gebaseerd, zonder wijzigingen aan Rekenhuis.

Onderstaande beoordeling is handmatig per constructie uitgevoerd. Daarnaast
beschrijft `taalsteekproef.json` 11.800 gegenereerde opgaven: 40 seeds per
niveau/variant, alle vijf niveaus en alle 28 vaardigheden. De steekproef
rapporteert antwoordvormen, inhoudelijke structuren, contexttemplates en concrete
voorbeelden. Hij bewijst geen taalbegrip bij leerlingen.

## Per vaardigheid

| Vaardigheid | Bevinding en ingreep | Variatie / inhoudelijke grens |
|---|---|---|
| a.mul | `1 doosje`, `1 potlood`, `1 dienblad`, `1 broodje`, `1 rij`, `1 stoel`; werkwoord past bij enkelvoud. Antwoord: heel getal. | Doosjes, dienbladen en rijen hebben dezelfde groepstructuur. Geen nieuwe structuur toegevoegd. |
| a.divide | “Exact delen” vervangen door de expliciete instructie dat niets overblijft; heel getal gevraagd. Hint vermijdt onverklaard “deeltal” en “veelvoud”. | Omgekeerd tafelverband, splitsen en opschalen blijven bestaan; alle uitkomsten geheel. |
| a.missing | Heel getal bij het vraagteken gevraagd. Hint zegt “uitkomst van de keersom” in plaats van “product” en “factor”. | Links/rechts ontbrekend getal blijft behouden. |
| a.remainder | Twee gelabelde velden, gewone taal voor volle groepjes en overblijven, nulrest benoemd. Decimale rest krijgt begripsfeedback. | Volle groepen/rest, losse kaarten en minimaal voertuigaantal vragen verschillende antwoorden; contextvragen blijven één heel getal vragen. |
| a.context | `1 kind krijgt`, `1 sticker`, `1 doos`, `1 boek`; ook hulpwerkwoord aangepast. | Totaal, per kind, uitdelen en eerst apart leggen blijven afzonderlijke structuren. Extra enveloppen op niveau 3/5 zijn bewust niet-relevante gegevens; niet verwijderd. |
| a.order | Vooraf heel getal gevraagd; instructie over rekenvolgorde blijft. | Haakjes, plus/min, maal/delen en meerdere stappen; uitkomsten blijven geheel. |
| b.recognize | Breuknotatie met voorbeeld; een gehele uitkomst mag ook. Geheel/delen blijven zichtbaar in de voorstelling. | Strook/getallenlijn, eenheidsbreuk en meer dan één geheel blijven bestaan. |
| b.equivalent | Noemer als getal onder de streep uitgelegd; bij ontbrekend getal ook teller boven/noemer onder uitgelegd. | Uitbreiden, ontbrekende teller en ontbrekende noemer blijven gescheiden. |
| b.simplify | Teller/noemer uitgelegd; hint benoemt delen door hetzelfde hele getal groter dan 1. | Echte en onechte breuken, eenvoudige/samengestelde factor blijven bestaan. De waarde wordt niet “kleiner” genoemd. |
| b.compare | Expliciet één van <, =, > gevraagd. | Gelijke/ongelijke noemer, gelijke teller en vergelijken met 1/2 of 1 blijven. |
| b.order | Reeks met puntkomma's toegelicht. | Oplopend/aflopend en verschillende vergelijkingsstrategieën blijven. |
| b.add | Expliciete breuknotatie; gehele uitkomst ook toegestaan zoals de corrector al deed. | Gelijke en ongelijke noemers blijven; geen vereenvoudigingseis toegevoegd. |
| b.subtract | Dezelfde notatieverduidelijking. | Niet-negatieve uitkomsten en noemerrelaties behouden. |
| b.quantity | Geheel aantal gevraagd. | Hoeveelheid is een veelvoud van de noemer: geen halve leerlingen. Leerlingen, appels en gram blijven; geen nieuw deeldoel toegevoegd. |
| c.read | “Verschil met teken” wordt nieuwe y min vorige y; minteken bij afname uitgelegd. Decimale invoer met komma toegelicht. | Waarde, verschil en eerste x bij uiterste waarde blijven. De algemene meetcontext is inhoudelijk zwak; vervolgvoorstel hieronder. |
| c.fill | “Lineair” vervangen door de reeds bedoelde uitleg in gewone taal. Getal/komma/exacte breuk vooraf genoemd. | Ongelijke x-stappen en afnemende verbanden blijven; geen onbewezen doortrekken van een willekeurige tabel. |
| c.point | x eerst horizontaal, y daarna verticaal uitgelegd. Coördinaten worden met Nederlandse komma getoond. | Eén/twee punten, negatieve en halve coördinaten blijven. |
| c.formula | Tabelinvoer expliciet; komma/exacte breuk toegestaan. Formule en labels gebruiken komma's. | Positieve/negatieve en halve coëfficiënten behouden. |
| c.graph | Onderscheid tussen tabelwaarden, punten en lijn blijft; getalnotatie vooraf duidelijk. | Vier constructieonderdelen en schaalkeuze behouden. |
| c.interpret | Richting vraagt “stijgt”/“daalt”; verandering vraagt getekend verschil met uitleg. | Aflezen, richting en intervalverandering blijven. |
| rk.g.002 | Getalnaam kiezen of cijfers schrijven blijft eenduidig. | Gevalideerde getalnamen blijven ongewijzigd; geen spellingstaak toegevoegd. |
| rk.g.003 | “Ontbind” wordt splitsen in waarden van cijfers. Reeks versus één getal vooraf duidelijk. | Cijferwaarde, opbouwen, ontbinden en hergroeperen behouden. Enkelvoud van plaatsnamen was al afgedekt. |
| rk.g.004 | Vergelijken vraagt teken; ordenen vraagt reeks met puntkomma's. | Gelijke waarden en beide sorteerrichtingen behouden. |
| rk.g.005 | Heel getal gevraagd, interval direct uitgelegd. | Pijl, ontbrekend label en afleiden van stapgrootte behouden. |
| rk.g.006 | Eén getal of zichtbare keuze vooraf duidelijk. Dubbele beperking “zonder punt of spatie” verwijderd; de corrector blijft leidend. | Naar beneden/boven, precies halverwege en nullen behouden. De tellercontext is geen nieuw rekenprobleem. |
| rk.g.007 | Heel getal en ontbrekend getal blijven herkenbaar. | Som, verschil en drie ontbrekende posities behouden. |
| rk.g.008 | Heel getal gevraagd; kaartcontext met enkelvoud hersteld. | Geen/enkele/kettingoverdracht en ontbrekende term behouden. |
| rk.g.009 | Heel getal gevraagd; kaarten/werkwoorden met enkelvoud hersteld. | Lenen, nullenketen en ontbrekende aftrekker/beginaantal behouden. |

## Grammatica tegenover didactische wijzigingen

Grammatica: getelde zelfstandige naamwoorden en bijbehorende werkwoorden,
ook bij 1, 2 en 7/11/21. `11 kinderen` en cijfers in breuken/decimalen mogen
niet door een vervangregel worden geraakt. De templateproef varieert uitsluitend
de taal; hij voegt geen onmogelijke rekenopgaven met halve leerlingen toe.
Gegenereerde contexten worden daarnaast in de echte opgavensteekproef onderzocht.

Didactische presentatie (inhoudelijk gemarkeerd): twee antwoordvakken; uitleg
van nulrest en een ongeldige decimale rest; vooraf benoemde antwoordvormen;
begrijpelijker woorden; uitleg van teller/noemer/interval; uitleg van een getekend
verschil; Nederlandse decimale weergave. Dit zijn wijzigingen in instructie en
ondersteuning, zonder andere getallen, antwoorden, opgave-identiteiten of
beheersingscriteria. De generatorfamilies, leerdoelen, tiers en versies wijzigen niet.

## Afzonderlijke vervolgvoorstellen, niet uitgevoerd

1. Delen met een decimale uitkomst: eerst een doel en tiers beoordelen, met
   expliciet één decimaal getal als antwoord. Begin bijvoorbeeld met eindige
   decimalen en benoem later pas afronden. Nu bestaat hiervoor geen eigen generator.
2. Delen met een breuk als uitkomst: afzonderlijk beoordelen hoe `5 : 2 = 5/2`
   en een gemengd getal worden gevraagd en gecontroleerd. De breukenmodule heeft
   nu herkenning, gelijkwaardigheid, bewerkingen en breuk van een hoeveelheid;
   geen generator voor een algemene deelsom met breukuitkomst.
3. Inhoudelijk rijkere tabelcontexten: echte grootheden en eenheden ontwerpen,
   inclusief passende domeinen (geen negatieve aantallen of halve personen).
   De huidige algemene meetzin geeft weinig betekenis. Alleen een ander verhaal
   boven dezelfde random getallen zou geen zinvolle uitbreiding zijn.
4. Leerlingproef: twee velden en nulrest op een fysieke iPhone beoordelen met
   leerlingen. Browseremulatie meet bediening en layout, niet taalbegrip.


## Branchcontrole bij oplevering

Op 23 oktober zijn ook de zes nog bestaande Rekenlab-branches via GitHub
vergeleken met main. Alle zes hadden `ahead_by = 0`; er stond geen nieuw
niet-opgenomen werk op die branches. Dit betreft de inventarisatie-/fase-38-
branches, G1, G3, de optellen/aftrekken-bron en `fix/rekenlab-gerichte-feedback`.
De feedbackbranch van PR #77 stond 14 commits achter main. Er was geen open PR
voor parallelle feedbackwijzigingen.
