/* Besturen met een PLC – rekenkern (geen DOM). Getest in bronnen/tests/plclab.test.mjs.
 *
 * Een kleine PLC die een contactplan (ladder) uitvoert, zoals in IEC 61131-3 (LD).
 * Elke scan: ingangen inlezen → sporten van boven naar beneden uitrekenen → uitgangen schrijven.
 * Elementen: maakcontact (NO), verbreekcontact (NC), spoel en een inschakelvertraging (TON).
 * Drie installaties met een eenvoudige simulatie van het proces, en storingen om te zoeken.
 */

/* ---------- programma ---------- */
export const c = (v, nc = false) => ({type: 'contact', v, nc});
export const serie = (...items) => ({type: 'serie', items});
export const par = (...items) => ({type: 'parallel', items});
/** Waarde van een variabele: I (ingang), Q (uitgang), M (merker) of T (timer). */
function waarde(mem, v) { return v[0] === 'T' ? !!mem.T[v]?.q : !!mem[v]; }
export function geleidt(el, mem) {
  if (el.type === 'contact') { const x = waarde(mem, el.v); return el.nc ? !x : x; }
  if (el.type === 'serie') return el.items.every(i => geleidt(i, mem));
  return el.items.some(i => geleidt(i, mem));
}
/** Eén scan. inp = ingangsbeeld {I0.0: 0/1, …}; dt in seconden. mem wordt bijgewerkt en teruggegeven. */
export function scan(prog, mem, inp, dt) {
  Object.assign(mem, inp);
  for (const r of prog.sporten) {
    const x = geleidt(r.pad, mem);
    if (r.timer) {
      const t = mem.T[r.timer] || (mem.T[r.timer] = {et: 0, q: false});
      t.in = x; t.et = x ? Math.min(r.pt, t.et + dt) : 0; t.q = x && t.et >= r.pt - 1e-9;
    } else mem[r.uit] = x;
  }
  return mem;
}
export function nieuwGeheugen(prog) {
  const m = {T: {}};
  for (const a of prog.ingangen) m[a.adres] = 0;
  for (const a of prog.uitgangen) m[a.adres] = false;
  for (const r of prog.sporten) if (r.timer) m.T[r.timer] = {et: 0, q: false, in: false};
  return m;
}
/** Alle variabelen die een programma gebruikt. */
export function variabelen(el, s = new Set()) {
  if (el.type === 'contact') s.add(el.v); else el.items.forEach(i => variabelen(i, s));
  return s;
}

