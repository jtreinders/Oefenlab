import { MS, IR, transmissie, basispiek } from '../analyse/model.js';
import { molecuul, nmr } from '../../hoger-onderwijs/spectroscopie/kern.js';
import { reactie, reactiewarmte, entropie, vglTekst } from '../energie/model.js';
import { calciumcarbonaat, remming, vrijeEnergie, licht, gaussian } from './modellen.js';
import { fmt, keuze, schuif, reeks, les, getal, antwoord } from './hulpen.js';

export const rekenen = {
  titel: 'Rekenen aan een onzuiver monster', niveau: 'Havo / vwo', terug: ['../chemisch-rekenlab/vwo.html', 'Chemisch Rekenlab havo/vwo'],
  intro: 'Volg de massa van een kalksteenmonster, via het aantal mol, tot het werkelijke rendement.',
  bronnen: [['Massalab · massa en massapercentage', '../massalab.html'], ['Chemisch Rekenlab · mol en verhoudingstabellen', '../chemisch-rekenlab/'],
    ['BINAS · periodiek systeem', '../../natuurkunde/oefenen-in-binas/']],
  niveaus: [
    'Op een balans meet je de totale massa en de massa van het verzamelde product.',
    'Elke reagerende formule-eenheid CaCO₃ draagt Ca, C en O bij aan de producten.',
    'Molaire massa en coëfficiënten verbinden gram, mol en de molverhouding.',
  ],
  model: 'Alleen het calciumcarbonaat reageert. De rest van het monster is inert. Hier gebruik je M(CaCO₃) = 100,09 g/mol en M(CaO) = 56,08 g/mol. Tussenstappen worden ongerond doorgerekend. De massa die bij een rendement onder 100% ontbreekt kan in werkelijkheid bijvoorbeeld bij de scheiding verloren zijn gegaan.',
  vraag: 'Maak twee monsters die dezelfde massa CaO opleveren. Houd bij het tweede monster de massa gelijk en wissel de percentages zuiverheid en rendement. Leg het verband uit.',
  invoer: [schuif('m', 'Massa monster (g)', 20, 200, 1, 120), schuif('z', 'Zuiverheid (%)', 20, 100, 1, 75),
    schuif('r', 'Rendement (%)', 20, 100, 1, 80)],
  proef({ m, z, r }) {
    const s = calciumcarbonaat(m, z, r);
    return { beeld: { soort: 'massastaven', m, s }, tekst: 'CaCO₃(s) → CaO(s) + CO₂(g)',
      waarden: [['Zuiver CaCO₃', fmt(s.zuiver) + ' g'], ['Chemische hoeveelheid', fmt(s.n) + ' mol'],
        ['Werkelijk CaO', fmt(s.werkelijk) + ' g']],
      tabel: [['Verhoudingstabel', 'Per 1 mol CaCO₃', 'In het monster'],
        ['CaCO₃ (mol)', '1', fmt(s.n)], ['Zuiver CaCO₃ (g)', '100,09', fmt(s.zuiver)],
        ['Theoretisch CaO (g)', '56,08', fmt(s.theoretisch)], ['Theoretisch CO₂ (g)', '44,01', fmt(s.zuiver - s.theoretisch)],
        ['Opgevangen CaO (g)', '—', fmt(s.werkelijk)]],
    };
  },
  uitleg: [
    les('Haal de zuivere massa uit de totale massa', 'Vermenigvuldig de massa van het monster met de zuiverheidsfractie. Bij 120 g en 75% krijg je 90 g CaCO₃ als tussenstap.', { m: 120, z: 75, r: 80 }),
    les('Gebruik de coëfficiënten', 'Deel 90,0 g door 100,09 g/mol om mol CaCO₃ te vinden. De molverhouding in de reactievergelijking is 1 : 1 : 1. Eén mol CaCO₃ geeft één mol CaO en één mol CO₂.', {}),
    les('Bereken theoretische massa', 'Vermenigvuldig mol CaO met 56,08 g/mol. De rest van de zuivere beginmassa zit in CO₂. Het gas hoort mee te tellen bij behoud van massa.', { r: 100 }),
    les('Pas het rendement pas aan het eind toe', 'Vermenigvuldig de theoretische massa CaO met de rendementsfractie. Rond de einduitkomst af op basis van het aantal significante cijfers van de gegeven meetwaarden.', { r: 80 }),
  ],
  oefen(r, { i, getallen }) {
    const m = r(12, 19) * 10 + 1, z = r(55, 94), rendement = r(63, 96);
    const s = calciumcarbonaat(m, z, rendement);
    if (!getallen) {
      const concept = [
        ['zuivere massa', 'Massa monster × zuiverheidsfractie', 'Massa monster ÷ zuiverheidsfractie', 'Zuiverheid zegt welk massadeel werkelijk CaCO₃ is.'],
        ['mol CaCO₃', 'Zuivere massa ÷ molaire massa', 'Massa monster × molaire massa', 'Reken met de massa van de stof die reageert.'],
        ['werkelijke productmassa', 'Theoretische productmassa × rendementsfractie', 'Theoretische productmassa × zuiverheidsfractie', 'Rendement vergelijkt werkelijke en theoretische opbrengst.'],
      ][i % 3];
      return antwoord('Welke stap geeft de ' + concept[0] + '?', concept[1], [concept[2], 'Gebruik alleen de massa van het monster'], 'Begin bij de gevraagde grootheid.', concept[3]);
    }
    const vraag = `Kalksteen (${m},0 g) bevat ${z},0 massaprocent CaCO₃. Het rendement voor CaO is ${rendement},0%. M(CaCO₃) = 100,09 g/mol en M(CaO) = 56,08 g/mol.`;
    const opties = [
      ['Bereken de zuivere massa (g).', s.zuiver, 'm(zuiver) = m(monster) × massafractie.',
        [[m, 'Dit is de totale massa. Gebruik alleen het deel dat uit CaCO₃ bestaat.']]],
      ['Bereken het aantal mol CaO volgens de vergelijking.', s.n, 'Deel de zuivere massa door 100,09 g/mol en gebruik 1 : 1.',
        [[m / 100.09, 'Pas eerst de zuiverheid toe.']]],
      ['Bereken de werkelijk verkregen massa CaO (g).', s.werkelijk, 'Massa zuiver → mol CaCO₃ → mol CaO → g CaO → werkelijk resultaat.',
        [[s.theoretisch, 'Dit is de theoretische opbrengst. Vermenigvuldig deze met de rendementsfractie.'],
          [m * 56.08 / 100.09 * rendement / 100, 'Reken eerst uit hoeveel CaCO₃ het monster bevat.']]],
    ];
    const [deel, goed, uitleg, fouten] = opties[i % opties.length];
    return { ...getal(vraag + ' ' + deel + ' Geef drie significante cijfers.', goed, uitleg, uitleg, Math.abs(goed) * 0.006, fouten), significant: 3 };
  },
};

