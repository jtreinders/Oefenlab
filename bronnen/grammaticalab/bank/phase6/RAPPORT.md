# Grammaticlab fase 6 — uitleg en constructies

De negen bestaande onderwerpen hebben een uitlegstructuur met definitie,
herkenningsmethode, twee nieuwe gemarkeerde voorbeelden, fouten, uitzonderingen en
controlefeedback. Acht afzonderlijke uitbreidingsmodules staan in dezelfde
uitlegkeuze. De bestaande voorbeeldinspectie en stapbediening blijven beschikbaar.
Nieuwe oefeningen zijn uitsluitend ontwikkelkandidaten en komen niet in de
leerlingexport. De bestaande generator en zijn 60 constructies blijven intact.

## Bronnen en herkomst

**Grammatica theorie** en **Grammatica opdrachten** zijn niet beschikbaar gevonden.
Gecontroleerd: repositorybestanden, `/workspace/library-files` en
`/workspace/shared/downloads`. Er waren geen bijlagen in deze opdracht.
Er is geen inhoud uit deze documenten verzonnen of als geraadpleegd opgevoerd.
Alle nieuwe uitleg en voorbeelden zijn zelfstandig geschreven. De bestaande eigen
vakinhoud en docentfeedback uit de opdracht vormen het vertrekpunt. Afstemming op
de twee documenten moet alsnog plaatsvinden zodra ze beschikbaar zijn.

## Geïmplementeerde scope

| Module | Generatie en annotatie | Bewuste grens |
|---|---|---|
| Hoofdzin/bijzin | Mededelende hoofdzin met terwijl-bijzin; per deelzin eigen onderwerp, PV, WG en LV; bijzin tevens BWB | Geen willekeurige woordvolgorde of onbeperkte inbedding |
| Nevenschikking | Twee volledige hoofdzinnen met en; expliciete onderwerpen en persoonsvormen | Geen samentrekking of weggelaten onderwerp |
| Onderschikking | Redengevende omdat-bijzin met vastgelegde relatie en BWB-functie | Geen want/omdat-verwisseling; alleen geselecteerde situaties |
| Betrekkelijk | Aanvullende die-bijzin bij persoonsantecedent; antecedent-ID en BVB-functie; volledige onderwerpselectie inclusief bijzin | Dat, wie, wat en betrekkelijke bijwoorden zijn alleen in de uitleg besproken, niet gegenereerd |
| Beknopt | Om-te-groep; eigen infinitief, geen PV of uitgedrukt onderwerp, expliciete verwijzing naar hoofdzinonderwerp | Alle 15 zinnen hebben betekenistwijfel en blijven buiten de aanvaarde set |
| Actief/passief | Passieve tegenhanger van 15 actieve taakzinnen; wordt + deelwoord als WG, ondergaande zaak als onderwerp, door-groep als BWB | Alleen tegenwoordige tijd; actieve tegenhanger is tekstmetadata, geen tweede zelfstandig bankrecord |
| Naamwoordelijk | Is + tevreden; koppelwerkwoord en naamwoordelijk deel samen NWG; OG geeft het hele gezegde | Geen WG of LV bij dit NWG; andere koppelwerkwoorden alleen in uitleg |
| Voorzetselvoorwerp/bepalingen | Wachten op hulp = VV; in de werkplaats = BWB; aparte antwoordsets | Geen automatische beslissing over willekeurige voorzetselgroepen; BVB tevens in betrekkelijke constructie |

De uitbreidings-API staat in `site/nederlands/grammaticalab/extensions.mjs`:
`generateExtension`, `extensionAnswer`, `validateExtension`, `checkExtension`.
Zij hergebruikt de bestaande exacte tokencontrole, maar wijzigt `answers.mjs`,
`engine.mjs`, `annotations.mjs`, catalogus en historische antwoordmodellen niet.
De negen oefenkeuzes blijven gelijk; uitbreiding van de uitlegkeuze geeft geen
exportrecht. Iedere nieuwe constructie wordt volledig opgebouwd en gevalideerd
voordat de generator haar teruggeeft.

