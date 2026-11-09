# Grammaticlab fase 6 — uitwerking met bronbriefing

De negen bestaande uitlegonderwerpen hebben nu elk een uitwerking op 1F, 2F en 3F:
herkennen, toepassen en beredeneren. Elk niveau heeft twee eigen voorbeelden,
zichtbare woord-/zinsdeelmarkering, een aanklikbare ontleding met uitleg en een
controlevraag met inhoudelijke feedback. Definitie, herkenningsstrategie, fouten,
uitzonderingen, de oude voorbeeldinspectie en stapbediening blijven beschikbaar.
De uitlegkeuze, geopende voorbeelden en antwoorden blijven bij wisselen bewaard.
De referentieniveaus worden niet als leerjaren gepresenteerd.

## Gebruikte bronnen en grenzen

Alle vier bestanden van het aangeleverde pakket zijn gelezen en vastgelegd in
[bronbriefing-2026-11-09](../../bronbriefing-2026-11-09/LEESMIJ.md): de bronkaart,
implementatieopdracht, JSON-leerdoelen en leesmij. Dit is de analyse van twee boeken
met 44 en 16 PDF-pagina's. **De originele PDF's ontbreken nog steeds.** Er worden
geen boekcitaten, exacte boekregels of geverifieerde hoofdstukgrenzen voorgesteld.
De paginabereiken hieronder zijn verwijzingen uit de briefing, geen zelf
geverifieerde paginaverwijzingen. Ook de genoemde 879 ruwe kandidaten ontbreken;
er zijn geen ruwe boekkandidaten geïmporteerd.

Alle nieuwe uitleg, vragen en voorbeelden zijn zelfstandig geschreven. De bronkaart
stuurt de leerroute: herkennen → toepassen → beredeneren, eerst deelzinnen en dan
hun functie, en vorm en betekenis afzonderlijk controleren. Modaliteit is een
betekenisfunctie; woordvorming krijgt een eigen woordmodel.

## Inhoudsmatrix per leerdoel

A = Grammatica theorie; B = Grammatica opdrachten. Een brede bronverwijzing is
bewust niet verfijnd zonder de PDF. De negen basisdoelen verwijzen in de JSON-kaart
naar A 8–42 / B 3–6; de tabel gebruikt waar mogelijk de thematische bronkaart.

| Leerdoel | Bronkaart | Realisatie en controle |
|---|---|---|
| PV | A 8–19, 40–44; B 3–6 | Tijdproef, voltooid/modaal, hoofdzin apart van bijzin; drie niveaus |
| WG | A 8–19; B 3–6 | Alle werkwoorddelen van één deelzin, gescheiden gezegde; onderscheid met NG |
| Onderwerp en gezegde | A 8–19; B 3–6 | Congruentie, inversie, aparte selectie voor onderwerp en gezegde; behoud OG-model |
| LV | A 20–24; B 3–6 | Volledige groep, afwezigheid en deelzinbinding; betekenisvraag pas na ontleding |
| MV | A 20–24; B 3–6 | Ontvanger tegenover onderwerp en gegeven voorwerp; geen automatische voor-/aan-regel |
| ZN | A 35–39; B 3–6 | Concrete/abstracte woorden, eigennamen en zelfstandig gebruikte infinitief |
| Lidwoord | A 35–39; B 3–6 | De/het/een tegenover voornaamwoord het en telwoord één |
| BN | A 35–39; B 3–6 | Attributief, stoffelijk en predicatief gebruik; verschil met bijwoord |
| VN | A 40–42; B 3–6 | Persoonlijk, bezittelijk en zelfstandig aanwijzend; die/dat met helder antecedent |
| Samengestelde zin | A 28–32; B 7–10 | Drie bestaande aparte uitbreidingsmodules; eigen relaties, lokale grenzen en bijzin als BWB |
| Betrekkelijke bijzin | A 28–32; B 9–10 | Aanvullende die-bijzin, expliciet antecedent, volledige onderwerpselectie en BVB-functie |
| Beknopte bijzin | B 11–12 | Concrete om-te-doelen, eigen infinitief, geen PV, gecontroleerd impliciet onderwerp |
| Actief/passief | B 13–14 | Passieve voltooidvorm met is + deelwoord; onderwerp geen LV; actieve tegenhanger als metadata |
| NG | A 8–19 | Was + tevreden in kandidaatmodule; heel NG als OG-gezegde, geen geforceerd WG |
| Voorzetselvoorwerp | A 20–24; B 3–6 | Rekenen op hulp tegenover plaatsbepaling, passende werk-/leersituaties |
| Woordvorming | A 5–7; B 1–2 | [Afzonderlijk voorstel](../../uitbreidingen/voorstellen.mjs): vrije/gebonden morfemen, samenstelling/afleiding, eigen tekenbereikmodel |
| Modaliteit | B 15–16 | [Afzonderlijk voorstel](../../uitbreidingen/voorstellen.mjs): context, zekerheid/mogelijkheid/verplichting, meerdere mogelijke lezingen |

