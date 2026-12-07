export const doelen = ['informeren', 'overtuigen', 'instrueren', 'amuseren', 'activeren', 'beschouwen'];
export const lengtes = ['zeer kort', 'kort', 'middellang', 'lang', 'uitgebreid'];
export const versies = ['bewerkt', 'historisch', 'hedendaags', 'vertaald'];
export const brontalen = Object.freeze({
  ar:'Arabisch', zh:'Chinees', da:'Deens', de:'Duits', en:'Engels', fr:'Frans',
  it:'Italiaans', ja:'Japans', no:'Noors', pl:'Pools', ru:'Russisch', es:'Spaans',
  cs:'Tsjechisch', sv:'Zweeds'
});
export const filtervelden = ['zoek', 'doel', 'lengte', 'versie', 'bron', 'brontaal', 'licentie', 'niveau', 'selectie'];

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
    (!filters.niveau || String(t.referentieniveau_inschatting || '').split(/[^1-4F]+/).includes(filters.niveau)) &&
    (!filters.selectie || t.leesselectie === filters.selectie) &&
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