Elk record bevat woordsoorten, token-ID's, doeldeelzin, rollen per deelzin,
deelzinrelaties en antwoordmodellen. Bij een betrekkelijke bijzin betekent
`main.tokens` de lokale hoofdzindelen; `main.subject` bevat ook de ingebedde
bijzin. Bij de beknopte bijzin is `implicitSubject` een controleverwijzing,
geen uitgedrukt onderwerp. `te` is apart als infinitiefmarkeerder geannoteerd.
Deze annotatie heeft een eigen versie en wordt niet stilzwijgend in de historische
inventaris of bank geïmporteerd.

## Natuurlijk Nederlands en de 200 kandidaten

Eerst zijn 200 unieke kandidaten gegenereerd: 80 uit de bestaande generator
(alle 60 constructies) en 120 uitbreidingen (acht modules × vijftien situaties).
De nieuwe generator gebruikt samenhangende situaties, passende oorzaken en
achtergrondhandelingen. Hij vermijdt toegevoegde adjectieven en herhaalde
onderwerpnamen in bijzinnen; die heeft een expliciet antecedent. Naamwoordelijke
zinnen hebben vanzelfsprekend een betekenisvol predicatief bijvoeglijk naamwoord.

Daarna zijn de teksten gelezen en per zin vijf afzonderlijke oordelen vastgelegd:

| Controle | Voldoende | Twijfel |
|---|---:|---:|
| Grammatica | 200 | 0 |
| Betekenis | 175 | 25 |
| Natuurlijkheid | 164 | 36 |
| Antwoordmodellen | 200 | 0 |
| Veiligheid, inhoudelijk gelezen | 200 | 0 |

164 zinnen zijn inhoudelijk bruikbaar voor verdere review; 36 twijfelgevallen
staan niet in `accepted-for-review.json`. Hieronder vallen alle vijftien
beknopte zinnen met het onvoldoende gemotiveerde doel *om op tijd te stoppen*,
contextafhankelijke werkplaatsen, twee gelijktijdige verfhandelingen en elf
bestaande-generatorzinnen met context- of formuleringstwijfel. Geen twijfelgeval
is herschreven binnen deze vastgelegde batch. De selectie van 50 bevat achttien
bestaande-generatorzinnen en vier per uitbreidingsmodule, inclusief duidelijk
gemarkeerde twijfelgevallen voor docentbeoordeling.

**Dit zijn oordelen van dezelfde Codex die de implementatie schreef.** Geen
blinde tweede beoordeling, geen nieuwe docentgoedkeuring en geen toestemming
voor productie. De tweede tekstgerichte rolreferentie is een afzonderlijke
implementatie van dezelfde auteur, geen onafhankelijk persoon of model.
De automatische veiligheidspoort is evenmin omzeild: slechts 93/200 kandidaten
passen al in de bestaande gesloten veiligheidswoordenbank. Onbekende woorden
maken de andere 107 technisch ontoelaatbaar voor de bestaande export, ook als
de tekst inhoudelijk veilig is beoordeeld. Die woordenbank is ongewijzigd.

## Reviewbestanden en vervolgstap

- `candidates.json`: alle 200 teksten en annotaties, automatische controles apart.
- `reviews.json`: vijf afzonderlijke inhoudelijke oordelen per teksthash.
- `selected-50.json` en [SELECTIE-50.md](SELECTIE-50.md): vijftig geselecteerde
  nieuwe zinnen, antwoorden en lege docentvelden. Geen geschikt importbestand
  voor de oude bank: er worden geen historische beoordelingen mee overschreven.
- `accepted-for-review.json`: uitsluitend de 164 zonder inhoudelijke twijfel;
  `release:false` geldt voor de hele set.
- [TESTRAPPORT.md](TESTRAPPORT.md): tests, reproductie en beperkingen.

Voor leerlinggebruik zijn bronafstemming, docentbeoordeling, uitbreiding van de
veiligheidswoordenbank met eigen controle, een expliciete bankmigratie en
onderwerpgebonden vrijgave nodig. Ook de nieuwe uitleg moet nog visueel en met
hulptechnologie worden beoordeeld. PR #420 blijft concept; geen merge of publicatie.
