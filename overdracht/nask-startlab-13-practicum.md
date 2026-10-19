# Practicum 1.3 — C01–C07 ter controle

Branch: `feature/nask-startlab-13-practicum`. Begonnen op main `94dda49`, inclusief
PR #24 (1.1) en #25 (1.2). Tijdens de uitvoering is PR #26 samengevoegd. De
oplevering is daarom gebaseerd op `b8015177bc587900c8f7c674b0181fe54b0c610c`.

## Wat is veranderd

- **C01:** negentien uitlegblokken bij de vier bestaande doelen. Alle twaalf
  materialen hebben naam, vormkenmerken, toepassing en een eigen bestaand model.
  Materiaalkeuze, nauwkeurigheid, bescherming, incidenten, branderonderdelen en
  de drie onderwijsstanden worden uitgelegd met voorbeelden en denkvragen.
- **C02:** de bank heeft Verkennen en Test jezelf. Test jezelf verbergt vooraf
  naam, toepassing, verklarend bijschrift en antwoordverradende labels. In 2D
  én 3D blijft een neutrale vormbeschrijving beschikbaar. Feedback onthult de
  naam pas na een ingevuld antwoord, ook bij een fout; opnieuw proberen en
  doorgaan naar het volgende voorwerp blijven mogelijk. De lijst bedient alle
  twaalf modellen. De bestaande werkbank met drie voorwerpen selecteert in 2D
  en 3D werkelijk het aangeklikte object; eerder geselecteerde informatie wordt
  niet meer hergebruikt. Camera, zoomen en foutterugval blijven beschikbaar.
- **C03:** dertien praktijksituaties, waaronder nauwkeurig afmeten, opvangen,
  zwenken, kleine hoeveelheden, schoonmaken, ondersteunen en vastklemmen. Bij de
  algemene mengvraag zijn meerdere inhoudelijk bruikbare keuzes toegestaan.
  Een beperkte combinatieopdracht gebruikt bestaande modellen: compleet statief
  met voet/staaf plus een klem. Geen nieuwe practicum-engine of echte proef.
- **C04:** alle acht bestaande situaties en zes middelen behouden. Drie extra
  situaties behandelen een onbekende fles, bescherming en heet glas. De leerling
  kiest risico, veilig/onveilig en handeling. Zes incidentvragen koppelen een
  voorziening aan een situatie. Een aparte uitklapbare verkenning legt de
  middelen uit. Herkennen wordt uitdrukkelijk onderscheiden van een echte
  veiligheidsprocedure; school- en docentinstructies blijven leidend.
- **C05:** vijf branderstappen: onderdelen, voorspellen, experimenteren,
  verklaren en nieuwe controlesituaties. Vijf onderdelen zijn in het bestaande
  model aanwijsbaar met muis, toetsenbordknoppen en 3D-raycasting. Drie
  onderzoekssituaties behandelen gas, lucht en rustig verwarmen. De voorspelling
  wordt vergrendeld; de verklaring moet passen bij de gevraagde instellingen.
  Onvoltooide onderzoeken krijgen een aanwijzing. Instellingen, animatie,
  begin/eindbeeld en transparante 3D-doorsnede blijven werken. Gas dicht geeft
  geen vlam. De gele pauzevlam is geen verwarmingsvlam. Het model maakt geen
  geluid. De foto toont vier zichtbare varianten; het model heeft drie
  onderwijsstanden. Geen zelfstandige aansteekopdracht.
- **C06:** 47 nieuwe vragen, totaal 221. Alle 174 bestaande IDs zijn behouden.
  De vier C-doelen hebben 24/28/24/15 varianten (91 samen). De naamloze modellen
  bieden herkenningsvragen in de andere richting; toepassingen, koppelingen,
  risico/handeling, incidentvoorzieningen, onderdelen, voorspellen en verklaren
  zorgen voor inhoudelijke variatie. Verklarende veiligheids- en vlambeelden
  verschijnen bij de gewone vragen pas na een ingezonden antwoord. Lege invoer
  onthult niets. Een optionele hint blijft hulp en levert geen zelfstandig punt.
  De nieuwe sleutel `nask-startlab-practicum-evidence-v1` bewaart vraag-ID én
  opdrachtsoort. Twee verschillende zelfstandige vragen uit twee soorten, met
  een zelfstandig goede laatste poging, vormen voldoende oefenbewijs. Oude
  scores/voortgang blijven behouden en worden niet als dit nieuwe bewijs
  geïnterpreteerd. Ook de gemengde ronde rapporteert C-doelen apart. Vijf van
  zes blijft de rondescore; die wordt niet als beheersing van ieder doel gemeld.
