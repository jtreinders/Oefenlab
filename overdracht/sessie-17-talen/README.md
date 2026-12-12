# Ontwikkelmarathon sessie 17 · Talen

Oplevering in [PR #1341](https://github.com/jtreinders/Oefenlab/pull/1341). Werkpakket P uit [#1290](https://github.com/jtreinders/Oefenlab/issues/1290), branch `codex/talen-nt2-ontwikkelronde`. [#859](https://github.com/jtreinders/Oefenlab/issues/859) vroeg om oefeningen over alle onderdelen van Grammatica: alles.

## Leerlingroutes

| Traject | Ingang | Omvang |
| --- | --- | --- |
| NT2-lab | [NT2-lab](../../site/nederlands/taallabs/nt2/index.html) | 13 lessen, 105 voorbeelden en opdrachten, 26 letters en 13 klinkervoorbeelden. Pre-A1, A1, A2 en B1. |
| Gesprekslab | [Gesprekslab](../../site/nederlands/taallabs/gesprek/index.html) | Vier talen met elk twaalf situaties op A1, A2 en B1. Twee routes en twee leerlingbeurten per situatie. |
| Uitspraaklab | [Uitspraaklab](../../site/nederlands/taallabs/uitspraak/index.html) | Vier talen, twaalf minimale paren, twaalf voorbeeldenreeksen voor klemtoon, ritme en intonatie en 48 audiovoorbeelden. |
| Grammaticalabs | [Nederlands](../../site/nederlands/grammaticalab/index.html) · [Engels](../../site/engels/grammatica/index.html?onderdeel=alles-door-elkaar) · [Duits](../../site/duits/grammatica/index.html?onderdeel=alles-door-elkaar) · [Frans](../../site/frans/grammatica/index.html?onderdeel=alles-door-elkaar) | Gemengde vragen uit bestaande onderdelen, oefeningen per niveau en 72 nieuwe contextopgaven in vier talen. Nederlands heeft ook een ingang via [Spelling, grammatica en stijl](../../site/nederlands/spelling/index.html?onderdeel=context). |

Start in **Vrij proberen**. Voorbeelden, antwoorden en lopende rondes blijven beschikbaar bij werkvormwissels. Uitleg volgt stappen met voorbeelden. In Oefenen laat het lab zien welk antwoord past en waarom. De nieuwe ingangen werken via hun eigen URL. Tegelplaatsing is onderdeel van de integratie.

### NT2

De lessen behandelen alfabet en klank-tekenkoppeling, woordenschat, lidwoorden en meervoud, persoonlijke en bezittelijke voornaamwoorden, vervoeging, volgorde, vragen en ontkenningen, tijd, schooltaal, dagelijks taalgebruik, lezen en luisteren. Leerlingen kunnen zinsdelen ook zonder score verplaatsen. Oefenrondes kiezen zes vragen en geven voorrang aan maximaal drie lastige voorbeelden uit de vorige ronde.

`lessen.mjs` bevat Nederlandstalige lesdata en stabiele les- en oefening-ID's. `arabisch.mjs` bevat een apart woordenboek met instructies, uitleg en vertalingen in Modern Standaardarabisch. De interface toont de Arabische tekst met `lang="ar"` en `dir="rtl"`. Ingebedde Nederlandse taalvormen staan in hun eigen leesvolgorde. Iedere vertaling toont **Menselijke controle nodig**. Een nieuwe steuntaal krijgt een eigen bestand met dezelfde sleutels en een eigen `lang`, schrijfrichting en revisiestatus.

### Gesprekken

De leerling kiest een taal en een situatie. Beide openingsreacties leiden tot een eigen vervolgvraag en afsluiting. De keuzevragen geven feedback over bedoeling, register en de relevante grammaticale valkuil. Een vrij antwoord kan doorgaan als het overeenkomt met de modelzin voor deze beurt. De eenvoudige vergelijking normaliseert witruimte, apostroffen en slotleestekens. Bij Duits telt ook de hoofdletter. Andere vrije antwoorden blijven ongescoord. De leerling kan zijn tekst dan vergelijken met de modellen en zelf een route kiezen. Vrije tekst blijft in het geheugen van de geopende pagina.

### Uitspraak

De doorsnede toont de mondstand met lippen, tanden, tong, gehemelte, neusholte en stemplooien. De overgang tussen uitersten is schematisch en pauzeerbaar. De leerling vergelijkt klanken, onderzoekt duur en energie in een spectrogram en volgt de geschatte grondtoon bij periodiek geluid. Het toonhoogtemodel gebruikt genormaliseerde autocorrelatie tussen circa 70 en 450 Hz. Het spectrogram loopt van 0 tot circa 3 kHz. De grafiek toont relatieve energie, gehoord over de hele clip. De posities en overgangstijd in de doorsnede zijn illustratief. Onderzoeksopdracht voor leerlingen staat bij **Voor de docent**.

De normale en langzame voorbeelden spelen vanuit meegeleverde audiobestanden. De knop **Toestaan en opnemen** activeert pas daarna `getUserMedia`. Een opname duurt maximaal vijftien seconden. Stoppen geeft de microfoon vrij. De opname wordt afgespeeld via een tijdelijke browser-URL. Wissen en het verlaten van de pagina trekken die URL in. Het lab gebruikt geen spraakherkenning en geeft geen fonetische score. De leerling kan zonder microfoon luisteren, nazeggen, het voorbeeldsignaal bekijken en zichzelf vergelijken met de mondstand of het ritmepatroon.

### Grammatica

De bestaande deelpagina’s en talenbanken blijven de bron voor de gemengde opgaven. Per ronde komt ieder beschikbaar onderwerp zo veel mogelijk eenmaal aan bod vóór een tweede vraag uit hetzelfde onderwerp. Oefenen houdt bij welke onderdelen nog herhaling verdienen en bouwt hints af na foutloze antwoorden. Het onderdeel **Grammatica in context** voegt per taal zes herkenopdrachten, zes redactieopdrachten en zes opdrachten voor zinsvolgorde toe. Er staan verschillende werkwoordstijden en taalgebonden grammaticaregels in de redactieopdrachten. De woordvolgordeopdrachten beperken de mogelijke volgorde met blokken en een gerichte instructie. Het oorspronkelijke Nederlandse Grammaticalab houdt 1F, 2F en 3F aan en hergebruikt de classificaties en feedback voor alle dertien doelen.

De contexten bestaan uit korte, voor de oefening geschreven zinnen. De tekstenbank, vrij leesmateriaal en leerstrategieën uit sessie 21 blijven buiten dit werkpakket.

## Techniek en bronnen

De site gebruikt gewone modules en bestaande Oefenlab-opmaak. De drie nieuwe labs laden hun eigen data en lokale voorbeeldspraak. Bij eSpeak NG is de klankweergave synthetisch. Exact timbre, ritme en regionale uitspraak kunnen afwijken van menselijke spraak. De ERK-niveaus zijn docentgerichte inschattingen voor deze taken. Ze kwalificeren een leerling of cursus niet formeel.

- Raad van Europa voor ERK en mondelinge interactie. [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages)
- Instituut voor de Nederlandse Taal voor onder meer woordvolgorde, voornaamwoorden en vervoeging. [e-ANS](https://e-ans.ivdnt.org/)
- Cambridge, grammis en OQLF voor taalgebonden grammatica. [English Grammar Today](https://dictionary.cambridge.org/grammar/british-grammar/) · [grammis](https://grammis.ids-mannheim.de/) · [Vitrine linguistique](https://vitrinelinguistique.oqlf.gouv.qc.ca/)
- International Phonetic Association voor klanknotatie en Praat voor de beschrijving van autocorrelatie. De mondtekening is voor dit lab gemaakt. [IPA](https://www.internationalphoneticassociation.org/content/ipa-chart) · [Praat](https://www.fon.hum.uva.nl/praat/manual/Sound__To_Pitch__ac____.html)
- De audioset is opgebouwd met eSpeak NG 1.51 en FFmpeg. `node bronnen/taallabs/bouw-audio.mjs` herbouwt de bestanden met het spraakgereedschap op PATH. De build vraagt geen webdienst. [eSpeak NG](https://espeak-ng.github.io/espeak-ng/)
- De bestaande Tatoeba-opgaven tonen ook in de mix de bestaande vertaling, maker, zinnummers en licentie. [Taallab-overdracht](../../bronnen/taallab/README.md)

## Controle

Bij de start was `518bcc63` de actuele main. Eerst zijn #859, #1290, de ideeënregisters, de grammaticaoverdracht, de bestaande apps, open PR's en taalgerelateerde Claude- en Codex-branches gecontroleerd. De oudere Claude-branches betroffen bestaande deelonderwerpen, bundeling, Tatoeba en leerhulp. De branch is vóór review bijgewerkt naar main op `95c043f4`. De tussentijdse wijzigingen bevatten geen bewerkingen aan dezelfde taalbestanden.

| Controle | Uitkomst |
| --- | --- |
| `node --test bronnen/taallabs/model.test.mjs` | 7 geslaagd. Dekking lesdata, antwoordvergelijking, herhaling, grammatica-invoer, uitspraakdata en signaalrandgevallen. |
| `node --test bronnen/grammaticalab/tests/*.test.mjs` | 14 geslaagd. Ook de controle op uitsluiting van lesmethodezinnen. |
| `node bronnen/taallab/controleer-zinnen.mjs` | 6.748 bestaande taalitems getoetst aan de beschikbare opmaak-, antwoord- en vervoegingsregels. |
| `python3 bronnen/taallab/bouw.py --check` | 91 deelpagina's en vier bundels actueel. |
| `python3 bronnen/grammaticalab/bouw/bouw_bank.py --check` en `bouw_deellabs.py --check` | Gegenereerde Nederlandse banken en deelpagina’s actueel. |
| `python3 bronnen/grammaticalab/kwaliteit/bank_controle.py` | 14.412 bronzinnen en 1.717 nagekeken records. De bestaande signalen rond naamlabels, lidwoorden en routes staan nog open. |
| `node bronnen/taallabs/bouw-audio.mjs --check` | 393 audiobestanden aanwezig en geldig. |
| `python3 bronnen/taallabs/rooktest.py --beelden controles/sessie-17-talen` | Chromium op 1280, 390 en 320 px. Getest met toetsenbord, opgebouwde zinnen, RTL, audio, onbekend en exact vrij antwoord, twee gesprekspaden, toestemming, geweigerde en ontbrekende microfoon, tijdelijke opname, signaalanalyse en de bestaande grammatica-ingangen. |
| `python3 tools/controleer.py` | Geen fouten. De bestaande waarschuwing voor de animatiebediening van Stereolab blijft zichtbaar. |

De bankcontroles bewaken structuur en afleidbare antwoorden. Ze verifiëren geen natuurlijke formulering of menselijke taalbeoordeling van ieder historisch item. De [bestaande kwaliteitsoverdracht](../GRAMMATICALAB-KWALITEIT-OVERDRACHT.md) beschrijft de signalen bij de Nederlandse bronbank. Nieuwe Arabische vertalingen vragen revisie. Synthetische spraak en de toonhoogtemeting vragen een docentsteekproef. De browsertest gebruikt een gesimuleerde microfoon en mobiele Chromium-vensters.

## Schermafbeeldingen

- [NT2-alfabet met Arabische steun, desktop](../../controles/sessie-17-talen/nt2-alfabet-1280.jpg)
- [NT2-oefenresultaat, mobiel](../../controles/sessie-17-talen/nt2-resultaat-390.jpg)
- [Gesprek in een restaurant, desktop](../../controles/sessie-17-talen/gesprek-restaurant-1280.jpg)
- [Sollicitatiegesprek in het Frans, mobiel](../../controles/sessie-17-talen/gesprek-frans-390.jpg)
- [Mondmodel en spectrogram, desktop](../../controles/sessie-17-talen/uitspraak-doorsnede-en-meting-1280.jpg)
- [Intonatie zonder microfoon, smal mobiel](../../controles/sessie-17-talen/uitspraak-zonder-microfoon-320.jpg)
- [Contextgrammatica Duits, desktop](../../controles/sessie-17-talen/grammatica-context-duits-1280.jpg)
- [Gemengde ontleding Nederlands, mobiel](../../controles/sessie-17-talen/grammatica-mix-nederlands-390.jpg)

## Voor de integratie

| ID | Statusvoorstel | Plaats |
| --- | --- | --- |
| I-021 | In ontwikkeling | Grammaticalab Nederlands met 1F–3F-mix en context via Spelling, grammatica en stijl |
| I-022 | In ontwikkeling | Engels Grammatica: alles met mix, context, tijden en woordvolgorde |
| I-023 | In ontwikkeling | Duits Grammatica: alles met mix, naamvalsvormen, context en werkwoordplaatsing |
| I-024 | In ontwikkeling | Frans Grammatica: alles met mix, context, tijden, congruentie, vraag en ontkenning |
| I-025 | In ontwikkeling | NT2-lab met Arabische taalsteun |
| I-026 | In ontwikkeling | Gesprekslab met vier talen |
| I-027 | In ontwikkeling | Uitspraaklab met vier talen, opname en signaalweergave |

Voor #859 kan de integrator na samenvoeging en groene controles de PR als oplossing registreren. #1290 blijft het werkplan. De bestaande grammatica-ingangen houden hun URL's. Deel links met `?onderdeel=alles-door-elkaar` of `?onderdeel=context` bij de bundels. De drie nieuwe tegels krijgen de volgende gegevens in de catalogus wanneer de integrator ze toevoegt.

```js
{
  vak: "nederlands", onderwerp: "grammatica",
  titel: "NT2-lab", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Leer Nederlandse letters, woorden en zinnen met Nederlandse audio en Arabische taalsteun.",
  zoektekst: "Pre-A1, A1, A2 en B1: alfabet, klanken, woordenschat, grammatica, schooltaal, lezen en luisteren voor anderstalige leerlingen. Arabische uitleg.",
  plaatje: "img/nt2-lab.jpg", bestand: "nederlands/taallabs/nt2/index.html"
},
{
  vak: "nederlands", onderwerp: "formuleren",
  titel: "Gesprekslab", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Voer gesprekken op school, op reis en bij de dokter. Kies een reactie of schrijf die zelf.",
  zoektekst: "Gesprekken op A1, A2 en B1 in het Nederlands, Engels, Duits en Frans. Oefen onder meer kennismaken, winkelen, openbaar vervoer en solliciteren.",
  plaatje: "img/gesprekslab.jpg", bestand: "nederlands/taallabs/gesprek/index.html"
},
{
  vak: "nederlands", onderwerp: "formuleren",
  titel: "Uitspraaklab", soort: "Lab", schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Vergelijk klanken en mondstanden. Luister op jouw tempo en neem jezelf op als je wilt.",
  zoektekst: "Uitspraak in het Nederlands, Engels, Duits en Frans: minimale paren, klemtoon, intonatie, woord- en zinsritme, spectrogram en lokale opname.",
  plaatje: "img/uitspraaklab.jpg", bestand: "nederlands/taallabs/uitspraak/index.html"
},
```

[Drie tegelbeelden van 480 × 240 px](../../controles/sessie-17-talen/tegels/) kunnen naar de drie voorgestelde `site/img/`-paden. Laat daarna de repositorygereedschappen het blok *Over dit onderdeel* en de sitemap en canonicals bijwerken. [Logboekconcepten](logboek-concepten.json) zijn klaar voor de redactiebron na integratie en validatie van de catalogusverwijzingen.
