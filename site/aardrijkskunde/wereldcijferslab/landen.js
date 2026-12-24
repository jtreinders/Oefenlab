import {button, element, selectField, sourceLink} from './interface.js';

// Elke rij: sleutel in landen.json, naam, eenheid, decimalen en uitleg. 'totaal' is een aparte bronreeks, niet zelf berekend.
export const RIJEN = [
  {groep: 'Bevolking', rijen: [
    {id: 'inwoners', naam: 'Inwoners', eenheid: 'mensen', decimalen: 0},
    {id: 'oppervlakte', naam: 'Landoppervlakte', eenheid: 'km²', decimalen: 0, uitleg: 'Zonder grote meren en rivieren.'},
    {id: 'dichtheid', naam: 'Bevolkingsdichtheid', eenheid: 'inwoners per km²', decimalen: 0, uitleg: 'Een gemiddelde. In Egypte woont bijna iedereen langs de Nijl.'},
    {id: 'stedelijk', naam: 'Verstedelijking', eenheid: '% van de inwoners woont in stedelijk gebied', decimalen: 0, uitleg: 'De Verenigde Naties tellen sinds 2025 met één wereldwijde methode. Oudere boeken geven daardoor soms andere percentages.'},
    {id: 'geboorte', naam: 'Geboortecijfer', eenheid: 'geboorten per 1000 inwoners per jaar', decimalen: 1},
    {id: 'sterfte', naam: 'Sterftecijfer', eenheid: 'sterfgevallen per 1000 inwoners per jaar', decimalen: 1, uitleg: 'Een land met veel ouderen heeft een hoger sterftecijfer, ook als de zorg goed is.'},
    {id: 'levensverwachting', naam: 'Levensverwachting', eenheid: 'jaar bij geboorte', decimalen: 0},
  ]},
  {groep: 'Welvaart', rijen: [
    {id: 'bbp', totaal: 'bbptotaal', naam: 'Bbp (koopkracht)', eenheid: 'internationale dollar per persoon', eenheidTotaal: 'internationale dollar', decimalen: 0, uitleg: 'Gecorrigeerd voor prijsverschillen. Het is een gemiddelde: het zegt niets over verschillen tussen arm en rijk.'},
  ]},
  {groep: 'Water en klimaat', rijen: [
    {id: 'neerslag', naam: 'Neerslag', eenheid: 'mm per jaar', decimalen: 0, uitleg: 'Een langjarig gemiddelde voor het hele land. Binnen een groot land zijn de verschillen groot.'},
    {id: 'zoetwater', totaal: 'zoetwatertotaal', naam: 'Zoet water uit eigen land', eenheid: 'm³ per persoon per jaar', eenheidTotaal: 'miljard m³ per jaar', decimalen: 0, uitleg: 'Rivierwater uit het buitenland telt niet mee. Daarom heeft Egypte hier heel weinig, ook al stroomt de Nijl erdoor.'},
    {id: 'co2', totaal: 'co2totaal', naam: 'CO₂-uitstoot', eenheid: 'ton per persoon per jaar', eenheidTotaal: 'miljoen ton per jaar', decimalen: 1, uitleg: 'Uitstoot binnen het land zelf. Spullen die elders gemaakt zijn, tellen daar mee.'},
  ]},
];

export function getal(waarde, decimalen) {
  if (waarde >= 1e12) return `${(waarde / 1e12).toLocaleString('nl-NL', {maximumFractionDigits: 1})} biljoen`;
  if (waarde >= 1e9) return `${(waarde / 1e9).toLocaleString('nl-NL', {maximumFractionDigits: 1})} miljard`;
  if (waarde >= 1e6) return `${(waarde / 1e6).toLocaleString('nl-NL', {maximumFractionDigits: 1})} miljoen`;
  const cijfers = waarde > 0 && waarde < 1 ? 2 : decimalen;
  return waarde.toLocaleString('nl-NL', {minimumFractionDigits: waarde < 1 ? 0 : decimalen, maximumFractionDigits: cijfers});
}

export function verhouding(a, b, naamA, naamB) {
  if (!(a > 0 && b > 0)) return '';
  const [groot, klein, naam] = a >= b ? [a, b, naamA] : [b, a, naamB];
  const keer = groot / klein;
  if (keer < 1.1) return 'Bijna gelijk.';
  if (keer < 1.5) return `${naam} heeft de hoogste waarde.`;
  return `${naam}: ongeveer ${keer.toLocaleString('nl-NL', {maximumFractionDigits: keer < 10 ? 1 : 0})} keer zo hoog.`;
}

const PAREN = [['NLD', 'BGD'], ['NLD', 'EGY'], ['EGY', 'ETH'], ['CHN', 'IND'], ['FRA', 'TUN'], ['USA', 'KAZ']];

