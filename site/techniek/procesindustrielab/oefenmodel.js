// Oefenvragen uit het procesmodel van elke module (#1407): voorspellen met een instelling van déze installatie
// en een operatorronde (storingsdiagnose). Elk antwoord en elke denkfout komt uit simulate(), dus uit hetzelfde
// model als Vrij proberen. Elke vraag heeft een beeld: {params, fault} voor de doorsnede in Oefenen.
import { simulate } from './model.js';
import { parameters } from './inhoud.js';

const fmt = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });
const tekst = (v, u = '') => `${fmt.format(v)}${u ? ` ${u}` : ''}`;
const tijdVoor = (m, p) => m.id === 'batchreactor' ? 24 + p.hold : 60;
const meting = (m, p, fault, label) => simulate(m.id, p, fault, tijdVoor(m, p)).readings.find(r => r.label === label);
const faults = m => [m.fault, ...(m.faults ?? [])];
const opStap = (c, x) => Math.min(c.max, Math.max(c.min, c.min + Math.round((x - c.min) / c.step) * c.step));
// Kleine letter aan het begin, maar een afkorting of stofnaam (A, LT) blijft zoals hij is.
const klein = t => /^[A-Z][A-Z\s]/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
const RICHTING = { op: 'stijgt', neer: 'daalt', gelijk: 'blijft gelijk' };

// Richting van een verandering, met een drempel: een verschil van minder dan 1 % telt als gelijk.
function richting(a, b) {
  const d = b - a, schaal = Math.max(Math.abs(a), Math.abs(b), 1e-9);
  return Math.abs(d) / schaal < 0.01 ? 'gelijk' : d > 0 ? 'op' : 'neer';
}

// Schuiven die de leerling op dit niveau ziet en die echt iets veranderen.
function schuiven(m, niveau) {
  return m.controls.filter(c => !c.options && c.level <= niveau);
}

// Kandidaat-oorzaken voor de operatorronde: de storingen van deze installatie en elke schuif 30 % omhoog of omlaag.
function oorzaken(m, p, niveau) {
  const lijst = faults(m).map(([id, titel]) => ({ soort: 'storing', id, titel: `Storing: ${klein(titel)}`, params: p, fault: id }));
  for (const c of schuiven(m, niveau)) {
    for (const [teken, woord] of [[1, 'hoger'], [-1, 'lager']]) {
      const w = opStap(c, p[c.id] + teken * 0.3 * (c.max - c.min));
      if (w === p[c.id]) continue;
      lijst.push({ soort: 'instelling', titel: `Iemand heeft ${klein(c.label)} ${woord} gezet`, params: { ...p, [c.id]: w }, fault: '' });
    }
  }
  return lijst;
}

function vingerafdruk(m, basis, oorzaak, labels) {
  return labels.map(l => {
    const a = meting(m, basis, '', l), b = meting(m, oorzaak.params, oorzaak.fault, l);
    return a && b ? richting(a.value, b.value) : 'gelijk';
  });
}

// Operatorronde: een melding met twee meetwaarden. Welke oorzaak past bij beide veranderingen?
export function operatorronde(m, niveau, keer = 0) {
  for (let i = 0; i < faults(m).length; i++) {
    const v = diagnoseVoor(m, niveau, keer + i);
    if (v) return v;
  }
  return null;
}

