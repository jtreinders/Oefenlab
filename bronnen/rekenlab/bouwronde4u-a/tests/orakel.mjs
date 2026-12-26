// Onafhankelijke evaluatie. Werk eerst haakjes weg, daarna de eerste operator
// van de hoogste rang. Alle berekeningen blijven binnen het gehele getalgebied.
function uitrekenen(tekst) {
  const haakjes = /\(([^()]+)\)/;
  const regels = {
    '×': (a,b) => a*b, ':': (a,b) => a/b,
    '+': (a,b) => a+b, '−': (a,b) => a-b,
  };
  let rij = tekst;
  while (haakjes.test(rij)) rij = rij.replace(haakjes, (_, groep) => String(uitrekenen(groep)));
  const tokens = rij.match(/\d+|[×:+−]/g).map(item => Object.hasOwn(regels,item) ? item : Number(item));
  for (const prioriteit of ['×:', '+−']) {
    while (tokens.some(t => typeof t === 'string' && prioriteit.includes(t))) {
      const i = tokens.findIndex(t => typeof t === 'string' && prioriteit.includes(t));
      tokens.splice(i - 1, 3, regels[tokens[i]](tokens[i - 1], tokens[i + 1]));
    }
  }
  return tokens[0];
}

function volgorde(vraag) {
  const { links, rechts } = vraag.visual;
  if (vraag.variant === 'haakjes-vergelijken') {
    const a = uitrekenen(links), b = uitrekenen(rechts);
    if (a === b) throw Error('De haakjes moeten de uitkomst veranderen.');
    return {a,b,hoogste:a>b?'A':'B'};
  }
  const groep = links.match(/\(([^()]+)\)/)?.[1];
  const tokens = links.split(' ');
  const index = ['×',':'].includes(tokens[3]) && !['×',':'].includes(tokens[1]) ? 2 : 0;
  const eerste = groep ?? tokens.slice(index,index+3).join(' ');
  return {eerste, tussen:uitrekenen(eerste), totaal:uitrekenen(links)};
}

function contextNaarExpressie(tekst) {
  const [a,b] = tekst.match(/\d+/g).map(Number);
  if (tekst.includes('rode kaartjes')) return [`${a} + ${b}`, 'kaartjes'];
  if (tekst.includes('pakt er')) return [`${a} − ${b}`, 'kaartjes'];
  if (tekst.includes('doosjes met elk')) return [`${a} × ${b}`, 'kaartjes'];
  return [`${a} : ${b}`, tekst.includes('gelijk over') ? 'kaartjes per doos' : 'dozen'];
}

function situatie(vraag) {
  if (vraag.variant === 'situatie-naar-bewerking') {
    const [expressie, eenheid] = contextNaarExpressie(vraag.prompt);
    return {model:expressie, waarde:uitrekenen(expressie), eenheid};
  }
  const expressie = vraag.visual.expressie;
  const passende = vraag.velden[0].options.filter(s => contextNaarExpressie(s)[0] === expressie);
  if (passende.length !== 1) throw Error('Verwacht één exacte situatie.');
  return {model:passende[0], waarde:uitrekenen(expressie), eenheid:contextNaarExpressie(passende[0])[1]};
}

function verhouding(vraag) {
  const [oud, nieuw] = vraag.visual.tafels[0].rows;
  if (vraag.variant === 'recept') {
    const perPersoon = oud.slice(1).map(waarde => waarde / oud[0]);
    return {factor:`${nieuw[0]}/${oud[0]}`, melk:perPersoon[0]*nieuw[0], graan:perPersoon[1]*nieuw[0]};
  }
  const delen = oud[0]+oud[1];
  if (nieuw[0].endsWith(' L') || nieuw[2].endsWith(' L')) {
    const vanuitSap = nieuw[0].endsWith(' L');
    const [heel, fractie = ''] = (vanuitSap ? nieuw[0] : nieuw[2]).split(' ')[0].split(',');
    const ml = Number(heel) * 1000 + Number(fractie.padEnd(3, '0'));
    const perDeel = ml / (vanuitSap ? oud[0] : delen);
    const water = vanuitSap ? (ml * oud[1]) / oud[0] : (ml * oud[1]) / delen;
    return {perDeel, water, ...(vanuitSap ? {samen: ml + water} : {sap: ml - water})};
  }
  const maat = Number(nieuw[2].split(' ')[0]);
  return {delen, sap: maat*(oud[0]/delen), water: maat*(oud[1]/delen)};
}

function tabel(vraag) {
  const {rows,columns} = vraag.visual.tafels[0];
  const nr = columns.findIndex(kop => vraag.prompt.toLowerCase().includes('kolom '+kop.toLowerCase().split(' (')[0]));
  const eenheid = columns[nr].match(/\((.+)\)/)[1];
  if (vraag.variant === 'opzoeken') {
    const tijd = vraag.prompt.match(/\d\d:\d\d/)[0];
    return {waarde: rows.find(row => row[0] === tijd)[nr], eenheid};
  }
  const waarde = vraag.prompt.match(/staat ([\d,]+) in/)[1];
  const matching = rows.filter(row => row[nr] === waarde);
  if (matching.length !== 1) throw Error('Verwacht één tijdstip bij deze waarde.');
  return {tijd:matching[0][0],eenheid};
}

export function orakel(vraag) {
  switch (vraag.id) {
    case 'rk.g.019': return volgorde(vraag);
    case 'rk.g.020': return situatie(vraag);
    case 'rk.v.022': return verhouding(vraag);
    case 'rk.b.001': return tabel(vraag);
    default: throw Error('Onbekend ontwerpdoel');
  }
}
