// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds` van lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen of onderzoeken.
import './uitleganimaties.js';
import '../regeltechnieklab/uitleganimaties.js';
import '../elektrische-voertuigenlab/uitleganimaties.js';

const ONDERZOEK = 'Een onderzoeksopdracht. De uitkomst vind je door zelf te meten.';

export const HULP = {
  'positie-reflective': {
    snap: '<p>Bekijk de zender en ontvanger in de doorsnede. De led geeft een bundel af. Hoeveel licht terugkomt bij de ontvanger hangt af van het doel en de afstand. De getekende lichtbeweging is vertraagd.</p>'
  },
  'encoders-magnetic': {
    snap: '<p>De Hall-chip meet twee richtingen van hetzelfde magneetveld. Samen wijzen die naar de hoek van de draaibare magneet. Vergroot de luchtspleet tot het veld te zwak wordt.</p>'
  },
  'druk-mano': {
    snap: `<p>Hoe meet je druk met alleen maar <strong>water in een buis</strong>? Dat zie je als je in een doorzichtige slang blaast.</p>
      <div data-uh-anim="meet-rietje"></div>
      <p>Een U-buismanometer in de werkplaats is precies zo’n slang, met een schaal erachter.</p>`
  },
  'druk-bourdon': {
    snap: `<p>Een gebogen buis die rechter wil worden als er druk in komt: dat ken je van een <strong>feesttoeter</strong>.</p>
      <div data-uh-anim="meet-toeter"></div>
      <p>Zo’n buis zit achter de wijzerplaat van bijna elke ronde drukmeter.</p>`
  },
  'druk-membrane': {
    snap: `<p>Een <strong>membraan</strong> is een dun, strak vel dat kan doorbuigen. Je kunt het nadoen met huishoudfolie over een kom.</p>
      <div data-uh-anim="meet-folie"></div>
      <p>In de sensor duwt geen vinger, maar de vloeistof zelf, over het hele vel tegelijk.</p>`
  },
  'druk-formule': {
    snap: `<p>Overdruk en absolute druk gaan over dezelfde lucht. Alleen het <strong>beginpunt</strong> van de meting is anders. Kijk naar een vaas op een tafel.</p>
      <div data-uh-anim="meet-tafel"></div>
      <p>In het beeld kies je zelf welke van de twee je wilt aflezen.</p>`
  },
  'druk-onderzoek': { geen: ONDERZOEK },
  'temperatuur-tc': {
    snap: `<p>Een thermokoppel geeft alleen een <strong>verschil</strong> tussen twee temperaturen. Waarom is de tweede plek dan zo belangrijk? Kijk naar twee kinderen op een trap.</p>
      <div data-uh-anim="meet-trap"></div>
      <p>Het bovenste kind is de meetlas, het onderste is de referentielas bij de meter.</p>`
  },
  'temperatuur-pt': {
    snap: `<p>Waarom komt stroom lastiger door <strong>warm</strong> metaal? Stel je voor dat jij de stroom bent en door een drukke gang moet.</p>
      <div data-uh-anim="meet-gang"></div>
      <p>De mensen in de gang zijn de deeltjes van het platina. Jij bent een elektron.</p>`
  },
  'temperatuur-ntc': {
    snap: `<p>Bij een NTC gaat de weerstand juist <strong>omlaag</strong> als het warmer wordt. Dat komt doordat er meer ladingen gaan meedoen. Vergelijk het met een wachtkamer.</p>
      <div data-uh-anim="meet-stoelen"></div>`
  },
  'temperatuur-ir': {
    snap: `<p>Temperatuur meten zonder iets aan te raken: dat doe jij ook bij een <strong>kampvuur</strong>. Let ook op de twee pannen.</p>
      <div data-uh-anim="meet-kampvuur"></div>
      <p>Jouw huid is hier de detector. De meter heeft er nog een lens voor.</p>`
  },
  'temperatuur-formule': {
    snap: `<p>Waarom staat er 63% en niet gewoon 100%? Omdat een sensor steeds <strong>langzamer</strong> naar zijn eindwaarde gaat, net als thee die afkoelt.</p>
      <div data-uh-anim="regel-theetijd"></div>
      <p>De thee koelt af. Een sensor in warm water wordt juist warmer, maar de vorm van de lijn is hetzelfde.</p>`
  },
  'temperatuur-onderzoek': { geen: ONDERZOEK },
  'debiet-venturi': {
    snap: `<p>Sneller stromen geeft een <strong>lagere</strong> druk. Dat voelt vreemd. Met twee blaadjes papier kun je het zelf zien.</p>
      <div data-uh-anim="meet-papieren"></div>
      <p>De nauwe keel van de venturi is de plek waar de meeste snelheid is.</p>`,
    voorkennis: [{ stap: 'druk-formule', tekst: 'Van meting naar waarde bij Drukmeting', waarom: 'Daar zie je wat een drukverschil is.' }]
  },
  'debiet-flange': { geen: 'Hetzelfde idee als bij de venturimeter. Daar staat een knop met uitleg.' },
  'debiet-rota': {
    snap: `<p>De vlotter zweeft op een vaste hoogte, zolang de stroming gelijk blijft. Dat werkt net als een <strong>pingpongballetje</strong> boven een föhn.</p>
      <div data-uh-anim="meet-pingpong"></div>
      <p>In een rotameter loopt de buis naar boven toe wijder uit. Daarom vindt de vlotter steeds een nieuwe plek.</p>`
  },
  'debiet-mag': {
    snap: `<p>Water dat spanning opwekt? Dat gebeurt door dezelfde regel als in een <strong>dynamo</strong>: beweging en een magneetveld geven samen spanning.</p>
      <div data-uh-anim="ev-dynamo"></div>
      <p>In de meter staat de magneet stil. Daar is het water zelf de geleider die beweegt.</p>`
  },
  'debiet-coriolis': {
    snap: `<p>Een buis die <strong>verdraait</strong> doordat er vloeistof doorheen stroomt, dat is lastig voor te stellen. Loop daarom eerst zelf over een draaimolen.</p>
      <div data-uh-anim="meet-carrousel"></div>
      <p>Jij bent hier de vloeistof en de leuning is de wand van de buis.</p>`
  },
  'debiet-formule': { geen: 'Het verband zoek je zelf uit in de volgende stap.' },
  'debiet-onderzoek': { geen: ONDERZOEK },
  'niveau-float': { geen: 'De vlotter zie je in het beeld op en neer gaan.' },
  'niveau-hydro': {
    snap: `<p>Hoe weet een sensor <strong>onderin</strong> hoe hoog het water staat? Dat voel je als je een stapel boeken op je hand legt.</p>
      <div data-uh-anim="meet-boeken"></div>
      <p>Zwaardere boeken drukken ook harder. Daarom moet de sensor weten welke vloeistof het is.</p>`
  },
  'niveau-ultra': {
    snap: `<p>Een afstand meten met geluid kun je zelf ook. Roep maar eens naar een <strong>rotswand</strong> en wacht op de echo.</p>
      <div data-uh-anim="meet-echo"></div>
      <p>De meetkop boven de tank roept en luistert zelf. De waterspiegel is de rots.</p>`
  },
  'niveau-radar': { geen: 'Hetzelfde idee als bij de ultrasoonsensor, maar dan met radiogolven. Daar staat een knop met uitleg.' },
  'niveau-formule': {
    snap: `<p>De sensor hangt boven en meet dus de <strong>lege</strong> ruimte, niet het water. Hoe kom je dan toch aan het peil? Zo kun je ook iemands lengte meten.</p>
      <div data-uh-anim="meet-plafond"></div>`
  },
  'niveau-onderzoek': { geen: ONDERZOEK },
  'kracht-strain': {
    snap: `<p>Waarom krijgt een draadje meer <strong>weerstand</strong> als je eraan trekt? Kijk wat er met een stuk kauwgom gebeurt.</p>
      <div data-uh-anim="meet-kauwgom"></div>
      <p>Het strookje zit vastgelijmd op de balk en rekt daardoor precies evenveel mee.</p>`
  },
  'kracht-cell': {
    snap: `<p>Als je een balk buigt, wordt de ene kant langer en de andere kant korter. Bij een <strong>spons</strong> met streepjes zie je dat goed.</p>
      <div data-uh-anim="meet-spons"></div>
      <p>De balk in een loadcell buigt veel minder dan de spons. Met het blote oog zie je het niet.</p>`
  },
  'kracht-bridge': {
    snap: `<p>De verandering in een rekstrookje is heel klein. Een brug maakt hem toch zichtbaar door twee kanten te <strong>vergelijken</strong>. Een balans doet dat ook.</p>
      <div data-uh-anim="meet-balans"></div>`
  },
  'kracht-formule': { geen: 'De formules oefen je stap voor stap bij Oefenen, met een hint per vraag.' },
  'kracht-onderzoek': { geen: ONDERZOEK },
  'positie-pot': {
    snap: `<p>Hoe kan een <strong>spanning</strong> vertellen waar iets staat? Vergelijk het met een wandelaar op een helling die alleen zijn hoogte doorgeeft.</p>
      <div data-uh-anim="meet-helling"></div>
      <p>De loper is de wandelaar. De hoogte is de spanning die je meet.</p>`
  },
  'positie-inductive': {
    snap: `<p>Een spoel die merkt dat er <strong>metaal</strong> in de buurt is: zo werkt ook een metaaldetector op het strand.</p>
      <div data-uh-anim="meet-strand"></div>
      <p>In een fabriek telt zo’n sensor bijvoorbeeld metalen onderdelen op een band.</p>`
  },
  'positie-capacitive': {
    snap: `<p>Een capacitieve sensor heb je waarschijnlijk in je broekzak. Het <strong>scherm van je telefoon</strong> werkt er ook mee.</p>
      <div data-uh-anim="meet-scherm"></div>
      <p>Bij de sensor in het lab is het voorwerp de vinger.</p>`
  },
  'positie-hall': {
    snap: `<p>Hoe kan een magneet voor een spanning <strong>dwars</strong> op de stroom zorgen? Denk aan fietsers op een brede weg met zijwind.</p>
      <div data-uh-anim="meet-zijwind"></div>
      <p>De fietsers zijn de ladingen, de wind is de duw van het magneetveld.</p>`
  },
  'positie-formule': { geen: 'Het idee staat bij de potentiometer. Daar zit een knop met uitleg.' },
  'positie-onderzoek': { geen: ONDERZOEK },
  'encoders-incremental': {
    snap: `<p>Een incrementele encoder doet eigenlijk maar één ding: <strong>tikken tellen</strong>. Loop mee langs een hek.</p>
      <div data-uh-anim="meet-hekje"></div>
      <p>Het hek is de sleufschijf. De vingers zijn de twee lichtpoortjes A en B.</p>`
  },
  'encoders-absolute': {
    snap: `<p>Hoe kan een encoder meteen weten waar hij staat, zonder te tellen? Dat zie je aan de <strong>huisnummers</strong> in een straat.</p>
      <div data-uh-anim="meet-huisnummers"></div>
      <p>Een echte schijf met graycode gebruikt een andere volgorde van nullen en enen. Het idee blijft gelijk.</p>`
  },
  'encoders-formule': { geen: 'De formules oefen je stap voor stap bij Oefenen, met een hint per vraag.' },
  'encoders-onderzoek': { geen: ONDERZOEK },
  'trilling-accelerometer': {
    snap: `<p>Hoe voel je versnelling zonder naar buiten te kijken? Let in de bus eens op de <strong>handlussen</strong>.</p>
      <div data-uh-anim="meet-bus"></div>
      <p>In de sensor is het gewichtje heel klein en gaat het heen en weer in plaats van schuin.</p>`
  },
  'trilling-formule': {
    snap: `<p><strong>Resonantie</strong> ken je al. Je hebt het gebruikt als je iemand op een schommel duwde.</p>
      <div data-uh-anim="meet-schommel"></div>
      <p>De duwtjes komen bij een pomp van een as die niet helemaal in balans is.</p>`
  },
  'trilling-onderzoek': { geen: ONDERZOEK },
  'scope-scope': {
    snap: `<p>Waarom heeft een oscilloscoop een <strong>trigger</strong> nodig? Zonder trigger springt het beeld heen en weer. Kijk naar foto’s van een draaimolen.</p>
      <div data-uh-anim="meet-paardje"></div>
      <p>Elke foto is één veeg over het scherm. Het rode paardje is het triggerpunt.</p>`
  },
  'scope-formule': { geen: 'De formules oefen je stap voor stap bij Oefenen, met een hint per vraag.' },
  'scope-onderzoek': { geen: ONDERZOEK },
  'signaal-ma': {
    snap: `<p>Waarom begint het signaal bij 4 mA en niet gewoon bij 0? Omdat <strong>stilte</strong> twee dingen kan betekenen.</p>
      <div data-uh-anim="meet-bellen"></div>
      <p>De wachter is de zender en de telefoonlijn is de stroomlus.</p>`
  },
  'signaal-volt': { geen: 'Het verschil met 4–20 mA staat in de vorige stap.' },
  'signaal-digital': {
    snap: `<p>Van heel veel tussenstanden naar alleen <strong>0 of 1</strong>. Een straatlantaarn doet dat elke avond.</p>
      <div data-uh-anim="meet-lantaarn"></div>
      <p>De grens in de lantaarn is de drempel die je in het lab instelt.</p>`
  },
  'signaal-convert': { geen: 'De stap geeft zelf het voorbeeld met 250 Ω.' },
  'signaal-formule': {
    snap: `<p>Een schaal die niet bij nul begint, rekent lastig. Stap daarom in een <strong>lift</strong> die op verdieping 4 start.</p>
      <div data-uh-anim="meet-lift"></div>
      <p>De verdiepingen zijn hier de milliampères.</p>`
  },
  'signaal-onderzoek': { geen: ONDERZOEK },
  'kalibratie-calibrator': {
    snap: `<p><strong>Kalibreren</strong> en <strong>bijstellen</strong> worden vaak door elkaar gehaald. Met een keukenweegschaal en een pak suiker zie je het verschil.</p>
      <div data-uh-anim="meet-suiker"></div>
      <p>Het pak suiker is de drukkalibrator: een waarde die je zeker weet.</p>`
  },
  'kalibratie-formule': {
    snap: `<p>Een meting kan op twee manieren ernaast zitten: door een <strong>vaste afwijking</strong> of door <strong>spreiding</strong>. Op een dartbord zie je het verschil meteen.</p>
      <div data-uh-anim="meet-darts"></div>
      <p>De roos is de referentie. Elk pijltje is één meting.</p>`
  },
  'kalibratie-onderzoek': { geen: ONDERZOEK },
  'pid-loop': {
    snap: `<p>FT, FIC en FV lijken geheime codes. Toch doe je dit zelf elke dag als je een <strong>glas water</strong> inschenkt.</p>
      <div data-uh-anim="meet-schenken"></div>
      <p>Volg in het schema dezelfde volgorde: kijken, vergelijken, bijsturen.</p>`,
    voorkennis: [{ naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar bouw je zo’n regelkring stap voor stap op.' }]
  },
  'pid-formule': { geen: 'De woorden setpoint en meting staan in het beeld aangewezen.' },
  'pid-onderzoek': { geen: ONDERZOEK },
  'analyse-spectro': {
    snap: `<p>Hoe meet je met <strong>licht</strong> hoe sterk een oplossing is? Schijn eens met een zaklamp door een glas limonade.</p>
      <div data-uh-anim="meet-limonade"></div>
      <p>De limonade zit in de meter in een klein glazen bakje: de cuvet.</p>`
  },
  'analyse-ph': { geen: 'Zie het beeld van de elektrode. Wat pH betekent, leer je bij scheikunde.' },
  'analyse-ec': {
    snap: `<p>Water met zout geleidt stroom veel beter dan zuiver water. Dat komt door de <strong>ionen</strong>. Zie ze als bootjes die lading overbrengen.</p>
      <div data-uh-anim="meet-veerboot"></div>
      <p>De oevers zijn de twee elektroden van de meter.</p>`
  },
  'analyse-optical': { geen: 'Hetzelfde idee als de echo bij Niveaumeting, maar dan met licht.' },
  'analyse-formule': { geen: 'De formules oefen je stap voor stap bij Oefenen, met een hint per vraag.' },
  'analyse-onderzoek': { geen: ONDERZOEK },
  vervolg: [
    { naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar gebruik je een meting om iets bij te sturen.' },
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar zoek je met metingen uit wat er kapot is.' }
  ]
};