function diagnoseVoor(m, niveau, keer) {
  const p = parameters(m);
  const labels = m.measure.slice(0, 2);
  const alle = oorzaken(m, p, niveau);
  const storingen = alle.filter(o => o.soort === 'storing');
  const goed = storingen[keer % storingen.length];
  const afdruk = vingerafdruk(m, p, goed, labels);
  if (afdruk.every(r => r === 'gelijk')) return null;
  const anders = alle.filter(o => o !== goed).map(o => ({ o, a: vingerafdruk(m, p, o, labels) }))
    .filter(({ a }) => a.some((r, i) => r !== afdruk[i]));
  if (anders.length < 2) return null;
  // Kies afleiders die zo veel mogelijk op het goede antwoord lijken (één meetwaarde gelijk): dan moet je echt beide lezen.
  anders.sort((x, y) => y.a.filter((r, i) => r === afdruk[i]).length - x.a.filter((r, i) => r === afdruk[i]).length);
  const [f1, f2] = [anders[keer % Math.min(2, anders.length)], anders[(keer + 1) % Math.min(3, anders.length)] ?? anders[1]];
  const afleiders = f1 === f2 ? [anders[0], anders[1]] : [f1, f2];
  const voor = labels.map(l => meting(m, p, '', l)), na = labels.map(l => meting(m, p, goed.fault, l));
  const melding = labels.map((l, i) => `${l} ${RICHTING[afdruk[i]]} (van ${tekst(voor[i].value, voor[i].unit)} naar ${tekst(na[i].value, na[i].unit)})`).join(' en ');
  const fout = ({ o, a }) => {
    const verschil = a.findIndex((r, i) => r !== afdruk[i]);
    return `Als dat de oorzaak was, dan ${RICHTING[a[verschil]]} ${klein(labels[verschil])}. Op het dashboard ${RICHTING[afdruk[verschil]]} die juist.`;
  };
  return {
    soort: 'diagnose',
    question: `<b>Operatorronde.</b> Het dashboard meldt: ${melding}. Welke oorzaak past bij beide meldingen?`,
    answers: [goed.titel, ...afleiders.map(x => x.o.titel)],
    wrongs: Object.fromEntries(afleiders.map(x => [x.o.titel, fout(x)])),
    hint: 'Bedenk per oorzaak wat er met beide meetwaarden gebeurt. Alleen één oorzaak past bij allebei.',
    feedback: `${m.fault[0] === goed.fault ? m.fault[2] : 'Deze storing geeft precies deze twee veranderingen.'} Test het zelf: kies deze storing in Vrij proberen en vergelijk met normaal bedrijf.`,
    view: { params: p, fault: goed.fault }
  };
}

// Voorspel: je verandert één instelling van deze installatie. Wat doet een meetwaarde?
export function voorspel(m, niveau, keer = 0) {
  const p = parameters(m);
  const labels = [...new Set([...m.measure, simulate(m.id, p, '', tijdVoor(m, p)).readings[0].label])];
  const paren = [];
  for (const c of schuiven(m, niveau)) for (const l of labels) paren.push([c, l]);
  for (let i = 0; i < paren.length; i++) {
    const [c, l] = paren[(keer * 5 + i * 7) % paren.length];
    const omhoog = (keer + i) % 2 === 0;
    const van = opStap(c, omhoog ? c.min + 0.3 * (c.max - c.min) : c.min + 0.75 * (c.max - c.min));
    const naar = opStap(c, omhoog ? c.min + 0.75 * (c.max - c.min) : c.min + 0.3 * (c.max - c.min));
    if (van === naar) continue;
    const pa = { ...p, [c.id]: van }, pb = { ...p, [c.id]: naar };
    const a = meting(m, pa, '', l), b = meting(m, pb, '', l);
    if (!a || !b) continue;
    const r = richting(a.value, b.value);
    const keuzes = ['op', 'neer', 'gelijk'];
    const zin = k => `${l} ${RICHTING[k]}.`;
    return {
      soort: 'voorspel',
      question: `Je zet <b>${klein(c.label)}</b> van ${tekst(van, c.unit)} naar ${tekst(naar, c.unit)}. De rest blijft gelijk. Wat doet <b>${klein(l)}</b>?`,
      answers: [zin(r), ...keuzes.filter(k => k !== r).map(zin)],
      wrongs: Object.fromEntries(keuzes.filter(k => k !== r).map(k => [zin(k), r === 'gelijk'
        ? `In dit model hangt ${klein(l)} niet merkbaar af van ${klein(c.label)}.`
        : k === 'gelijk' ? `${c.label} heeft wel invloed op ${klein(l)}. Volg in de doorsnede wat er verandert.`
          : `Het is andersom. Bedenk wat ${klein(c.label)} in de installatie doet.`])),
      hint: `Zoek in de doorsnede waar ${klein(c.label)} op werkt. Volg het effect tot aan ${klein(l)}.`,
      feedback: `Getest met het model: ${klein(l)} gaat van ${tekst(a.value, a.unit)} naar ${tekst(b.value, b.unit)}.`,
      view: { params: pa, fault: '' }, na: { params: pb, fault: '' }
    };
  }
  return null;
}