- **C07:** veertien exacte goedgekeurde beeld-ID's. Waar beschikbaar staan
  realistische herkenningsbeelden vóór het model. Technische tekeningen en
  alle modellen blijven beschikbaar. Geen wijzigingen in de catalogus,
  goedkeuringsstatussen, centrale selectie of andere labs; geen nieuwe beelden.

## Beelden en ontbrekende foto's

| Exact ID | Plaats en gebruik |
|---|---|
| `maatcilinder-vergelijking` | Bank, naamloze modelvraag en uitleg 1.3.1/1.3.2; alleen herkenning |
| `bekerglas-vergelijking` | Bank, modelvraag en uitleg 1.3.1; grove schaal, geen afleesopgave |
| `erlenmeyer-vergelijking` | Bank, modelvraag en uitleg 1.3.1; realistisch herkenningsbeeld |
| `rondbodemkolf-vergelijking` | Bank, modelvraag en uitleg 1.3.1; ondersteuning zichtbaar, geen verwarmingsinstructie |
| `reageerbuizen-vergelijking` | Bank, modelvraag en uitleg 1.3.1; buizen in een rek, geen stofherkenning op kleur |
| `reageerbuisknijper-los` | Bank, modelvraag en uitleg 1.3.1/1.3.2; losse foto heeft hier voorkeur |
| `statief-vergelijking` | Bank, modelvraag en uitleg 1.3.1; vorm van steun en klem herkennen |
| `gasbrander-vlamstanden` | Bank, modelvraag, uitleg 1.3.1/1.3.4 en verklaren bij brander; vier zichtbare varianten, geen geluid of aansteekinstructie |
| `practicumwerkplek-veilig` | Introductie 1.3.1; alleen practicumomgeving herkennen |
| `leerling-labjas-veiligheidsbril` | Uitleg 1.3.3 en veiligheidsactiviteit; persoonlijke bescherming herkennen |
| `veiligheidsbril` | Uitleg 1.3.3 en veiligheidsactiviteit; beschermingsmiddel herkennen |
| `gasbrander-lijntekening` | Uitleg 1.3.4 als technische herkenning naast het interactieve model |
| `erlenmeyer-lijntekening` | Technisch beeld bij de uitleg; realistische vergelijking staat in de lesblokken |
| `statief-lijntekening` | Na een juiste combinatie in de eenvoudige opstellingsopdracht |

Alle geselecteerde records hebben op de gecontroleerde main status `goedgekeurd`.
De realistische vergelijkingen zijn in de catalogus geregistreerd als
`vergelijking`; de registratie is niet veranderd in `foto`. De knijper-, bril-,
beschermings- en vlambeelden zijn als foto geregistreerd. Bij uitleg/verkennen
blijven de catalogusbijschriften staan; naamloze vragen gebruiken neutrale
alt-tekst en geen bijschrift. De beschrijvende SVG-tekst blijft zonder foto
bruikbaar. Geteste ontbrekende of niet-goedgekeurde beelden vallen veilig weg.

| Materiaal | Nog gewenst beeld |
|---|---|
| Reageerbuisborstel | Losse realistische foto; nu alleen bestaand 2D/3D-model |
| Reageerbuisrek | Losse realistische foto; wel zichtbaar als context bij de buizen, geen eigen catalogusrecord |
| Statiefklem | Losse realistische foto; nu model en context in de statiefvergelijking |
| Statiefvoet | Losse realistische foto; nu model en context in de statiefvergelijking |
| Gasbrander | Eventueel één losse herkenningsfoto zonder vlamvarianten; de goedgekeurde vierdelige foto en technische tekening zijn beschikbaar |

De overige zeven materialen hebben een bruikbaar realistisch herkenningsbeeld.
De beschikbare lijntekeningen van onder meer reageerbuis en rondbodemkolf zijn
bekeken als alternatief; voor deze bank krijgen de gecontroleerde realistische
vergelijkingen de voorkeur. Bestaande vector- en 3D-modellen zijn behouden.
Dit is een werkvoorraad voor foto's, geen generatieopdracht of beeldgoedkeuring.

## Wijzigingen uit de nieuwste main behouden

