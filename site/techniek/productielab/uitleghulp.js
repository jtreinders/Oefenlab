// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'kaart-terug': {snap:'<p>Een kaart is toestemming voor één product. In het rek blijft die kaart bij het product tot de klant het meeneemt. Pas dan kan die kaart terug naar de productie.</p>'},
  bestelpunt: {snap:'<p>Tel hoeveel stuks je nog verbruikt terwijl de levering onderweg is. Houd extra voorraad aan als de levertijd onzeker is. Vergelijk dat aantal met de voorraad op het bestelmoment.</p>'},
  breuk: {snap:'<p>Een aanwijzing is nog geen bewijs. Controleer of de trilling na een beurt afneemt en of ook de maatfouten verdwijnen. Blijven de fouten bestaan, zoek dan verder naar een andere oorzaak.</p>'},
  beurt: {snap:'<p>Een vast interval telt cycli. Een voorspelling gebruikt een gemeten signaal. Beide kunnen een breuk voor zijn. Vergelijk ook hoe vaak de lijn voor onderhoud moet stoppen.</p>'},
  steekproef: {snap:'<p>Je bekijkt maar een deel van de partij. Ook als alle gemeten stuks passen, kan tussen de overige stuks een fout zitten. Een steekproef geeft dus geen zekerheid.</p>'},
  grenzen: {snap:'<p>De klant bepaalt welke maten passen. De regelgrenzen beschrijven hoe het proces gewoonlijk varieert. Een punt binnen de regelgrenzen kan daardoor toch buiten de toegestane maten vallen.</p>'},
  verloop: {snap:'<p>Vergelijk dezelfde reeks met verloop nul. Zo zie je wat alleen de toevallige spreiding doet. Zet daarna het verloop aan en volg de richting van de groepsgemiddelden.</p>'},
  fmea: {snap:'<p>Een hoge detectiescore betekent hier dat je de fout gemakkelijk mist. Vergelijk twee fouten met dezelfde ernst en kans. Welke van de twee ontdekt de controle het minst vaak?</p>'},
  volgorde: {geen:'De doorsnede laat de opening zien.'},
  passing: {snap:'<p>Beide maten beginnen bij 10 mm. Bij het aftrekken blijven alleen de afwijkingen over. Trek de asmaat af van de gatmaat. Een negatieve uitkomst betekent dat de as te groot is.</p>'},
  maatketen: {snap:'<p>Maak in gedachten tegelijk de as groter en het gat kleiner. Beide veranderingen kosten ruimte. Het kleinste gat en de grootste as geven samen de kleinste speling.</p>'},
  klikrand: {geen:'De sluiting is zichtbaar in de doorsnede.'},
  'band-aandrijving': { geen: 'De stap benoemt de onderdelen van de band.' },
  'band-sensor': { geen: 'Het beeld laat de lichtbundel zien.' },
  'band-capaciteit': {
    snap: `<p>Waarom deel je de snelheid door de afstand? Ga naast de band staan en <strong>tel</strong> de dozen die langskomen.</p>
      <div data-uh-anim="prod-band"></div>
      <p>Leg je de dozen verder uit elkaar, dan komen er in dezelfde seconde minder langs.</p>`
  },
  'band-wachtrij': { geen: 'De stap laat de rij groeien. Daar gaat ook een oefenvraag over.' },
  'sorteer-meten': { geen: 'De stap noemt per eigenschap een sensor.' },
  'sorteer-beslissen': { geen: 'De stap geeft één regel.' },
  'sorteer-afbuigen': { geen: 'Het beeld laat het afbuigen zien. Over het juiste moment gaat een oefenvraag.' },
  'robot-positioneren': { geen: 'De stap beschrijft één beweging, die je in het beeld ziet.' },
  'robot-grip': { geen: 'Waarom een zuignap een dicht oppervlak nodig heeft, is een oefenvraag.' },
  'robot-verplaatsen': { geen: 'De volgorde van de bewegingen is een oefenvraag.' },
  'verpak-vullen': { geen: 'De stap benoemt twee stations.' },
  'verpak-sluiten': { geen: 'De stap benoemt twee stations.' },
  'verpak-controleren': { geen: 'Waar het werk zich ophoopt, is een oefenvraag.' },
  montage: { geen: 'De stap legt twee woorden uit.' },
  buffer: {
    snap: `<p>Een buffer maakt de lijn niet sneller. Hij vangt een <strong>korte</strong> storing op.</p>
      <div data-uh-anim="prod-plank"></div>
      <p>Is station 1 altijd te langzaam, dan helpt geen enkele plank. Hij raakt dan een keer leeg en blijft leeg.</p>`
  },
  parallel: { geen: 'De stap geeft één regel. Daar gaan ook oefenvragen over.' },
  'montage-controle': { geen: 'De stap zegt welke producten meetellen.' },
  'bouw-plaatsen': { geen: 'Een aanwijzing voor het bouwen.' },
  'bouw-verbinden': { geen: 'Een aanwijzing voor het bouwen.' },
  'bouw-configureren': { geen: 'Een aanwijzing voor het bouwen.' },
  'bouw-testen': { geen: 'Een aanwijzing voor het testen.' },
  'knelpunt-vinden': {
    snap: `<p>Het knelpunt vind je door naar de <strong>stapels</strong> te kijken. Denk aan samen de afwas doen.</p>
      <div data-uh-anim="prod-afwas"></div>
      <p>In een fabriek is het net zo. Loop langs de lijn en zoek de plek waar het werk ligt te wachten. De stap erna is het knelpunt.</p>`
  },
  'knelpunt-versnellen': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  'knelpunt-stilstand': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  'oee-beschikbaarheid': { geen: 'De stap geeft één deling. Het hele rekenvoorbeeld staat bij de volgende stap.' },
  'oee-vermenigvuldigen': { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je met deel, geheel en percentage.' }],
    snap: `<p>Waarom vermenigvuldigen? Omdat elk verlies af gaat van wat er <strong>nog over</strong> was. Een machine zou in 10 uur 1000 producten kunnen maken.</p>
      <div data-uh-anim="prod-overhouden"></div>
      <div class="tabelvak"><table><thead><tr><th>Verlies</th><th>Fractie</th><th>Nog over</th></tr></thead><tbody>
      <tr><td>draait maar 8 van de 10 uur</td><td>0,80</td><td>800</td></tr>
      <tr><td>maakt er in die tijd 600</td><td>600 ÷ 800 = 0,75</td><td>600</td></tr>
      <tr><td>540 daarvan zijn goed</td><td>540 ÷ 600 = 0,90</td><td>540</td></tr></tbody></table></div>
      <p class="uh-som">0,80 × 0,75 × 0,90 = 0,54 &nbsp;·&nbsp; en 540 van de 1000 is ook 54%</p>`
  },
  'oee-controlekaart': { geen: 'De stap zegt welke grenzen in dit voorbeeld gelden.' },
  'oee-drift': { geen: 'Over patronen en over het verschil tussen de grenzen gaan oefenvragen.' },
  'cel-volgorde': { geen: 'Het beeld laat de volgorde zien.' },
  'cel-stop': { geen: 'De stap laat je het zelf proberen. Daar gaan ook oefenvragen over.' },
  'cel-reset': { geen: 'Waarom de lijn niet vanzelf start, is een oefenvraag.' },
  'cel-onderzoek': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  camerabeeld: { geen: 'Het beeld laat de pixels zien.' },
  'camera-drempel': {
    snap: `<p>De drempel werkt als de <strong>hoogtelat</strong> bij een achtbaan.</p>
      <div data-uh-anim="prod-lat"></div>
      <p>De computer kent geen twijfel en geen grijs. Elke pixel krijgt één antwoord: wit of zwart.</p>`
  },
  'camera-onderzoek': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  vervolg: [
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Daar programmeer je de besturing van een machine.' },
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar zoek je stap voor stap de fout in een installatie.' }
  ]
};
