/* Logische schakelingen – vragen per niveau en nakijken (geen DOM).
 * Een vraag: {tag, ask, big, beeld, stappen:[stap], kort, tabelInVraag?}
 * Een stap:  {titel, hint, tussen?, soort, ...} met soort
 *   'keuze'   opties:[tekst], goed:index
 *   'getal'   antwoord:getal, grondtal (2, 10 of 16), label
 *   'formule' vars, enen:[mintermen], dc:[mintermen], maxTermen?, maxLetters?, label
 *   'tabel'   kop:[...], rijen:[[...]], antwoord:[0/1]
 *   'kmap'    n, vars, antwoord:[0/1 per minterm]
 * Het beeld (zie beeld.js) krijgt in 'verberg' de punten die pas na het antwoord te zien zijn.
 */
import * as K from './kern.js';

/* ---------- hulpjes ---------- */
let R = Math.random;
export function zetToeval(f) { R = f || Math.random; }
const rnd = (a, b) => a + Math.floor(R() * (b - a + 1));
const kies = a => a[Math.floor(R() * a.length)];
const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const komma = x => String(Math.round(x * 10) / 10).replace('.', ',');
const HL = x => (x ? 'hoog (1)' : 'laag (0)');
const AANUIT = x => (x ? 'aan' : 'uit');
/** Keuzevraag met geschudde opties; goed = de eerste tekst. */
function keuze(goed, fout, extra = {}) {
  const opts = schud([goed, ...[...new Set(fout)].filter(f => f !== goed)]);
  return {soort: 'keuze', opties: opts, goed: opts.indexOf(goed), ...extra};
}
const hoogLaag = (x, extra = {}) => ({soort: 'keuze', opties: ['hoog (1)', 'laag (0)'], goed: x ? 0 : 1, ...extra});
const nulEen = (x, extra = {}) => ({soort: 'keuze', opties: ['0', '1'], goed: x ? 1 : 0, ...extra});
const waarden = (vars, env) => vars.map(v => `${v} = ${env[v]}`).join(', ');

/* =====================================================================
   Niveau 1 · Systeembord
   ===================================================================== */
