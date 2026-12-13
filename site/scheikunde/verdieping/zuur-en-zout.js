import { AMINOZUREN, verdeling, isoelektrisch, aminozuurInWater, TITRATIES, titratie,
  INDICATOREN, zout, neerslagEvenwicht, selectief, carbonaatfractie } from './evenwichtsmodel.js';
import { fmt, ph, keuze, schuif, reeks, les, getal, antwoord } from './hulpen.js';

const aminoKeuzes = Object.entries(AMINOZUREN).map(([id, s]) => [id, s.naam]);
const titratieKeuzes = Object.entries(TITRATIES).map(([id, s]) => [id, s.naam]);
const indicatorKeuzes = Object.entries(INDICATOREN).map(([id, s]) => [id, s.naam]);
const zoutKeuzes = [['carbonaat', 'CaCO₃ en pH'], ['lood', 'PbCl₂ en het gemeenschappelijk ion'],
  ['selectief', 'AgCl en PbCl₂ selectief neerslaan']];

export const amfolyten = {
  titel: 'Aminozuren en hun lading', niveau: 'Vwo · verdieping (buiten de syllabus)', terug: ['../amfolyten/', 'Amfolyten'],
  intro: 'Onderzoek welk aminozuur naar welke elektrode zou bewegen. Vergelijk glycine met aminozuren die een extra zuurgroep of aminogroep hebben.',
  bronnen: [['IUPAC Gold Book · isoelectric point', 'https://goldbook.iupac.org/terms/view/I03275'],
    ['Amfolyten · water, fosfaat en koolzuur', '../amfolyten/'], ['Buffers · fosfaat en zuur-baseparen', '../buffers/']],
  niveaus: [
    'Bij elektroforese kun je zien welke kant een band op schuift.',
    'De omgeving bepaalt welke protoneringstoestanden aanwezig zijn.',
    'Het teken van Σ αᵢzᵢ bepaalt de richting. Bij pI is die som nul.',
  ],
  model: 'Ideale concentraties bij 25 °C. De referentie-pKz-waarden staan bij de grafiek. De structuren tonen de overwegende protonverdeling per nettolading. De fracties tellen alle vormen met die lading samen. Controleer afronding tegen je eigen BINAS-editie.',
  vraag: 'Onderzoek of er een pH bestaat waarbij lysine en glutaminezuur allebei hoofdzakelijk als zwitterion voorkomen. Vergelijk ook hun gemiddelde nettolading bij pH 7.',
  invoer: [keuze('stof', 'Aminozuur', aminoKeuzes), schuif('x', 'pH van de omgeving', 0, 14, 0.01, 7),
    schuif('verdun', 'Verdunning · −log(c in mol/L)', 2, 8, 0.1, 3)],
  proef({ stof, x, verdun }) {
    const s = AMINOZUREN[stof];
    const v = verdeling(s, x);
    const i = v.delen.indexOf(Math.max(...v.delen));
    const pi = isoelektrisch(s);
    return {
      beeld: { soort: 'lading', lading: v.lading, formule: s.structuren[i] },
      waarden: [['Gemiddelde nettolading', fmt(v.lading)], ['Iso-elektrisch punt', ph(pi)], ['pKz (25 °C)', s.pKas.map(ph).join(' · ')],
        ['pH in zuiver water bij c = ' + fmt(10 ** -verdun) + ' mol/L', ph(aminozuurInWater(s, 10 ** -verdun))]],
      tekst: v.lading > 0.00001 ? 'Positieve gemiddelde nettolading: richting de negatieve elektrode.'
        : v.lading < -0.00001 ? 'Negatieve gemiddelde nettolading: richting de positieve elektrode.' : 'Gemiddelde nettolading is vrijwel nul.',
      tabel: [['Protoneringstoestand', 'Lading', 'Aandeel'], ...s.structuren.map((f, j) => [f, s.ladingen[j], fmt(v.delen[j] * 100) + ' %'])],
      grafiek: { x: 'pH', y: 'Aandeel (%)', min: 0, max: 14, ymin: 0, ymax: 100, cursor: x, markers: [pi],
        lijnen: s.ladingen.map((q, j) => ['Lading ' + q, reeks(0, 14, p => verdeling(s, p).delen[j] * 100)]) },
    };
  },
  uitleg: [
    les('Kijk op drie niveaus', 'Een aminozuur kan in een elektrisch veld migreren. Op deeltjesniveau komen meerdere protoneringstoestanden naast elkaar voor. In het diagram staat elke lijn voor één nettolading.', { stof: 'glycine', x: 2.34 }),
    les('Herken het zwitterion', 'Bij glycine draagt ⁺H₃N–CH₂–COO⁻ tegelijk een positieve en een negatieve lading. Het deeltje heeft nettolading nul. Bij pH = pKz zijn twee opeenvolgende vormen even talrijk.', { stof: 'glycine', x: 5.97 }),
    les('Gebruik de juiste twee pKz-waarden', 'Neem voor een eerste schatting van pI de pKz-waarden die de vorm met lading nul omsluiten. De grafiek berekent pI met alle fracties en zoekt de pH waarbij Σ αᵢzᵢ = 0.', { stof: 'lysine', x: 9.74 }),
    les('Onderscheid pI en de pH van een oplossing', 'De pH in zuiver water volgt uit de ladingsbalans [H₃O⁺] + c Σ αᵢzᵢ = [OH⁻]. Bij sterke verdunning gaat de pH naar 7, ook als het pI daar ver vandaan ligt.', { stof: 'glutamaat', x: 3.22, verdun: 8 }),
  ],
  oefen(r, { i, getallen }) {
    const s = AMINOZUREN[aminoKeuzes[r(0, 2)][0]];
    const pi = isoelektrisch(s);
    const p = Number((pi + (r(0, 1) ? 1 : -1) * r(1, 3)).toFixed(2));
    if (i % 3 === 0 && getallen) return getal(
      `Wat is het pI van ${s.naam.toLowerCase()} op twee decimalen? pKz: ${s.pKas.map(ph).join(' / ')}. Ladingen: ${s.ladingen.join(', ')}.`,
      Number(pi.toFixed(2)), 'Zoek de twee pKz-waarden direct rond de vorm met lading 0.', 'Het pI ligt waar de gewogen lading nul is. Gebruik de pKz-waarden rond de neutrale vorm.', 0.015);
    if (i % 3 === 0) return antwoord(
      `Welke protoneringstoestand van ${s.naam.toLowerCase()} heeft nettolading nul?`,
      s.structuren[s.ladingen.indexOf(0)], s.structuren.filter((_, n) => s.ladingen[n] !== 0),
      'Tel de positieve en negatieve groepen afzonderlijk.', 'Bij een zwitterion heffen positieve en negatieve lading elkaar op.');
    if (i % 3 === 1) return antwoord(
      `Bij pH ${ph(p)} heeft ${s.naam.toLowerCase()} een pI van ${ph(pi)}. Wat is het teken van de gemiddelde nettolading?`,
      p < pi ? 'Positief' : 'Negatief', [p < pi ? 'Negatief' : 'Positief', 'Nul'],
      'Boven pI zijn gemiddeld meer protonen afgestaan.', 'Onder pI overheerst positieve lading. Boven pI overheerst negatieve lading.');
    if (i === 2) return antwoord(
      `Bij pH = ${ph(s.pKas[0])} lees je de eerste pKz af. Wat geldt voor de eerste twee protoneringstoestanden uit de verdelingsgrafiek?`,
      'Even grote fracties', ['Alleen de meest geprotoneerde vorm is aanwezig', 'Beide fracties zijn nul'],
      'Kijk naar het snijpunt tussen twee lijnen.', 'Bij pH = pKz is voor de twee betrokken vormen de concentratieverhouding precies 1 : 1.');
    return antwoord('Wat gebeurt er met de pH als je een oplossing van dit aminozuur in water steeds sterker verdunt?',
      'De pH nadert 7', ['De pH nadert altijd pI', 'De pH nadert 0'],
      'Water levert zelf H₃O⁺ en OH⁻.', 'Bij zeer lage concentratie bepaalt de autoprotolyse van water de pH.');
  },
};