/* ---------- de drie installaties ---------- */
export const INSTALLATIES = [
  {id: 'band', naam: 'Transportband', kort: 'transportband',
   wat: 'Start en stop met zelfhouding. De band stopt vanzelf als het pakket bij de fotocel is.',
   ingangen: [
     {adres: 'I0.0', naam: 'startknop', soort: 'drukknop (maakcontact)', bron: 'start'},
     {adres: 'I0.1', naam: 'stopknop', soort: 'drukknop (verbreekcontact)', bron: 'stop'},
     {adres: 'I0.2', naam: 'fotocel', soort: 'sensor: 1 = pakket gezien', bron: 'fotocel'}],
   uitgangen: [{adres: 'Q0.0', naam: 'motor band'}, {adres: 'Q0.1', naam: 'lamp pakket klaar'}],
   sporten: [
     {uit: 'Q0.0', pad: serie(par(c('I0.0'), c('Q0.0')), c('I0.1'), c('I0.2', true)), uitleg: 'Motor: start óf zelfhouding, en stop niet ingedrukt, en geen pakket bij de fotocel.'},
     {uit: 'Q0.1', pad: serie(c('I0.2')), uitleg: 'Lamp: aan als de fotocel een pakket ziet.'}]},
  {id: 'tank', naam: 'Tank met pomp', kort: 'tank',
   wat: 'De pomp vult de tank als het water onder de lage sensor komt, en stopt bij de hoge sensor.',
   ingangen: [
     {adres: 'I0.0', naam: 'sensor laag', soort: 'niveausensor: 1 = nat', bron: 'laag'},
     {adres: 'I0.1', naam: 'sensor hoog', soort: 'niveausensor: 1 = nat', bron: 'hoog'},
     {adres: 'I0.2', naam: 'schakelaar automaat', soort: 'schakelaar (blijft staan)', bron: 'automaat'}],
   uitgangen: [{adres: 'Q0.0', naam: 'pomp'}, {adres: 'Q0.1', naam: 'lamp tank vol'}],
   sporten: [
     {uit: 'Q0.0', pad: serie(par(c('I0.0', true), c('Q0.0')), c('I0.1', true), c('I0.2')), uitleg: 'Pomp: water onder laag óf pomp loopt al, en niet hoog, en automaat aan.'},
     {uit: 'Q0.1', pad: serie(c('I0.1')), uitleg: 'Lamp: aan als het water bij de hoge sensor is.'}]},
  {id: 'pers', naam: 'Pers met tweehandsbediening', kort: 'pers',
   wat: 'De pers gaat alleen omlaag als je binnen 0,5 s beide knoppen indrukt en het lichtscherm vrij is.',
   ingangen: [
     {adres: 'I0.0', naam: 'knop links', soort: 'drukknop (maakcontact)', bron: 'links'},
     {adres: 'I0.1', naam: 'knop rechts', soort: 'drukknop (maakcontact)', bron: 'rechts'},
     {adres: 'I0.2', naam: 'lichtscherm', soort: 'sensor: 1 = vrij', bron: 'scherm'}],
   uitgangen: [{adres: 'Q0.0', naam: 'pers omlaag'}, {adres: 'Q0.1', naam: 'lamp gevaar'}],
   sporten: [
     {timer: 'T1', pt: 0.5, pad: par(c('I0.0'), c('I0.1')), uitleg: 'Timer T1 (0,5 s) start zodra één van de knoppen is ingedrukt.'},
     {uit: 'Q0.0', pad: serie(c('I0.0'), c('I0.1'), c('I0.2'), par(c('T1', true), c('Q0.0'))), uitleg: 'Pers omlaag: beide knoppen, lichtscherm vrij, en T1 nog niet af (of de pers loopt al).'},
     {uit: 'Q0.1', pad: serie(c('Q0.0')), uitleg: 'Lamp gevaar: aan zolang de pers omlaag gaat.'}]},
];
export const installatie = id => INSTALLATIES.find(x => x.id === id) || INSTALLATIES[0];