Woordvorming en modaliteit zijn **niet in de leerlingapp geladen**. De acht eerder
bestaande uitbreidingsuitlegmodules blijven beschikbaar; hun nieuwe generatorvormen
zijn alleen ontwikkelkandidaten. Geen nieuw onderwerp wordt als een van de negen
bestaande antwoordmodellen voorgesteld.

## Generatorverbeteringen

`generate({profile:'source-v1', ...})` is een expliciet kandidaatprofiel in de
bestaande generator. Zonder profielkeuze blijft de historische generatie gelijk.
Het nieuwe profiel heeft versie `scenario-nl-4`; IDs en inhoudshashes zijn nieuw,
beoordelingen worden niet overgenomen. Het profiel:

- kiest extra concrete situaties met onder meer post, kunst, muziek, zorg, onderzoek,
  koken en dagelijkse bezigheden, binnen de bestaande lexicale valentie;
- verlaagt de kans op een adjectief, verwijdert het contextarme duidelijke bij een
  uitnodiging en gebruikt geen willekeurige frequentiewoorden bij inversie;
- gebruikt vaker ik/jij als helder gespreksperspectief in gekoppelde situaties;
- registreert en valideert een expliciet antecedent bij persoonlijke terugverwijzingen,
  ook bij een ondubbelzinnig meervoudig onderwerp; die/dat blijven afzonderlijk gecontroleerd;
- schrijft jij wilt bij normale volgorde; de validator blijft de grammaticale variant
  jij wil accepteren, maar weigert verkeerde persoon/getalcongruentie;
- vervangt zwakke vervolgstappen, zoals bedanken zonder genoemde hulp of een plant
  die zou willen groeien, door passende handelingen;
- bewaart het onderscheid tussen na elkaar, gelijktijdig en oorzaak. Om­dat blijft
  beperkt tot expliciete oorzaakscenario's in de afzonderlijke uitbreiding.

De bronuitbreiding gebruikt `generateExtension({edition:'source-v1', ...})`.
Zij heeft concrete om-te-doelen, inhoudelijk passende locaties, een betrekkelijke
bijzin die relevante informatie geeft, en een afzonderlijke passieve voltooidvorm.
De klassieke editie blijft reproduceerbaar voor de voorgaande fase-6-batch.

Het nieuwe kernprofiel heeft `release:'candidate-only'`: ook technisch gevalideerde
records worden door de productie-export geweigerd. De uitbreidingen hebben hun eigen
`review-only`-status en worden niet door de leerlingbank gelezen. Veiligheidsregels,
woordenbank en huidige productie-export zijn niet gewijzigd.

### Vergelijking van de schrijfprofielen

Voor precies de 150 kernseeds en constructies uit de eindset is ook het klassieke
profiel uitgevoerd. De selectie van seeds is geen willekeurige populatiesteekproef;
de aantallen zijn beschrijvend, geen blinde kwaliteitsscore of causale effectmeting.

| Kenmerk | Klassiek | Bronprofiel |
|---|---:|---:|
| Bijvoeglijke naamwoorden | 62 | 22 |
| Verschillende zelfstandige naamwoorden | 43 | 69 |
| Herhalingen van hetzelfde zelfstandig naamwoord binnen één zin | 31 | 23 |

De resterende herhaling betreft vooral twee genoemde personen. Onduidelijke hij/zij-
verwijzingen worden daar niet geforceerd. Zeven teksten blijven in de inhoudelijke
review op twijfel staan, onder meer door zulke omslachtige herhaling of ontbrekende
context. Die staan niet in de inhoudelijk aanvaarde reviewset.

## Nieuwe batch en blinde docentselectie

**200 unieke nieuwe teksten**, gecontroleerd op afwezigheid in de bestaande
kandidaatbanken, inclusief de vorige fase-6-set:

- 150 kernzinnen: 50 per niveau; alle negen onderwerpen op elk niveau en alle
  60 bestaande constructies. Een onmogelijke BN-opdracht zonder BN wordt niet
  afgedwongen; twee geplande BN-taken zijn naar PV verschoven. Alle 27 cellen blijven gevuld.
- 50 uitbreidingszinnen: zeven hoofd-/bijzin, zeven nevenschikking en zes per
  overige module. Deze gevorderde constructies zijn als 3F-kandidaten ingedeeld,
  geen formele leerjaar- of beheersingsdiagnose. Totaal: 50 op 1F, 50 op 2F, 100 op 3F.

Na lezing zijn grammatica, betekenis, natuurlijkheid, antwoordmodellen en veiligheid
apart vastgelegd in `reviews.json`. 193 kandidaten hebben op deze vijf onderdelen
voldoende; zeven hebben twijfel over natuurlijkheid. Dit zijn oordelen van dezelfde
Codex-auteur, geen docent- of blinde tweede modelbeoordeling. **Geen enkele kandidaat
heeft productie- of docentgoedkeuring gekregen.**