const SB_NAAM = {AND: 'EN-poort', OR: 'OF-poort', NOT: 'invertor', NAND: 'EN-poort + invertor', NOR: 'OF-poort + invertor'};
const REGEL = {
  AND: 'Als álle ingangen hoog zijn',
  OR: 'Als minstens één ingang hoog is',
  NOT: 'Als de ingang laag is',
};
function n1Poort() {
  const t = kies(['AND', 'OR', 'NOT', 'AND', 'OR']);
  const A = rnd(0, 1), B = rnd(0, 1);
  const net = [{id: 'A', t: 'in', label: 'drukschakelaar A'}];
  if (t !== 'NOT') net.push({id: 'B', t: 'in', label: 'drukschakelaar B'});
  net.push({id: 'P', t, in: t === 'NOT' ? ['A'] : ['A', 'B']}, {id: 'L', t: 'uit', in: ['P'], label: 'led'});
  const uit = K.poort(t, t === 'NOT' ? [A] : [A, B]);
  const inv = t === 'NOT' ? `A is ${HL(A)}` : `A is ${HL(A)} en B is ${HL(B)}`;
  return {tag: SB_NAAM[t], ask: `Op het systeembord zit een ${SB_NAAM[t]}. ${inv}.`, big: 'Brandt de led?',
    beeld: {soort: 'bord', net, inp: {A, B}, verberg: ['P', 'L']},
    stappen: [
      keuze(REGEL[t], Object.values(REGEL), {titel: `Wanneer is de uitgang van een ${SB_NAAM[t]} hoog?`, tussen: true,
        hint: 'Denk aan de naam: EN = allebei, OF = één is genoeg, invertor = het omgekeerde.'}),
      {soort: 'keuze', opties: ['De led brandt', 'De led brandt niet'], goed: uit ? 0 : 1, titel: 'Brandt de led?',
        hint: t === 'NOT' ? 'De invertor maakt van hoog laag en van laag hoog.' : `Kijk naar de ingangen: ${inv}.`},
    ],
    kort: `${SB_NAAM[t]}: ${t === 'NOT' ? 'A=' + A : 'A=' + A + ', B=' + B} → led ${AANUIT(uit)}`};
}
const SENSOR = [
  {id: 'licht', naam: 'lichtsensor', meer: 'meer licht'},
  {id: 'temp', naam: 'temperatuursensor', meer: 'een hogere temperatuur'},
  {id: 'geluid', naam: 'geluidsensor', meer: 'meer geluid'},
];
function n1Comparator() {
  const s = kies(SENSOR), inv = R() < .5;
  let us = rnd(5, 45) / 10, ref = rnd(5, 45) / 10;
  while (Math.abs(us - ref) < .25) ref = rnd(5, 45) / 10;
  const c = us > ref ? 1 : 0, led = inv ? 1 - c : c;
  const net = [{id: 'S', t: 'sensor', label: s.naam}, {id: 'C', t: 'comp', in: ['S'], ref}];
  if (inv) net.push({id: 'N', t: 'NOT', in: ['C']});
  net.push({id: 'L', t: 'uit', in: [inv ? 'N' : 'C'], label: 'led'});
  const stappen = [
    {soort: 'keuze', opties: ['Ja', 'Nee'], goed: us > ref ? 0 : 1, tussen: true,
      titel: 'Is de sensorspanning hoger dan de referentiespanning?', hint: `Vergelijk ${komma(us)} V met ${komma(ref)} V.`},
    hoogLaag(c, {titel: 'Wat is de uitgang van de comparator?', hint: 'De comparator is hoog als de spanning hoger is dan de referentiespanning.'}),
  ];
  if (inv) stappen.push({soort: 'keuze', opties: ['De led brandt', 'De led brandt niet'], goed: led ? 0 : 1, titel: 'Brandt de led?', hint: 'Na de comparator zit een invertor.'});
  return {tag: 'comparator', ask: `De ${s.naam} geeft ${komma(us)} V. De referentiespanning van de comparator staat op ${komma(ref)} V.${inv ? ' Achter de comparator zit een invertor.' : ''}`,
    big: inv ? 'Brandt de led?' : 'Is de comparator hoog of laag?',
    beeld: {soort: 'bord', net, inp: {S: us}, verberg: ['C', 'N', 'L']}, stappen,
    kort: `${komma(us)} V tegen ${komma(ref)} V → comparator ${c}${inv ? ' → invertor → led ' + AANUIT(led) : ''}`};
}
/* Schakelingen van twee blokken (P is het eerste blok). */
const TWEE = [
  {naam: 'NOR', zin: 'een OF-poort met een invertor erachter', vars: ['A', 'B'], net: [['P', 'OR', ['A', 'B']], ['N', 'NOT', ['P']]], uit: 'N'},
  {naam: 'NAND', zin: 'een EN-poort met een invertor erachter', vars: ['A', 'B'], net: [['P', 'AND', ['A', 'B']], ['N', 'NOT', ['P']]], uit: 'N'},
  {naam: '(A OF B) EN C', zin: 'een OF-poort met A en B, en daarna een EN-poort met C', vars: ['A', 'B', 'C'], net: [['P', 'OR', ['A', 'B']], ['G', 'AND', ['P', 'C']]], uit: 'G'},
  {naam: '(A EN B) OF C', zin: 'een EN-poort met A en B, en daarna een OF-poort met C', vars: ['A', 'B', 'C'], net: [['P', 'AND', ['A', 'B']], ['G', 'OR', ['P', 'C']]], uit: 'G'},
  {naam: 'A EN NIET B', zin: 'een invertor achter B, en daarna een EN-poort met A', vars: ['A', 'B'], net: [['P', 'NOT', ['B']], ['G', 'AND', ['A', 'P']]], uit: 'G'},
  {naam: 'A OF NIET B', zin: 'een invertor achter B, en daarna een OF-poort met A', vars: ['A', 'B'], net: [['P', 'NOT', ['B']], ['G', 'OR', ['A', 'P']]], uit: 'G'},
];
function tweeNet(sjab) {
  return [...sjab.vars.map(v => ({id: v, t: 'in', label: 'schakelaar ' + v})),
    ...sjab.net.map(([id, t, ins]) => ({id, t, in: ins})), {id: 'L', t: 'uit', in: [sjab.uit], label: 'led'}];
}
export const TWEE_SCHAKELINGEN = TWEE;
function n1Twee() {
  const s = kies(TWEE), net = tweeNet(s), env = {}; s.vars.forEach(v => env[v] = rnd(0, 1));
  const v = K.evalueer(net, env);
  return {tag: s.naam, ask: `Op het bord zit ${s.zin}. ${waarden(s.vars, env).replace(/= 1/g, 'is hoog').replace(/= 0/g, 'is laag')}.`,
    big: 'Brandt de led?',
    beeld: {soort: 'bord', net, inp: env, verberg: net.filter(k => k.t !== 'in').map(k => k.id)},
    stappen: [
      hoogLaag(v.P, {titel: 'Is punt P hoog of laag?', tussen: true, hint: 'P is de uitgang van het eerste blok. Begin daar.'}),
      {soort: 'keuze', opties: ['De led brandt', 'De led brandt niet'], goed: v.L ? 0 : 1, titel: 'Brandt de led?', hint: 'Gebruik nu P als ingang van het tweede blok.'},
    ],
    kort: `${s.naam}: ${waarden(s.vars, env)} → led ${AANUIT(v.L)}`};
}
function n1Tabel() {
  const s = kies(TWEE), net = tweeNet(s);
  const rijen = K.omgevingen(s.vars);
  const antwoord = rijen.map(e => K.evalueer(net, e).L);
  const nul = {}; s.vars.forEach(v => nul[v] = 0);
  return {tag: 'waarheidstabel', ask: `Op het bord zit ${s.zin}.`, big: 'Vul de waarheidstabel in.',
    beeld: {soort: 'bord', net, inp: nul, verberg: net.filter(k => k.t !== 'in').map(k => k.id)},
    stappen: [{soort: 'tabel', kop: [...s.vars, 'led'], rijen: rijen.map(e => s.vars.map(v => e[v])), antwoord,
      titel: 'Is de led aan (1) of uit (0)?', hint: 'Werk rij voor rij. Bepaal eerst punt P, dan de led.'}],
    kort: `tabel van ${s.naam}`};
}
const ONTWERP = [
  {zin: 'Een lamp gaat aan als je op knop A óf op knop B drukt.', t: 'OR'},
  {zin: 'Een pers mag alleen dalen als de werker met beide handen een knop indrukt (A en B).', t: 'AND'},
  {zin: 'De motor start alleen als de deur dicht is (A hoog) en de startknop is ingedrukt (B hoog).', t: 'AND'},
  {zin: 'De bel gaat als iemand aanbelt bij de voordeur (A) of bij de achterdeur (B).', t: 'OR'},
  {zin: 'Een ventilator draait alleen als geen van beide ramen open staat (A en B laag).', t: 'NOR'},
  {zin: 'Een controlelampje brandt, behalve als beide sensoren A en B hoog zijn.', t: 'NAND'},
  {zin: 'Het alarm gaat af zolang niet allebei de schakelaars A en B aan staan.', t: 'NAND'},
  {zin: 'De pomp staat aan als er bij geen van de twee vlotters (A, B) water staat.', t: 'NOR'},
];
const ONTWERP_OPT = {AND: 'Een EN-poort', OR: 'Een OF-poort', NOR: 'Een OF-poort met een invertor erachter', NAND: 'Een EN-poort met een invertor erachter'};
function n1Ontwerp() {
  const o = kies(ONTWERP), basis = (o.t === 'AND' || o.t === 'NAND') ? 'AND' : 'OR';
  const vars = ['A', 'B'], netJuist = o.t === 'NOR' || o.t === 'NAND'
    ? tweeNet({vars, net: [['P', basis, vars], ['N', 'NOT', ['P']]], uit: 'N'}) : tweeNet({vars, net: [['P', o.t, vars]], uit: 'P'});
  const netVraag = [...vars.map(v => ({id: v, t: 'in', label: 'schakelaar ' + v})), {id: 'X', t: '?', in: vars}, {id: 'L', t: 'uit', in: ['X'], label: 'uitgang'}];
  return {tag: 'ontwerpen', ask: o.zin, big: 'Welke schakeling heb je nodig?',
    beeld: {soort: 'bord', net: netVraag, inp: {A: 1, B: 1}, verberg: ['X', 'L']}, na: {soort: 'bord', net: netJuist, inp: {A: 1, B: 1}, verberg: []},
    stappen: [
      {soort: 'keuze', opties: ['Alle voorwaarden samen (EN)', 'Eén voorwaarde is genoeg (OF)'], goed: basis === 'AND' ? 0 : 1, tussen: true,
        titel: 'Moeten alle voorwaarden gelden, of is één genoeg?', hint: 'Lees de zin zonder "niet" of "behalve". Wat blijft er over?'},
      keuze(ONTWERP_OPT[o.t], Object.values(ONTWERP_OPT), {titel: 'Kies de schakeling.', hint: 'Staat er "niet", "geen" of "behalve" in de zin? Dan heb je een invertor nodig.'}),
    ],
    kort: `${o.zin} → ${ONTWERP_OPT[o.t].toLowerCase()}`};
}
function n1Geheugen() {
  const n = rnd(2, 5), acties = [];
  for (let i = 0; i < n; i++) acties.push(kies(['set', 'reset']));
  if (!acties.includes('set')) acties[rnd(0, n - 1)] = 'set';
  const uit = acties.at(-1) === 'set' ? 1 : 0;
  const tekst = acties.map((a, i) => `${i + 1}. Je drukt kort op de ${a}-knop.`).join(' ');
  const net = [{id: 'S', t: 'in', label: 'setknop'}, {id: 'Rs', t: 'in', label: 'resetknop'},
    {id: 'M', t: 'mem', in: ['S', 'Rs']}, {id: 'L', t: 'uit', in: ['M'], label: 'zoemer'}];
  return {tag: 'geheugencel', ask: tekst, big: 'Is de zoemer aan of uit?',
    beeld: {soort: 'bord', net, inp: {S: 0, Rs: 0}, verberg: ['M', 'L']}, na: {soort: 'bord', net, inp: {S: 0, Rs: 0}, st: {M: uit}, verberg: []},
    stappen: [
      keuze('De uitgang blijft hoog: de cel onthoudt het', ['De uitgang wordt weer laag', 'De uitgang klapt om'], {tussen: true,
        titel: 'Wat doet een geheugencel als je de set-knop loslaat?', hint: 'Een geheugencel onthoudt wat er het laatst gebeurde.'}),
      {soort: 'keuze', opties: ['De zoemer is aan', 'De zoemer is uit'], goed: uit ? 0 : 1, titel: 'Is de zoemer nu aan of uit?', hint: 'Alleen de laatste knop telt.'},
    ],
    kort: `${acties.join(' → ')} → zoemer ${AANUIT(uit)}`};
}
const ledTekst = x => { const a = [8, 4, 2, 1].filter(w => x & w); return a.length ? a.join(', ') : 'geen'; };
function n1Teller() {
  const p1 = rnd(3, 12), reset = R() < .4, p2 = reset ? rnd(1, 9) : 0;
  const stand = reset ? p2 : p1 % 16;
  const ask = reset ? `De teller staat op 0. Je geeft ${p1} pulsen. Dan druk je op reset. Daarna geef je nog ${p2} pulsen.` : `De teller staat op 0. Je geeft ${p1} pulsen.`;
  const net = [{id: 'P', t: 'puls', label: 'pulsgenerator'}, {id: 'Rs', t: 'in', label: 'resetknop'}, {id: 'T', t: 'teller', in: ['P', 'Rs'], mod: 16},
    ...[3, 2, 1, 0].map(b => ({id: 'b' + b, t: 'bit', in: ['T'], bit: b, label: 'led ' + (1 << b)}))];
  const fout = [stand + 1, stand - 1, ((stand & 1) << 3) | ((stand & 2) << 1) | ((stand & 4) >> 1) | ((stand & 8) >> 3)].filter(x => x >= 0 && x < 16).map(ledTekst);
  return {tag: 'teller', ask, big: 'Welke leds van de teller branden?',
    beeld: {soort: 'bord', net, inp: {P: 0, Rs: 0}, verberg: ['T', 'b3', 'b2', 'b1', 'b0']},
    na: {soort: 'bord', net, inp: {P: 0, Rs: 0}, st: {T: {n: stand, vorig: 0}}, verberg: []},
    stappen: [
      {soort: 'getal', antwoord: stand, grondtal: 10, tussen: true, label: 'Stand', titel: 'Op welk getal staat de teller?',
        hint: reset ? 'Reset zet de teller op 0. Tel alleen de pulsen daarna.' : 'Elke puls telt één op.'},
      keuze(ledTekst(stand), fout, {titel: 'Welke leds branden?', hint: 'Schrijf de stand als som van 8, 4, 2 en 1. Bijvoorbeeld 6 = 4 + 2.'}),
    ],
    kort: `stand ${stand} → leds ${ledTekst(stand)}`};
}
const n1Seq = () => (R() < .5 ? n1Geheugen() : n1Teller());

