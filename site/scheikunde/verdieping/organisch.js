import { molecuul, spiegel, formule } from '../../hoger-onderwijs/stereolab/kern.js';
import { fmt, keuze, schuif, reeks, les, getal, antwoord } from './hulpen.js';
import { materiaal } from './modellen.js';

const paren = {
  keten: ['butaan-1-ol', '2-methylpropaan-1-ol', 'Structuurisomeren', 'De koolstofketen verschilt.'],
  spiegel: ['butaan-2-ol', 'butaan-2-ol', 'Enantiomeren', 'Het centrale C-atoom heeft vier verschillende groepen.'],
  identiek: ['propaan-2-ol', 'propaan-2-ol', 'Dezelfde stof', 'Twee groepen aan het centrale C-atoom zijn gelijk.'],
};
const stereoKeuzes = [['keten', 'Vertakte en onvertakte alkanol'], ['spiegel', 'Butaan-2-ol en spiegelbeeld'],
  ['identiek', 'Propaan-2-ol en spiegelbeeld'], ['ez', 'Z- en E-but-2-een'], ['ez-cl', 'Z en E zonder cis of trans']];
const ez = {
  ez: { groepen: [['CH₃', 'H'], ['CH₃', 'H']], naam: 'but-2-een', uitleg: 'CH₃ heeft aan beide kanten voorrang op H. Z is hier cis en E is hier trans.' },
  'ez-cl': { groepen: [['Cl', 'H'], ['CH₃', 'Br']], naam: '2-broom-1-chloorprop-1-een',
    uitleg: 'Cl heeft voorrang op H. Br heeft voorrang op CH₃. De dubbele binding heeft vier verschillende groepen.' },
};