/* ---------- storingen ---------- */
export const STORINGEN = [
  {id: 'geen', naam: 'Geen storing', inst: ['band', 'tank', 'pers']},
  {id: 'stopdraad', inst: ['band'], naam: 'Draadbreuk in de kabel van de stopknop', ingang: {'I0.1': 0},
   merk: 'De band start niet. LED I0.0 gaat wel aan als je op start drukt. LED I0.1 is altijd uit, ook als niemand op stop drukt.',
   uitleg: 'De stopknop is een verbreekcontact: normaal geeft hij 1. Een kapotte draad geeft 0, net als indrukken. Daardoor stopt de machine veilig. Dat is de reden dat een stopknop een verbreekcontact is.',
   doe: 'Controleer de kabel en de klemmen van de stopknop. Meet of er spanning op ingang I0.1 staat.'},
  {id: 'fotocelvuil', inst: ['band'], naam: 'Fotocel vuil: ziet altijd een pakket', ingang: {'I0.2': 1},
   merk: 'De band start niet en de lamp "pakket klaar" brandt, terwijl er geen pakket ligt. LED I0.2 is altijd aan.',
   uitleg: 'De PLC denkt dat er een pakket bij de fotocel ligt. Het verbreekcontact I0.2 in het programma is dan open: de motor mag niet draaien.',
   doe: 'Maak de lens van de fotocel en de reflector schoon. Controleer de afstelling.'},
  {id: 'motordefect', inst: ['band'], naam: 'Motorbeveiliging uitgeschakeld', uitgangUit: 'Q0.0',
   merk: 'Je drukt op start. LED Q0.0 gaat aan, maar de band beweegt niet.',
   uitleg: 'Het programma werkt goed: de PLC zet de uitgang aan. De fout zit na de PLC: de motor krijgt geen stroom.',
   doe: 'Kijk of de motorbeveiliging is aangesproken. Zoek waarom (te zwaar belast?) en reset hem.'},
  {id: 'hoogkapot', inst: ['tank'], naam: 'Sensor hoog defect: geeft altijd 0', ingang: {'I0.1': 0},
   merk: 'De pomp blijft draaien. De tank loopt over. LED I0.1 blijft uit, ook als de sensor onder water staat.',
   uitleg: 'De PLC ziet nooit dat de tank vol is. De zelfhouding van de pomp wordt dus nooit verbroken.',
   doe: 'Zet de pomp uit met de schakelaar. Vervang of reinig de sensor. Een extra overloopbeveiliging is verstandig.'},
  {id: 'laagvast', inst: ['tank'], naam: 'Sensor laag vast: geeft altijd 1', ingang: {'I0.0': 1},
   merk: 'De tank loopt leeg, maar de pomp start niet. LED I0.0 blijft aan, ook als de tank leeg is.',
   uitleg: 'De PLC denkt dat er nog genoeg water is. Het verbreekcontact I0.0 in het programma blijft open.',
   doe: 'Reinig de sensor (kalk of vuil) of vervang hem.'},
  {id: 'schermvuil', inst: ['pers'], naam: 'Lichtscherm vuil: altijd onderbroken', ingang: {'I0.2': 0},
   merk: 'Je drukt beide knoppen tegelijk in, maar de pers gaat niet omlaag. LED I0.2 is altijd uit.',
   uitleg: 'De PLC denkt dat er een hand in de pers is. Het lichtscherm geeft bij twijfel 0: zo blijft het veilig.',
   doe: 'Maak het lichtscherm schoon. Controleer of zender en ontvanger recht tegenover elkaar staan.'},
  {id: 'rechtsvast', inst: ['pers'], naam: 'Knop rechts blijft hangen (altijd ingedrukt)', ingang: {'I0.1': 1},
   merk: 'De pers start niet meer, ook niet als je beide knoppen indrukt. LED I0.1 is altijd aan.',
   uitleg: 'Timer T1 loopt al door de knop die hangt. Na 0,5 s is T1 af: dan mag de pers niet meer starten. Zo kun je de pers niet met één hand bedienen.',
   doe: 'Vervang de knop. Probeer nooit een knop vast te zetten om met één hand te werken.'},
];
export const storing = id => STORINGEN.find(s => s.id === id) || STORINGEN[0];
export const storingenVan = id => STORINGEN.filter(s => s.inst.includes(id));

