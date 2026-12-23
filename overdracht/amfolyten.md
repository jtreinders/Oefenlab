# Amfolyten 6 vwo

## Stand 23 december 2026 (#982)

- Labstijl: werkblad links, één beeld rechts. Vrij proberen heeft vier weergaven voor negen amfolyten.
- Ook #1582 is hierin verwerkt: één leerpad, vakjargon naar *Voor de docent*, en het verdelingsdiagram als kaartplaatje (480 × 240).
- Leerpad van acht stappen: zes met gemaakte vragen, dan negen rekenopgaven en vijf casussen. Oude voortgang gaat mee.
- Uitleg: zeven stappen voor elke amfolyt, met getallen uit het model.
- Nieuwe stelsels: oxaalzuur, zwaveligzuur en citroenzuur. HS⁻ staat niet meer bij de amfolyten in het leerpad, omdat *Zuren en basen* het tot de basen rekent.

### pKz-waarden en controle

| Stelsel | pKz-waarden | Bron | Binas |
|---|---|---|---|
| Fosforzuur | 2,16 · 7,21 · 12,32 | Binas tabel 49 (screenshots JT, oktober) | gecontroleerd |
| Koolzuur | 6,35 · 10,33 | Binas tabel 49 (screenshots JT, oktober) | gecontroleerd |
| Oxaalzuur | 1,25 · 3,81 | CRC Handbook, 84e editie | akkoord JT 23-12-2026 |
| Zwaveligzuur | 1,85 · 7,20 | CRC Handbook, 84e editie | akkoord JT 23-12-2026 |
| Citroenzuur | 3,13 · 4,76 · 6,40 | CRC Handbook, 84e editie | akkoord JT 23-12-2026 |
| Glycine | 2,34 · 9,60 | uit #991, bron niet vastgelegd | akkoord JT 23-12-2026 |
| Zwavelzuur | −3 (schatting) · 1,99 | pKz₂: CRC; pKz₁: uit #991 | 1,99 akkoord JT 23-12-2026 |

Wijkt een waarde af, pas dan `STELSELS` in `bronnen/amfolyten/stelsels.mjs` aan en zoek de waarde ook in `casussen.mjs`, `rekenen.mjs` en de tabel in `index.html`. Zet daarna `binas` op `true`.

---

*Hieronder: geschiedenis van de eerste versie (oktober 2026). Het scherm en de bestandslijst zijn daarna veranderd.*

## Status op 25 oktober 2026

PR #202, branch `codex/amfolyten-6vwo-fase1`. De gevraagde lokale acceptatie is geslaagd. De opdracht van JT autoriseert een eigen proefversietegel en publicatie via het bestaande mergebeleid. De eerdere ontwikkelblokkades zijn hieronder vervangen door concrete resultaten en begrensde proefversiescope. Ready en merge volgen uitsluitend na controle van de actuele PR/CI; de definitieve merge- en CI-status staat in PR #202.

Uitgangspunt: PR-head `9e541b117b97d7ed64df3d93b1698506a8545e05`, met de actuele `main` `9fbb23ecc3605755cf9956ed035d8ba0622c3546` al als voorganger. Het gemergede Bufferlab blijft behouden. Open PR's #195, #197, #198, #200, #201, #204 en #205 betreffen Elektrochemie; #207 Enzymen; #196 het eerdere Bufferontwerp; #191 Rekenlab; #183 Weerlab; #162 Homepage-ontwerp. Geen noodzakelijke voorganger voor Amfolyten. Controle herhalen direct vóór merge.

## Wat leerlingen krijgen

- Drie bestaande tabbladen: Oefenen, Vrij proberen en Uitleg.
- Vier begripsvragen, zes rekenopgaven met acht tussenstappen, drie casussen met twaalf stappen en drie bereidingscontexten met zes stappen. Bestaande functionaliteit blijft beschikbaar.
- Herkennen van HCO₃⁻, H₂PO₄⁻ en HPO₄²⁻ als amfolyt; reacties met water; Kz/Kb, pKz, [H₃O⁺], concentratieverhoudingen en interpretatie van verdelingsdiagrammen.
- Volledige ideale fosfaatberekening voor NaH₂PO₄ in water, los van het diagram bij opgelegde pH.
- Vier schematische protonanimaties: fosfaat/carbonaat als zuur/base, met pauze, herstart, automatische stop en verminderde beweging.
- Lokale voortgang voor rekenleerpad, casussen, contexten en het begripsvraagnummer. Opslag gebruikt uitsluitend `amfolyten_`-sleutels en is fouttolerant. Niet-ingediende antwoorden en vrije instellingen worden bewust niet bewaard.
- Eigen tegel bij Scheikunde → Zuren en basen: Amfolyten, Proefversie, 6 vwo. Kaartplaatje is een echte opname van de protonoverdracht, 480 × 240 jpg.

## Herstelde fouten en didactiek