export const organisch = {
  titel: 'Isomeren naast elkaar', niveau: 'Vwo · verdieping (buiten de syllabus)', terug: ['../naamgeving/', 'Organische naamgeving'],
  intro: 'Draai twee moleculen tegelijk. Vergelijk vertakking, spiegelbeelden en de groepen aan een dubbele binding.',
  bronnen: [['Naamgeving · karakteristieke groepen', '../naamgeving/'], ['Koolstof · koolwaterstoffen', '../koolstof/'],
    ['Stereolab · CIP-prioriteit en R/S', '../../hoger-onderwijs/stereolab/'],
    ['IUPAC Gold Book · stereoisomers', 'https://goldbook.iupac.org/terms/view/S05984']],
  niveaus: [
    'Structuurisomeren kunnen verschillende kookpunten hebben. Enantiomeren kunnen verschillend reageren in een chirale omgeving.',
    'Vergelijk de verbindingen tussen atomen en hun ruimtelijke stand.',
    'Gebruik een structuurformule en een passende naam, zoals (E)-but-2-een.',
  ],
  model: 'De bol-stokbeelden tonen schematische ruimtelijke structuren uit Stereolab. Draaien verandert alleen de kijkrichting. Voor E en Z staan een vlakke structuur en CIP-voorrang in beeld.',
  vraag: 'Draai butaan-2-ol en propaan-2-ol. Leg uit waarom een vaste volgorde van groepen rond het centrale C-atoom bij de ene stof twee spiegelbeeldisomeren geeft.',
  invoer: [keuze('soort', 'Vergelijking', stereoKeuzes),
    { ...schuif('hoek', 'Draaihoek (°)', 0, 360, 5, 25), alleen: s => s.soort in paren }],
  proef({ soort, hoek }) {
    if (soort in ez) {
      return { beeld: { soort: 'ez', ...ez[soort] }, waarden: [['Stof', ez[soort].naam], ['Z', 'Hoogste prioriteiten aan dezelfde kant'], ['E', 'Hoogste prioriteiten aan tegenovergestelde kanten']],
        tekst: ez[soort].uitleg };
    }
    const [a, b, relatie, tekst] = paren[soort];
    const links = molecuul(a);
    const rechts = soort === 'keten' ? molecuul(b) : spiegel(molecuul(b));
    return { beeld: { soort: 'moleculen', links, rechts, hoek }, tekst,
      waarden: [[a, formule(links)], [soort === 'keten' ? b : 'Spiegelbeeld', formule(rechts)], ['Verband', relatie]] };
  },
  uitleg: [
    les('Dezelfde molecuulformule, andere verbindingen', 'Beide alkanolen hebben C₄H₁₀O en een OH-groep. Nummer vanaf de OH-groep. In 2-methylpropaan-1-ol heeft de langste keten met OH drie C-atomen.', { soort: 'keten' }),
    les('Spiegelen en draaien', 'Draaien verandert de ruimtelijke volgorde van vier groepen niet. De enantiomeren van butaan-2-ol zijn spiegelbeelden die je niet door draaien op elkaar legt.', { soort: 'spiegel', hoek: 10 }),
    les('Cis-trans bij but-2-een', 'Op beide C-atomen van de dubbele binding zit een methylgroep. Bij cis staan de methylgroepen aan dezelfde kant. De dubbele binding verhindert vrije rotatie.', { soort: 'ez' }),
    les('E/Z met andere groepen', 'Vergelijk per C-atoom de twee direct gebonden atomen. Het hogere atoomnummer krijgt voorrang. Z heeft de twee hoogste prioriteiten aan dezelfde kant. E heeft ze tegenover elkaar.', { soort: 'ez-cl' }),
  ],
  oefen(r, { i }) {
    const sleutel = stereoKeuzes[r(0, 2)][0];
    const p = paren[sleutel];
    if (i % 3 === 0) return antwoord(`Vergelijk ${p[0]} met ${sleutel === 'keten' ? p[1] : 'het spiegelbeeld'}. Wat zie je?`,
      p[2], ['Structuurisomeren', 'Enantiomeren', 'Dezelfde stof'].filter(x => x !== p[2]), 'Vergelijk eerst de bindingen en daarna de ruimtelijke volgorde.', p[3]);
    const andereKant = r(0, 1);
    if (i % 3 === 1) return antwoord(`Op de linker C staat Cl boven en H onder. Op de rechter C staat Br ${andereKant ? 'onder' : 'boven'} en CH₃ aan de andere kant. Welk label geldt?`,
      andereKant ? 'E' : 'Z', [andereKant ? 'Z' : 'E', 'Geen E/Z'], 'Vergelijk atoomnummers per C-atoom.', 'Cl en Br hebben voorrang. De ligging van die twee bepaalt E of Z.');
    return antwoord('Waarom heeft prop-1-een geen E/Z-isomeren?', 'Een C van de dubbele binding heeft tweemaal H',
      ['Het heeft geen dubbele binding', 'Het heeft geen stereocentrum'], 'Kijk aan beide uiteinden van C=C.', 'Elke C van de dubbele binding moet twee verschillende groepen dragen.');
  },
};