/* =====================================================================
   Niveau 2 · Booleaanse algebra
   ===================================================================== */
const V = (n) => ({op: 'var', n}), NOT = a => ({op: 'not', a}), BIN = (op, a, b) => ({op, a, b});
/** Willekeurige formule met precies deze letters, niet constant en niet één losse letter. */
export function willekeurigeFormule(vars, {xor = false} = {}) {
  for (let poging = 0; poging < 200; poging++) {
    const bladen = schud(vars).map(n => (R() < .3 ? NOT(V(n)) : V(n)));
    while (bladen.length > 1) {
      const i = rnd(0, bladen.length - 2), op = xor && R() < .2 ? 'xor' : kies(['and', 'or']);
      let x = BIN(op, bladen[i], bladen[i + 1]);
      if (R() < .25) x = NOT(x);
      bladen.splice(i, 2, x);
    }
    const f = bladen[0], t = K.tabel(f, vars);
    if (t.every(x => x === t[0])) continue;
    if (K.letters(f).length !== vars.length) continue;
    return f;
  }
  return BIN('and', V(vars[0]), V(vars[1]));
}
const kiesVars = () => (R() < .5 ? ['A', 'B'] : ['A', 'B', 'C']);
function n2Reken() {
  const vars = kiesVars(), f = willekeurigeFormule(vars), env = {}; vars.forEach(v => env[v] = rnd(0, 1));
  const deel = f.op === 'not' ? f.a : (f.a.op !== 'var' ? f.a : f.b.op !== 'var' ? f.b : f.a);
  const net = K.naarSchakeling(f);
  return {tag: 'uitrekenen', ask: `Neem ${waarden(vars, env)}.`, big: `Q = ${K.schrijf(f)}`,
    beeld: {soort: 'poorten', net, inp: env, verberg: net.filter(k => k.t !== 'in').map(k => k.id)},
    stappen: [
      nulEen(K.waarde(deel, env), {tussen: true, titel: `Wat is ${K.schrijf(deel)}?`, hint: 'Reken eerst wat tussen haakjes staat. ¬ draait om: 0 wordt 1, 1 wordt 0.'}),
      nulEen(K.waarde(f, env), {titel: 'Wat is Q?', hint: '· betekent EN (alleen 1·1 = 1). + betekent OF (alleen 0 + 0 = 0).'}),
    ],
    kort: `${K.schrijf(f)} met ${waarden(vars, env)} → ${K.waarde(f, env)}`};
}
/** Foute formules die op echte denkfouten lijken. */
function mutaties(f) {
  const uit = [];
  const wissel = x => {
    if (x.op === 'and' || x.op === 'or') return [{...x, op: x.op === 'and' ? 'or' : 'and'}, ...wissel(x.a).map(a => ({...x, a})), ...wissel(x.b).map(b => ({...x, b}))];
    if (x.op === 'not') return [x.a, ...wissel(x.a).map(a => NOT(a))];
    if (x.op === 'var') return [NOT(x)];
    return [];
  };
  uit.push(...wissel(f));
  return uit;
}
function n2Schakeling() {
  const vars = kiesVars(), f = willekeurigeFormule(vars), net = K.naarSchakeling(f);
  const top = net.find(k => k.id === net.at(-1).in[0]);
  const goed = K.schrijf(f);
  const fout = schud(mutaties(f).filter(m => !K.gelijk(m, f)).map(m => K.schrijf(m))).filter(s => s !== goed);
  return {tag: 'schakeling → formule', ask: 'Bekijk de schakeling in het beeld.', big: 'Welke formule hoort bij deze schakeling?',
    beeld: {soort: 'poorten', net, inp: {}, verberg: net.map(k => k.id), geenWaarden: true},
    stappen: [
      keuze(K.POORT[top.t].en, ['AND', 'OR', 'NOT', 'NAND', 'NOR'], {tussen: true, titel: 'Welke poort zit vlak voor de uitgang Q?',
        hint: '& = AND, ≥1 = OR, 1 = NOT. Een rondje bij de uitgang draait de uitkomst om (NAND, NOR).'}),
      keuze(goed, fout.slice(0, 3), {titel: 'Kies de formule.', hint: 'Werk van links naar rechts: schrijf bij elke poort wat eruit komt.'}),
    ],
    kort: goed};
}
function n2Tabel() {
  const vars = kiesVars(), f = willekeurigeFormule(vars), net = K.naarSchakeling(f), rijen = K.omgevingen(vars);
  const nul = {}; vars.forEach(v => nul[v] = 0);
  return {tag: 'waarheidstabel', ask: 'Maak de waarheidstabel van deze formule.', big: `Q = ${K.schrijf(f)}`,
    beeld: {soort: 'poorten', net, inp: nul, verberg: net.filter(k => k.t !== 'in').map(k => k.id)},
    stappen: [{soort: 'tabel', kop: [...vars, 'Q'], rijen: rijen.map(e => vars.map(v => e[v])), antwoord: K.tabel(f, vars),
      titel: 'Vul de kolom Q in.', hint: 'Voeg in gedachten een kolom toe voor elk tussenresultaat, zoals ¬A of A·B.'}],
    kort: `tabel van ${K.schrijf(f)}`};
}
const SPECIAAL = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
function n2Poorten() {
  const t = kies(['NAND', 'NOR', 'XOR', 'XNOR', 'NAND', 'NOR', 'XOR']);
  const rijen = K.omgevingen(['A', 'B']), uit = rijen.map(e => K.poort(t, [e.A, e.B]));
  const net = [{id: 'A', t: 'in', label: 'A'}, {id: 'B', t: 'in', label: 'B'}, {id: 'X', t: '?', in: ['A', 'B']}, {id: 'Q', t: 'uit', in: ['X'], label: 'Q'}];
  const netNa = [...net.slice(0, 2), {id: 'X', t, in: ['A', 'B']}, net[3]];
  return {tag: 'NAND, NOR, XOR', ask: 'Deze tabel hoort bij één poort.', big: 'Welke poort is het?',
    tabelInVraag: {kop: ['A', 'B', 'Q'], rijen: rijen.map((e, i) => [e.A, e.B, uit[i]])},
    beeld: {soort: 'poorten', net, inp: {}, verberg: ['X', 'Q'], geenWaarden: true}, na: {soort: 'poorten', net: netNa, inp: {}, verberg: [], geenWaarden: true},
    stappen: [
      {soort: 'getal', antwoord: uit.filter(Boolean).length, grondtal: 10, label: 'Aantal', tussen: true, titel: 'In hoeveel rijen is Q = 1?',
        hint: 'AND: 1 rij · OR: 3 rijen · NAND: 3 rijen · NOR: 1 rij · XOR en XNOR: 2 rijen.'},
      keuze(K.POORT[t].en, SPECIAAL, {titel: 'Welke poort hoort bij de tabel?', hint: 'Kijk naar de rij A = 0, B = 0. Is Q daar 1, dan zit er een rondje (N) in de naam.'}),
    ],
    kort: `tabel → ${K.POORT[t].en}`};
}
/* Rekenregels: f wordt herschreven tot goed; fout zijn bekende denkfouten. X, Y, Z worden letters. */
const REGELS = [
  {regel: 'De Morgan', f: '¬(X·Y)', goed: '¬X + ¬Y', fout: ['¬X·¬Y', '¬X + Y', 'X + Y']},
  {regel: 'De Morgan', f: '¬(X + Y)', goed: '¬X·¬Y', fout: ['¬X + ¬Y', '¬X·Y', 'X·Y']},
  {regel: 'De Morgan', f: '¬(¬X·Y)', goed: 'X + ¬Y', fout: ['¬X + ¬Y', 'X·¬Y', '¬X + Y']},
  {regel: 'De Morgan', f: '¬(X + ¬Y)', goed: '¬X·Y', fout: ['¬X + Y', 'X·¬Y', '¬X·¬Y']},
  {regel: 'De Morgan', f: '¬(X·Y·Z)', goed: '¬X + ¬Y + ¬Z', fout: ['¬X·¬Y·¬Z', '¬X + ¬Y·¬Z', 'X + Y + Z']},
  {regel: 'Absorptie', f: 'X + X·Y', goed: 'X', fout: ['X·Y', 'Y', 'X + Y']},
  {regel: 'Absorptie', f: 'X·(X + Y)', goed: 'X', fout: ['X·Y', 'X + Y', 'Y']},
  {regel: 'Absorptie', f: 'X + ¬X·Y', goed: 'X + Y', fout: ['X·Y', 'Y', 'X']},
  {regel: 'Dubbele ontkenning', f: '¬¬X·Y', goed: 'X·Y', fout: ['¬X·Y', 'X + Y', '¬(X·Y)']},
  {regel: 'Distributief', f: 'X·Y + X·Z', goed: 'X·(Y + Z)', fout: ['X·Y·Z', 'X + Y·Z', '(X + Y)·Z']},
];
export const REKENREGELS = REGELS;
function vul(s, m) { return s.replace(/[XYZ]/g, c => m[c]); }
function n2Regels() {
  const r = kies(REGELS), l = schud(['A', 'B', 'C']), m = {X: l[0], Y: l[1], Z: l[2]};
  const f = K.leesFormule(vul(r.f, m)), net = K.naarSchakeling(f);
  return {tag: r.regel, ask: 'Welke formule is gelijk aan deze?', big: K.schrijf(f),
    beeld: {soort: 'poorten', net, inp: {}, verberg: [], geenWaarden: true},
    stappen: [
      keuze(r.regel, ['De Morgan', 'Absorptie', 'Dubbele ontkenning', 'Distributief'], {tussen: true, titel: 'Welke rekenregel heb je nodig?',
        hint: 'Een streep over een hele groep: De Morgan. Twee strepen: dubbele ontkenning. Een letter die twee keer voorkomt: absorptie of distributief.'}),
      keuze(vul(r.goed, m), r.fout.map(x => vul(x, m)), {titel: 'Kies de gelijke formule.', hint: 'De Morgan: breek de streep en verander · in + (of + in ·).'}),
    ],
    kort: `${K.schrijf(f)} = ${vul(r.goed, m)}`};
}
function n2Opteller() {
  if (R() < .5) {
    const A = rnd(0, 1), B = rnd(0, 1), C = rnd(0, 1), som = A + B + C;
    return {tag: 'volle opteller', ask: `Een volle opteller krijgt A = ${A}, B = ${B} en Cᵢₙ = ${C}.`, big: 'Wat zijn S en Cᵤᵢₜ?',
      beeld: {soort: 'poorten', net: VOLLE_OPTELLER, inp: {A, B, Ci: C}, verberg: ['x1', 'a1', 'a2', 'o1', 'x2', 'S', 'Co']},
      stappen: [
        {soort: 'getal', antwoord: som, grondtal: 10, label: 'Aantal', tussen: true, titel: 'Hoeveel enen tel je bij A, B en Cᵢₙ?', hint: 'Tel gewoon op.'},
        nulEen(som & 1, {titel: 'Wat is de som S?', hint: 'S is 1 bij een oneven aantal enen.'}),
        nulEen(som >> 1, {titel: 'Wat is de carry Cᵤᵢₜ?', hint: 'Cᵤᵢₜ is 1 bij twee of meer enen.'}),
      ],
      kort: `${A} + ${B} + ${C} = ${som} → S = ${som & 1}, Cᵤᵢₜ = ${som >> 1}`};
  }
  const x = rnd(1, 15), y = rnd(1, 15), s = x + y;
  return {tag: 'binair optellen', ask: `Tel op: ${K.bin(x, 4)} + ${K.bin(y, 4)}.`, big: 'Wat is de som, binair?',
    beeld: {soort: 'optellen', x, y, bits: 4, verberg: true}, na: {soort: 'optellen', x, y, bits: 4, verberg: false},
    stappen: [
      {soort: 'getal', antwoord: s, grondtal: 10, label: 'Som', tussen: true, titel: 'Hoeveel is het in het tientallig stelsel?', hint: `${K.bin(x, 4)} = ${x}. Reken ook het tweede getal om.`},
      {soort: 'getal', antwoord: s, grondtal: 2, label: 'Binair', titel: 'Schrijf de som binair.', hint: 'Werk van rechts naar links. 1 + 1 = 10: schrijf 0 op en onthoud 1.'},
    ],
    kort: `${K.bin(x, 4)} + ${K.bin(y, 4)} = ${K.bin(s, 5).replace(/^0/, '')}`};
}
export const VOLLE_OPTELLER = [
  {id: 'A', t: 'in', label: 'A'}, {id: 'B', t: 'in', label: 'B'}, {id: 'Ci', t: 'in', label: 'Cᵢₙ'},
  {id: 'x1', t: 'XOR', in: ['A', 'B']}, {id: 'a1', t: 'AND', in: ['A', 'B']},
  {id: 'x2', t: 'XOR', in: ['x1', 'Ci']}, {id: 'a2', t: 'AND', in: ['x1', 'Ci']},
  {id: 'o1', t: 'OR', in: ['a1', 'a2']},
  {id: 'S', t: 'uit', in: ['x2'], label: 'S'}, {id: 'Co', t: 'uit', in: ['o1'], label: 'Cᵤᵢₜ'},
];

