# Meetprecisie — afzonderlijke integratiekandidaat, nog NO-GO

De bron is onafhankelijk vrijgegeven en gemergd via #348. Deze kandidaat levert
werkende code die alle tien vormen op vijf tiers omzet naar het bestaande
exacte `sequence`-antwoordcontract en de bestaande `unit-values`-presentatie.
Ieder numeriek deel en iedere gecodeerde beslissing is verplicht. Publieke
vragen bevatten geen antwoordmodel. De bestaande corrector controleert elk
deel; foutfeedback verwijst naar het specifieke veld. Drie bronhints blijven
beschikbaar. Geen tweede rekenengine, gewijzigde beloning of nieuw resultaatcontract.

De adapter is bewust nog niet geregistreerd. `poort.mjs` reproduceert met de
actuele productiefunctie uit `adaptive.mjs` de historische tierfilterklem: alle
vijf noodzakelijke signalen zijn aanwezig, maar G2 ziet op T5 alleen T5-bewijs.
Alleen T5 verplicht stellen zou lagere denkhandelingen onbewezen laten. Dit is
een daadwerkelijk getoetste productie-NO-GO; een groene adaptertest is geen
vrijgave van de 61e vaardigheid. `primaryEvidenceEligible` blijft false.

Nog nodig vóór Ready for review/activering:

1. Integreer het reeds beoordeelde bewijsbehoudvoorstel uit 4I in de bestaande
   planner, zonder lagere ondersteuning voor hogere promotie te tellen. Toets
   bereikbaarheid, structurele fouten, voorkennis, verval en nieuwe G3-herhaling.
2. Sluit de bronrenderer en seriële route op de runtime aan, met registratie van
   werkelijk gebruikte representaties bij het eerste antwoord. Seriële
   schaalinterpretatie wordt geen visuele waarnemingsclaim. Behoud concepten,
   hints en oorspronkelijke antwoorden bij wisselen en hervatten.
3. Registreer pas daarna rk.m.010; behoud het volledige oude 2.8-cohort en kies
   pas bij geslaagde integratie een nieuw versienummer. Geen fictieve 2.9.0-GO.
4. Laat de volledige bestaande Rekenlab-workflow draaien op die stabiele
   integratiebranch. De actuele workflow is `.github/workflows/rekenlab.yml`
   met `workflow_dispatch` op een branch; zij omvat modellen en browsermatrices.
   Deze is hier niet gestart omdat de bovengenoemde noodzakelijke poorten nog
   aantoonbaar falen. Geen publicatieworkflow starten.

## Bevroren 2.8.0 en werkelijk getest

De volledige 2.8.0-baseline bestond al in `bouwronde4f/v28-baseline.json`,
onafhankelijk vastgelegd vanaf productiecommit `ed1bcfe`. Deze is niet herschreven.
De bestaande `controleer-280.mjs` is gericht opnieuw uitgevoerd en bevestigt
alle bevroren vraagmodellen én zestig hervatte en afgeronde sessies met de
ongewijzigde resultaat-1.0-ontvanger. Geen historische vraag of sessie gewijzigd.

`node --test bronnen/rekenlab/meetprecisie-integratie/adapter.test.mjs`:
twintig combinaties van bronvorm/representatie via het onafhankelijke 4H-orakel,
centrale corrector, verplichte delen, ontbreken publieke antwoorden en
uitschakeling primaire credit; plus de echte tierfilterreproductie groen.
Deze tests bewijzen correcte adaptercode en een gesloten integratiepoort,
geen geslaagde adaptieve of browserintegratie. Geen productieversie verhoogd.