PR #26 wijzigde alleen de gebouwde `uitleg.js` en `view2d.js`. De overeenkomstige
bronnen waren nog niet bijgewerkt: de twee bron/site-paren verschilden op main.
Deze PR neemt de drie bestaande uitlegtekeningen (vakken, zintuigen, onderzoek)
en de bijbehorende routering exact over naar de bron. De eigen C-wijzigingen
worden daarbovenop gebouwd. Een rechtstreekse SVG-vergelijking met de nieuwste
main bevestigt dat die drie tekeningen identiek zijn. Dit is noodzakelijke
bronsynchronisatie, geen nieuwe inhoudelijke wijziging aan 1.1 of 1.2.

## Bestanden en controle

Nieuwe modules: `practicum-data.js`, `practicum-lessen.js`, `practicumbank.js`,
`practicum-veiligheid.js`, `practicum-brander.js` en `practicum-vragen.js`.
`practicum.js` blijft de ingang voor de vier bestaande activiteitkaarten.
Noodzakelijke C-integraties staan in `uitleg.js`, `questions.js`, `oefenen.js`,
`app.js`, `stage.js`, `view2d.js`, `view3d.js` en `css/app.css`. De nieuwe flags
`practicum13`, `parts13` en `imageId13` begrenzen de model- en beeldwijzigingen.
De 2D/3D-kaders van C houden ook op mobiel dezelfde verhouding. Bron en site zijn
gebouwd met de bestaande build, zonder nieuwe runtimeafhankelijkheden.

Nieuwe `tests/practicum.mjs` en `practicum-browser.py` draaien mee vanuit de
bestaande dekking- en browseringangen. De bestaande browsercontrole test nu
verkennen én naamloos beantwoorden, alle elf veiligheidskeuzes en een extra
C-ronde. Geen controles van andere onderdelen zijn verwijderd of afgezwakt.

Geslaagd: 16 doelen, 221 vragen, bestaande 500 rondeverdelingen, aanvullende A/B/C-
modeltests; volledige Startlab-browserregressies, 1.1, 1.2 en nieuwe C-routes op
1280 en 390 px; echte 2D/3D-objectkeuze, camera, doorsnede, gas dicht, alle vlammen,
feedback, hints, opslag, geblokkeerde opslag, ontbrekende/niet-goedgekeurde
beelden en WebGL-terugval. Alle zestien uitlegcontroles slagen. De algemene
afsprakencontrole meldt 72 HTML-bestanden in orde; de algemene browsertest
57 pagina's in orde met alleen de twee bekende Schakelingenlab-waarschuwingen.
Cataloguscontrole: 108 records/beelden zonder fouten; bestaande selectietests
geslaagd. `git diff --check` en bron/site-check slagen.

A/B/D-vragen en rondeverdelingen zijn bij vaste toevalsbron exact vergeleken;
alle zestien doeldefinities zijn behouden. Beschermde inhoudsmodules en de
centrale catalogus zijn bytegelijk gebleven. De drie tijdens deze uitvoering
toegevoegde main-tekeningen zijn exact met hun actuele siteversie vergeleken.

Testomgeving: Windows, Python 3.13, Playwright 1.64 en Chromium 156. De bestaande
CI gebruikt haar eigen vastgepinde versies. De centrale cataloguscontrole is
op Windows uitgevoerd met uitsluitend padseparator-normalisatie in een
tijdelijke runner; de controlebron zelf is niet veranderd. De klassieke
bron/sitebouw en browserchecks gebruiken verder de bestaande ingangen.

Beperkingen: geen fysieke leerlingapparaten, schermlezer of klassikale proef.
De volledige NOVA Max-bron is niet meegeleverd; de expliciet opgegeven doelen
zijn uitgewerkt zonder claim van volledige methodevalidatie. Vormbeschrijvingen
en toetsenbordalternatieven zijn technisch getest. De modellen blijven
vereenvoudigingen; dit is geen veilige uitvoerings- of aansteekinstructie.
Geen nieuwe afbeeldingen en geen wijzigingen aan goedkeuringsstatussen.

Achttien screenshots: [overzicht ronde 3](nask-startlab-beelden/ronde3/LEESMIJ.md).
**C01–C07: Ter controle. Niet automatisch samenvoegen of publiceren.**
Onderdeel 1.4 en de referentielabs zijn niet uitgebreid of aangepast.