export const titreren = {
  titel: 'Titratiecurven vergelijken', niveau: 'Havo / vwo', terug: ['../buffers/titreren.html', 'Bufferpracticum Titreren'],
  intro: 'Laat virtuele druppels vallen, volg de pH en vergelijk sterke, zwakke en meerwaardige stelsels.',
  bronnen: [['Titreerlab · buret aflezen en indicatoren', '../titreerlab.html'], ['Buffers · titratiepracticum', '../buffers/titreren.html'],
    ['OpenStax · Acid-Base Titrations', 'https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations']],
  niveaus: [
    'De buret geeft een volume en de oplossing kan van kleur veranderen.',
    'Zuur- en basedeeltjes dragen protonen over in de kolf.',
    'Uit de reactievergelijking volgt hoeveel mol titrant hoort bij één mol beginstof.',
  ],
  model: '25 °C, ideaal en direct gemengd. Beginvolume 20,0 mL. Natronloog en zoutzuur in de buret zijn 0,100 mol/L. Het volume in de grafiek is toegevoegd volume. Streepjes markeren stoichiometrische equivalenties, ook bij een kleine of onzichtbare pH-sprong. Indicatorinterpolatie is schematisch.',
  vraag: 'Meet vlak voor en na elk equivalentiepunt van fosforzuur. Vergelijk het verschil in pH en onderbouw voor welk punt fenolftaleïne het best past.',
  invoer: [keuze('soort', 'Titratie', titratieKeuzes), keuze('ind', 'Indicator', indicatorKeuzes, 'bb'),
    schuif('c', 'Beginconcentratie (mol/L)', 0.02, 0.08, 0.005, 0.05),
    schuif('v', 'Uit de buret (mL)', 0, 50, 0.05, 0)],
  logMeting: ['Titratie', 'Toegevoegd (mL)', 'pH'],
  knoppen: [{ label: '+ 1 druppel', veld: 'v', stap: 0.05 }, { label: '+ 1,00 mL', veld: 'v', stap: 1 }],
  proef({ soort, ind, c, v }) {
    const s = TITRATIES[soort], indicator = INDICATOREN[ind];
    const f = vol => titratie(soort, 20, c, vol, 0.1);
    const p = f(v);
    const punten = Array.from({ length: s.aantal }, (_, i) => (i + 1) * 200 * c);
    return {
      beeld: { soort: 'buret', v, titrant: s.titrant, stof: s.naam.split(' + ')[0],
        kleur: p < indicator.laag ? indicator.zuur : p > indicator.hoog ? indicator.base : indicator.midden },
      waarden: [['pH', ph(p)], ['Titrant toegevoegd', ph(v) + ' mL · ' + fmt(0.1 * v) + ' mmol'],
        ['Omslagtraject', ph(indicator.laag) + '–' + ph(indicator.hoog)]],
      tekst: s.formule, meetrij: [s.naam, ph(v), ph(p)],
      tabel: [['Equivalentie', 'Toegevoegd (mL)', 'pH'], ...punten.map((vol, i) => [i + 1, ph(vol), ph(f(vol))])],
      grafiek: { x: 'Toegevoegd volume (mL)', y: 'pH', min: 0, max: 50, ymin: 0, ymax: 14, cursor: v,
        band: [indicator.laag, indicator.hoog], markers: punten, lijnen: [['Titratiecurve', reeks(0, 50, f, 250, punten)]] },
    };
  },
  uitleg: [
    les('Meet de omslag', 'De kleur in de erlenmeyer geeft het eindpunt. Het equivalentiepunt volgt uit de molverhouding. Zoek een indicator waarvan de omslag in het steile deel van de curve valt.', { soort: 'strong', v: 10 }),
    les('Een zwak zuur vormt een buffergebied', 'Vóór equivalentie bestaan CH₃COOH en CH₃COO⁻ naast elkaar. Op halve equivalentie is pH ≈ pKz. Op equivalentie maakt reactie van ethanoaat met water de oplossing basisch.', { soort: 'weak', v: 5 }),
    les('Titreren in omgekeerde richting', 'Zoutzuur levert H₃O⁺. NH₃ neemt een proton op. De curve daalt en op equivalentie reageert NH₄⁺ als zwak zuur met water.', { soort: 'ammonia', v: 10 }),
    les('Drie equivalenties', 'Fosforzuur kan drie protonen afstaan. Per mol fosforzuur horen er in totaal drie mol OH⁻ bij. De derde equivalentie heeft hier nauwelijks een bruikbare sprong.', { soort: 'fosfaat', ind: 'ff', v: 20 }),
  ],
  oefen(r, { i, getallen }) {
    const soort = titratieKeuzes[r(0, 3)][0];
    const s = TITRATIES[soort];
    const c = r(4, 8) / 100;
    const eq = r(1, s.aantal);
    if (getallen && i % 2 === 0) return getal(
      `Je titreert 20,0 mL van ${s.naam.split(' + ')[0].toLowerCase()} met c = ${fmt(c)} mol/L en titrant 0,100 mol/L. Hoeveel mL hoort bij equivalentie ${eq}?`,
      200 * c * eq, 'Bereken eerst c × V van de beginoplossing in mmol.', 'Vermenigvuldig het aantal mmol met het equivalentienummer en deel door 0,100 mmol/mL.', 0.05);
    if (i === 2) return antwoord('Waar moet een indicator bij benadering omslaan?',
      'In het steile deel van de pH-curve rond de gewenste equivalentie',
      ['Bij de begin-pH', 'Bij pH 7 ongeacht de proef'], 'Vergelijk het omslagtraject met de pH-sprong.',
      'Bij een steile sprong geeft een paar druppels een groot pH-verschil. De indicator benadert daar het best het equivalentievolume.');
    if (i === 4) return antwoord('Welke deeltjes veroorzaken het buffergebied bij de titratie van ethaanzuur?',
      'CH₃COOH en CH₃COO⁻', ['Na⁺ en OH⁻', 'H₃O⁺ en Cl⁻'], 'Denk aan zuur en geconjugeerde base.',
      'Ethaanzuur geeft een proton af. Er is vóór equivalentie zowel ethaanzuur als ethanoaat.');
    if (i % 2 === 0) return antwoord('Wat is het verschil tussen equivalentiepunt en eindpunt?',
      'Equivalentie volgt uit de molverhouding', ['Equivalentie ligt altijd bij pH 7', 'Equivalentie is de eerste zichtbare kleur'],
      'Denk aan de molverhouding en de indicator.', 'Equivalentie volgt uit de reactievergelijking. De indicator signaleert het eindpunt.');
    const zuur = titratie(soort, 20, c, 200 * c, 0.1);
    const goed = Math.abs(zuur - 7) < 0.01 ? 'Ongeveer neutraal' : zuur > 7 ? 'Basisch' : 'Zuur';
    return antwoord(`Hoe is de oplossing bij de eerste equivalentie van ${s.naam.toLowerCase()}?`, goed,
      ['Ongeveer neutraal', 'Basisch', 'Zuur'].filter(x => x !== goed), 'Kijk welke ionen of amfolyten in de kolf aanwezig zijn.',
      `De model-pH is ${ph(zuur)}. Conjugaten kunnen met water reageren en daarbij OH⁻ of H₃O⁺ vormen.`);
  },
};

