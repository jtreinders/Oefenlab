// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds` van een voorbeeld in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'rijden-accu': { geen: 'De stap wijst alleen aan wat je in het beeld ziet.' },
  'rijden-inverter': {
    snap: `<p>Hoe gaat een motor draaien van stroom die niet ronddraait? Door magneten <strong>om de beurt</strong> aan te zetten.</p>
      <div data-uh-anim="ev-draaiveld"></div>
      <p>De inverter schakelt de spoelen aan en uit. Schakelt hij sneller, dan draait de motor ook sneller.</p>`,
    voorkennis: [{ naar: '../elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Daar zie je hoe een magneetveld een as laat draaien.' }]
  },
  'rijden-tandwielen': {
    snap: `<p>Toerental omlaag, koppel omhoog. Dat hoort bij elkaar. Je ziet waarom als je de tanden telt.</p>
      <div data-uh-anim="ev-vertraging"></div>
      <p>Het wiel draait dus langzamer, maar met meer kracht. Zo komt een zware auto vlot op gang.</p>`
  },
  'rijden-stop': { geen: 'De stap legt zelf uit waarom er toch vermogen loopt.' },
  'kort-koppel': { geen: 'Koppel en overbrenging staan bij het voorbeeld Optrekken in de stad.' },
  'kort-grens': {
    snap: `<p>Meer kracht door een grotere overbrenging, dat klinkt alleen maar goed. Toch rijdt de auto minder hard. Dat ken je van de <strong>lichtste versnelling</strong> op je fiets.</p>
      <div data-uh-anim="ev-trappen"></div>`
  },
  'kort-rendement': {
    snap: `<p>Waarom vermenigvuldig je de rendementen, en tel je de verliezen niet gewoon op? Volg een emmer water die van hand tot hand gaat.</p>
      <div data-uh-anim="ev-emmerketen"></div>
      <p>Elke volgende stap verliest iets van wat er nog over is, niet van het begin.</p>`
  },
  'pakket-parallel': {
    snap: `<p>Spanning en capaciteit haal je makkelijk door elkaar. Zie elke cel als een <strong>bak water</strong>. Je kunt bakken naast elkaar zetten en op elkaar.</p>
      <div data-uh-anim="ev-bakken"></div>`
  },
  'pakket-serie': {
    snap: `<p>Vier groepen in serie, en toch blijft de capaciteit gelijk. Waar blijft al die lading dan? Kijk hoe een druppel door twee lagen bakken valt.</p>
      <div data-uh-anim="ev-bakken"></div>`
  },
  'pakket-energie': {
    snap: `<p>Ah zegt <strong>hoeveel</strong> lading er is. Wh zegt wat je er <strong>mee kunt doen</strong>. Vergelijk het met water dat valt.</p>
      <div data-uh-anim="ev-waterval"></div>
      <p>De spanning is hier de hoogte. Dezelfde lading levert bij meer volt dus meer energie.</p>`
  },
  'belast-spanning': {
    snap: `<p>De accu is niet leeg, en toch zakt de spanning zodra je gas geeft. Hetzelfde gebeurt onder de <strong>douche</strong> als iemand in de keuken de kraan opendraait.</p>
      <div data-uh-anim="ev-douche"></div>`
  },
  'belast-stroom': { geen: 'De stap rekent de verdeling zelf voor.' },
  'belast-weerstand': {
    snap: `<p>Waarom keer 8 en daarna gedeeld door 2? Denk aan drinken door <strong>rietjes</strong>.</p>
      <div data-uh-anim="ev-rietjes"></div>
      <p>Lange rij cellen achter elkaar: meer weerstand. Rijen naast elkaar: minder weerstand.</p>`
  },
  'bms-meten': { geen: 'De stap zegt alleen wat er gemeten wordt.' },
  'bms-weerstand': {
    snap: `<p>Waarom maakt het BMS energie op? Dat lijkt zonde. Het doel is dat alle groepen <strong>gelijk</strong> staan.</p>
      <div data-uh-anim="ev-glazen"></div>
      <p>De groep die het eerst vol is, bepaalt wanneer het laden stopt. Daarom haalt het BMS daar een beetje af.</p>`
  },
  'bms-spreiding': { geen: 'Een afleesopdracht bij het vorige idee.' },
  'laad-ongelijk': { geen: 'Welke groep het eerst vol is, is een oefenvraag.' },
  'laad-relais': { geen: 'Een zoekopdracht in de grafiek.' },
  'laad-wachten': { geen: 'De stap beschrijft wat het model na de fout doet.' },
  'rem-vooraf': { geen: 'De stap beschrijft de beginsituatie.' },
  'rem-generator': {
    snap: `<p>Hoe kan een motor remmen? Dat voel je op een fiets met een <strong>dynamo</strong> tegen de band.</p>
      <div data-uh-anim="ev-dynamo"></div>
      <p>In de auto is de motor zelf de dynamo. De energie van het rijden gaat terug naar de accu.</p>`
  },
  'rem-schijven': { geen: 'Wanneer de remschijven bijspringen, is een oefenvraag.' },
  'vol-ruimte': {
    snap: `<p>De auto kan remmen op de motor, maar dan moet de stroom wel ergens <strong>heen</strong>.</p>
      <div data-uh-anim="ev-overlopen"></div>
      <p>Kijk in het lab hoeveel ruimte de accu nog heeft en wat de gewone remmen doen.</p>`
  },
  'vol-grip': { geen: 'De stap legt zelf uit dat beide remmen de grip delen.' },
  'vol-vergelijken': { geen: 'Een vergelijkingsopdracht. Hulp zou de uitkomst verklappen.' },
  'snel-krachten': { geen: 'De stap noemt alleen waar de krachten van afhangen.' },
  'snel-verdubbelen': {
    snap: `<p>Twee keer zo snel, en vier keer zo veel kracht? Dat komt doordat er <strong>twee</strong> dingen tegelijk verdubbelen.</p>
      <div data-uh-anim="ev-luchtblokken"></div>
      <p>Het vermogen is kracht × snelheid. Daar komt dus nog een verdubbeling bij.</p>`
  },
  'snel-energie': {
    snap: `<p>Kracht, vermogen en energie groeien niet even hard. Teken energie als een rechthoek van vermogen en tijd. Dan zie je waarom.</p>
      <div data-uh-anim="ev-oppervlak"></div>
      <p>Je rijdt korter, maar met veel meer vermogen. Kijk in het lab wat er met het verbruik per kilometer gebeurt.</p>`
  },
  'winter-lucht': { geen: 'De stap noemt de twee oorzaken zelf.' },
  'winter-verwarming': { geen: 'Verwarming per kilometer is een oefenvraag.' },
  'winter-stops': { geen: 'De stap vat samen wat er meetelt.' },
  'hybride-serie': { geen: 'Wat de brandstofmotor hier doet, is een oefenvraag. Bij de volgende stap vergelijk je de twee soorten.' },
  'hybride-parallel': {
    snap: `<p>Twee motoren in één auto. Het verschil zit in de vraag: <strong>wie duwt er tegen de wielen?</strong></p>
      <div data-uh-anim="ev-tandem"></div>
      <p>Kijk in het lab dus steeds welke motor met de wielen verbonden is.</p>`
  },
  'hybride-plugin': { geen: 'Wat een plug-inhybride anders maakt, is een oefenvraag.' },
  'laag-motor': { geen: 'De stap beschrijft wat je in het beeld ziet.' },
  'laag-stop': { geen: 'De stap beschrijft wat je in het beeld ziet.' },
  'laag-vergelijken': {
    snap: `<p>Twee auto's staan allebei 10% lager. Hebben ze dan evenveel energie gebruikt? Nee. Een procent is een <strong>deel</strong> van de accu, en de accu's zijn niet even groot.</p>
      <div data-uh-anim="ev-procent"></div>`
  },
  vervolg: [
    { naar: '../vermogenselektronicalab/index.html', tekst: 'Gelijkrichten, PWM en omvormers', waarom: 'Daar zie je hoe een omvormer van gelijkstroom wisselstroom maakt.' },
    { naar: '../../natuurkunde/elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Daar zie je hoe de stroom bij een laadpaal komt.' }
  ]
};