/* =====================================================================
   Niveau 3 · Digitale techniek
   ===================================================================== */
function n3Tal() {
  const soort = kies(['d2b', 'b2d', 'b2h', 'h2d', 'd2h']);
  const x = rnd(soort === 'd2b' ? 5 : 17, 255), b = K.bin(x, 8).replace(/^0+(?=.)/, ''), h = K.hex(x);
  const hoogste = 1 << (b.length - 1);
  const V2 = {
    d2b: {ask: `Zet ${x} om naar binair.`, big: `${x}₁₀ = ?₂`, ant: x, g: 2, label: 'Binair',
      tus: {soort: 'getal', antwoord: hoogste, grondtal: 10, label: 'Macht', titel: `Wat is de grootste macht van 2 die in ${x} past?`, hint: '1, 2, 4, 8, 16, 32, 64, 128.'}},
    b2d: {ask: `Zet ${b} om naar decimaal.`, big: `${b}₂ = ?₁₀`, ant: x, g: 10, label: 'Decimaal',
      tus: {soort: 'getal', antwoord: hoogste, grondtal: 10, label: 'Waarde', titel: 'Hoeveel is de meest linkse 1 waard?', hint: 'Van rechts naar links: 1, 2, 4, 8, 16, …'}},
    b2h: {ask: `Zet ${K.bin(x, 8)} om naar hexadecimaal.`, big: `${K.bin(x, 8)}₂ = ?₁₆`, ant: x, g: 16, label: 'Hex',
      tus: {soort: 'getal', antwoord: x >> 4, grondtal: 16, label: 'Hex', titel: `Wat is het linker groepje ${K.bin(x >> 4, 4)} als hex-cijfer?`, hint: 'Een groepje van 4 bits is één hex-cijfer: 0–9 en dan A = 10 tot F = 15.'}},
    h2d: {ask: `Zet ${h} (hex) om naar decimaal.`, big: `${h}₁₆ = ?₁₀`, ant: x, g: 10, label: 'Decimaal',
      tus: {soort: 'getal', antwoord: (x >> 4) * 16, grondtal: 10, label: 'Waarde', titel: `Hoeveel is het linker cijfer ${K.hex(x >> 4)} waard?`, hint: 'Het linker cijfer telt 16 keer.'}},
    d2h: {ask: `Zet ${x} om naar hexadecimaal.`, big: `${x}₁₀ = ?₁₆`, ant: x, g: 16, label: 'Hex',
      tus: {soort: 'getal', antwoord: x >> 4, grondtal: 10, label: 'Aantal', titel: `Hoe vaak past 16 in ${x}?`, hint: 'Deel door 16 en rond af naar beneden.'}},
  }[soort];
  const naam = {d2b: 'decimaal → binair', b2d: 'binair → decimaal', b2h: 'binair → hex', h2d: 'hex → decimaal', d2h: 'decimaal → hex'}[soort];
  return {tag: naam, ask: V2.ask, big: V2.big,
    beeld: {soort: 'bits', waarde: x, verberg: soort === 'd2b' || soort === 'd2h' || soort === 'h2d' ? 'bits' : 'waarde'}, na: {soort: 'bits', waarde: x, verberg: ''},
    stappen: [{...V2.tus, tussen: true}, {soort: 'getal', antwoord: V2.ant, grondtal: V2.g, label: V2.label, titel: 'Geef het antwoord.',
      hint: V2.g === 2 ? 'Haal steeds de grootste macht van 2 eraf. Schrijf 1 als hij past, 0 als hij niet past.' : V2.g === 16 ? 'Splits in groepjes van 4 bits, van rechts af.' : 'Tel de waarden op van de plekken waar een 1 staat.'}],
    kort: `${x} = ${K.bin(x, 8)}₂ = ${h}₁₆`};
}
function n3KmapIn() {
  const vars = R() < .6 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'], f = willekeurigeFormule(vars), t = K.tabel(f, vars);
  return {tag: 'Karnaugh invullen', ask: 'Zet deze formule in het Karnaugh-diagram.', big: `Q = ${K.schrijf(f)}`,
    beeld: {soort: 'kmap', n: vars.length, vars, cellen: t, verberg: true}, na: {soort: 'kmap', n: vars.length, vars, cellen: t, verberg: false},
    stappen: [
      {soort: 'getal', antwoord: t.filter(Boolean).length, grondtal: 10, label: 'Enen', tussen: true, titel: 'Bij hoeveel combinaties is Q = 1?',
        hint: 'Maak eerst de waarheidstabel, of tel per term hoeveel vakjes hij dekt.'},
      {soort: 'kmap', n: vars.length, vars, antwoord: t, titel: 'Klik de vakjes aan waar Q = 1.', hint: 'Let op de volgorde 00, 01, 11, 10: er verandert steeds maar één bit.'},
    ],
    kort: `${K.schrijf(f)} in het diagram`};
}
export function willekeurigeKaart(n) {
  for (let p = 0; p < 300; p++) {
    const enen = [], dc = [];
    for (let m = 0; m < (1 << n); m++) { const r = R(); if (r < .42) enen.push(m); else if (n === 4 && r < .5) dc.push(m); }
    if (enen.length < 2 || enen.length + dc.length >= (1 << n)) continue;
    const imp = K.vereenvoudig(n, enen, dc);
    if (imp.length < 1 || imp.length > 3) continue;
    if (imp.some(i => i.m === 0)) continue;
    return {enen, dc, imp};
  }
  return {enen: [1, 3], dc: [], imp: K.vereenvoudig(n, [1, 3])};
}
function n3Vereenvoudig() {
  const n = R() < .5 ? 3 : 4, vars = ['A', 'B', 'C', 'D'].slice(0, n), {enen, dc, imp} = willekeurigeKaart(n);
  const cellen = Array.from({length: 1 << n}, (_, m) => (enen.includes(m) ? 1 : dc.includes(m) ? 'x' : 0));
  const letters = imp.reduce((s, p) => s + K.termTekst(p, vars).split('·').length, 0);
  return {tag: 'vereenvoudigen', ask: `Het Karnaugh-diagram staat in het beeld.${dc.length ? ' Een x mag je zelf 0 of 1 maken.' : ''}`,
    big: 'Geef de kortste formule.',
    beeld: {soort: 'kmap', n, vars, cellen, verberg: false}, na: {soort: 'kmap', n, vars, cellen, verberg: false, groepen: imp},
    stappen: [
      {soort: 'getal', antwoord: imp.length, grondtal: 10, label: 'Groepen', tussen: true, titel: 'Hoeveel groepen heb je minimaal nodig?',
        hint: 'Maak de groepen zo groot mogelijk: 1, 2, 4 of 8 vakjes. De randen lopen door.'},
      {soort: 'formule', vars, enen, dc, maxTermen: imp.length, maxLetters: letters, label: 'Q =', titel: 'Schrijf de formule.',
        hint: 'Per groep: neem alleen de letters die in de hele groep gelijk blijven. Tussen de groepen zet je +.'},
    ],
    kort: `Q = ${K.somTekst(imp, vars)}`};
}
function n3Flipflop() {
  const t = kies(['D', 'T', 'JK', 'JK', 'SR']), q = rnd(0, 1), x = {};
  for (const i of K.FLIPFLOP[t].ingangen) x[i] = rnd(0, 1);
  if (t === 'SR' && x.S && x.R) x[kies(['S', 'R'])] = 0;
  const actie = K.ffActie(t, x), q2 = K.ffVolgende(t, q, x);
  const inTekst = Object.entries(x).map(([k, v]) => `${k} = ${v}`).join(', ');
  const opts = ['vast', 'set', 'reset', 'om'].map(a => K.ACTIE_TEKST[a]);
  return {tag: K.FLIPFLOP[t].naam, ask: `Een ${K.FLIPFLOP[t].naam} heeft nu Q = ${q}. De ingangen zijn ${inTekst}.`,
    big: t === 'SR' ? 'Wat is Q daarna?' : 'Wat is Q na de klokflank?',
    beeld: {soort: 'ff', type: t, q, x, verberg: true}, na: {soort: 'ff', type: t, q, x, verberg: false},
    stappen: [
      keuze(K.ACTIE_TEKST[actie], opts, {tussen: true, titel: 'Wat doet de flipflop?', hint: K.FLIPFLOP[t].regel[t]}),
      nulEen(q2, {titel: 'Wat is Q daarna?', hint: `Q was ${q}.`}),
    ],
    kort: `${K.FLIPFLOP[t].naam}, Q=${q}, ${inTekst} → Q=${q2}`};
}
function n3Teller() {
  const bits = R() < .5 ? 3 : 4, op = R() < .7;
  const mod = bits === 4 && R() < .35 ? 10 : 1 << bits;
  const start = rnd(0, mod - 1), p = rnd(2, 9), eind = K.tellerNa(start, p, {mod, op});
  const naam = mod === 10 ? 'decadeteller (telt 0 t/m 9)' : `${bits}-bits ${op ? 'opteller' : 'afteller'}`;
  return {tag: mod === 10 ? 'decadeteller' : op ? 'optellen' : 'aftellen',
    ask: `Een ${naam} staat op ${K.bin(start, bits)}. Er komen ${p} klokpulsen.`, big: 'Welke stand heeft de teller daarna?',
    beeld: {soort: 'teller', bits, start, pulsen: p, mod, op, verberg: true}, na: {soort: 'teller', bits, start, pulsen: p, mod, op, verberg: false},
    stappen: [
      {soort: 'getal', antwoord: eind, grondtal: 10, label: 'Stand', tussen: true, titel: 'Wat is de eindstand als gewoon getal?',
        hint: `${K.bin(start, bits)} = ${start}. ${op ? 'Tel op' : 'Tel af'}${mod === 10 ? '; na 9 komt 0.' : `; na ${op ? mod - 1 : 0} komt ${op ? 0 : mod - 1}.`}`},
      {soort: 'getal', antwoord: eind, grondtal: 2, bits, label: 'Q', titel: `Schrijf de stand als ${bits} bits.`, hint: 'Bijvoorbeeld 5 = 0101.'},
    ],
    kort: `${K.bin(start, bits)} + ${p} pulsen → ${K.bin(eind, bits)}`};
}
export const MACHINES = [
  {naam: 'Herkent 11', toestanden: ['S0', 'S1', 'S2'], over: {S0: {0: 'S0', 1: 'S1'}, S1: {0: 'S0', 1: 'S2'}, S2: {0: 'S0', 1: 'S2'}}, uit: {S0: 0, S1: 0, S2: 1}},
  {naam: 'Herkent 10', toestanden: ['S0', 'S1', 'S2'], over: {S0: {0: 'S0', 1: 'S1'}, S1: {0: 'S2', 1: 'S1'}, S2: {0: 'S0', 1: 'S1'}}, uit: {S0: 0, S1: 0, S2: 1}},
  {naam: 'Pariteit', toestanden: ['Even', 'Oneven'], over: {Even: {0: 'Even', 1: 'Oneven'}, Oneven: {0: 'Oneven', 1: 'Even'}}, uit: {Even: 0, Oneven: 1}},
  {naam: 'Telt enen tot 3', toestanden: ['T0', 'T1', 'T2'], over: {T0: {0: 'T0', 1: 'T1'}, T1: {0: 'T1', 1: 'T2'}, T2: {0: 'T2', 1: 'T0'}}, uit: {T0: 1, T1: 0, T2: 0}},
  {naam: 'Herkent 101', toestanden: ['S0', 'S1', 'S2', 'S3'], over: {S0: {0: 'S0', 1: 'S1'}, S1: {0: 'S2', 1: 'S1'}, S2: {0: 'S0', 1: 'S3'}, S3: {0: 'S2', 1: 'S1'}}, uit: {S0: 0, S1: 0, S2: 0, S3: 1}},
];
function n3Fsm() {
  const m = kies(MACHINES), start = m.toestanden[0], n = rnd(4, 6), inv = Array.from({length: n}, () => rnd(0, 1));
  const na2 = K.fsmNa(m, start, inv.slice(0, 2)), eind = K.fsmNa(m, start, inv);
  return {tag: 'toestandsdiagram', ask: `De machine "${m.naam}" begint in ${start}. De invoer is ${inv.join(' ')} (van links naar rechts).`,
    big: 'In welke toestand eindigt de machine?',
    beeld: {soort: 'fsm', fsm: m, huidig: start, verberg: true}, na: {soort: 'fsm', fsm: m, huidig: eind, invoer: inv, verberg: false},
    stappen: [
      keuze(na2, m.toestanden, {tussen: true, titel: `Waar ben je na de eerste twee bits (${inv.slice(0, 2).join(' ')})?`, hint: 'Volg bij elk bit de pijl met dat getal.'}),
      keuze(eind, m.toestanden, {titel: 'In welke toestand eindigt de machine?', hint: 'Ga verder vanaf waar je nu bent.'}),
    ],
    kort: `${inv.join('')} → ${eind}`};
}

