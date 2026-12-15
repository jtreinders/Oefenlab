export const doelen = ['informeren', 'overtuigen', 'instrueren', 'amuseren', 'activeren', 'beschouwen'];
export const lengtes = ['zeer kort', 'kort', 'middellang', 'lang', 'uitgebreid'];
export const versies = ['bewerkt', 'historisch', 'hedendaags', 'vertaald'];
export const brontalen = Object.freeze({
  ar:'Arabisch', zh:'Chinees', da:'Deens', de:'Duits', en:'Engels', fr:'Frans',
  it:'Italiaans', ja:'Japans', no:'Noors', pl:'Pools', ru:'Russisch', es:'Spaans',
  cs:'Tsjechisch', sv:'Zweeds'
});
export const leesvaardigheden = {
  'hoofd-bijzaken': 'Hoofd- en bijzaken', signaalwoorden: 'Signaalwoorden',
  tekstverbanden: 'Tekstverbanden', woordraden: 'Woordraadstrategieën',
  'feit-mening': 'Feiten en meningen', argumentatie: 'Argumentatie',
  register: 'Formeel en informeel taalgebruik', tekstdoelen: 'Tekstdoelen'
};
export const filtervelden = ['zoek', 'doel', 'lengte', 'versie', 'bron', 'brontaal', 'licentie', 'niveau', 'selectie', 'vaardigheid', 'herkomst'];

export const sleutel = waarde => String(waarde ?? '').toLocaleLowerCase('nl').normalize('NFD').replace(/\p{M}/gu, '');

export function versie(tekst) {
  if (tekst.herkomst === 'vertaald') return 'vertaald';
  if (tekst.origineel || tekst.variant_van || /^bewerkt(?:\b|_)/i.test(tekst.herkomst ?? '')) return 'bewerkt';
  return tekst.tijdvak === 'historisch' ? 'historisch' : 'hedendaags';
}

export function versieLabel(tekst) {
  return ({ bewerkt: 'Bewerkt naar nu', historisch: 'Historische tekst', hedendaags: 'Hedendaagse tekst', vertaald: 'Nederlandse vertaling' })[versie(tekst)];
}

export function indexeer(data) {
  if (data?.schema_versie !== 1 || !Array.isArray(data.teksten)) throw new TypeError('Onbekend gegevensformaat');
  const ids = new Set();
  return data.teksten.map(tekst => {
    if (!tekst || typeof tekst.id !== 'string' || !/^NL-[\w-]{1,60}$/i.test(tekst.id) ||
        ids.has(tekst.id) || !doelen.includes(tekst.primair_tekstdoel) ||
        typeof tekst.titel !== 'string' || !tekst.titel.trim() ||
        typeof tekst.tekst !== 'string' || !tekst.tekst.trim()) throw new TypeError('Ongeldig tekstrecord');
    ids.add(tekst.id);
    return { tekst, index: sleutel([tekst.id, tekst.titel, tekst.tekst, tekst.bron, tekst.auteur, tekst.onderwerp, tekst.tekstsoort, tekst.oorspronkelijke_titel, tekst.oorspronkelijke_taal].join(' ')) };
  }).sort((a, b) => Number(versie(b.tekst) === 'bewerkt') - Number(versie(a.tekst) === 'bewerkt') ||
    a.tekst.titel.localeCompare(b.tekst.titel, 'nl'));
}

export function zoek(teksten, filters) {
  const tokens = sleutel(filters.zoek).trim().split(/\s+/).filter(Boolean);
  return teksten.filter(({ tekst: t, index }) => (
    (!filters.doel || t.primair_tekstdoel === filters.doel) &&
    (!filters.lengte || t.lengteklasse === filters.lengte) &&
    (!filters.versie || versie(t) === filters.versie) &&
    (!filters.bron || t.bron === filters.bron) &&
    (!filters.brontaal || t.brontaal === filters.brontaal) &&
    (!filters.licentie || t.licentie === filters.licentie) &&
    (!filters.niveau || (filters.niveau === 'op-weg-1f'
      ? ['op-weg-1f', 'oefenteksten-op-weg-1f'].includes(t.leesselectie)
      : String(t.referentieniveau_inschatting || '').split(/[^1-4F]+/).includes(filters.niveau))) &&
    (!filters.selectie || (filters.selectie === 'met-opdracht' ? Boolean(t.oefening) : t.leesselectie === filters.selectie)) &&
    (!filters.vaardigheid || t.oefening?.vaardigheid === filters.vaardigheid) &&
    (!filters.herkomst || t.herkomst === filters.herkomst) &&
    tokens.every(token => index.includes(token))
  )).map(item => item.tekst);
}

export function bronLink(waarde) {
  if (typeof waarde !== 'string') return null;
  try {
    const url = new URL(waarde);
    return url.protocol === 'https:' && url.hostname && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function beeldLink(waarde) {
  return typeof waarde === 'string' && /^beelden\/[a-z\d][a-z\d-]*\.(?:webp|png|jpg|jpeg)$/i.test(waarde) ? waarde : null;
}

export function ontsluitGedichten(data) {
  if (data?.schema_versie !== 1 || !Array.isArray(data.bundels)) {
    throw new TypeError('Onbekend gedichtenformaat');
  }
  return data.bundels.flatMap(b => {
    if (!Array.isArray(b.teksten) || !bronLink(b.bewijs) || !b.auteur || !b.bundel || !b.editie) {
      throw new TypeError('Onvolledige gedichtenbundel');
    }
    return b.teksten.map(r => {
      if (!r.id?.startsWith('NL-gedicht-') || !bronLink(r.url) || !r.locatie ||
          !Number.isInteger(r.woorden) || r.woorden < 5 || !r.tekst?.includes('\n')) {
        throw new TypeError('Onvolledig gedichtrecord');
      }
      return {
        id:r.id, titel:r.titel, tekst:r.tekst, woorden:r.woorden,
        leesselectie:'gedichten', primair_tekstdoel:'amuseren', herkomst:'authentiek',
        tijdvak:'historisch', tekstsoort:b.vorm, auteur:b.auteur, onderwerp:b.bundel,
        bron:b.bron, bron_url:r.url, tekstlocatie:r.locatie, brondatering:b.editie,
        brontaal:'nl', licentie:'PDM-1.0', licentie_bewijs_url:b.bewijs,
        licentie_url:'https://creativecommons.org/publicdomain/mark/1.0/deed.nl',
        auteursvermelding:[b.auteur, b.bundel, b.editie, 'geraadpleegd via ' + b.bron].join(' · '),
        lengteklasse:r.woorden <= 30 ? 'zeer kort' : r.woorden <= 100 ? 'kort' : r.woorden <= 250 ? 'middellang' : 'lang'
      };
    });
  });
}