- Bij protonopname wijst de pijl nu naar de amfolyt. De eindproducten kloppen en de animatie blijft bij de eindtoestand staan.
- Enter op een numeriek antwoord activeert niet langer onbedoeld ook de volgende stap door focusverplaatsing.
- Antwoordcontrole accepteert decimale komma en e-notatie, maar weigert lege invoer, hexadecimale notatie, oneindigheid en spaties tussen cijfers. De absolute ondergrens die nul bij zeer kleine antwoorden kon accepteren is verwijderd.
- pH/pKz worden op twee decimalen beoordeeld (absolute marge 0,0051); andere waarden met 2,5% relatieve marge. Het eerdere percentage op logaritmische pH-antwoorden was te ruim.
- Een leerling hoeft geen numerieke evenwichtssolver na te bouwen. De bereidingscasus vraagt de benadering ½(pKz₁+pKz₂) ≈ 4,69 en laat vergelijken met de volledige modeluitkomst ≈ 4,70.
- Uitleg begint met een voorbeeld, verklaart proton, massabalans en ladingsbalans, en onderscheidt opgelegde pH, amfolytbenadering en volledig model. De verouderde claim dat de bereidingsberekening ontbreekt is verwijderd.
- Alle stappen blijven geblokkeerd tot een goed antwoord. Hints en feedback met symbool en vet oordeel ondersteunen zelfstandig oefenen.
- Tabbladen werken met pijlen, Home en End. Alle invoer en knoppen blijven via toetsenbord bereikbaar. De gedeelde terugknop blijft vrij van de koptekst op tablet en mobiel.
- De pH-schuif heeft stappen van 0,01, zodat ook de opgegeven pKz₂ = 7,21 ingesteld kan worden.
- De volledige HTML/JS-bron staat nu onder `bronnen/amfolyten/`; `build.py --check` en de broncontrole vergelijken alle tien appbronnen plus negen gegenereerde .js-varianten. Geen wijzigingen aan andere labs, gedeelde bestanden of workflows.

## Onafhankelijke chemische controle

De productiecode gebruikt loggewichten en bisectie in pH. `onafhankelijk.test.mjs` gebruikt onafhankelijk daarvan een polynoomvergelijking en bisectie in [H₃O⁺]. Acht concentraties van 10⁻¹² tot 3 mol/L geven overeenstemmende pH (verschil < 10⁻⁸).

Gecontroleerd: totale fosfaatconcentratie; [H₃O⁺] + c = [OH⁻] + [H₂PO₄⁻] + 2[HPO₄²⁻] + 3[PO₄³⁻]; de drie afzonderlijke Kz-evenwichten; Kw; en beide verdelingsdiagrammen bij pH 0–14. De onafhankelijke grafiekcontrole rekent rechtstreeks met producten van zuurconstanten, zonder de loggewichten van de app te gebruiken.

Alle zes waterreacties in de grafiek en alle vier animatiereacties zijn op atoom- en ladingsbehoud gecontroleerd. Zuurgedrag levert H₃O⁺ en de geconjugeerde base; basegedrag levert OH⁻ en het geconjugeerde zuur. Voor H₂PO₄⁻ overheerst zuurgedrag; voor HPO₄²⁻ basegedrag.

Publicatieherstel: de app laadt uitsluitend gegenereerde `.js`-modules. De oorspronkelijke `.mjs`-URL’s blijven bestaan. De Chromiumacceptatie serveert `.mjs` bewust als `application/octet-stream` en bewijst dat de app daarvan onafhankelijk blijft. Zo is geen hosting- of workflowwijziging nodig.

## Uitgevoerde controles

Resultaten staan onder `bronnen/amfolyten/controle/`.

| Controle | Resultaat | Bewijs |
| --- | --- | --- |
| Volledige Node-tests Amfolyten | 27 geslaagd, 0 mislukt | `node.txt` |
| Regressie van gemergede Bufferlab | 99 geslaagd, 0 mislukt | `buffers-node.txt` |
| Volledige bron/buildcontrole en `test_build.py` | Geen verschillen of ontbrekende imports/scripts | `broncode.txt` |
| `tools/controleer.py` na toevoegen tegel | 107 HTML-bestanden, 41 onderdelen; alles in orde | `repository.txt` |
| Controleregels | Geslaagd | `controleregels.txt` |
| Volledige `tools/browsertest.py` | 90 pagina's, 0 fouten; twee bekende waarschuwingen Schakelingenlab | `website.txt` |
| Auditbrowser | Geslaagd | `audit-browser.txt` |
| Bedieningsbrowser | Geslaagd | `bediening-browser.txt` |
| Ruimtebrowser | Geslaagd | `ruimte-browser.txt` |
| Animatieherstel | Geslaagd | `animatie-herstel-browser.txt` |
| Amfolyten Chromium | Desktop 1440×900, tablet 820×1180, mobiel 390×844: alle oefenstappen, invoer, herladen, toetsenbord, vier animaties, pauze/reset, tabstop en verminderde beweging geslaagd | `browser.json`, `browser.txt` |
| Netwerk en console Amfolyten | Geen JS-/consolefouten, externe verzoeken of ontbrekende bestanden, op alle drie formaten | `browser.json` |
| Geblokkeerde/beschadigde localStorage | Bruikbaar zonder crash; beantwoording blijft werken | `browser.json` |
| Visuele nacontrole | Alle drie tabs op alle drie formaten; geen horizontale overloop of bedekte koptekst | `visueel.txt` en negen tabscreenshots |
| Startpagina na nieuwe tegel | Bestaande volledige B2-regressie, catalogus, filters, afbeeldingen, toetsenbord, breedtes en zoom | `homepage.txt`, `homepage/results.json` |