/* =====================================================================
   Leerpaden
   ===================================================================== */
const mixVan = gens => () => kies(gens)();
const N1 = [
  {id: 1, title: 'Hoog of laag', ex: 'EN · OF · invertor', desc: 'Wat doet één poort met hoge en lage signalen?', gen: n1Poort},
  {id: 2, title: 'Sensor en comparator', ex: '2,8 V > 2,5 V → hoog', desc: 'Van een spanning naar hoog of laag.', gen: n1Comparator},
  {id: 3, title: 'Twee blokken achter elkaar', ex: 'OF + invertor = NOR', desc: 'Volg het signaal via punt P naar de led.', gen: n1Twee},
  {id: 4, title: 'Waarheidstabel', ex: 'A B | led', desc: 'Alle combinaties van de ingangen op een rij.', gen: n1Tabel},
  {id: 5, title: 'Zelf ontwerpen', ex: '"als A óf B" → OF', desc: 'Van een zin naar de juiste schakeling.', gen: n1Ontwerp},
  {id: 6, title: 'Geheugencel en teller', ex: 'set · reset · 8 4 2 1', desc: 'Blokken die iets onthouden of tellen.', gen: n1Seq},
];
N1.push({id: 7, title: 'Alles door elkaar', ex: 'mix', desc: 'Alle onderdelen van het systeembord.', gen: mixVan(N1.map(l => l.gen))});
const N2 = [
  {id: 1, title: 'Formules uitrekenen', ex: '¬A + B·C', desc: 'Notatie: · is EN, + is OF, ¬ is NIET.', gen: n2Reken},
  {id: 2, title: 'Schakeling → formule', ex: '& ≥1 1', desc: 'Lees een schakeling met poortsymbolen.', gen: n2Schakeling},
  {id: 3, title: 'Waarheidstabel van een formule', ex: 'Q = ¬(A·B) + C', desc: 'Alle rijen uitrekenen.', gen: n2Tabel},
  {id: 4, title: 'NAND, NOR en XOR', ex: 'tabel → poort', desc: 'Herken een poort aan zijn waarheidstabel.', gen: n2Poorten},
  {id: 5, title: 'Rekenregels en De Morgan', ex: '¬(A·B) = ¬A + ¬B', desc: 'Formules omschrijven zonder dat de uitkomst verandert.', gen: n2Regels},
  {id: 6, title: 'Binair optellen', ex: 'halve en volle opteller', desc: 'Hoe een computer optelt met poorten.', gen: n2Opteller},
];
N2.push({id: 7, title: 'Alles door elkaar', ex: 'mix', desc: 'Alle onderdelen van Booleaanse algebra.', gen: mixVan(N2.map(l => l.gen))});
const N3 = [
  {id: 1, title: 'Talstelsels', ex: '1011₂ = 11₁₀ = B₁₆', desc: 'Binair, decimaal en hexadecimaal.', gen: n3Tal},
  {id: 2, title: 'Karnaugh-diagram invullen', ex: 'Gray-code 00 01 11 10', desc: 'Van formule naar diagram.', gen: n3KmapIn},
  {id: 3, title: 'Vereenvoudigen', ex: 'groepen van 1, 2, 4, 8', desc: 'De kortste som van producten vinden.', gen: n3Vereenvoudig},
  {id: 4, title: 'Flipflops', ex: 'D · T · JK · SR', desc: 'Wat doet Q bij een klokflank?', gen: n3Flipflop},
  {id: 5, title: 'Tellers', ex: '011 → 100 → 101', desc: 'Op- en aftellers, ook modulo 10.', gen: n3Teller},
  {id: 6, title: 'Toestandsdiagrammen', ex: 'S0 → S1 → S2', desc: 'Een toestandsmachine volgen.', gen: n3Fsm},
];
N3.push({id: 7, title: 'Alles door elkaar', ex: 'mix', desc: 'Alle onderdelen van digitale techniek.', gen: mixVan(N3.map(l => l.gen))});
export const LEERPAD = {1: N1, 2: N2, 3: N3};