/* ---------- procesmodel ---------- */
export const BAND = {v: 0.12, foto: [0.8, 0.9], eind: 1.02};
export const TANK = {laag: 0.2, hoog: 0.85, pomp: 0.09, kraan: 0.05};
export const PERS = {omlaag: 0.6, omhoog: 0.8};
export function nieuweToestand(id) {
  if (id === 'band') return {knop: {start: 0, stop: 0}, pakketten: [0.1], gevallen: 0};
  if (id === 'tank') return {knop: {automaat: 1}, niveau: 0.5, kraan: true, over: false};
  return {knop: {links: 0, rechts: 0}, hand: false, ram: 0, raak: false};
}
/** Ingangsbeeld uit de toestand van de installatie, met de storing erover. */
export function ingangen(inst, s, st = 'geen') {
  let I;
  if (inst.id === 'band') {
    const ziet = s.pakketten.some(x => x >= BAND.foto[0] && x <= BAND.foto[1]);
    I = {'I0.0': s.knop.start ? 1 : 0, 'I0.1': s.knop.stop ? 0 : 1, 'I0.2': ziet ? 1 : 0};
  } else if (inst.id === 'tank') {
    I = {'I0.0': s.niveau > TANK.laag ? 1 : 0, 'I0.1': s.niveau > TANK.hoog ? 1 : 0, 'I0.2': s.knop.automaat ? 1 : 0};
  } else I = {'I0.0': s.knop.links ? 1 : 0, 'I0.1': s.knop.rechts ? 1 : 0, 'I0.2': s.hand ? 0 : 1};
  return {...I, ...(storing(st).ingang || {})};
}
/** Werkelijke stand van de uitgangen (na de PLC): een storing kan een uitgang 'dood' maken. */
export function werkelijk(mem, st = 'geen') {
  const u = storing(st).uitgangUit;
  return a => a === u ? false : !!mem[a];
}
/** Het proces een tijdstap dt verder. */
export function proces(inst, s, mem, dt, st = 'geen') {
  const Q = werkelijk(mem, st);
  if (inst.id === 'band') {
    if (Q('Q0.0')) s.pakketten = s.pakketten.map(x => x + BAND.v * dt);
    const voor = s.pakketten.length; s.pakketten = s.pakketten.filter(x => x < BAND.eind); s.gevallen += voor - s.pakketten.length;
  } else if (inst.id === 'tank') {
    s.niveau += ((Q('Q0.0') ? TANK.pomp : 0) - (s.kraan ? TANK.kraan : 0)) * dt;
    s.over = s.niveau >= 1; s.niveau = Math.min(1, Math.max(0, s.niveau));
  } else {
    s.ram = Math.min(1, Math.max(0, s.ram + (Q('Q0.0') ? PERS.omlaag : -PERS.omhoog) * dt));
    if (s.hand && s.ram > 0.7) s.raak = true;
  }
  return s;
}
/** Simuleer een rij gebeurtenissen: [{t, doe: s => …}] tot tEind. Geeft toestand en geheugen terug. */
export function simuleer(inst, s, mem, stappen, tEind, st = 'geen', dt = 0.02) {
  const lijst = stappen.slice().sort((a, b) => a.t - b.t);
  for (let t = 0; t <= tEind + 1e-9; t += dt) {
    while (lijst.length && lijst[0].t <= t + 1e-9) lijst.shift().doe(s);
    scan(inst, mem, ingangen(inst, s, st), dt); proces(inst, s, mem, dt, st);
  }
  return {s, mem};
}

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Ingang of uitgang?', zin: 'Sensoren en knoppen zijn ingangen, motoren en lampen uitgangen.', ex: 'fotocel → ingang'},
  {id: 2, titel: 'Maak- en verbreekcontact', zin: 'Geleidt het contact in het programma?', ex: '|/| met 1 → open'},
  {id: 3, titel: 'EN, OF en NIET', zin: 'Contacten in serie en parallel.', ex: 'serie = EN'},
  {id: 4, titel: 'Zelfhouding', zin: 'Hoe blijft een motor aan als je de startknop loslaat?', ex: 'start, loslaten, stop'},
  {id: 5, titel: 'Timers', zin: 'De inschakelvertraging TON.', ex: 'TON 3 s'},
  {id: 6, titel: 'Lees het programma', zin: 'Welke uitgangen zijn aan bij deze ingangen?', ex: 'Q0.0 = ?'},
  {id: 7, titel: 'Storing zoeken', zin: 'Vergelijk de LED\'s met wat er echt gebeurt.', ex: 'draadbreuk · vuile fotocel'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];
const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
const tussen = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

