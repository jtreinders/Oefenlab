// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: het id in het vierde element van een stap in `demo` in proeven.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  onderdelen: { geen: 'De stap benoemt vier onderdelen. De genummerde tekening laat ze al zien.' },
  kransje: { geen: 'De stap legt één woord uit.' },
  'licht-verzet': { geen: 'De som staat al uitgewerkt in de stap. Het vergelijken van groot en klein staat bij Zwaar verzet.' },
  'zwaar-verzet': {
    snap: `<p>Lastig: het <strong>kleine</strong> tandwiel achter trapt juist <strong>zwaar</strong>. Tel de tanden van één traprondje.</p>
      <div data-uh-anim="fiets-traprondje"></div>
      <p>Met het kleine kransje duw je de fiets in één trap verder. Dat voel je in je benen.</p>`
  },
  'wat-doet-derailleur': { geen: 'De foto met nummers en de extra uitleg in de stap laten het al zien.' },
  kooi: { geen: 'De stap vertelt al waarom de kooi beweegt.' },
  schakelen: { geen: 'Eén duidelijke regel: blijf rustig trappen.' },

  'droge-ketting': { geen: 'De stap noemt één oorzaak van het verlies.' },
  'gesmeerde-ketting': { geen: 'Eén gevolg, dat je direct op de meetkaart ziet.' },
  'scheve-ketting': { geen: 'Eén gevolg, dat je direct op de meetkaart ziet.' },

  'naaf-laag': {
    snap: `<p>Waarom draait de drager langzamer dan de ring? De planeetwielen <strong>rollen</strong> over het stilstaande zonnewiel. Probeer het met een potlood en een liniaal.</p>
      <div data-uh-anim="fiets-liniaal"></div>
      <p>In de naaf is het verschil kleiner dan twee keer, omdat het zonnewiel rond is en de tafel plat.</p>`
  },
  'naaf-direct': { geen: 'Alles draait als één blok. Daar valt niets aan uit te rekenen.' },
  'naaf-hoog': {
    snap: `<p>Het is dezelfde naaf als bij Vertragen, maar je drijft nu een ander deel aan. Leg weer een liniaal op een potlood en duw nu tegen het <strong>potlood</strong>.</p>
      <div data-uh-anim="fiets-liniaal-om"></div>`,
    voorkennis: [{ stap: 'naaf-laag', tekst: 'Vertragen', waarom: 'Daar duw je tegen de liniaal in plaats van tegen het potlood.' }]
  },

  'vrijloop-aandrijven': { geen: 'Het beeld laat zien dat de pallen vastzitten.' },
  'vrijloop-uitrollen': { geen: 'Het beeld laat zien dat de pallen glijden. Over deze stap gaan ook oefenvragen.' },
  'vrijloop-schijven': { geen: 'Een andere uitvoering van hetzelfde principe.' },

  'velgrem-droog': { geen: 'De stap beschrijft één beweging, die je in het beeld ziet.' },
  'velgrem-nat': { geen: 'De stap noemt twee gevolgen van water.' },
  schijfrem: { geen: 'De meetwaarden tonen de verschuiving van het gewicht. Meer uitleg zou een oefenvraag verklappen.' },
  'rem-rekenen': { voorkennis: [{ naar: '../../natuurkunde/bewegingslab/index.html', tekst: 'Bewegingsdiagrammen', waarom: 'Daar leer je wat een vertraging is.' }],
    snap: `<p>Waar komt <strong>s = v² ÷ (2 × a)</strong> vandaan? Neem 5 m/s en een vertraging van 2,5 m/s².</p>
      <div data-uh-anim="fiets-remspoor"></div>
      <ol><li>Hoe lang rem je? Er gaat elke seconde 2,5 m/s af: 5 ÷ 2,5 = 2 s.</li>
      <li>Hoe snel ga je gemiddeld? Van 5 naar 0 is dat 2,5 m/s.</li>
      <li>Hoe ver kom je? 2,5 × 2 = 5 m.</li></ol>
      <p class="uh-som">De formule geeft hetzelfde: 5² ÷ (2 × 2,5) = 25 ÷ 5 = 5 m.</p>`
  },

  middenmotor: { geen: 'De stap benoemt waar de motor zit en waar de sensor op reageert.' },
  naafmotor: { geen: 'De stap benoemt waar de motor zit en waar de sensor op reageert.' },
  afbouwen: { geen: 'Eén regel van het model.' },

  'ruime-bocht': { geen: 'De stap noemt één verband, dat je met de meetwaarden ziet.' },
  'krappe-bocht': { geen: 'De krachtpijlen in het beeld laten het al zien. Meer uitleg zou een oefenvraag verklappen.' },
  naloop: { geen: 'De stap is al verdieping en noemt zelf wat het model niet laat zien.' },

  vlak: { geen: 'De stap beschrijft de eenvoudigste rit.' },
  heuvel: { geen: 'Dat klimmen energie kost, weten leerlingen uit ervaring.' },
  houding: {
    meer: `<p>De lucht remt sterker dan je denkt. De luchtkracht hangt af van de snelheid <strong>in het kwadraat</strong>. Fiets je zonder wind 30 km/h in plaats van 15 km/h, dan is de luchtkracht 2 × 2 = 4 keer zo groot.</p>
      <div data-uh-anim="fiets-wind"></div>
      <p>Je legt per seconde ook nog twee keer zoveel meters af. Voor de lucht alleen heb je dus 4 × 2 = <strong>8 keer</strong> zoveel vermogen nodig. Daarom buigen wielrenners zo diep.</p>`
  },

  'een-traprondje': { geen: 'De balk onder de fiets laat de afstand per rondje zien. Hoe je met tanden rekent, staat bij F1.' },
  'verzet-zwaar': { geen: 'Wat zwaar trappen is, weten leerlingen uit ervaring. Het beeld laat de kracht zien.' },
  'verzet-licht': { voorkennis: [{ naar: '../../natuurkunde/energielab/index.html', tekst: 'Energie en vermogen', waarom: 'Daar leer je wat vermogen is.' }],
    snap: `<p>Hoe kan het vermogen gelijk blijven als trappen lichter voelt? Vergelijk het met een zware stapel boeken die naar boven moet. Verdeel de boeken over meer ritten en houd de totale tijd gelijk.</p>
      <div data-uh-anim="fiets-boeken"></div>`
  },
  'verzet-helling': { geen: 'De stap past de vorige twee stappen toe op een helling.' },

  vervolg: [
    { naar: '../transmissielab/index.html', tekst: 'Overbrengingen', waarom: 'Dezelfde tandwielen, maar dan in een auto.' },
    { naar: '../../natuurkunde/verkeerslab.html', tekst: 'Remweg en veiligheid', waarom: 'Hier komt ook de reactieafstand erbij.' }
  ]
};