Extra bron-/modelcontroles uit de bestaande afbeeldings-CI zijn ook uitgevoerd: Nask-broncontrole, Stoffenonderzoekslab-modeltests en afbeeldingscatalogus/selectietests. Ook de bestaande laadherstel-, Stoffenonderzoekslab-browsercontrole (226 schermen/vragen) en animatietests zijn geslaagd (`ci-*.txt`). De Nask-uitlegcontroles (16 leerdoelen) en kooktrajectcontrole (6 samenstellingen × 5 fasen) slagen eveneens. Een schrijvende bouwstap van Stoffenonderzoekslab werd door automatische review geweigerd vanwege de expliciete scopescheiding. Als veilig alternatief zijn uitsluitend lezend alle bestaande bronkopieën en gegenereerde JS/GHS-bestanden met de buildverwachting vergeleken; die zijn identiek (`extra-broncontrole.txt`). Geen ander lab is gewijzigd.

De sitebrede waarschuwingen betreffen uitsluitend de in AGENTS.md bekende mobiele overloop van Schakelingenlab en practicum. Deze zijn niet veranderd.

## Visuele beoordeling

45 appbeelden: per schermformaat drie volledige tabbladen plus start, pauze en eindtoestand van vier animaties. Wit/licht, gedeelde lettertypen en scheikundekleur, leesbare tekst en duidelijke feedback. Tablet gebruikt twee kolommen waar dat past; mobiel schakelt naar één kolom. Grafiekwaarden staan ook als tekst in een tabel. Op telefoon is scrollen in de lange leerpaden nodig; niets wordt verborgen om de pagina korter te maken. De terugknop overlapt de titel niet meer. Het kaartplaatje toont de kenmerkende protonoverdracht, zonder instellingen.

## Grenzen van deze proefversie

- Ideale concentratiemodellen bij 25 °C. Geen activiteiten/ionsterktecorrectie, andere temperaturen of CO₂-uitwisseling met lucht. Vooral bij hoge zoutconcentraties is het model geen exacte experimentele voorspelling.
- Solver ondersteunt uitsluitend NaH₂PO₄ in water: rekenkern 0 < c ≤ 3 mol/L; leerlinginvoer begrensd op 0,0001–1 mol/L. Geen willekeurige amfolytmengsels of titraties.
- Opgaven geven hun referentiewaarden expliciet: fosfaat pKz 2,16 / 7,21 / 12,32; koolzuursysteem 6,35 (schijnbaar voor CO₂(aq)+H₂CO₃) / 10,33; Kw = 10⁻¹⁴. Deze ronde bevestigt de interne chemische consistentie, niet overeenkomst met een specifieke BINAS-editie; die editie en het leerboek zijn niet beschikbaar in de repository. Gebruik de opgegeven waarden.
- Animatie toont symbolische overdracht van één H⁺, geen kinetiek of vrije protonen in echt water. De 48 fosfaatstippen zijn afgeronde fracties; kleine minderheidsvormen kunnen onzichtbaar blijven. Water, ionen en tegenionen hebben geen gezamenlijke deeltjesschaal.
- Geschikt als afgebakende oefenproef voor 6 vwo, geen claim op volledige leerboek-/examendekking. Geen leerlingproef of beoordeling door een tweede docent uitgevoerd; dat blijft nuttig vóór uitbreiding naar een definitieve versie.
- Getest met Chromium 154.0.8037.57 en Node 24.19.0. Geen afzonderlijke Safari-/Firefox- of fysieke telefooncontrole. De bestaande CI gebruikt haar eigen browser- en Nodeversies.
- De centrale workflows zijn ongewijzigd. Er is geen nieuwe automatische Amfolyten-workflow toegevoegd; de appacceptatie is lokaal volledig uitgevoerd. Handmatige hosting/publicatie is niet uitgevoerd.

## Herhalen

Zie `bronnen/amfolyten/README.md` voor bronbouw en appcontroles. In deze cloudomgeving moesten echte Node-testprocessen en Chromium buiten de procesbeperking draaien. Voor de ongewijzigde sitebrede Python-browsertests is tijdelijk buiten de repository het geïnstalleerde `/usr/bin/chromium` met nieuwe headlessmodus geselecteerd; testinhoud en assertions zijn niet veranderd.

Na een eventuele merge loopt uitsluitend de bestaande gecontroleerde nachtpublicatie. Controleer mergecommit en CI op main volgens AGENTS.md; versnel of wijzig de publicatieroute niet.
