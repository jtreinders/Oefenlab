// Oefenvragen bij Leidingnet vrij monteren (zie ../oefenen/LEESMIJ.md).
// Elk net wordt doorgerekend met hetzelfde model als de montage.
import {fmt, getalStap, keuzeStap, kies} from '../oefenen/motor.js';
import {networkExample, solveNetwork} from './netmodel.js';
import {pumpHeadCurve} from './stromingsmodel.js';

const plek = (kolom, rij) => ({x: 62 + (kolom - 1) * 103.2, y: 76 + (rij - 1) * 63});
const vat = (id, head, kolom, rij) => ({id, type: 'Reservoir', head, ...plek(kolom, rij)});
const punt = (id, kolom, rij) => ({id, type: 'Knooppunt', head: 0, ...plek(kolom, rij)});
const buis = (id, from, to, resistance = .08) => ({id, from, to, type: 'Buis', rpm: 0, resistance});
const pomp = (id, from, to, rpm) => ({id, from, to, type: 'Pomp', rpm, resistance: .05});

// R1 voedt via K2 twee lagere vaten. Met een pomp in de aanvoer als toerental is gegeven.
const splitsing = ({hoog = 12, laag3 = 0, laag4 = 0, w2 = .08, w3 = .08, toeren = 0} = {}) => ({
  nodes: [vat(1, hoog, 1, 2), punt(2, 3, 2), vat(3, laag3, 6, 1), vat(4, laag4, 6, 4)],
  edges: [toeren ? pomp(1, 1, 2, toeren) : buis(1, 1, 2, .05), buis(2, 2, 3, w2), buis(3, 2, 4, w3)]
});
// Twee hoge vaten komen samen in K3 en stromen naar R4.
const samen = (h1, h2) => ({
  nodes: [vat(1, h1, 1, 1), vat(2, h2, 1, 4), punt(3, 3, 2), vat(4, 0, 6, 2)],
  edges: [buis(1, 1, 3), buis(2, 2, 3), buis(3, 3, 4, .04)]
});
const tweeVaten = (h1, h2, verbinding) => ({nodes: [vat(1, h1, 1, 2), vat(2, h2, 6, 2)], edges: [verbinding]});

export const debieten = net => solveNetwork(net.nodes, net.edges).flows.map(f => f.q);
const q1 = q => Number(q.toFixed(1));
const debiet = q => `${fmt(q, 1)} m³/h`;
const DREMPEL = 1e-3;