const methoden = [['licht', 'UV/VIS en fluorescentie'], ['ir', 'Infrarood'], ['ms', 'Massaspectrometrie'], ['nmr', '¹H-NMR']];
const stoffen = [['ethanol', 'Ethanol'], ['propanon', 'Propanon'], ['ethylethanoaat', 'Ethylethanoaat']];
const nmrId = id => ({ ethanol: 'ethanol', propanon: 'aceton', ethylethanoaat: 'ethylacetaat' })[id];
const nmrPiek = signaal => (signaal.lo + signaal.hi) / 2;

export const spectroscopie = {
  titel: 'Van spectrum naar stof', niveau: 'Vwo · verdieping (buiten de syllabus)', terug: ['../analyse/', 'Analysetechnieken'],
  intro: 'Vergelijk spectra en verschuif de meetcursor. Alle spectra in deze uitbreiding zijn gesimuleerd.',
  bronnen: [['Analyse · IR, MS en ijklijnen', '../analyse/'], ['Spectroscopie · ¹H-NMR', '../../hoger-onderwijs/spectroscopie/'],
    ['NIST Chemistry WebBook · referentiespectra', 'https://webbook.nist.gov/chemistry/']],
  niveaus: [
    'Een detector meet intensiteit of telt ionen. De meting levert een spectrum.',
    'Bindingen trillen en ionen kunnen fragmenteren. Protonen in verschillende omgevingen geven verschillende NMR-signalen.',
    'Lees golflengte, golfgetal, m/z of ppm af en verbind de signalen met een structuurformule.',
  ],
  model: 'Didactisch gesimuleerde spectra. UV/VIS gebruikt een fictieve kleurstof met Lambert-Beer en een relatieve fluorescentiecurve bij vaste excitatie rond 610 nm. De emissiecurve heeft een andere schaal dan absorbantie. IR en MS gebruiken de scholingsdata van Analyse. NMR toont signaalcentra en integralen, zonder fijnstructuur of oplosmiddeleffect.',
  vraag: 'Propanon en ethylethanoaat hebben beide een C=O-band. Zoek een aanvullende IR-band en controleer je keuze met de molecuulpiek in het massaspectrum.',
  onbekend: [['ethanol', 'Ethanol · CH₃CH₂OH'], ['propanon', 'Propanon · CH₃COCH₃'],
    ['ethylethanoaat', 'Ethylethanoaat · CH₃COOCH₂CH₃']],
  invoer: [keuze('m', 'Methode', methoden),
    { ...keuze('monster', 'Monster', [['bekend', 'Bekende stof'], ['onbekend', 'Onbekende stof']]), alleen: s => s.m !== 'licht' },
    { ...keuze('stof', 'Stof', stoffen), alleen: s => s.m !== 'licht' && s.monster !== 'onbekend' },
    { ...schuif('c', 'Kleurstof (µmol/L)', 0, 100, 1, 40), alleen: s => s.m === 'licht' },
    { ...schuif('l', 'Lichtweg (cm)', 0.5, 2, 0.1, 1), alleen: s => s.m === 'licht' },
    schuif('cursor', 'Meetpositie (%)', 0, 100, 0.5, 61),
    { ...keuze('weergave', 'Weergave', [['a', 'Absorbantie'], ['e', 'Emissie']]), alleen: s => s.m === 'licht' }],
  proef({ m, stof, c, l, cursor, weergave }) {
    const f = cursor / 100;
    let grafiek, waarden, tekst;
    if (m === 'licht') {
      const x = 340 + f * 420;
      const meten = n => licht(n, c, l);
      const emissie = weergave === 'e';
      grafiek = { x: 'Golflengte (nm)', y: emissie ? 'Relatieve emissie' : 'Absorbantie', min: 340, max: 760,
        ymin: 0, ymax: emissie ? 1 : 4, cursor: x, lijnen: [[emissie ? 'Emissie' : 'Absorptie', reeks(340, 760, n => meten(n)[emissie ? 'emissie' : 'absorbance'])]] };
      waarden = [['Golflengte', fmt(x) + ' nm'], ['Absorbantie', fmt(meten(x).absorbance)],
        ['Transmissie', fmt(meten(x).transmissie) + ' %'], ['Relatieve emissie', fmt(meten(x).emissie)]];
      tekst = emissie ? 'Na excitatie zendt het model licht uit met een maximum rond 660 nm.'
        : 'Bij 610 nm absorbeert de modelkleurstof het sterkst. Hogere concentratie betekent minder doorgelaten licht.';
    } else if (m === 'ir') {
      const s = IR.find(item => item.id === stof), x = 4000 - f * 3500;
      grafiek = { x: 'Golfgetal (cm⁻¹)', y: 'Transmissie (%)', min: 4000, max: 500, ymin: 0, ymax: 100,
        cursor: x, lijnen: [['IR', reeks(500, 4000, n => transmissie(s, n), 350)]] };
      waarden = [['Golfgetal', fmt(x) + ' cm⁻¹'], ['Transmissie', fmt(transmissie(s, x)) + ' %']];
      tekst = 'Een dal in transmissie betekent dat bindingen straling opnemen. Vergelijk bijvoorbeeld brede O–H en sterke C=O.';
    } else if (m === 'ms') {
      const s = MS.find(item => item.id === stof), x = Math.round(f * 100);
      const pieken = s.pieken.map(([mz, intensiteit]) => [mz, intensiteit]);
      grafiek = { x: 'm/z', y: 'Relatieve intensiteit (%)', min: 0, max: 100, ymin: 0, ymax: 100, cursor: x,
        lijnen: [['Ionpieken', pieken, 'staven']] };
      waarden = [['m/z', x], ['Relatieve intensiteit', (pieken.find(p => p[0] === x)?.[1] ?? 0) + ' %'],
        ['Molecuulion', s.M], ['Basispiek', basispiek(s)[0]]];
      tekst = 'Bij enkelvoudige lading is m/z van het molecuulion gelijk aan de nominale molecuulmassa.';
    } else {
      const s = nmr(molecuul(nmrId(stof))), x = 6 - f * 6;
      grafiek = { x: 'Chemische verschuiving (ppm)', y: 'Relatief signaal (schematisch)', min: 6, max: 0,
        ymin: 0, ymax: 7, cursor: x, lijnen: [['Signalen', reeks(0, 6, ppm => s.reduce((som, p) =>
          som + p.int * gaussian(ppm, nmrPiek(p), 0.033), 0), 400)]] };
      waarden = [['Cursor', fmt(x) + ' ppm'], ['Aantal omgevingen', s.length],
        ['Verhouding integralen', s.map(p => p.int).join(' : ')]];
      tekst = 'Chemisch equivalente protonen geven één signaal. De oppervlakte onder een signaal is evenredig met het aantal protonen.';
    }
    return { grafiek, waarden: [['Datatype', 'Gesimuleerd'], ...waarden], tekst };
  },
  uitleg: [
    les('Absorptie en emissie', 'Een deeltje kan energie opnemen uit licht. Bij fluorescentie wordt een deel weer uitgezonden. Het emissiemaximum ligt hier op een langere golflengte, dus bij lagere fotonenergie.', { m: 'licht', weergave: 'e' }),
    les('IR leest karakteristieke groepen', 'Bij bepaalde golfgetallen trillen bindingen sterker en daalt de transmissie. Zoek bij propanon rond 1720 cm⁻¹ de carbonylband.', { m: 'ir', stof: 'propanon', cursor: 65 }),
    les('MS vergelijkt ionen', 'De detector telt ionen gesorteerd naar m/z. De basispiek heeft relatieve intensiteit 100%. Bij ethylethanoaat is de molecuulpiek zwakker dan de basispiek.', { m: 'ms', stof: 'ethylethanoaat', cursor: 88 }),
    les('¹H-NMR telt omgevingen', 'Voor propanon zijn beide methylgroepen equivalent. De zes protonen geven samen één signaal. Voor ethylethanoaat zijn drie protonomgevingen aanwezig.', { m: 'nmr', stof: 'ethylethanoaat' }),
  ],
  oefen(r, { i, getallen }) {
    const [id, naam] = stoffen[r(0, 2)];
    if (i % 4 === 0 && getallen) {
      const c = r(2, 8) * 10;
      return getal(`Bereken de absorbantie bij 610 nm voor ${c},0 µmol/L. Gebruik ε = 1,80 × 10⁴ L mol⁻¹ cm⁻¹ en l = 1,00 cm.`,
        18000 * c * 1e-6, 'Zet eerst µmol/L om naar mol/L.', 'Gebruik A = εcl. Vermenigvuldig de concentratie in µmol/L eerst met 10⁻⁶.');
    }
    if (i % 4 === 1) {
      const goed = id === 'ethanol' ? 'Brede O–H-band' : 'Sterke C=O-band';
      return antwoord(`Welk signaal past bij ${naam.toLowerCase()}?`, goed, [id === 'ethanol' ? 'Sterke C=O-band' : 'Brede O–H-band', 'Sterke N–H-band'],
        'Bekijk de karakteristieke groep.', 'Een alcohol heeft een OH-groep. Een keton of ester heeft een C=O-groep.');
    }
    if (i % 4 === 2) {
      const ms = MS.find(s => s.id === id);
      return antwoord(`Het molecuulion heeft m/z ${ms.M} en lading +1. Welke stof past uit deze drie kandidaten?`, naam,
        stoffen.filter(([key]) => key !== id).map(([, naam]) => naam), 'Bereken de nominale molecuulmassa.', 'Bij z = 1 lees je de nominale massa direct af.');
    }
    if (i % 4 === 3) {
      const s = nmr(molecuul(nmrId(id)));
      return antwoord(`Het ¹H-NMR-model van ${naam.toLowerCase()} toont ${s.length} signaal/signalen. Wat stelt een integraal voor?`,
        'Relatief aantal protonen in een omgeving', ['De massa van het molecuulion', 'Het aantal koolstofatomen'],
        'Denk aan de oppervlakte onder een signaal.', 'Alle protonen in dezelfde chemische omgeving dragen bij aan één signaal.');
    }
    return antwoord('Waar ligt het emissiemaximum van de modelkleurstof ten opzichte van het absorptiemaximum?',
      'Bij langere golflengte', ['Bij kortere golflengte', 'Altijd bij precies dezelfde golflengte'],
      'Een langere golflengte hoort bij een lagere fotonenergie.', 'Bij fluorescentie kan een deel van de energie verloren gaan vóór licht wordt uitgezonden.');
  },
};