153 kandidaten passen in de ongewijzigde automatische veiligheidswoordenbank.
De overige 47 blijven technisch geblokkeerd, ook wanneer ze inhoudelijk veilig zijn
bevonden. Alle 200 blijven buiten de leerlingexport. `accepted-for-review.json`
is alleen de lijst voor verdere inhoudelijke review, geen exporttoestemming.

De docentselectie bestaat uit **32 kernzinnen en 18 uitbreidingszinnen**. Alle 27
kerncellen zijn erin vertegenwoordigd. De volgorde is vast en gemengd, niet op
kwaliteit gesorteerd. De selectie bevat ook resterende twijfelgevallen, zonder
voorafgaand oordeel in het blinde formulier.

1. [BLIND-50.md](BLIND-50.md) en [blind-50.json](blind-50.json): alleen teksten,
   volledige ID's/hashes, herkomst en lege docentvelden; geen antwoorden of auteursoordelen.
2. [antwoorden-50.json](antwoorden-50.json): apart bestand met generatorantwoorden,
   tekstgerichte referentieantwoorden, tokens en deelzinnen. Open dit pas bij de antwoordcontrole.
3. `candidates.json.gz`: volledige batch (gzip, zoals de historische bank); `answer-audit.json`: vergelijking per onderwerp
   en per zin; `summary.json`: tellingen en beschrijvende stijlvergelijking.

## Onafhankelijke antwoordcontrole

[reference.mjs](reference.mjs) ontvangt **uitsluitend de zinstekst**. Het tokeniseert
zelf en bepaalt groepen, deelzinnen, werkwoorddelen en woordsoorten met een eigen
grammaticaprocedure en de apart vastgelegde lexicale testreferentie. Het importeert
geen generator, runtimelexicon, antwoordfunctie, scenario's of annotaties. Onbekende
woorden worden geweigerd, niet stilzwijgend als zelfstandig naamwoord bestempeld.

De audit vergelijkt 2.100 antwoordsets, 1.851 token-/woordsoortposities en 1.938
zinsdeelrollen. **Geen verschillen** in de eindset. De audit bewaart afzonderlijke
tellingen en verwachte antwoorden per onderwerp en volledige ID. Betrekkelijke en
beknopte bijzinnen, predicatief BN, lege LV/MV/WG en deelzinbinding zijn expliciet
opgenomen. Er is geen onopgelost antwoordverschil in deze gesloten set.

Onafhankelijk betekent hier een andere afleiding uit de tekst, niet een andere
beoordelaar: dezelfde auteur schreef beide implementaties. Deze parser is geen
algemene Nederlandse ontleder en bewijst niets over constructies buiten zijn
expliciete scope. [Testrapport en reproductie](TESTRAPPORT.md).

## Verbeter- en testrondes

Bij de eerste kandidaatcontrole zijn onder meer in het plein, het contextarme de oma,
frequentie bij een modale wens, bedanken zonder genoemde aanleiding en willen groeien
van een plant gevonden. Het nieuwe profiel gebruikt nu passende locaties, andere
persooncombinaties, tijdsbepalingen en samenhangende vervolgacties. De negen uitleg-
onderwerpen zijn tevens op correcte proeven en volledige markeringen nagelezen;
onder meer zelfstandig gebruikt lezen en predicatief stevig worden uitgelegd.

De tekstcontrole is daarna op de volledige nieuwe set herhaald; de vaste eindset
staat los van de historische fase-6-batch. De laatste stijlronde verhoogde het heldere
gespreksperspectief en voegde veilige meervoudige terugverwijzing toe. Daarop zijn
batch, audit, selectie en tests opnieuw uitgevoerd. Twijfel is vastgelegd en niet
veranderd in een automatische goedkeuring.

## Behoud en resterende beperkingen

De 10.000 historische records, 370 eerdere AI-beoordelingen, 100 voorlopige
docentbesluiten, oudere batches en productie-export zijn behouden. De fase-5-tests
controleren hun bestaande behoudshashes; `preserved.json` legt daarnaast de
kandidaatbestanden van de uitgangssituatie vast. De nieuwe batch schrijft geen
beoordeling terug in een historische bank. Oude snapshots blijven leesbaar.

Nog nodig voor vrijgave: docentbeoordeling, bronafstemming op de oorspronkelijke
PDF's waar de briefing onvoldoende detail heeft, gecontroleerde lexicale uitbreiding
van de veiligheidswoordenbank, aparte bankmigratie en expliciete toestemming voor
publicatie. Woordvorming/modaliteit hebben nog geen leerlingantwoordengine.
Beperkte variatie in de nieuwe constructies blijft een ontwerpgrens: bijvoorbeeld
naamwoordelijke kandidaten oefenen nu alleen was tevreden en de passieve
tegenhangers nog niet alle tijden of omzettingsrichtingen.

Er zijn geen browsertests uitgevoerd conform AGENTS.md §3/§9. DOM-controle is geen
bewijs voor echte mobiele layout, Safari, schermlezers of browserfocus. Geen andere
labs, gedeelde sitebestanden, workflows of hosting zijn gewijzigd. PR #420 blijft concept.
Geen merge of publicatie zonder expliciete toestemming.