// Geselecteerde bindingen. Op het scherm blijven de atoomlabels staan terwijl de bindingen opkomen of verdwijnen.
const REACTIES = {
  additie: ['Additie', 'CH₂=CH₂ + HBr → CH₃–CH₂Br', 'Een π-binding neemt H⁺ op. Het gevormde kation bindt Br⁻.',
    [['CH₂', 'CH₂', 'H', 'Br'], [[0, 1, 2], [2, 3, 1]], [[0, 1, 1], [1, 2, 1], [0, 3, 1]]]],
  substitutie: ['Substitutie', 'CH₃Br + OH⁻ → CH₃OH + Br⁻', 'Het vrije elektronenpaar van O gaat naar C. De elektronen van C–Br gaan met Br mee.',
    [['CH₃', 'Br', 'O', 'H'], [[0, 1, 1], [2, 3, 1]], [[0, 2, 1], [2, 3, 1]]]],
  eliminatie: ['Eliminatie', 'CH₃–CH₂Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻', 'Een base neemt een β-proton op. De elektronen uit C–H vormen de π-binding terwijl Br⁻ vertrekt.',
    [['CH₂', 'CH₂', 'H', 'Br', 'OH'], [[0, 1, 1], [0, 2, 1], [1, 3, 1]], [[0, 1, 2], [2, 4, 1]]]],
  ester: ['Verestering', 'CH₃COOH + HOCH₂CH₃ ⇌ CH₃COOCH₂CH₃ + H₂O', 'Een alcohol en een carbonzuur geven een esterbinding en water.',
    [['CH₃CO', 'OH', 'H', 'OCH₂CH₃'], [[0, 1, 1], [2, 3, 1]], [[0, 3, 1], [1, 2, 1]]]],
  hydrolyse: ['Hydrolyse', 'CH₃COOCH₂CH₃ + H₂O ⇌ CH₃COOH + HOCH₂CH₃', 'Water reageert mee. De esterbinding wordt vervangen door een carbonzuurgroep en een alcoholgroep.',
    [['CH₃CO', 'OH', 'H', 'OCH₂CH₃'], [[0, 3, 1], [1, 2, 1]], [[0, 1, 1], [2, 3, 1]]]],
  condensatie: ['Peptidecondensatie', 'H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CONHCH(CH₃)COOH + H₂O',
    'Het product heeft een peptidebinding. De reactievergelijking is een formele condensatiebalans.',
    [['H₂NCH₂CO', 'OH', 'H', 'NHCH(CH₃)COOH'], [[0, 1, 1], [2, 3, 1]], [[0, 3, 1], [1, 2, 1]]]],
};
const reactiesKeuze = Object.entries(REACTIES).map(([id, r]) => [id, r[0]]);

export const reacties = {
  titel: 'Bindingen volgen', niveau: 'Havo / vwo', terug: ['../organische-reacties/', 'Organische reacties'],
  intro: 'Volg dezelfde atomen van beginstof naar product. Speel de verandering af of verschuif zelf de reactiestap.',
  bronnen: [['Reactiemechanismen · elektronenpijlen', '../reactiemechanismen/'], ['Polymeren · esters en peptiden', '../polymeren/'],
    ['OpenStax · Organic Chemistry', 'https://openstax.org/details/books/organic-chemistry']],
  niveaus: [
    'Je kunt onderzoeken welke stoffen verdwijnen en welke producten aanwezig zijn.',
    'Atomen veranderen van bindingspartner of bindingsorde.',
    'Een kloppende reactievergelijking bewaart het aantal atomen en de totale lading.',
  ],
  model: 'Oranje bindingen verdwijnen. Groene bindingen ontstaan. Het beeld toont geselecteerde bindingen en vaste atoomgroepen. De animatie ordent het reactieverloop didactisch. De tussenbeelden zijn geen moleculaire geometrieën of energieberekeningen. Voor verestering en peptidecondensatie zie je de nettobalans. Peptidevorming in een cel verloopt via geactiveerde bouwstenen.',
  vraag: 'Vergelijk hydrolyse met verestering. Volg de waterstof- en zuurstofatomen aan beide kanten en bedenk waarom de pijl beide kanten op staat.',
  invoer: [keuze('soort', 'Reactie', reactiesKeuze), schuif('fase', 'Van beginstof naar product (%)', 0, 100, 1, 0)],
  speel: 'fase',
  proef({ soort, fase }) {
    const [naam, formule, uitleg, bindingen] = REACTIES[soort];
    return { beeld: { soort: 'binding', bindingen, fase }, waarden: [['Reactietype', naam], ['Beeld', fase === 0 ? 'Beginstoffen' : fase === 100 ? 'Producten' : 'Veranderende bindingen']],
      tekst: formule, tabel: [['Deeltjesniveau'], [uitleg]] };
  },
  uitleg: [
    les('Additie en substitutie', 'Bij additie gaat de dubbele binding over in een enkelvoudige binding. Bij substitutie neemt een groep de plaats van een andere groep in. Bij nucleofiele substitutie verplaatst een elektronenpaar zich van O naar C.', { soort: 'substitutie', fase: 100 }),
    les('Eliminatie', 'Bij eliminatie verdwijnen groepen op aangrenzende C-atomen en ontstaat een dubbele binding. Volg H en Br in de producten. De totale lading blijft −1.', { soort: 'eliminatie', fase: 100 }),
    les('Condensatie en verestering', 'Een condensatie kan twee bouwstenen koppelen onder afsplitsing van water. Een ester heeft de groep –C(=O)–O–. Een peptide heeft de groep –C(=O)–NH–.', { soort: 'ester', fase: 100 }),
    les('Hydrolyse', 'Water levert de H en OH waarmee de twee producten uit de ester ontstaan. De omkeerbare reactie beschrijft het evenwicht van het zure model.', { soort: 'hydrolyse', fase: 100 }),
  ],
  oefen(r, { i }) {
    const [id] = reactiesKeuze[r(0, 5)];
    const [naam, formule, uitleg] = REACTIES[id];
    if (i % 2 === 0) return antwoord(`Welk specifiek reactietype past bij ${formule}?`, naam,
      reactiesKeuze.filter(([sleutel]) => sleutel !== id).map(([, label]) => label).slice(0, 3),
      'Kijk of er een dubbele binding verandert, een kleine stof afsplitst of water reageert.', uitleg);
    const waterIn = id === 'hydrolyse';
    const waterUit = ['eliminatie', 'ester', 'condensatie'].includes(id);
    const goed = waterIn ? 'Water is een beginstof' : waterUit ? 'Water is een product' : 'Water staat niet in de nettoreactie';
    return antwoord(`Welke rol heeft water in ${naam.toLowerCase()} uit deze vergelijking: ${formule}?`, goed,
      ['Water is een beginstof', 'Water is een product', 'Water staat niet in de nettoreactie'].filter(x => x !== goed),
      'Lees de reactiepijl van links naar rechts.', uitleg);
  },
};