export function maakNetOefenen(overview) {
  // Zonder stroming: het beeld verklapt het antwoord dan niet.
  const teken = (net, stroming) => overview(net, solveNetwork(net.nodes, net.edges), .4, {flow: stroming});
  const reken = (id, niveau, maak) => ({id, niveau, stap: 'reken', soort: 'reken', maak: rng => {
    const {net, ...v} = maak(rng);
    return {tag: 'reken in stappen', svg: teken(net, true), ...v};
  }});

  // Eén verandering in het net; het model bepaalt wat het debiet in één verbinding doet.
  const verander = (id, maak) => ({id, niveau: 0, stap: 'voorspel', soort: 'voorspel', maak: rng => {
    const {voor, na, tak, soort = 'buis B', vraag, hint, waarom} = maak(rng);
    const a = debieten(voor)[tak - 1], b = debieten(na)[tak - 1];
    const naam = `het debiet in ${soort}${tak}`, omhoog = b > a;
    return {
      tag: 'voorspel en test', vraag: `${vraag} De rest blijft gelijk.`, groot: `Wat doet ${naam}?`,
      svg: teken(voor, true), voor, netNa: na, tak,
      na: {svg: teken(na, true), tekst: `Getest met het model: ${naam} ging van ${debiet(a)} naar ${debiet(b)}.`},
      stappen: [keuzeStap('Voorspel', `Wat doet ${naam}?`, omhoog ? 'Neemt toe' : 'Neemt af', [
        [omhoog ? 'Neemt af' : 'Neemt toe', `Het is andersom. ${waarom}`],
        ['Blijft gelijk', `De verandering werkt door in het hele net. ${waarom}`]
      ], {hint, goedTekst: `Je voorspelling klopt. ${waarom}`})]
    };
  }});

  return {vragen: [
    // ---------- kijk en benoem ----------
    {id: 'verbonden', niveau: 0, stap: 'kijk', soort: 'kijk', maak: rng => {
      const [k, goed, fout] = kies(rng, [
        ['K2', 'P1, B2 en B4', ['P1 en B2', 'P1, P3 en B5']],
        ['K3', 'B2, P3 en B5', ['B2 en B5', 'P1, B2 en B4']]
      ]);
      return {
        tag: 'kijk goed', vraag: 'Bekijk het leidingnet. P is een pomp en B is een buis.', groot: `Welke verbindingen komen samen in ${k}?`,
        svg: teken(networkExample, false),
        stappen: [keuzeStap('Kijk en benoem', 'Kies het goede rijtje.', goed, fout.map(f => [f, `Volg elke leiding die ${k} raakt tot aan zijn label. Je mist er een of je noemt er een te veel.`]),
          {hint: `Zet je vinger op ${k}. Tel hoeveel leidingen daar beginnen of eindigen.`, goedTekst: `In ${k} komen ${goed} samen.`})]
      };
    }},
    {id: 'splitsen-of-samen', niveau: 0, stap: 'kijk', soort: 'kijk', maak: rng => {
      const splitst = rng() < .5, net = splitst ? splitsing() : samen(12, 10), k = splitst ? 'K2' : 'K3';
      const opties = [['Het water splitst', 'Eén stroom komt binnen en twee stromen gaan weg.'], ['Twee stromen komen samen', 'Twee stromen komen binnen en één stroom gaat weg.']];
      const [goed, fout] = splitst ? opties : [...opties].reverse();
      return {
        tag: 'kijk goed', vraag: 'De pijlen tonen hoe het water stroomt.', groot: `Wat gebeurt er in knooppunt ${k}?`, svg: teken(net, true),
        stappen: [keuzeStap('Kijk en benoem', 'Kies wat je ziet.', goed[0], [[fout[0], `Kijk naar de pijlen bij ${k}. ${goed[1]}`],
          ['Het water blijft staan', 'In een knooppunt kan geen water achterblijven. Wat erin komt, gaat er ook uit.']],
        {hint: `Tel de pijlen die naar ${k} wijzen en de pijlen die ervan weg wijzen.`, goedTekst: goed[1]})]
      };
    }},
    {id: 'minteken', niveau: 0, stap: 'kijk', soort: 'kijk', maak: rng => {
      const [h1, h2] = kies(rng, [[3, 12], [12, 3], [5, 10], [10, 5]]);
      const net = tweeVaten(h1, h2, buis(1, 1, 2)), q = debieten(net)[0];
      const heen = 'Van R1 naar R2', terug = 'Van R2 naar R1';
      return {
        tag: 'kijk goed', vraag: `Buis B1 is gemonteerd van R1 naar R2. De meter geeft <b>${debiet(q)}</b>.`, groot: 'Welke kant stroomt het water op?',
        svg: teken(net, false), na: {svg: teken(net, true), tekst: 'De pijlen tonen nu de stroomrichting.'},
        stappen: [keuzeStap('Kijk en benoem', 'Let op het teken van het debiet.', q > 0 ? heen : terug, [
          [q > 0 ? terug : heen, q > 0 ? 'Het debiet is positief. Dan stroomt het water met de montagerichting mee.' : 'Er staat een minteken. Dan stroomt het water tegen de montagerichting in.'],
          ['Er stroomt niets', 'Dan zou de meter 0 m³/h geven.']
        ], {hint: 'Een positief debiet gaat van het eerste naar het tweede onderdeel. Een negatief debiet gaat terug.',
          goedTekst: q > 0 ? 'Positief betekent: met de montagerichting mee.' : 'Het minteken betekent: tegen de montagerichting in.'})]
      };
    }},

    // ---------- voorspel en test ----------
    {id: 'twee-vaten', niveau: 0, stap: 'voorspel', soort: 'voorspel', maak: rng => {
      const [h1, h2] = kies(rng, [[4, 11], [11, 4], [8, 8], [6, 9], [15, 7]]);
      const net = tweeVaten(h1, h2, buis(1, 1, 2)), q = debieten(net)[0];
      const opties = ['Van R1 naar R2', 'Van R2 naar R1', 'Het water staat stil'];
      const goed = Math.abs(q) < DREMPEL ? 2 : q > 0 ? 0 : 1;
      const waarom = goed === 2 ? 'De waterhoogten zijn gelijk. Er is dus geen hoogteverschil dat het water laat stromen.' : 'Het water stroomt van de hoogste naar de laagste waterstand.';
      return {
        tag: 'voorspel en test', vraag: `Een buis verbindt twee open vaten. In R1 staat het water op <b>${h1} m</b>, in R2 op <b>${h2} m</b>.`, groot: 'Welke kant stroomt het water op?',
        svg: teken(net, false), na: {svg: teken(net, true), tekst: `Getest met het model: het debiet is ${debiet(Math.abs(q))}.`},
        stappen: [keuzeStap('Voorspel', 'Kies de stroomrichting.', opties[goed], opties.filter((_, i) => i !== goed).map(o => [o, waarom]),
          {hint: 'Vergelijk de twee waterhoogten.', goedTekst: `Je voorspelling klopt. ${waarom}`})]
      };
    }},
    {id: 'terugslagklep', niveau: 0, stap: 'voorspel', soort: 'voorspel', maak: rng => {
      const [rpm, hoogte] = kies(rng, [[900, 14], [1000, 16], [1500, 12], [1300, 8]]);
      const net = tweeVaten(0, hoogte, pomp(1, 1, 2, rpm)), q = debieten(net)[0], loopt = q > DREMPEL;
      const max = fmt(pumpHeadCurve(rpm).shutoff, 1);
      const wel = 'De pomp brengt water naar R2', niet = 'De klep sluit en er stroomt niets';
      const waarom = loopt ? `De pomp kan ${max} m opvoeren. Dat is meer dan ${hoogte} m.` : `De pomp kan maar ${max} m opvoeren. Dat is minder dan ${hoogte} m.`;
      return {
        tag: 'voorspel en test', vraag: `Pomp P1 moet water van 0 m naar <b>${hoogte} m</b> hoogte brengen. Bij dit toerental kan hij hoogstens <b>${max} m</b> opvoeren. In de pomp zit een terugslagklep.`,
        groot: 'Wat gebeurt er?', svg: teken({...net, edges: [buis(1, 1, 2)]}, false).replace('>B1<', '>P1<'),
        na: {svg: teken(net, true), tekst: `Getest met het model: het debiet is ${debiet(q)}.`},
        stappen: [keuzeStap('Voorspel', 'Kies wat er gebeurt.', loopt ? wel : niet, [[loopt ? niet : wel, waarom],
          ['Het water stroomt terug door de pomp', 'De terugslagklep laat water maar één kant op door.']],
        {hint: 'Vergelijk de grootste opvoerhoogte van de pomp met het hoogteverschil tussen de vaten.', goedTekst: `Je voorspelling klopt. ${waarom}`})]
      };
    }},
    {id: 'pomp-uit', niveau: 1, stap: 'voorspel', soort: 'voorspel', maak: rng => {
      // Zelfde net als het voorbeeld in de montage, met een ander peil in R1.
      const net = structuredClone(networkExample);
      net.nodes[0].head = kies(rng, [3, 4, 5]);
      const uit = structuredClone(net);
      Object.assign(uit.edges[2], {rpm: 0, closed: true});
      const a = debieten(net)[1], b = debieten(uit)[1];
      if (!(a < -DREMPEL && b > DREMPEL)) return null;
      return {
        tag: 'voorspel en test', vraag: 'In buis B2 stroomt het water nu van K3 naar K2. Je zet pomp P3 uit en sluit zijn afsluiter.', groot: 'Wat doet het water in B2?',
        svg: teken(net, true), na: {svg: teken(uit, true), tekst: `Getest met het model: het debiet in B2 ging van ${debiet(a)} naar ${debiet(b)}.`},
        stappen: [keuzeStap('Voorspel', 'Kies wat er in B2 gebeurt.', 'Het gaat van K2 naar K3 stromen', [
          ['Het blijft van K3 naar K2 stromen', 'P3 maakte de druk in K3 hoog. Die druk valt nu weg.'],
          ['Het komt stil te staan', 'P1 werkt nog en brengt water naar K2. Dat water kan via B2 naar R6.']
        ], {hint: 'P3 brengt water naar K3. Welke pomp werkt nog als P3 uit staat? Volg het water vanaf die pomp.', goedTekst: 'Je voorspelling klopt. Zonder P3 wint de druk van P1. Het debiet in B2 keert om.'})]
      };
    }},
    verander('afsluiter', rng => {
      const hoog = kies(rng, [9, 12, 16]), voor = splitsing({hoog}), na = structuredClone(voor);
      na.edges[2].closed = true;
      return {voor, na, tak: 2, vraag: 'Je sluit de afsluiter in buis B3.', hint: 'Al het water uit B1 moet nu door één tak.',
        waarom: 'B3 neemt geen water meer weg. De druk in K2 stijgt en er gaat meer water door B2.'};
    }),
    verander('weerstand', rng => {
      const hoog = kies(rng, [9, 12, 16]), eigen = rng() < .5;
      return {voor: splitsing({hoog}), na: splitsing({hoog, w3: .28}), tak: eigen ? 3 : 2,
        vraag: 'De weerstand van buis B3 wordt meer dan drie keer zo groot.', hint: 'Water kiest geen weg, maar door een tak met veel weerstand gaat minder. Wat blijft er over voor de andere tak?',
        waarom: eigen ? 'Door een grotere weerstand gaat er minder water door B3.' : 'Door B3 gaat minder water. De druk in K2 stijgt en duwt meer water door B2.'};
    }),
    verander('toerental', rng => {
      const [a, b] = kies(rng, [[1200, 1800], [1800, 1200], [1000, 1500], [2000, 1400]]);
      return {voor: splitsing({hoog: 2, toeren: a}), na: splitsing({hoog: 2, toeren: b}), tak: 1, soort: 'pomp P',
        vraag: `Het toerental van pomp P1 verandert van <b>${a}</b> naar <b>${b} omw/min</b>.`, hint: 'Een snellere waaier geeft het water meer energie.',
        waarom: 'Hoe sneller de pomp draait, hoe meer water hij door het net brengt.'};
    }),
    verander('waterpeil', rng => {
      const hoog = kies(rng, [12, 14, 16]), [a, b] = rng() < .5 ? [0, 5] : [5, 0];
      return {voor: splitsing({hoog, laag3: a}), na: splitsing({hoog, laag3: b}), tak: 2,
        vraag: `Het waterpeil in R3 verandert van <b>${a} m</b> naar <b>${b} m</b>.`, hint: 'Kijk naar het hoogteverschil waardoor het water naar R3 stroomt.',
        waarom: 'Hoe kleiner het hoogteverschil tot R3, hoe minder water door B2 gaat.'};
    }),

    // ---------- reken in stappen ----------
    reken('splitsing', 0, rng => {
      const net = splitsing({hoog: kies(rng, [8, 11, 14, 17]), w2: kies(rng, [.05, .08, .12]), w3: kies(rng, [.06, .1, .2])});
      const q = debieten(net), a = q1(q[0]), b = q1(q[1]);
      return {net, vraag: `Door B1 stroomt <b>${debiet(a)}</b> naar K2. Door B2 gaat <b>${debiet(b)}</b> weg.`, groot: 'Hoe groot is het debiet in B3?',
        stappen: [getalStap('Reken uit', 'Geef je antwoord in m³/h.', a - b, 'm³/h', {digits: 1, tol: .1,
          fouten: [{waarde: a + b, tekst: 'Je hebt opgeteld. B2 en B3 verdelen samen het water uit B1.'}],
          hint: 'Wat K2 in stroomt, stroomt er ook weer uit: B1 = B2 + B3.', goedTekst: `${fmt(a, 1)} − ${fmt(b, 1)} = ${fmt(a - b, 1)} m³/h.`})]};
    }),
    reken('samenvoeging', 0, rng => {
      const net = samen(...kies(rng, [[12, 9], [16, 12], [9, 11], [14, 14]])), [a, b] = debieten(net).map(q1);
      return {net, vraag: `Door B1 stroomt <b>${debiet(a)}</b> naar K3 en door B2 <b>${debiet(b)}</b>.`, groot: 'Hoe groot is het debiet in B3?',
        stappen: [getalStap('Reken uit', 'Geef je antwoord in m³/h.', a + b, 'm³/h', {digits: 1, tol: .1,
          fouten: [{waarde: Math.abs(a - b), tekst: 'Je hebt het verschil genomen. Beide stromen gaan samen door B3.'}, {waarde: (a + b) / 2, tekst: 'Je hebt het gemiddelde genomen. De stromen tellen op.'}],
          hint: 'Beide stromen komen K3 in. Alles gaat er via B3 weer uit.', goedTekst: `${fmt(a, 1)} + ${fmt(b, 1)} = ${fmt(a + b, 1)} m³/h.`})]};
    }),
    reken('verdeling', 0, rng => {
      const net = splitsing({hoog: kies(rng, [8, 11, 14, 17]), w3: kies(rng, [.12, .2, .28])});
      const q = debieten(net), b = q1(q[1]), c = q1(q[2]);
      return {net, vraag: `Door B2 stroomt <b>${debiet(b)}</b> en door B3 <b>${debiet(c)}</b>.`, groot: 'Hoeveel procent van het water gaat door B3?',
        stappen: [getalStap('Reken uit', 'Geef je antwoord in %.', 100 * c / (b + c), '%', {digits: 0, tol: 1,
          fouten: [{waarde: 100 * c / b, tekst: 'Je deelt door B2. Deel door al het water: B2 + B3.'}, {waarde: 100 * b / (b + c), tekst: 'Dit is het deel dat door B2 gaat.'}],
          hint: 'Tel eerst B2 en B3 op. Deel daarna B3 door dat totaal en vermenigvuldig met 100.', goedTekst: `${fmt(c, 1)} ÷ ${fmt(b + c, 1)} × 100% = ${fmt(100 * c / (b + c), 0)}%.`})]};
    }),
    reken('overhoogte', 1, rng => {
      const [rpm, laag, hoog] = kies(rng, [[1500, 2, 10], [1200, 3, 9], [1800, 1, 15], [1500, 5, 18]]);
      const net = tweeVaten(laag, hoog, pomp(1, 1, 2, rpm)), max = q1(pumpHeadCurve(rpm).shutoff), over = max - (hoog - laag);
      return {net, vraag: `P1 kan bij dit toerental hoogstens <b>${fmt(max, 1)} m</b> opvoeren. Het water staat in R1 op <b>${laag} m</b> en in R2 op <b>${hoog} m</b>.`,
        groot: 'Hoeveel meter blijft over om de weerstand te overwinnen?',
        stappen: [getalStap('Reken uit', 'Geef je antwoord in m.', over, 'm', {digits: 1, tol: .1,
          fouten: [{waarde: max - hoog, tekst: 'Het water in R1 staat zelf al op hoogte. Reken met het verschil tussen R2 en R1.'}, {waarde: max + hoog - laag, tekst: 'Je hebt opgeteld. Een deel van de opvoerhoogte is juist nodig voor het hoogteverschil.'}],
          hint: 'Bereken eerst het hoogteverschil tussen R2 en R1. Trek dat af van de opvoerhoogte.', goedTekst: `${fmt(max, 1)} − (${hoog} − ${laag}) = ${fmt(over, 1)} m.`})]};
    }),
    reken('terugstroming', 1, rng => {
      const net = structuredClone(networkExample);
      net.nodes[0].head = kies(rng, [3, 4, 5]);
      const q = debieten(net), p1 = q1(q[0]), b2 = q1(q[1]);
      return {net, vraag: `K2 krijgt <b>${debiet(p1)}</b> van P1. Buis B2 is gemonteerd van K2 naar K3 en geeft <b>${debiet(b2)}</b>.`, groot: 'Hoeveel water gaat er van K2 naar R5?',
        stappen: [getalStap('Reken uit', 'Geef je antwoord in m³/h, zonder minteken.', p1 - b2, 'm³/h', {digits: 1, tol: .1,
          fouten: [{waarde: Math.abs(p1 + b2), tekst: 'Let op het minteken. Het water in B2 stroomt naar K2 toe, niet ervan weg.'}],
          hint: 'Het minteken bij B2 betekent dat het water van K3 naar K2 stroomt. Er komen dus twee stromen K2 in.', goedTekst: `Er komen twee stromen binnen: ${fmt(p1, 1)} + ${fmt(-b2, 1)} = ${fmt(p1 - b2, 1)} m³/h.`})]};
    })
  ]};
}
