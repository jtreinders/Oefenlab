import { BODEMS } from './model.mjs';
import { f } from './beeld.mjs';

const waarde = (naam, getal, eenheid, cijfers = 1) => [naam, `${f(getal, cijfers)} ${eenheid}`];
const onder = waarden => waarden.reduce((max, v) => Math.abs(v) > Math.abs(max) ? v : max, 0);
const wDek = m => m.vorm.dek.map(i => -m.mm[i * 2 + 1]);

export function metingen(id, p, m) {
  const zet = (meters, tekst, grens = '') => ({ meters, tekst, grens });
  const w = m.w ? onder(m.w) : 0;
  if (id === 'beton' || id === 'voorspanning') {
    const midden = m.w[40];
    const meters = [waarde('Bovenrand midden', m.bovenWerkelijk, 'MPa', 2), waarde('Onderrand midden', m.onderWerkelijk, 'MPa', 2),
      waarde('Verticale verplaatsing midden', midden, 'mm', 2), waarde('Scheurmoment onderrand', m.eersteScheur, 'kNm', 2)];
    if (id === 'voorspanning') meters.push(waarde('Werkzame kabelkracht', m.Pe, 'kN'),
      waarde('Bovenrand bij oplegging', m.rand(0).boven, 'MPa', 2));
    else if (p.staal) {
      meters.push(waarde('Trek in betonstaal', m.staalSpanning, 'MPa', 2));
      if (m.scheurOnder) meters.push(waarde('Diepte drukzone midden', m.c, 'mm'));
    }
    const verplaatsing = midden > .005 ? 'De balk buigt omlaag.' : midden < -.005 ? 'De balk buigt omhoog.' : 'Het midden wijkt vrijwel niet uit.';
    const status = m.scheurBoven && m.scheurOnder ? 'Scheuren boven bij de uiteinden en onder rond het midden.'
      : m.scheurBoven ? 'Trekgrens boven bij de uiteinden.' : m.scheurOnder
        ? p.staal ? 'Scheuren onderin. Het staal draagt trek over de scheuren.' : 'Trekgrens onder rond het midden.'
        : 'Beton onder de scheurgrens.';
    return zet(meters, `${verplaatsing} ${status}`, m.grens);
  }
  if (id === 'fundering') {
    const meters = [waarde('Zetting', m.zetting, 'mm', 2), waarde('Eerste grondgrens bij', m.grensLast, 'kN')];
    if (m.opPalen) meters.push(waarde('Kracht per paal', m.perPaal, 'kN'), waarde('Via de mantel per paal', m.mantel, 'kN'),
      waarde('Via de punt per paal', m.punt, 'kN'));
    else meters.push(waarde('Contactoppervlak', m.oppervlak, 'm²', 2), waarde('Gemiddelde contactdruk', m.contactDruk, 'kPa'));
    return zet(meters, m.opPalen ? `De paalpunt eindigt ${m.vasteLaag ? 'in de vaste laag' : 'in de bovenlaag'}. Mantel en punt dragen de last.`
      : `${BODEMS[p.bodem].naam}. De voet verdeelt de last over de grond.`,
    m.benutting >= 1 ? `${m.mechanisme} bereikt de modelgrens. De zettingslijn daarboven is een elastische extrapolatie.` : '');
  }
  if (id === 'balk') {
    const meters = [waarde('Reactie links', m.A, 'kN'), waarde('Reactie rechts', m.B, 'kN'),
      waarde('Grootste moment (met teken)', m.maxM, 'kNm'), waarde('Grootste randspanning', m.sigma, 'MPa'),
      waarde('Grootste doorbuiging', w, 'mm', 2)];
    if (p.steun === 'vast') meters.push(waarde('Snedemoment bij inklemming', m.MA, 'kNm'));
    return zet(meters, m.maxM < 0 ? 'Uitkraging. Bij neerwaartse last staat de bovenrand op trek.'
      : m.maxM > 0 ? 'Scharnier en rol. De bovenrand staat op druk, de onderrand op trek.' : 'Geen buiging door deze belasting.',
    m.bezwijkt ? 'Buigspanningsgrens bereikt. Het vervormingsbeeld is elastisch geëxtrapoleerd.' : '');
  }
  if (id === 'vakwerk' || p.type === 'vakwerk') {
    if (!m.stabiel) return zet([], 'Een vak zonder schoor kan scheef trekken. Je ziet een mogelijke beweging van het mechanisme.',
      'Instabiel. Voor deze vorm is er geen unieke statische meting.');
    const i = Math.min(p.staaf ?? 2, m.staven.length - 1);
    const staaf = m.staven[i];
    const soort = Math.abs(staaf.N) < .001 ? 'nulstaaf' : staaf.N > 0 ? 'trek' : 'druk';
    const meters = [waarde(`Staaf ${i + 1} · ${soort}`, staaf.N, 'kN'),
      waarde('Knikgrens gekozen staaf', staaf.knik, 'kN'), waarde('Grootste dekzakking', onder(wDek(m)), 'mm', 2),
      waarde('Hoogste benutting', m.kritisch.ratio * 100, '%')];
    if (id === 'brug') meters.push(waarde('Reactie links', m.A, 'kN'), waarde('Reactie rechts', m.B, 'kN'));
    return zet(meters, `De gele rand markeert staaf ${i + 1}. Staven brengen de belasting via de driehoeken naar de steunen.`,
      m.bezwijkt ? `Staaf ${m.staven.indexOf(m.kritisch) + 1} bereikt de ${m.kritisch.N < 0 && m.kritisch.grens === m.kritisch.knik ? 'knikgrens' : 'vloeigrens'}.` : '');
  }
  const meters = [waarde('Verticale reactie links', m.A, 'kN'), waarde('Verticale reactie rechts', m.B, 'kN'),
    waarde('Grootste verticale verplaatsing', w, 'mm', 2), waarde('Benutting eigen modelgrens', m.ratio * 100, '%')];
  let tekst;
  if (p.type === 'boog') {
    meters.push(waarde('Horizontale reactie per steun', m.H, 'kN'), waarde('Grootste boogdruk', m.maxDruk, 'kN'),
      waarde('Grootste buiging in de boog', m.maxMoment, 'kNm'));
    tekst = 'Kolommen voeren de last naar de boog. De boog duwt tegen beide landhoofden.';
  } else if (p.type === 'hang') {
    meters.push(waarde('Horizontale kabeltrek', m.H, 'kN'), waarde('Hoogste kabeltrek', m.maxT, 'kN'));
    tekst = 'De hangers trekken aan de hoofdkabel. De torens dragen de verticale hoofdveldkracht. De ankers houden de kabel op zijn plek.';
  } else {
    meters.push(waarde('Grootste buigend moment', m.maxM, 'kNm'));
    tekst = 'Door buiging draagt het dek boven druk en onder trek.';
  }
  return zet(meters, tekst, m.ratio >= 1 ? `${m.grens} bereikt. Verdere bezwijkbeweging valt buiten het model.` : '');
}