export const enzymen = {
  titel: 'Remming vergelijken', niveau: 'Vwo · verdieping (buiten de syllabus)', terug: ['../enzymen/', 'Enzymen'],
  intro: 'Verander de concentraties en vergelijk de beginsnelheid met een meting zonder remmer.',
  bronnen: [['Enzymen · induced fit, pH en denaturatie', '../enzymen/'], ['Biochemie · eiwitstructuur', '../biochemie/'],
    ['OpenStax · Enzymes', 'https://openstax.org/books/biology-2e/pages/6-5-enzymes']],
  niveaus: [
    'Uit de eerste toename van de productconcentratie leid je de beginsnelheid af.',
    'Substraat en remmer kunnen aan enzymmoleculen binden.',
    'De vergelijking v₀ = Vmax·[S]/(Kₘ + [S]) beschrijft de kromme met schijnbare parameters.',
  ],
  model: 'Michaelis–Menten-model bij vaste pH en temperatuur. Kₘ = 2 mmol/L, kcat = 5 min⁻¹ en Ki = 2 mmol/L. Remmerconcentratie is vrije concentratie. Zuiver niet-competitief betekent gelijke affiniteit voor E en ES. Algemene gemengde remming kan ook Kₘ veranderen.',
  vraag: 'Onderzoek welke curve bij hoge [S] naar dezelfde limiet gaat. Lees vervolgens bij de helft van de eigen Vmax de schijnbare Kₘ af.',
  invoer: [keuze('rem', 'Type remming', [['competitief', 'Competitief'], ['niet-competitief', 'Zuiver niet-competitief']]),
    schuif('s', 'Substraat (mmol/L)', 0, 32, 0.5, 5), schuif('i', 'Vrije remmer (mmol/L)', 0, 8, 0.25, 4),
    schuif('e', 'Enzym (µmol/L)', 5, 75, 1, 30)],
  proef({ rem, s, i, e }) {
    const meten = (x, remmer) => remming(rem, x, remmer, e / 1000);
    const v = meten(s, i), referentie = meten(s, 0);
    return { beeld: { soort: 'enzym', rem, fractie: v.fractie, remmer: i, s },
      waarden: [['Beginsnelheid (µmol L⁻¹ min⁻¹)', fmt(v.v * 1000)], ['Schijnbare Vmax (µmol L⁻¹ min⁻¹)', fmt(v.vmax * 1000)],
        ['Schijnbare Kₘ (mmol/L)', fmt(v.km)]],
      tekst: rem === 'competitief' ? 'Meer substraat kan de remming grotendeels opheffen.' : 'Meer substraat verhoogt de snelheid tot een lagere limiet.',
      grafiek: { x: 'Substraat (mmol/L)', y: 'v₀ (µmol L⁻¹ min⁻¹)', min: 0, max: 32, ymin: 0, ymax: referentie.vmax * 1000, cursor: s,
        lijnen: [['Zonder remmer', reeks(0, 32, x => meten(x, 0).v * 1000)], ['Met remmer', reeks(0, 32, x => meten(x, i).v * 1000)]] },
    };
  },
  uitleg: [
    les('Volg de beginsnelheid', 'Meet hoe snel product ontstaat vlak na het mengen. Op deeltjesniveau bindt substraat aan het actieve centrum. Bij induced fit verandert het enzym daarbij van vorm.', { i: 0 }),
    les('Competitieve remming', 'Substraat en remmer concurreren om vrij enzym. Schijnbare Kₘ stijgt met factor 1 + [I]/Ki. Bij veel substraat wordt dezelfde Vmax benaderd.', { rem: 'competitief', i: 6, s: 24 }),
    les('Zuiver niet-competitieve remming', 'In dit model kan de remmer zowel aan vrij enzym als aan het ES-complex binden. Vmax daalt. De substraatconcentratie voor de helft van die lagere Vmax blijft gelijk.', { rem: 'niet-competitief', i: 6, s: 2 }),
    les('Denaturatie en remming onderscheiden', 'Denaturatie verandert de vouwing. Daarmee kan het actieve centrum zijn pasvorm verliezen. In dit model bindt de remmer omkeerbaar en blijft de primaire eiwitstructuur intact.', { rem: 'niet-competitief', i: 0 }),
  ],
  oefen(r, { i, getallen }) {
    const competitief = r(0, 1), rem = competitief ? 'competitief' : 'niet-competitief';
    const remmer = r(1, 8), e = r(15, 70);
    if (i % 3 === 0 && getallen) return getal(
      `Wat is Vmax in µmol L⁻¹ min⁻¹ bij ${e} µmol/L enzym, ${remmer} mmol/L ${rem} bindende remmer, Ki = 2 mmol/L en kcat = 5 min⁻¹?`,
      remming(rem, 1, remmer, e / 1000).vmax * 1000, 'Bereken eerst kcat × [E] zonder remmer.',
      'Competitief houdt Vmax gelijk. Zuiver niet-competitief deelt Vmax door 1 + [I]/Ki.');
    if (i % 3 === 0) return antwoord(
      'Waarom vlakt de snelheidsgrafiek af bij een steeds hogere substraatconcentratie?',
      'Het enzym raakt verzadigd', ['De remmer wordt opgebruikt', 'Het substraat denatureert'],
      'Kijk wat er met de actieve centra gebeurt.', 'Bij vrijwel volledige verzadiging bepaalt de hoeveelheid werkzaam enzym de maximumsnelheid.');
    if (i % 3 === 1) return antwoord(`Wat verandert bij ${competitief ? '' : 'zuiver '}${rem}e remming?`,
      competitief ? 'Kₘ stijgt' : 'Vmax daalt', [competitief ? 'Vmax daalt' : 'Kₘ stijgt', 'Beide blijven gelijk'],
      'Vergelijk de limiet bij zeer groot [S] en de helft daarvan.', 'Competitief verandert hier alleen Kₘ. Zuiver niet-competitief verandert alleen Vmax.');
    return antwoord('Wat kan intact blijven bij denaturatie?', 'De volgorde van de aminozuren',
      ['Alleen de vorm van het actieve centrum', 'Altijd de volledige tertiaire structuur'],
      'Maak onderscheid tussen peptidebindingen en de vouwing.', 'De primaire structuur kan intact blijven terwijl hogere structuurniveaus veranderen.');
  },
};