const materialen = [['pe', 'Polyetheen'], ['rubber', 'Gevulkaniseerd rubber'], ['epoxy', 'Uitgeharde epoxy']];
export const polymeren = {
  titel: 'Polymeer onder belasting', niveau: 'Vmbo NaSk2 / havo / vwo', terug: ['../polymeren/', 'Polymeren'],
  intro: 'Rek drie materialen uit en verwarm ze. Bekijk de ketens en kies wat er na gebruik met het materiaal kan gebeuren.',
  bronnen: [['Polymeren · additie en condensatie', '../polymeren/'], ['Koolstof · kunststoffen en milieu', '../koolstof/'],
    ['OpenStax · Polymers', 'https://openstax.org/books/organic-chemistry/pages/31-1-chain-growth-polymers']],
  niveaus: [
    'Een materiaal kan terugveren, blijvend vervormen, vloeien of breken.',
    'De beweeglijkheid van ketens hangt af van hun temperatuur en dwarsverbindingen.',
    'De herhaaleenheid beschrijft de keten. In het rekmodel geldt relatieve spanning = stijfheid × rekfractie.',
  ],
  model: 'Illustratief netwerk en genormaliseerde spanning. De stijfheden en breukgrenzen zijn gekozen om verschillen zichtbaar te maken. Ze zijn geen materiaalspecificaties. Kruisverbindingen blijven in dit model intact tot breuk. Recycling vraagt ook inzameling, sortering en een geschikte installatie.',
  vraag: 'Vergelijk het ketenbeeld en de spanning bij 5% rek. Herhaal boven 115 °C en verklaar waarom slechts één modelmateriaal opnieuw in een vorm kan vloeien.',
  invoer: [keuze('m', 'Materiaal', materialen), schuif('t', 'Temperatuur (°C)', 0, 145, 1, 20),
    schuif('rek', 'Rek (%)', 0, 50, 1, 5),
    keuze('route', 'Na gebruik', [['smelten', 'Opnieuw vormen'], ['malen', 'Tot vulstof vermalen'], ['afbraak', 'Afbraak in het milieu']])],
  proef({ m, t, rek, route }) {
    const s = materiaal(m, t, rek / 100);
    const afval = route === 'smelten' ? m === 'pe' ? 'Gesorteerd polyetheen kan opnieuw worden gesmolten en gevormd.'
      : 'Het netwerk verhindert vloeien. Verwarmen kan uiteindelijk ontleding geven.'
      : route === 'malen' ? 'Het materiaal kan onder voorwaarden als vaste deeltjes in een ander product worden verwerkt.'
        : 'Fragmentatie is geen volledige afbraak. Deze materialen breken doorgaans langzaam af. Omstandigheden en samenstelling bepalen het tempo.';
    return { beeld: { soort: 'netwerk', ...s, rek, vloeibaar: s.stijf === 0 }, tekst: afval,
      waarden: [['Materiaaltype', s.klasse], ['Dwarsverbindingen in het beeld', s.crosslinks], ['Toestand', s.breekt ? 'Gebroken' : s.stijf === 0 ? 'Kan vloeien' : 'Samenhangend']],
      grafiek: { x: 'Rek (%)', y: 'Relatieve spanning', min: 0, max: 50, ymin: 0, ymax: 1.1, cursor: rek,
        lijnen: [[s.naam, reeks(0, 50, x => materiaal(m, t, x / 100).spanning, 100, [s.grens * 100])]] } };
  },
  uitleg: [
    les('Van monomeer naar keten', 'Additie van etheen houdt de atomen vast in de keten. Bij veel condensatiepolymerisaties ontstaat naast de keten een kleine stof zoals water. Beide processen kun je in Polymeren stap voor stap bekijken.', { m: 'pe' }),
    les('Thermoplast', 'De getekende PE-ketens hebben geen covalente dwarsverbindingen. Bij voldoende verwarming kunnen ze langs elkaar bewegen. Bij afkoelen kan een nieuwe vorm behouden blijven.', { m: 'pe', t: 120 }),
    les('Elastomeer', 'Een rubbernetwerk heeft lange ketensegmenten tussen dwarsverbindingen. Bij trekken richten die segmenten zich. Na loslaten keren ze binnen het elastische gebied terug.', { m: 'rubber', t: 20, rek: 35 }),
    les('Thermoharder', 'Dicht gekoppelde ketens vormen een permanent netwerk. Boven de glasovergang kan epoxy minder stijf worden. Door de dwarsverbindingen smelt het netwerk niet zoals PE.', { m: 'epoxy', t: 95, rek: 5 }),
  ],
  oefen(r, { i, getallen }) {
    const [m, titel] = materialen[r(0, 2)];
    const rek = r(2, 6);
    const model = materiaal(m, 20, rek / 100);
    if (getallen && i % 3 === 0) return getal(
      `Bij ${rek}% rek is de genormaliseerde stijfheid van ${titel.toLowerCase()} gelijk aan ${fmt(model.stijf)}. Bereken de relatieve spanning in het lineaire model.`,
      model.spanning, 'Zet procenten om naar een fractie.', 'Spanning = stijfheid × rek als fractie.');
    if (i % 3 === 0) return antwoord('Wat verklaart dat een uitgeharde epoxy bij verwarming niet gaat vloeien als polyetheen?',
      'De ketens vormen een permanent covalent netwerk', ['De ketens bestaan uit losse monomeren', 'Alle covalente bindingen breken bij de glasovergang'],
      'Vergelijk het aantal dwarsverbindingen.', 'De glasovergang verandert de beweeglijkheid in het netwerk. De covalente kruisverbindingen blijven in dit model bestaan.');
    if (i % 3 === 1) return antwoord(`Tot welke materiaalgroep behoort ${titel.toLowerCase()} in het model?`, model.klasse,
      ['thermoplast', 'thermoharder', 'elastomeer'].filter(x => x !== model.klasse), 'Hoeveel dwarsverbindingen hebben de ketens?',
      'Losse ketens kunnen vloeien. Een los gekoppeld netwerk rekt sterk. Een dicht netwerk is relatief stijf.');
    return antwoord('Welk proces is een voorbeeld van mechanische recycling?', 'Sorteren, vermalen en opnieuw vormen van PE',
      ['Een kunststof in kleinere stukjes laten verweren', 'Een kunststof als brandstof verbranden'],
      'Volg het materiaal na gebruik.', 'Bij mechanische recycling gebruik je de kunststof opnieuw als materiaal.');
  },
};