const lijn = (naam, xs, functie) => ({ naam, punten: xs.map((x, i) => ({ x, y: functie(x, i) })) });

export function grafiekData(id, p, m, keuze) {
  const langs = 'Afstand vanaf links (m)';
  if (id === 'fundering') {
    const dieptes = m.profiel.flatMap((v, i) => v === null ? [] : [8 * i / 24]);
    if (keuze) return { xLabel: 'Zetting (mm)', yLabel: 'Last (kN)', reeksen: [
      lijn('Elastische grondveer', [0, Math.max(m.zetting, m.grensLast * m.zetting / (p.P || 1), 1)],
        x => x * m.stijfheid),
    ], grens: m.grensLast };
    return { xLabel: 'Diepte onder de voet (m)', yLabel: m.opPalen ? 'Kracht in een paal (kN)' : 'Extra gronddruk (kPa)', reeksen: [
      lijn(m.opPalen ? 'Resterende paalkracht' : 'Spreiding', dieptes, (_, i) => m.profiel[i]),
    ] };
  }
  if (m.staven) {
    if (!m.stabiel) return { xLabel: '', yLabel: 'Instabiel: geen statische oplossingslijn', reeksen: [] };
    if (keuze) return { xLabel: langs, yLabel: 'Doorbuiging (mm, + omlaag)', reeksen: [
      lijn('Dek', m.vorm.dek.map(i => m.vorm.knopen[i].x), (_, i) => wDek(m)[i]),
    ] };
    return { xLabel: 'Staafnummer', yLabel: 'Staafkracht (kN, + trek, − druk)', reeksen: [
      { ...lijn('Staven', m.staven.map((_, i) => i + 1), (_, i) => m.staven[i].N), balken: true },
    ] };
  }
  if (keuze === 1) return { xLabel: langs, yLabel: 'Verplaatsing (mm, + omlaag)', reeksen: [
    lijn(id === 'brug' && p.type === 'hang' ? 'Kabel t.o.v. vorm onder eigen gewicht' : 'Vervorming', m.xs, (_, i) => m.w[i]),
  ] };
  if (id === 'beton' || id === 'voorspanning') {
    return { xLabel: langs, yLabel: 'Betonspanning (MPa, + trek, − druk)', grens: 2.2, reeksen: [
      lijn('Bovenrand (doorgetrokken)', m.xs, x => m.rand(x).boven),
      lijn('Onderrand (gestreept)', m.xs, x => m.rand(x).onder),
    ], xHulp: 'Berekend met de ongescheurde doorsnede. De stippellijn markeert de trekgrens.' };
  }
  if (id === 'balk' || p.type === 'ligger') {
    if (keuze === 2) return { xLabel: langs, yLabel: 'Dwarskracht (kN)', reeksen: [{ naam: 'Dwarskracht', punten: m.V }] };
    return { xLabel: langs, yLabel: 'Buigend moment (kNm)', reeksen: [lijn('Moment', m.stations, (_, i) => m.M[i])] };
  }
  if (p.type === 'boog' && keuze === 2) return { xLabel: langs, yLabel: 'Boogmoment (kNm)', reeksen: [
    lijn('Restmoment', m.xs, (_, i) => m.M[i]),
  ] };
  return { xLabel: langs, yLabel: p.type === 'hang' ? 'Kabeltrek (kN)' : 'Boogkracht (kN, − druk)', reeksen: [
    lijn(p.type === 'hang' ? 'Hoofdkabel' : 'Langskracht boog', m.xs, (_, i) => m.N[i]),
  ] };
}