export async function mountLanden(doel) {
  let gegevens;
  try {
    const antwoord = await fetch(new URL('landen.json', import.meta.url));
    if (!antwoord.ok) throw new Error(String(antwoord.status));
    gegevens = await antwoord.json();
  } catch {
    doel.replaceChildren(element('p', {class: 'compare-warning', role: 'status'}, 'De landcijfers zijn nu niet te laden. Laad de pagina opnieuw.'));
    return;
  }
  const {landen, reeksen} = gegevens;
  const opties = Object.entries(landen).map(([code, land]) => [code, land.naam]).sort((a, b) => a[1].localeCompare(b[1], 'nl'));
  let keuze = ['NLD', 'BGD'];
  let totaal = false;
  let voorspel = false;
  let open = new Set();
  const kiezers = element('div', {class: 'fields'});
  const paren = element('div', {class: 'ol-row landen-paren', role: 'group', 'aria-label': 'Voorbeelden van paren'});
  const schakel = element('div', {class: 'ol-row'});
  const uit = element('div', {class: 'landen-uit'});
  const melding = element('p', {class: 'ol-muted', role: 'status'});

  function nieuw(paar) { keuze = paar; open = new Set(); render(); }
  function rijKiezers() {
    kiezers.replaceChildren(...[0, 1].map(i => selectField(i ? 'Tweede land' : 'Eerste land', opties, code => {
      // Kies je hetzelfde land, dan wisselen de twee van plaats.
      const ander = keuze[1 - i] === code ? keuze[i] : keuze[1 - i];
      nieuw(i ? [ander, code] : [code, ander]);
      kiezers.querySelectorAll('select')[i].focus();
    }, keuze[i])));
  }
  function rij(item) {
    const reeks = totaal && item.totaal ? item.totaal : item.id;
    const eenheid = totaal && item.totaal ? item.eenheidTotaal : item.eenheid;
    const namen = keuze.map(code => landen[code].naam);
    const waarden = keuze.map(code => landen[code][reeks]);
    const kop = element('h4', {}, item.naam, ' ', element('small', {}, eenheid));
    const blok = element('div', {class: 'landen-rij'}, kop);
    if (waarden.some(waarde => !waarde)) {
      blok.append(element('p', {class: 'compare-warning'}, 'Voor een van deze landen geeft de bron geen waarde.'));
      return blok;
    }
    const [a, b] = waarden.map(waarde => waarde[0]);
    if (voorspel && !open.has(item.id)) {
      const toon = goed => { open.add(item.id); render(); melding.textContent = `${item.naam}: ${goed ? 'je voorspelling klopt.' : 'je voorspelling klopt niet.'} ${verhouding(a, b, ...namen)}`;
        uit.querySelector(`[data-rij="${item.id}"]`)?.focus(); };
      blok.append(element('p', {class: 'landen-vraag'}, 'Welk land heeft de hoogste waarde?'),
        element('div', {class: 'ol-row'}, button(namen[0], () => toon(a >= b)), button(namen[1], () => toon(b >= a))));
      return blok;
    }
    kop.tabIndex = -1; kop.dataset.rij = item.id;
    const max = Math.max(a, b);
    blok.append(element('ul', {class: 'landen-balken'}, ...waarden.map(([waarde, jaar], i) => element('li', {},
      element('span', {class: 'landen-naam'}, namen[i]),
      element('span', {class: 'landen-baan', 'aria-hidden': 'true'}, element('span', {class: `landen-balk is-${i}`, style: `width:${max ? Math.max(.4, 100 * waarde / max) : 0}%`})),
      element('span', {class: 'landen-waarde'}, element('strong', {}, getal(waarde, item.decimalen)), ' ', element('small', {}, `(${jaar})`))))));
    const tekst = [verhouding(a, b, ...namen), waarden[0][1] !== waarden[1][1] ? 'Let op: de peiljaren verschillen.' : '', item.uitleg ?? ''].filter(Boolean).join(' ');
    if (tekst) blok.append(element('p', {class: 'landen-uitleg'}, tekst));
    return blok;
  }
  function render() {
    rijKiezers();
    paren.replaceChildren(...PAREN.map(paar => {
      const knop = button(paar.map(code => landen[code].naam).join(' – '), () => { nieuw(paar); paren.children[PAREN.indexOf(paar)].focus(); });
      knop.setAttribute('aria-pressed', String(paar.join() === keuze.join()));
      return knop;
    }));
    const maat = button(totaal ? 'Toon per persoon' : 'Toon het totaal per land', () => { totaal = !totaal; open = new Set(); render(); schakel.children[0].focus(); });
    const eerst = button(voorspel ? 'Toon alle cijfers' : 'Eerst zelf voorspellen', () => { voorspel = !voorspel; open = new Set(); render(); schakel.children[1].focus(); });
    schakel.replaceChildren(maat, eerst);
    melding.textContent = `Bbp, zoet water en CO₂ staan nu ${totaal ? 'als totaal voor het hele land' : 'per persoon'}.`;
    uit.replaceChildren(...RIJEN.map(groep => element('section', {class: 'landen-groep'}, element('h3', {}, groep.groep), ...groep.rijen.map(rij))));
  }
  const gebruikt = Object.values(reeksen);
  const bron = element('details', {class: 'landen-bron'}, element('summary', {}, 'Bronnen van deze cijfers'),
    element('p', {}, `${gegevens.bron}, `, sourceLink('https://creativecommons.org/licenses/by/4.0/deed.nl', gegevens.licentie), `. Opgehaald op ${gegevens.opgehaald}. Waarden zijn afgerond. Het peiljaar staat achter elke waarde.`),
    element('ul', {class: 'sources'}, ...gebruikt.map(reeks => element('li', {}, sourceLink(`https://data.worldbank.org/indicator/${reeks.code}`, reeks.naam), element('small', {}, `${reeks.code} · ${reeks.oorsprong}`)))));
  doel.replaceChildren(kiezers, element('p', {class: 'ol-label'}, 'Of kies een paar'), paren, schakel, melding, uit, bron);
  render();
}
