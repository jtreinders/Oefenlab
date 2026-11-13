# Toetslab — Nederlands, Duits en Frans voor TL klas 1–2

12 november 2026. Scope door JT goedgekeurd: drie taaltoetsen volgens het
voorstel, elk 40 vragen. Branch `codex/toetslab-talen-onderbouw`, basis
`c33e45a722d851dcb401ca1ee586f44ab5d891c3`. Oplevering via afzonderlijke PR.

## Inhoud

Drie vaste vragenbanken in het bestaande Toetslab, met 20 basisvragen voor
leerjaar 1 en 20 vervolgvragen voor leerjaar 2. De keuze *alle* combineert
beide sets. Onderwerpen zijn afzonderlijk selecteerbaar; bij leerjaar 2
worden niet stilzwijgend de vragen uit leerjaar 1 toegevoegd.

| Bank | Klas 1 | Klas 2 |
|---|---|---|
| Nederlands | Persoonsvorm, onderwerp, werkwoordelijk gezegde; werkwoorden, zelfstandige en bijvoeglijke naamwoorden; hoofdletters, leestekens; eenvoudige tegenwoordige tijd | Lijdend/meewerkend voorwerp; tegenwoordige en verleden tijd; voltooid deelwoord; zinsvolgorde |
| Duits | Persoonlijke voornaamwoorden; sein/haben; regelmatige werkwoorden; lidwoorden; eenvoudige zinnen/vragen; woordenschat | Onregelmatige en modale werkwoorden; nicht/kein; nominatief/accusatief in eenvoudige zinnen; mein; woordenschat |
| Frans | Persoonlijke voornaamwoorden; être/avoir; regelmatige -er-werkwoorden; lidwoorden; enkelvoud/meervoud; woordenschat | Aller/faire; bijvoeglijke naamwoorden; geschreven ontkenning/vragen; mon/ma/mes; futur proche; woordenschat |

Woordenschatcontexten: school, familie, hobby’s, eten en dagelijkse activiteiten.
De voorbeelden zijn zelfgeschreven; geen methodevragen of automatisch
geannoteerde corpuszinnen gekopieerd. Nederlands volgt de gangbare
schoolgrammatica uit Grammaticalab en verwijst daarheen voor oefenen met
zinsdelen/woordsoorten. Grammaticalab zelf is niet gewijzigd.

Dit is een eerste basisselectie, geen volledige dekking van een leerboek,
ERK-examen of referentieniveau. De volgorde bij Duits/Frans kan per methode
verschillen; daarom zijn de onderwerpen selecteerbaar. De RTTI-labels gaan
uit van vooraf onderwezen basisregels; ze zijn geen extern gevalideerde
moeilijkheidsmeting.

| Bank | Vragen | Invullen | Meerkeuze | Koppelen | Zinsvolgorde | Maximum alle vragen |
|---|---:|---:|---:|---:|---:|---:|
| Nederlands | 40 | 30 | 6 | 2 | 2 | 44 |
| Duits | 40 | 32 | 2 | 3 | 3 | 46 |
| Frans | 40 | 34 | 1 | 2 | 3 | 44 |

Iedere vraag heeft een leerdoel, leerjaar, RTTI-label, foutcategorie en
begrijpelijke feedback. Koppelen geeft één punt per juist paar. Invullen en
meerkeuze geven één punt. Zinsvolgorde gebruikt de bestaande schaal met een
halve punt bij een gedeeltelijk juiste volledige volgorde. De opdrachten
geven bij potentieel meerdere zinsvolgordes expliciet aan waarmee je begint
of waar een tijd-/plaatsbepaling moet staan. Er is geen vrije schrijfopdracht
met automatische beoordeling van onbeperkte zinnen toegevoegd.

## Beoordeling van taal

De oude woordcontrole kon diakritische tekens en sommige spelfouten negeren.
De nieuwe vragen kiezen expliciet `exact:'taal'`; bestaande vragen, waaronder
scheikundige namen en formules, behouden hun eerdere interpretatie.

- Spelling, accenten, umlauten, ß, woordgrenzen, koppeltekens en leestekens
  tellen mee. Geen automatische Levenshtein-/typfoutmarge.
- Hoofdletters tellen alleen mee als `hoofdletters:true`: Nederlandse
  eigennamen/volledige overschrijfzin en Duitse zelfstandige naamwoorden.
  Andere invulvragen beoordelen de vorm los van letterkast; dat staat bij
  de invoer. De voorbeelden in de vraag behouden normale hoofdletters.
- Randspaties en meerdere gewone spaties worden genormaliseerd.
  Samengeschreven woorden worden niet gesplitst: `deslivres` is fout.
- Canoniek equivalente Unicode-tekens en rechte/typografische apostrof
  worden gelijk beoordeeld. `école` en `ecole` blijven verschillend;
  `a` en `à` eveneens. `n’aime` en `n'aime` zijn gelijkwaardig.
- Alternatieven staan expliciet in `a`, bijvoorbeeld `cantine`/`réfectoire`
  bij de Franse schoolkantine en `temps libre`/`loisirs` bij vrije tijd.
  De vraag begrenst de antwoordruimte: één vorm, het hele zinsdeel of een
  zelfstandig naamwoord zonder lidwoord. Er wordt geen open vertaalopdracht
  aangeboden waarvoor veel correcte zinnen zouden worden gemist.