export const oplosbaarheid = {
  titel: 'Oplosbaarheid en neerslag', niveau: 'Havo / vwo', terug: ['../evenwicht/', 'Chemisch evenwicht'],
  intro: 'Verander de pH of voeg een gemeenschappelijk ion toe. Volg welk zout uit de oplossing verdwijnt.',
  bronnen: [['Evenwicht · rekenopgaven met Ks', '../evenwicht/'],
    ['OpenStax · Precipitation and Dissolution', 'https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution']],
  niveaus: [
    'Een neerslag kan de oplossing troebel maken en bezinken.',
    'Opgeloste ionen kunnen samen een vast ionrooster vormen.',
    'Vergelijk het ionenproduct Q met het oplosbaarheidsproduct Ks.',
  ],
  model: 'Ideale concentraties bij 25 °C. Waarden gelden na mengen, bij vast eindvolume. De pH staat vast door een denkbeeldige buffer. Er is geen CO₂-uitwisseling, complexvorming of ander vast zout. Ioonpunten zijn een afgeronde weergave van de fractie per metaal, geen absolute deeltjestelling. Zilver- en loodzouten worden alleen virtueel gebruikt.',
  vraag: 'Vind bij 1,00 mmol/L van elk metaal een chloridegebied waarin minstens 99% van het zilver neerslaat terwijl lood volledig opgelost blijft.',
  logMeting: ['Proef', 'pH', 'Vrij anion (mmol/L)', 'Opgelost metaal (mmol/L)'],
  invoer: [keuze('soort', 'Proef', zoutKeuzes),
    schuif('m', 'Elk metaal totaal (mmol/L)', 0.2, 5, 0.1, 1),
    schuif('a', 'Totaal anion · log₁₀(c in mol/L)', -6, -0.7, 0.05, -2.5),
    { ...schuif('p', 'pH', 3, 12, 0.05, 8), alleen: s => s.soort === 'carbonaat' }],
  proef({ soort, m, a, p }) {
    const c = m / 1000, anion = 10 ** a;
    const carbonaat = soort === 'carbonaat';
    const z = zout(carbonaat ? 'CaCO₃' : 'PbCl₂');
    const meting = (x, phWaarde) => neerslagEvenwicht(c, x, z.Ks, z.b, carbonaat ? carbonaatfractie(phWaarde) : 1);
    const mix = soort === 'selectief';
    const een = meting(anion, p);
    const gekozen = mix ? selectief(c, c, anion) : een;
    const groepen = mix ? [['Ag⁺', 'AgCl', gekozen.ag], ['Pb²⁺', 'PbCl₂', gekozen.pb]]
      : [[z.kat, z.f, gekozen.metaal]];
    const concentratie = x => fmt(x * 1000) + ' mmol/L';
    const neergeslagen = vrij => {
      const aandeel = 100 * (1 - vrij / c);
      return (aandeel > 99.99 && vrij > 0 ? '>99,99' : fmt(aandeel, 4)) + ' %';
    };
    return {
      beeld: { soort: 'neerslag', groepen, c },
      meetrij: [zoutKeuzes.find(([key]) => key === soort)[1], carbonaat ? ph(p) : '—',
        fmt(1000 * (mix ? gekozen.vrij : gekozen.vrijAnion)),
        groepen.map(([ion, , opgelost]) => ion + ' ' + fmt(opgelost * 1000)).join(' · ')],
      waarden: [['Vrij anion', concentratie(mix ? gekozen.vrij : gekozen.vrijAnion)],
        ...groepen.map(([, vast, vrij]) => [vast + ' neergeslagen', neergeslagen(vrij)]),
        ...(!mix ? [['Ks van ' + z.f, fmt(z.Ks, 2)], ['Q vóór neerslag / Ks', fmt(een.q / z.Ks)]]
          : [['Ks AgCl / PbCl₂', fmt(zout('AgCl').Ks, 2) + ' / ' + fmt(zout('PbCl₂').Ks, 2)]])],
      tekst: mix ? 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)  ·  PbCl₂(s) ⇌ Pb²⁺(aq) + 2 Cl⁻(aq)'
        : carbonaat ? 'CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq)' : 'PbCl₂(s) ⇌ Pb²⁺(aq) + 2 Cl⁻(aq)',
      grafiek: carbonaat
        ? { x: 'pH', y: 'Concentratie (mmol/L)', min: 3, max: 12, ymin: 0, ymax: m, cursor: p,
          lijnen: [[z.kat, reeks(3, 12, x => 1000 * meting(anion, x).metaal)], [z.f + '(s) per L', reeks(3, 12, x => 1000 * meting(anion, x).neerslag)]] }
        : { x: 'log₁₀(c totaal Cl⁻ in mol/L)', y: 'Opgelost (mmol/L)', min: -6, max: -0.7, ymin: 0, ymax: m, cursor: a,
          lijnen: mix ? [['Ag⁺', reeks(-6, -0.7, x => 1000 * selectief(c, c, 10 ** x).ag)],
            ['Pb²⁺', reeks(-6, -0.7, x => 1000 * selectief(c, c, 10 ** x).pb)]]
            : [[z.kat, reeks(-6, -0.7, x => 1000 * meting(10 ** x, p).metaal)]] },
    };
  },
  uitleg: [
    les('Vergelijk Q met Ks', 'Vorming van vast zout maakt de vloeistof troebel. In het deeltjesmodel gaan ionen in een rooster. Voor CaCO₃ is Q = [Ca²⁺][CO₃²⁻]. Bij Q > Ks ontstaat neerslag totdat Q = Ks.', { soort: 'carbonaat', p: 12 }),
    les('Gemeenschappelijk ion', 'Bij PbCl₂ bevat de uitdrukking [Cl⁻]². Meer vrij chloride betekent dat minder Pb²⁺ opgelost kan blijven zolang vast PbCl₂ aanwezig is.', { soort: 'lood', a: -0.8 }),
    les('pH stuurt de carbonaatfractie', 'Bij lagere pH wordt meer carbonaat geprotoneerd. Vrij CO₃²⁻ neemt af. Daardoor kan in dit gesloten model meer calcium opgelost blijven.', { soort: 'carbonaat', p: 5 }),
    les('Selectief neerslaan', 'Beide zouten gebruiken hetzelfde vrije chloride. AgCl kan al neerslaan terwijl Q voor PbCl₂ nog onder Ks ligt. Vergelijk de twee concentratiecurven.', { soort: 'selectief', a: -2 }),
  ],
  oefen(r, { i, getallen }) {
    const ag = r(1, 9) * 0.001;
    const cl = 10 ** -r(3, 8);
    const ks = zout('AgCl').Ks;
    if (i % 3 === 0 && getallen) return getal(
      `In een mengsel is vóór neerslag [Ag⁺] = ${fmt(ag)} mol/L en [Cl⁻] = ${fmt(cl)} mol/L. Bereken Q.`,
      ag * cl, 'Vermenigvuldig de twee concentraties.', 'Voor een 1:1-zout heeft elke concentratie macht 1.');
    if (i % 3 === 1) return antwoord(
      `Vóór neerslag is Q(AgCl) = ${fmt(ag * cl)}. Ks = ${fmt(ks)}. Wat gebeurt er?`,
      ag * cl > ks ? 'AgCl slaat neer' : 'Er slaat geen AgCl neer',
      [ag * cl <= ks ? 'AgCl slaat neer' : 'Er slaat geen AgCl neer', 'Al het chloride slaat neer'],
      'Vergelijk Q met Ks.', 'Een reactie naar vast zout verlaagt Q wanneer Q groter is dan Ks.');
    return antwoord(i % 3 === 2 ? 'Wat doet een lagere pH met de oplosbaarheid van CaCO₃ in dit model?' : 'Welke uitdrukking hoort bij Ks van PbCl₂?',
      i % 3 === 2 ? 'Die neemt toe' : '[Pb²⁺][Cl⁻]²',
      i % 3 === 2 ? ['Die neemt af', 'Die verandert nooit'] : ['[Pb²⁺]²[Cl⁻]', '2[Pb²⁺][Cl⁻]'],
      'Kijk naar het vrije anion en de coëfficiënten.', 'Protonering verlaagt de vrije carbonaatfractie. Bij loodchloride levert één formule-eenheid twee chloride-ionen.');
  },
};