/* =====================================================================
   Nakijken
   ===================================================================== */
/** Geeft {ok, melding?, opnieuw?}. opnieuw = vormfout (geen echte fout, telt niet mee). */
/* Het goede antwoord als invoer voor een invoerstap (getal, formule, tabel, kmap).
   Het lab toont dit na 3 foute pogingen; de test controleert dat controleer() het goed rekent. */
export function goedeInvoer(s) {
  if (s.soort === 'getal') return s.grondtal === 2 ? K.bin(s.antwoord, s.bits || 1) : s.grondtal === 16 ? K.hex(s.antwoord) : String(s.antwoord);
  if (s.soort === 'formule') return K.somTekst(K.vereenvoudig(s.vars.length, s.enen, s.dc || []), s.vars);
  return [...s.antwoord];
}
export function controleer(stap, invoer) {
  switch (stap.soort) {
    case 'keuze': return {ok: invoer === stap.goed};
    case 'getal': {
      const s = String(invoer ?? '').trim();
      if (!s) return {ok: false, opnieuw: true, melding: 'Vul eerst iets in.'};
      const x = K.leesGetal(s, stap.grondtal);
      if (Number.isNaN(x)) return {ok: false, opnieuw: true, melding: stap.grondtal === 2 ? 'Gebruik alleen 0 en 1.' : stap.grondtal === 16 ? 'Gebruik 0–9 en A–F.' : 'Vul een heel getal in.'};
      if (stap.bits && s.replace(/\s/g, '').length !== stap.bits && x === stap.antwoord) return {ok: false, opnieuw: true, melding: `Schrijf precies ${stap.bits} bits, dus ook de nullen vooraan.`};
      return {ok: x === stap.antwoord};
    }
    case 'formule': {
      let f;
      try { f = K.leesFormule(invoer); } catch (e) { return {ok: false, opnieuw: true, melding: e.message}; }
      const vreemd = K.letters(f).filter(x => !stap.vars.includes(x));
      if (vreemd.length) return {ok: false, opnieuw: true, melding: `Gebruik alleen de letters ${stap.vars.join(', ')}.`};
      const fout = K.omgevingen(stap.vars).some((e, m) => !stap.dc.includes(m) && K.waarde(f, e) !== (stap.enen.includes(m) ? 1 : 0));
      if (fout) return {ok: false, melding: 'Deze formule geeft niet overal de goede uitkomst.'};
      const termen = f.op === 'or' ? telTermen(f) : 1;
      if ((stap.maxTermen && termen > stap.maxTermen) || (stap.maxLetters && K.aantalLetters(f) > stap.maxLetters))
        return {ok: false, bijna: true, melding: 'De formule klopt, maar het kan korter. Maak de groepen groter of gebruik minder groepen.'};
      return {ok: true};
    }
    case 'tabel': case 'kmap': {
      const a = invoer || [];
      if (stap.soort === 'tabel') {
        const leeg = stap.antwoord.filter((_, i) => a[i] !== 0 && a[i] !== 1).length;
        if (leeg) return {ok: false, opnieuw: true, melding: `Vul eerst alle rijen in. Nog ${leeg} ${leeg === 1 ? 'vakje is' : 'vakjes zijn'} leeg.`};
      }
      const fout = stap.antwoord.filter((w, i) => (a[i] ? 1 : 0) !== w).length;
      return fout ? {ok: false, melding: `${fout} ${fout === 1 ? 'vakje klopt' : 'vakjes kloppen'} nog niet.`} : {ok: true};
    }
  }
  return {ok: false};
}
function telTermen(f) { return f.op === 'or' ? telTermen(f.a) + telTermen(f.b) : 1; }