export const APPARATEN = [
  {n: 'drukknop', io: 'ingang'}, {n: 'eindschakelaar', io: 'ingang'}, {n: 'fotocel', io: 'ingang'}, {n: 'niveausensor', io: 'ingang'},
  {n: 'thermostaat', io: 'ingang'}, {n: 'naderingsschakelaar', io: 'ingang'}, {n: 'noodstop', io: 'ingang'}, {n: 'temperatuursensor', io: 'ingang'},
  {n: 'motor', io: 'uitgang'}, {n: 'signaallamp', io: 'uitgang'}, {n: 'magneetklep', io: 'uitgang'}, {n: 'zoemer', io: 'uitgang'},
  {n: 'pneumatische cilinder (via een ventiel)', io: 'uitgang'}, {n: 'verwarmingselement (via een relais)', io: 'uitgang'}, {n: 'pomp', io: 'uitgang'},
];
function vraagIO(rnd) {
  const a = kies(rnd, APPARATEN), inst = kies(rnd, INSTALLATIES);
  return {niveau: 1, tag: a.io, vraag: `Een ${a.n} wordt aangesloten op een PLC.`, groot: 'Is dat een ingang of een uitgang?',
    beeld: {inst: inst.id, wachten: true},
    stappen: [keuze(rnd, 'Kies', a.io, [a.io === 'ingang' ? 'uitgang' : 'ingang'], {hint: 'Geeft het een signaal aan de PLC (meten, voelen, drukken)? Dan is het een ingang. Doet het iets (bewegen, licht, geluid)? Dan is het een uitgang.'})],
    uitleg: a.io === 'ingang' ? `Een ${a.n} geeft informatie aan de PLC: een ingang (I).` : `Een ${a.n} wordt door de PLC aangestuurd: een uitgang (Q).`, kort: `${a.n} → ${a.io}`};
}
function vraagContact(rnd) {
  const nc = rnd() < 0.5, x = rnd() < 0.5 ? 1 : 0, g = nc ? !x : !!x, soort = nc ? 'verbreekcontact' : 'maakcontact';
  const zin = rnd() < 0.5 ? null : kies(rnd, [
    {t: 'De stopknop is niet ingedrukt. Hij is aangesloten als verbreekcontact (NC).', x: 1},
    {t: 'De stopknop is ingedrukt. Hij is aangesloten als verbreekcontact (NC).', x: 0}]);
  const sig = zin ? zin.x : x;
  const gg = zin ? (nc ? !sig : !!sig) : g;
  return {niveau: 2, tag: soort, vraag: `${zin ? zin.t + ` Op ingang I0.1 staat dus ${sig}. ` : `Op ingang I0.1 staat een ${sig}. `}In het programma staat een ${soort} van I0.1: ${nc ? '|/|' : '| |'}.`,
    groot: 'Geleidt dit contact in het programma?', beeld: {inst: 'band', ladder: true},
    stappen: [
      ...(zin ? [keuze(rnd, 'Welk signaal geeft een niet-ingedrukt verbreekcontact?', '1', ['0'], {tussen: true, hint: 'Een verbreekcontact is in rust gesloten: er loopt stroom naar de ingang.'})] : []),
      keuze(rnd, 'Geleidt het contact?', gg ? 'ja, het is dicht' : 'nee, het is open', [gg ? 'nee, het is open' : 'ja, het is dicht'],
        {hint: 'Maakcontact | |: dicht bij 1. Verbreekcontact |/| in het programma: dicht bij 0.'})],
    uitleg: `${nc ? 'Een verbreekcontact |/| in het programma is dicht als de ingang 0 is' : 'Een maakcontact | | is dicht als de ingang 1 is'}. De ingang is ${sig}, dus het contact is ${gg ? 'dicht' : 'open'}.`, kort: `${soort} bij ${sig}: ${gg ? 'dicht' : 'open'}`};
}
function vraagLogica(rnd) {
  const soort = kies(rnd, ['EN', 'OF', 'EN-NIET', 'OF-NIET']), a = rnd() < 0.5 ? 1 : 0, b = rnd() < 0.5 ? 1 : 0;
  const nb = soort.endsWith('NIET'), bb = nb ? !b : !!b, uit = soort.startsWith('EN') ? (!!a && bb) : (!!a || bb);
  const vorm = soort.startsWith('EN') ? 'in serie' : 'parallel';
  return {niveau: 3, tag: soort.startsWith('EN') ? 'serie (EN)' : 'parallel (OF)', vraag: `Een maakcontact van I0.0 en ${nb ? 'een verbreekcontact' : 'een maakcontact'} van I0.1 staan ${vorm} voor spoel Q0.0. I0.0 = ${a} en I0.1 = ${b}.`,
    groot: 'Is Q0.0 aan of uit?', beeld: {inst: 'band', ladder: true},
    stappen: [
      keuze(rnd, `Contacten ${vorm}: welke logica is dat?`, soort.startsWith('EN') ? 'EN: alle contacten moeten dicht zijn' : 'OF: één dicht contact is genoeg', [soort.startsWith('EN') ? 'OF: één dicht contact is genoeg' : 'EN: alle contacten moeten dicht zijn'], {tussen: true, hint: 'Stroom moet door alle contacten na elkaar (serie), of kan door één van de takken (parallel).'}),
      keuze(rnd, 'Q0.0 is…', uit ? 'aan (1)' : 'uit (0)', [uit ? 'uit (0)' : 'aan (1)'], {hint: nb ? 'Het verbreekcontact is dicht als I0.1 = 0.' : 'Kijk welke contacten dicht zijn.'})],
    uitleg: `Contact I0.0 is ${a ? 'dicht' : 'open'}, contact I0.1 is ${bb ? 'dicht' : 'open'}. ${vorm === 'in serie' ? 'In serie: beide moeten dicht zijn' : 'Parallel: één is genoeg'}. Q0.0 is ${uit ? 'aan' : 'uit'}.`, kort: `Q0.0 = ${uit ? 1 : 0}`};
}
/** Zelfhouding: een rij acties op de band; wat doet de motor? Antwoord uit de echte simulatie. */
const ACTIES = {
  start: {t: 'Je drukt kort op start', doe: [s => { s.knop.start = 1; }, s => { s.knop.start = 0; }]},
  stop: {t: 'je drukt kort op stop', doe: [s => { s.knop.stop = 1; }, s => { s.knop.stop = 0; }]},
  pakket: {t: 'een pakket komt bij de fotocel', doe: [s => { s.pakketten = [BAND.foto[0] + 0.02]; }, () => {}]},
  weg: {t: 'je haalt het pakket weg', doe: [s => { s.pakketten = []; }, () => {}]},
};
function vraagZelfhouding(rnd) {
  const reeks = kies(rnd, [['start'], ['start', 'stop'], ['start', 'pakket'], ['start', 'pakket', 'weg'], ['stop', 'start'], ['start', 'stop', 'start'], ['start', 'pakket', 'weg', 'start']]);
  const inst = installatie('band'), s = nieuweToestand('band'); s.pakketten = []; const mem = nieuwGeheugen(inst), st = [];
  reeks.forEach((k, i) => { st.push({t: i * 1 + 0.1, doe: ACTIES[k].doe[0]}, {t: i * 1 + 0.4, doe: ACTIES[k].doe[1]}); });
  const {mem: m} = simuleer(inst, s, mem, st, reeks.length * 1 + 0.2);
  const aan = !!m['Q0.0'], tekst = reeks.map(k => ACTIES[k].t).join(', daarna ');
  return {niveau: 4, tag: 'zelfhouding', vraag: `Transportband, nog geen pakket op de band. ${tekst[0].toUpperCase() + tekst.slice(1)}. Je laat alle knoppen weer los.`, groot: 'Draait de motor nu?',
    beeld: {inst: 'band', ladder: true},
    stappen: [keuze(rnd, 'De motor…', aan ? 'draait' : 'staat stil', [aan ? 'staat stil' : 'draait'], {hint: 'Na start houdt contact Q0.0 de motor aan (zelfhouding). Stop of de fotocel verbreekt de zelfhouding. Daarna is een nieuwe start nodig.'})],
    uitleg: `${aan ? 'De motor draait: de zelfhouding (contact Q0.0 parallel aan start) houdt hem aan.' : 'De motor staat stil: de zelfhouding is verbroken (of nooit gestart). Pas een nieuwe druk op start zet hem weer aan.'}`, kort: `${reeks.join(' → ')}: ${aan ? 'draait' : 'stil'}`};
}
function vraagTimer(rnd) {
  const soort = kies(rnd, ['aan', 'aan', 'onderbroken', 'pers']);
  if (soort === 'pers') {
    const d = kies(rnd, [0.2, 0.3, 0.4, 0.8, 1, 2]), ok = d < 0.5;
    const inst = installatie('pers'), s = nieuweToestand('pers'), mem = nieuwGeheugen(inst);
    simuleer(inst, s, mem, [{t: 0.1, doe: x => { x.knop.links = 1; }}, {t: 0.1 + d, doe: x => { x.knop.rechts = 1; }}], 0.1 + d + 0.3);
    const gaat = !!mem['Q0.0'];
    return {niveau: 5, tag: 'tweehandsbediening', vraag: `Pers met tweehandsbediening: T1 is een TON van 0,5 s. Je drukt de linkerknop in en houdt hem vast. ${komma(d)} s later druk je ook de rechterknop in.`, groot: 'Gaat de pers omlaag?',
      beeld: {inst: 'pers', ladder: true},
      stappen: [keuze(rnd, 'Is T1 al af als je rechts indrukt?', d >= 0.5 ? 'ja' : 'nee', [d >= 0.5 ? 'nee' : 'ja'], {tussen: true, hint: 'T1 begint te tellen bij de eerste knop.'}),
        keuze(rnd, 'Gaat de pers omlaag?', gaat ? 'ja' : 'nee', [gaat ? 'nee' : 'ja'], {hint: 'In het programma staat een verbreekcontact van T1: de pers mag alleen starten als T1 nog niet af is.'})],
      uitleg: ok ? 'Binnen 0,5 s: T1 is nog niet af, dus de pers gaat omlaag.' : 'Meer dan 0,5 s: T1 is al af. Het verbreekcontact van T1 is open: de pers start niet. Zo kun je niet met één hand werken.', kort: `${komma(d)} s: ${gaat ? 'pers omlaag' : 'geen start'}`};
  }
  const pt = kies(rnd, [2, 3, 5, 10]);
  if (soort === 'aan') {
    const t = kies(rnd, [pt - 1, pt + 1, pt * 2, 1]), q = t >= pt;
    return {niveau: 5, tag: 'TON', vraag: `Een timer TON heeft een tijd van ${pt} s. De ingang van de timer wordt 1 en blijft 1.`, groot: `Is de uitgang van de timer na ${t} s aan?`, beeld: {inst: 'pers', ladder: true},
      stappen: [keuze(rnd, 'Wat doet een TON?', 'de uitgang gaat pas aan als de ingang de ingestelde tijd aan is', ['de uitgang gaat meteen aan en na de tijd weer uit', 'de uitgang knippert met de ingestelde tijd'], {tussen: true, hint: 'TON = inschakelvertraging.'}),
        keuze(rnd, `Na ${t} s is de uitgang…`, q ? 'aan' : 'nog uit', [q ? 'nog uit' : 'aan'], {hint: `Vergelijk ${t} s met ${pt} s.`})],
      uitleg: `TON = inschakelvertraging. Na ${t} s is de verstreken tijd ${q ? 'minstens' : 'minder dan'} ${pt} s: de uitgang is ${q ? 'aan' : 'nog uit'}.`, kort: `TON ${pt} s na ${t} s: ${q ? 'aan' : 'uit'}`};
  }
  const a = kies(rnd, [1, 2]), b = kies(rnd, [1, 2, 3]);
  const q = b >= pt;
  return {niveau: 5, tag: 'TON onderbroken', vraag: `Een TON van ${pt} s. De ingang is ${a} s lang 1, dan even 0, en daarna weer 1.`, groot: `Hoeveel seconden na het opnieuw aanzetten gaat de uitgang aan?`, beeld: {inst: 'pers', ladder: true},
    stappen: [keuze(rnd, 'Wat gebeurt er met de tijd als de ingang even 0 wordt?', 'de timer begint weer bij 0', ['de timer telt verder waar hij was', 'de timer stopt voorgoed'], {tussen: true, hint: 'Een TON onthoudt niets als de ingang 0 wordt.'}),
      getal('Tijd tot de uitgang aan gaat', pt, {eenheid: 's', hint: 'De timer telt weer helemaal opnieuw.'})],
    uitleg: `Bij een TON wordt de tijd 0 als de ingang 0 wordt. Na het opnieuw aanzetten duurt het weer ${pt} s.`, kort: `weer ${pt} s`};
}
/** Lees het programma: ingangen gegeven, welke uitgangen zijn aan? Antwoord uit één scan. */
function vraagLezen(rnd) {
  const inst = kies(rnd, INSTALLATIES.filter(x => x.id !== 'pers')), mem = nieuwGeheugen(inst);
  const I = {}; inst.ingangen.forEach(a => { I[a.adres] = rnd() < 0.5 ? 1 : 0; });
  const vorige = rnd() < 0.5;            // stond de motor/pomp al aan?
  mem['Q0.0'] = vorige; scan(inst, mem, I, 0.02);
  const q = !!mem['Q0.0'], ui = inst.uitgangen[0];
  return {niveau: 6, tag: inst.kort, vraag: `${inst.naam}. De ingangen zijn: ${inst.ingangen.map(a => `${a.adres} (${a.naam}) = ${I[a.adres]}`).join(', ')}. Vóór deze scan was ${ui.adres} ${vorige ? 'aan' : 'uit'}.`,
    groot: `Is ${ui.adres} (${ui.naam}) na de scan aan?`, beeld: {inst: inst.id, ladder: true, io: I, vorige},
    stappen: [keuze(rnd, `${ui.adres} is…`, q ? 'aan' : 'uit', [q ? 'uit' : 'aan'], {hint: inst.sporten[0].uitleg})],
    uitleg: `${inst.sporten[0].uitleg} Met deze ingangen is ${ui.adres} ${q ? 'aan' : 'uit'}.`, kort: `${ui.adres} = ${q ? 1 : 0}`};
}
function vraagStoring(rnd) {
  const s = kies(rnd, STORINGEN.filter(x => x.id !== 'geen')), anderen = STORINGEN.filter(x => x.id !== 'geen' && x.id !== s.id);
  const fout = schud(rnd, anderen.filter(x => x.inst[0] === s.inst[0])).concat(schud(rnd, anderen.filter(x => x.inst[0] !== s.inst[0]))).slice(0, 2).map(x => x.naam);
  const binnen = !!s.uitgangUit;
  return {niveau: 7, tag: installatie(s.inst[0]).kort, vraag: `${installatie(s.inst[0]).naam}. ${s.merk}`, groot: 'Wat is de oorzaak?', beeld: {inst: s.inst[0], storing: s.id, voorAntwoord: true},
    stappen: [keuze(rnd, 'Zit de fout vóór de PLC (ingang), na de PLC (uitgang) of in het programma?', binnen ? 'na de PLC: de uitgang is aan, maar er gebeurt niets' : 'vóór de PLC: de ingang klopt niet met de werkelijkheid', [binnen ? 'vóór de PLC: de ingang klopt niet met de werkelijkheid' : 'na de PLC: de uitgang is aan, maar er gebeurt niets', 'in het programma: dat werkte eerst wel goed'], {tussen: true, hint: 'Vergelijk de LED van elke ingang met wat er echt gebeurt. Vergelijk de LED van de uitgang met wat de machine doet.'}),
      keuze(rnd, 'Wat is de oorzaak?', s.naam, fout, {hint: 'Welke LED doet iets wat niet klopt?'})],
    uitleg: `${s.uitleg} Wat doe je? ${s.doe}`, kort: s.naam};
}
const MAKERS = {1: vraagIO, 2: vraagContact, 3: vraagLogica, 4: vraagZelfhouding, 5: vraagTimer, 6: vraagLezen, 7: vraagStoring};
export function maakVraag(niveau, rnd = Math.random) { const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau; return MAKERS[n](rnd); }
export function getalGoed(stap, waarde) {
  if (!Number.isFinite(waarde)) return false;
  const a = Math.abs(stap.antwoord), tol = stap.tol ?? 0.01;
  const marge = tol === 0 ? 0.001 : a < 1 ? a * Math.max(tol, 0.01) : Math.max(a * tol, 0.05);
  return Math.abs(waarde - stap.antwoord) <= marge;
}
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/s$/, '');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
void tussen;
