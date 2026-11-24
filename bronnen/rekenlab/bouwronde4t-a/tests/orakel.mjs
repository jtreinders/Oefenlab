const unformat = text => text.replaceAll('\u202f', '');
function reken(uitdrukking) {
  const tekens = uitdrukking.match(/\d+|[+−×:()]/g);
  let index = 0;
  function waarde() {
    const teken = tekens[index++];
    if (teken !== '(') return Number(teken);
    const uitkomst = som();
    if (tekens[index++] !== ')') throw Error('Haakje ontbreekt');
    return uitkomst;
  }
  function product() {
    let links = waarde();
    while (['×', ':'].includes(tekens[index])) {
      const op = tekens[index++];
      const rechts = waarde();
      links = op === '×' ? links * rechts : links / rechts;
    }
    return links;
  }
  function som() {
    let links = product();
    while (['+', '−'].includes(tekens[index])) {
      const op = tekens[index++];
      const rechts = product();
      links = op === '+' ? links + rechts : links - rechts;
    }
    return links;
  }
  const antwoord = som();
  if (index !== tekens.length) throw Error('Onverwerkte getallen');
  return antwoord;
}

function herschrijf({visual: {links, rechts}}) {
  const nul = reken(rechts.replace('□', '0'));
  const een = reken(rechts.replace('□', '1'));
  const vak = (reken(links) - nul) / (een - nul);
  const reden = rechts.includes('(') ? 'Groepeer de termen anders' : rechts.match(/×/g)?.length === 2
    ? 'Verdeel het product over een som of verschil' : 'Verwissel de termen of factoren';
  return { vak, reden };
}

function verwissel({visual: {links, rechts}}) {
  const gelijk = reken(links) === reken(rechts);
  return {
    gelijk: gelijk ? 'Ja' : 'Nee',
    reden: gelijk ? 'De uitkomst blijft bij verwisselen gelijk' : links.includes(':')
      ? 'Na verwisselen deel je door een ander getal' : 'De volgorde verandert het verschil',
  };
}

function schat({visual, velden, variant}) {
  const [a,b] = visual.getallen;
  function dichtstbij(n, step) {
    const onder = n - n % step;
    const boven = onder + step;
    return n - onder < boven - n ? onder : boven;
  }
  if (variant === 'benaderen') {
    const [eerste,tweede] = visual.stappen.map((step, i) => dichtstbij(visual.getallen[i], step));
    return { eerste, tweede, schatting: reken(`${eerste} ${visual.bewerking} ${tweede}`) };
  }
  const exact = reken(unformat(visual.links));
  const benadering = velden.find(v => v.id === 'getallen').options.find(tekst => {
    const [x,y] = unformat(tekst).match(/\d+/g).map(Number);
    return Math.abs(x - a) < a / 2 && Math.abs(y - b) < b / 2;
  });
  const grootte = velden.find(v => v.id === 'grootte').options.find(o => {
    const waarde = Number(unformat(o.slice(5)));
    return waarde > exact / 2 && waarde < exact * 2;
  });
  return { getallen: benadering, grootte,
    ...(velden.some(v => v.id === 'nulcontrole') ? {
      nulcontrole: visual.andereSchatting / reken(unformat(benadering)) > 10 ? 'Ja' : 'Nee',
    } : {}) };
}

function breuk(vraag) {
  const { geheel, teller, noemer, eenheid } = vraag.visual;
  const [links, rechts = ''] = geheel.split(',');
  const stap = BigInt(10) ** BigInt(rechts.length) * BigInt(noemer);
  let deel = 0n;
  const hoeveelheid = BigInt(links + rechts);
  for (let i = 0; i < teller; i++) deel += hoeveelheid;
  return { eendeel: `${hoeveelheid}/${stap}`, deel: `${deel}/${stap}`, eenheid };
}

export function orakel(vraag) {
  const { visual, variant } = vraag;
  switch (variant) {
    case 'tellen': return { aantal: visual.objecten.filter(x => x === visual.doelSymbool).length };
    case 'samenstellen': return { aantal: Number(vraag.prompt.match(/\d+/)[0]) };
    case 'herschrijven': return herschrijf(vraag);
    case 'verwisseling-toetsen': return verwissel(vraag);
    case 'benaderen': case 'grootte-controleren': return schat(vraag);
    case 'losse-voorwerpen': case 'doorlopende-maat': return breuk(vraag);
    default: throw Error('Onbekende vorm ' + variant);
  }
}