- Voor Duits/Frans zijn accent-/umlautknoppen beschikbaar, ook met toetsenbord.
  Zij voegen op de cursorpositie in en bewaren de gewone invoerroute.
  Invoer heeft maximaal 200 tekens; taal en autocorrectie-instellingen zijn
  op de invoervelden gezet. De knoppen zijn na nakijken uitgeschakeld.

## Integratie en behoud

`jaarKeuze:true` laat vaste banken de bestaande jaarselectie gebruiken,
zonder te doen alsof vragen worden gegenereerd. Moeilijkheidsfilters blijven
voor bestaande parametrische banken; de nieuwe banken krijgen die niet.
Bestaande vaste banken veranderen hun filtergedrag niet.

De motor kent de drie vaknamen. Taalaccenten gebruiken de bestaande
Nederlands-/Engels-kleuren, uitsluitend lokaal in Toetslab. Geen gedeelde
CSS, homepage, vakkenoverzicht, terugscript of andere app gewijzigd. De
bestaande homepage-ingang *Oefentoetsen* blijft de ingang; Duits en Frans
zijn nu binnen Toetslab als vak te kiezen. Er zijn geen losse taalapps.

Oefenmodus toont feedback na nakijken; toetsmodus pas na inleveren.
Antwoorden blijven tijdens navigeren staan. Geschiedenis gebruikt de
bestaande afzonderlijke banksleutels, met de nieuwe bank-ID’s
`nederlands-onderbouw`, `duits-onderbouw` en `frans-onderbouw`. Geen nieuwe
opslagstructuur of migratie van oudere resultaten. Zoals bestaand worden
na herladen afgeronde scores bewaard, geen volledige lopende toets.

## Controles

- `talen-antwoorden.cjs`: afzonderlijk geredigeerde referenties voor **alle
  120 vragen**. Dit is een tweede redactionele vastlegging van het model,
  geen claim van een onafhankelijke docentpanelbeoordeling.
- `talen.cjs`: **1.222 beoordelingsgevallen**, inclusief correcte referenties,
  alle expliciete alternatieven, lege/foute/ongeldige antwoorden, alle
  meerkeuzeopties, deelpunten, accenten/hoofdletters, Unicode en apostrof.
  **1.116 filtercombinaties** voor jaar, onderwerp, aantal en open/gesloten.
  Geen mutatie van vraag/antwoord door nakijken.
- Vergelijking met de motor op de basiscommit: **610 bestaande automatisch
  nagekeken vaste vragen** behouden hun volledige scorecontracten voor de
  gecontroleerde juiste/lege antwoorden. Opnieuw slagen de **3.294** gerichte
  beoordelingsgevallen van de 96 algebra-/krachtenfamilies.
- Meetkunderegressie: **103.000 instanties**, **72.000 tekstorakels**, **720**
  foutmodellen afgewezen; 1.344 filtercombinaties. Deze oudere test telt nu
  730 vaste vragen inclusief de 120 nieuwe; dat is geen bewijs van taalinhoud,
  waarvoor de aparte referentielijst dient.
- Gerichte taalbrowsercontrole: **120 vragen op 390, 768, 1280 en 1920 px**,
  vak-/leerjaarfilters, vier invoertypen, echte invul-/keuzebediening,
  accentknop op cursorpositie, heen/terug, uitgestelde feedback, scores,
  herhaald inleveren, historie na herladen en geblokkeerde localStorage.
  Vaste selectie-PRNG: 20261112. Geen consolefouten, 404, externe verzoeken
  of horizontale overloop. Mobiele Duitse invoer ook visueel bekeken.
- Bestaande meetkundebrowser: 36 families op vier breedtes en **1.523 vaste
  vragen-per-niveau**, inclusief alle nieuwe taalvragen; geslaagd.
- `python3 tools/controleer.py`: **123 HTML-bestanden**, alles in orde.
  Bouwuitvoer vergeleken met site; `build.py` heeft geen `--check`-modus.
  `git diff --check` geslaagd. Testartefacten blijven buiten Git in `/tmp`.

Reproduceerbaar vanaf de repositoryroot:

```sh
python3 bronnen/toetslab/build.py
# Vergelijk/kopieer alleen gewijzigde bouwuitvoer uit out/site/toetslab/.
node bronnen/toetslab/tests/talen.cjs
python3 bronnen/toetslab/tests/talen-browser.py --browser /usr/bin/chromium
node bronnen/toetslab/tests/acceptatie.cjs
python3 tools/controleer.py
```

Voor de scorevergelijking: zet de oorspronkelijke motor in een tijdelijk
bestand en geef `TOETSLAB_TALEN_BASIS_ENGINE=/tmp/toetslab-talen-basis-engine.js`
mee. De model-/browserregressies voor vlakke figuren zijn uitgevoerd volgens
BOUWEN.md. Geen nieuwe CI-workflow of dubbele zware matrix toegevoegd.

Touch is Chromium-emulatie. Geen fysieke apparaten, Safari, Firefox,
schermlezer, audio-/luistertoets, spreekvaardigheid of leerlingonderzoek
getest. Dit is geen beveiligde centrale examinering; modellen staan in de
clientcode. De nieuwe vragen zijn inhoudelijk nagelezen, maar vakspecifieke
methodeafstemming en review door taalcollega’s blijven zinvol.