const thermoReacties = [['n2o4', '2 NO₂ ⇌ N₂O₄'], ['kalk', 'CaCO₃ ⇌ CaO + CO₂'], ['etheen', 'C₂H₄ + H₂ ⇌ C₂H₆']];
export const thermodynamica = {
  titel: 'Reactierichting en Gibbsenergie', niveau: 'Hoger onderwijs · verdieping (buiten de syllabus)', terug: ['../energie/', 'Energie en verbranding'],
  intro: 'Verander temperatuur en samenstelling. Meet hoe ΔG, K en Q samen aangeven welke kant een reactie op kan.',
  bronnen: [['Energie · Hess en vormingsenthalpieën', '../energie/'], ['Evenwicht · Q en K', '../evenwicht/'],
    ['OpenStax · Free Energy', 'https://openstax.org/books/chemistry-2e/pages/16-4-free-energy']],
  niveaus: [
    'Een calorimeter kan warmte-uitwisseling meten. De samenstelling kan naar evenwicht verschuiven.',
    'Veranderen bindingen en aantallen gasdeeltjes, dan kunnen enthalpie en entropie veranderen.',
    'Bij constante temperatuur geldt ΔG = RT ln(Q/K). Bij ΔG = 0 is Q gelijk aan K.',
  ],
  model: 'De tabellen uit Energie leveren ΔH° en ΔS°. Deze gelden in de benadering als constant over het gekozen temperatuurbereik. K en Q zijn dimensieloos. Voor gassen gebruik je p/p°. Voor zuivere vaste stoffen gebruik je activiteit 1. ΔG gaat over de reactierichting en geeft geen reactiesnelheid.',
  vraag: 'Zoek bij welke temperatuur de standaardreactierichting van NO₂ verandert. Houd daarna de temperatuur vast en verander alleen Q. Vergelijk Gibbsenergie en enthalpie.',
  invoer: [keuze('rx', 'Reactie', thermoReacties), schuif('t', 'Temperatuur (K)', 250, 1300, 1, 298),
    schuif('q', 'Samenstelling · log₁₀ Q', -12, 12, 0.05, 0)],
  proef({ rx, t, q }) {
    const r = reactie(rx), h = reactiewarmte(r).totaal / 1000, s = entropie(r);
    const model = temperatuur => vrijeEnergie(h, s, temperatuur, q);
    const m = model(t);
    const lijnen = [['ΔG°', reeks(250, 1300, x => model(x).standaard)], ['ΔG bij gekozen Q', reeks(250, 1300, x => model(x).delta)]];
    const y = lijnen.flatMap(([, punten]) => punten.map(([, p]) => p));
    return { waarden: [['ΔH° (kJ per mol reactie)', fmt(h)], ['ΔS° (J per mol reactie per K)', fmt(s)],
      ['ΔG (kJ per mol reactie)', fmt(m.delta)], ['log₁₀ K', fmt(m.logK)]],
      tekst: vglTekst(r).replace(' → ', ' ⇌ ') + ' · ' + (Math.abs(m.delta) < 0.01 ? 'Vrijwel in evenwicht' : m.delta < 0 ? 'Heenreactie thermodynamisch gunstig' : 'Terugreactie thermodynamisch gunstig'),
      grafiek: { x: 'Temperatuur (K)', y: 'Gibbsenergie (kJ per mol reactie)', min: 250, max: 1300,
        ymin: Math.min(0, ...y) * 1.05 - 1, ymax: Math.max(0, ...y) * 1.05 + 1, cursor: t, lijnen },
      tabel: rx === 'etheen' ? [['Bindingsenergieroute · gasfase', 'kJ/mol'], ['C=C en H–H verbreken', '614 + 436'],
        ['C–C en 2 × C–H vormen', '347 + 2 × 413'], ['Schatting ΔH', '−123'], ['Via vormingsenthalpieën', fmt(h)]] : undefined,
    };
  },
  uitleg: [
    les('Warmte en bindingsenergie', 'Exotherm betekent ΔH < 0 bij constante druk. Bindingen verbreken kost energie, bindingen vormen levert energie. Gemiddelde bindingsenergieën geven een schatting in de gasfase.', { rx: 'etheen' }),
    les('Wet van Hess', 'Tel reactiestappen op en laat tussenproducten wegvallen. Tel hun enthalpieën met dezelfde coëfficiënten op. Keer je een stap om, dan keert het teken van ΔH om.', { rx: 'kalk' }),
    les('Entropie en standaardsituatie', 'ΔG° = ΔH° − TΔS°. Gebruik kelvin en dezelfde energie-eenheid voor beide termen. Bij de vorming van N₂O₄ uit twee mol gas daalt in dit model de entropie.', { rx: 'n2o4', t: 450, q: 0 }),
    les('Reken met Q', 'Bij de werkelijke samenstelling geldt ΔG = RT ln(Q/K). Bij ΔG = 0 geldt Q = K. Een katalysator verandert de evenwichtspositie niet, maar wel het tempo waarmee je die bereikt.', { rx: 'n2o4', t: 298, q: 4 }),
  ],
  oefen(r, { i, getallen }) {
    const [id] = thermoReacties[r(0, 2)], rct = reactie(id);
    const h = Math.round(reactiewarmte(rct).totaal / 100) / 10;
    const s = Math.round(entropie(rct) * 10) / 10;
    const t = r(3, 10) * 100;
    if (i % 3 === 0 && getallen) return getal(
      `Bereken ΔG° in kJ/mol reactie bij ${t} K. Gebruik ΔH° = ${fmt(h, 5)} kJ/mol en ΔS° = ${fmt(s, 5)} J/(mol·K).`,
      vrijeEnergie(h, s, t, 0).standaard, 'Deel ΔS° door 1000 voordat je met T vermenigvuldigt.',
      'Gebruik ΔG° = ΔH° − TΔS°. Houd het teken van ΔS° aan.', 0.25);
    if (i % 3 === 0) {
      const teken = h < 0;
      return antwoord(`ΔH° van ${rct.naam.toLowerCase()} is ${fmt(h)} kJ/mol. Wat gebeurt bij constante druk?`,
        teken ? 'De reactie geeft warmte af' : 'De reactie neemt warmte op',
        [teken ? 'De reactie neemt warmte op' : 'De reactie geeft warmte af', 'De warmte verandert alleen door een katalysator'],
        'Kijk naar het teken van ΔH°.', 'Een negatieve reactiewaarde hoort bij exotherm. Een positieve waarde hoort bij endotherm.');
    }
    if (i % 3 === 1) {
      const groter = r(0, 1);
      return antwoord(`Q is ${groter ? 'groter' : 'kleiner'} dan K. Welke richting is thermodynamisch gunstig?`,
        groter ? 'Terug' : 'Heen', [groter ? 'Heen' : 'Terug', 'Er is al evenwicht'],
        'Kijk naar ln(Q/K).', 'Q/K < 1 geeft ΔG < 0 voor de heenreactie. Q/K > 1 geeft ΔG > 0.');
    }
    return antwoord('Wat verandert een katalysator?', 'Het tempo totdat evenwicht is bereikt', ['De waarde van K', 'Het teken van ΔG bij dezelfde samenstelling'],
      'Een katalysator verlaagt de activeringsbarrière.', 'Bij dezelfde samenstelling en temperatuur blijven ΔG en K gelijk.');
  },
};
