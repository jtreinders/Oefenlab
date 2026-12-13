import { RTTI, OBIT, MOEILIJK, MAX_VRAGEN, leegWerkblad, nieuwId, familieSleutel, leesVraag, leesWerkblad, uitBank, matrijs, vulMatrijs, controleer } from './model.js';

const $ = id => document.getElementById(id);
const sleutel = 'toetslab-matrijs-v1';
const filter = $('filters');
const form = $('vraagform');
const doel = $('doelform');
const typen = { mc: 'Meerkeuze', open: 'Open' };
const herkomst = { bank: 'Banklabel', suggestie: 'Suggestie · te beoordelen', docent: 'Beoordeeld door docent', leeg: 'Nog te classificeren' };
const aantalPerPagina = 12;
let werk = leegWerkblad();
let pagina = 0;
let bewerkt = null;
let importWerk;
let lokaleBanken = new Map();
try {
  const bron = localStorage.getItem(sleutel);
  if (bron) werk = leesWerkblad(JSON.parse(bron));
} catch { meld('Het eerdere werkblad kon niet worden geopend.'); }

function maak(tag, tekst = '') {
  const e = document.createElement(tag);
  e.textContent = tekst;
  return e;
}
function knop(tekst, actie, label = tekst) {
  const b = maak('button', tekst);
  b.className = 'ol-btn-ghost';
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.onclick = actie;
  return b;
}
function meld(bericht) { $('status').textContent = bericht; }
function bewaar(bericht) {
  try { localStorage.setItem(sleutel, JSON.stringify(werk)); }
  catch { if (bericht) bericht += ' Download je werkblad om het te bewaren.'; }
  if (bericht) meld(bericht);
}
function zetOpties(select, waarden, standaard = '') {
  const oud = select.value;
  select.replaceChildren();
  if (standaard) select.add(new Option(standaard, ''));
  waarden.forEach(([code, naam]) => select.add(new Option(naam, code)));
  if ([...select.options].some(o => o.value === oud)) select.value = oud;
}
for (const [veld, woorden] of [['moeilijkheid', MOEILIJK], ['type', typen], ['rtti', RTTI], ['obit', OBIT]]) {
  zetOpties(filter.elements[veld], Object.entries(woorden), 'Alle');
}
for (const [veld, woorden] of [['moeilijkheid', MOEILIJK], ['rtti', RTTI], ['obit', OBIT]]) {
  zetOpties(form.elements[veld], Object.entries(woorden), veld === 'moeilijkheid' ? '' : 'Geen label');
}
zetOpties(doel.elements.moeilijkheid, Object.entries(MOEILIJK));

function vulKeuzes() {
  $('titel').value = werk.titel;
  $('obit').checked = werk.obit;
  $('filterobit').hidden = !werk.obit;
  $('editobit').hidden = !werk.obit;
  const opties = [
    ['leerdoel', [...new Set(werk.vragen.map(v => v.leerdoel))].sort((a, b) => a.localeCompare(b, 'nl'))],
    ['niveau', [...new Set(werk.vragen.flatMap(v => v.niveaus))].sort()],
    ['jaar', [...new Set(werk.vragen.flatMap(v => v.jaren))].sort((a, b) => a - b)]
  ];
  opties.forEach(([veld, waarden]) => zetOpties(filter.elements[veld], waarden.map(v => [v, v]), 'Alle'));
  $('leerdoelen').replaceChildren(...opties[0][1].map(ld => new Option(ld)));
}
function gefilterd() {
  const f = Object.fromEntries(new FormData(filter));
  const zoekterm = f.zoek.trim().toLocaleLowerCase('nl');
  return werk.vragen.filter(v =>
    (!f.leerdoel || v.leerdoel === f.leerdoel) &&
    (!f.moeilijkheid || v.moeilijkheid === Number(f.moeilijkheid)) &&
    (!f.rtti || v.rtti === f.rtti) &&
    (!werk.obit || !f.obit || v.obit === f.obit) &&
    (!f.type || v.type === f.type) &&
    (!f.niveau || !v.niveaus.length || v.niveaus.includes(f.niveau)) &&
    (!f.jaar || !v.jaren.length || v.jaren.includes(Number(f.jaar))) &&
    (!zoekterm || [v.vraag, v.context, v.bron, v.leerdoel].some(t => t.toLocaleLowerCase('nl').includes(zoekterm))));
}
function selectie() {
  const perId = new Map(werk.vragen.map(v => [v.id, v]));
  return werk.gekozen.map(id => perId.get(id));
}
function kies(v, aan) {
  if (aan && selectie().some(x => familieSleutel(x) === familieSleutel(v))) {
    meld('Er is al een variant uit deze vraagfamilie gekozen.');
    return false;
  }
  werk.gekozen = aan ? [...werk.gekozen, v.id] : werk.gekozen.filter(id => id !== v.id);
  bewaar(aan ? 'Vraag toegevoegd aan de toets.' : 'Vraag verwijderd uit de toets.');
  tekenToets(gefilterd());
  return true;
}
function tekenBank(pool) {
  const lijst = $('vragen');
  const pag = Math.max(1, Math.ceil(pool.length / aantalPerPagina));
  pagina = Math.min(pagina, pag - 1);
  lijst.replaceChildren();
  $('gevonden').textContent = pool.length + ' van ' + werk.vragen.length + ' vragen';
  const aan = new Set(werk.gekozen);
  for (const v of pool.slice(pagina * aantalPerPagina, (pagina + 1) * aantalPerPagina)) {
    const kaart = maak('article');
    kaart.className = 'vragenkaart';
    const details = maak('details');
    details.append(maak('summary', v.vraag));
    const kenmerken = [v.leerdoel, MOEILIJK[v.moeilijkheid], v.rtti || 'RTTI leeg', herkomst[v.rttiBron], v.punten + ' p'];
    if (werk.obit && v.obit) kenmerken.push(OBIT[v.obit]);
    if (v.context) details.append(maak('p', v.context));
    details.append(maak('p', kenmerken.join(' · ')));
    if (v.type === 'mc') {
      const o = maak('ol');
      v.opties.forEach((t, i) => o.append(maak('li', t + (i === v.juist ? ' ✓' : ''))));
      details.append(o);
    } else {
      details.append(maak('p', 'Model: ' + v.model));
    }
    details.append(maak('p', 'Bron: ' + v.bron));
    const rij = maak('div');
    rij.className = 'ol-row';
    const label = maak('label');
    label.className = 'ol-check';
    const c = maak('input');
    c.type = 'checkbox';
    c.checked = aan.has(v.id);
    c.setAttribute('aria-label', 'Selecteer: ' + v.vraag);
    c.onchange = () => { if (!kies(v, c.checked)) c.checked = false; };
    label.append(c, document.createTextNode('Selecteer'));
    rij.append(label, knop('Bewerk', () => openBewerker(v), 'Bewerk: ' + v.vraag));
    kaart.append(details, rij);
    lijst.append(kaart);
  }
  if (!pool.length) lijst.append(maak('p', werk.vragen.length ? 'Geen vragen passen bij deze filters.' : 'Voeg een vragenbank of een eigen vraag toe.'));
  $('paginas').hidden = pag === 1;
  $('paginas-telling').textContent = 'Pagina ' + (pagina + 1) + ' van ' + pag;
  $('vorige').disabled = pagina === 0;
  $('volgende').disabled = pagina + 1 >= pag;
}
function tekenToets(pool) {
  $('matrix').replaceChildren();
  for (const cel of matrijs(werk, pool)) {
    const rij = maak('tr');
    const kop = maak('th', cel.leerdoel);
    kop.scope = 'row';
    rij.append(kop, ...[MOEILIJK[cel.moeilijkheid], cel.doel || '–', cel.families.size, cel.gekozen, cel.punten]
      .map(t => maak('td', String(t))));
    $('matrix').append(rij);
  }
  const gekozen = selectie();
  const controle = controleer(werk, pool);
  $('punten').textContent = controle.aantal + ' vragen · ' + controle.punten + ' punten';
  for (const id of ['toets', 'correctie']) $(id).disabled = !controle.aantal;
  $('vullen').disabled = !werk.doelen.length;
  $('selectie').replaceChildren(...gekozen.map((v, i) => {
    const li = maak('li', v.vraag + ' (' + v.punten + ' p)');
    const rij = maak('div');
    rij.className = 'ol-row';
    const wissel = n => {
      [werk.gekozen[i], werk.gekozen[n]] = [werk.gekozen[n], werk.gekozen[i]];
      bewaar('Volgorde bijgewerkt.');
      tekenToets(pool);
      $('selectie').children[n].querySelector('button').focus();
    };
    const omhoog = knop('Omhoog', () => wissel(i - 1), 'Verplaats vraag ' + (i + 1) + ' omhoog');
    const omlaag = knop('Omlaag', () => wissel(i + 1), 'Verplaats vraag ' + (i + 1) + ' omlaag');
    omhoog.disabled = i === 0;
    omlaag.disabled = i === gekozen.length - 1;
    rij.append(omhoog, omlaag, knop('Verwijder', () => { kies(v, false); tekenBank(pool); $('toetskop').tabIndex = -1; $('toetskop').focus(); }));
    li.append(rij);
    return li;
  }));
  function beschrijf(titel, waarden, labels) {
    return maak('p', titel + ' · ' + Object.entries(waarden).map(([code, r]) =>
      (labels[code] || code) + ': ' + r.aantal + ' (' + r.punten + ' p)').join(' · '));
  }
  const blok = $('controle');
  blok.replaceChildren();
  if (!gekozen.length) return;
  blok.append(beschrijf('RTTI', controle.rtti, {}), beschrijf('Moeilijkheid', controle.moeilijk, MOEILIJK));
  if (werk.obit) {
    blok.append(controle.obitDekking === 4 ? beschrijf('OBIT', controle.obit, OBIT) :
      maak('p', 'OBIT: ' + controle.obitDekking + ' van de 4 categorieën komen voor in je selectie. De verdeling verschijnt als alle vier voorkomen.'));
  }
  if (controle.onbeoordeeld) blok.append(maak('p', controle.onbeoordeeld + ' vraag of vragen met ontbrekend of nog te beoordelen RTTI-label.'));
  if (controle.verschillen.length) blok.append(maak('p', controle.verschillen.length + ' matrijscel(len) wijken af van het gewenste aantal.'));
}
function teken() { const pool = gefilterd(); tekenBank(pool); tekenToets(pool); }
function wijzigType() {
  const open = form.elements.type.value === 'open';
  $('mcvelden').hidden = open;
  $('openvelden').hidden = !open;
}
function openBewerker(v) {
  bewerkt = v;
  form.reset();
  for (const naam of ['leerdoel', 'context', 'vraag', 'type', 'rtti', 'obit', 'moeilijkheid', 'punten']) {
    if (v) form.elements[naam].value = v[naam];
  }
  form.elements.bron.value = v?.bron || 'Eigen materiaal';
  form.elements.opties.value = v?.opties?.join('\n') || '';
  form.elements.juist.value = v?.juist != null ? v.juist + 1 : 1;
  form.elements.model.value = v?.model || '';
  form.elements.criteria.value = v?.criteria?.map(([c, p]) => p + ': ' + c).join('\n') || '';
  form.elements.gecontroleerd.checked = v?.rttiBron === 'docent';
  $('vraagfout').textContent = '';
  $('bewerk-kop').textContent = v ? 'Vraag bewerken' : 'Nieuwe vraag';
  $('bewerker').hidden = false;
  wijzigType();
  $('bewerk-kop').focus();
}
function sluitBewerker() {
  bewerkt = null;
  $('bewerker').hidden = true;
  $('nieuw').focus();
}
function regels(waarde) { return waarde.split(/\r?\n/).map(x => x.trim()).filter(Boolean); }

form.onsubmit = e => {
  e.preventDefault();
  const velden = Object.fromEntries(new FormData(form));
  const id = bewerkt?.id || 'eigen/' + nieuwId();
  if (!bewerkt && werk.vragen.length >= MAX_VRAGEN) {
    $('vraagfout').textContent = 'Dit werkblad bevat het maximale aantal vragen.';
    return;
  }
  try {
    const onderdelen = regels(velden.criteria).map(r => {
      const match = /^(\d+):\s*(.+)$/.exec(r);
      return match ? [match[2], Number(match[1])] : null;
    });
    const labelGewijzigd = bewerkt?.rtti !== velden.rtti;
    if (velden.type === 'open' && onderdelen.some(o => o === null)) throw new Error('Gebruik per criterium het aantal punten, een dubbele punt en de omschrijving.');
    const v = leesVraag({
      ...velden, id, familie: bewerkt?.familie || id,
      punten: Number(velden.punten), moeilijkheid: Number(velden.moeilijkheid),
      rttiBron: !velden.rtti ? 'leeg' : velden.gecontroleerd || labelGewijzigd ? 'docent' :
        bewerkt?.rttiBron === 'docent' ? 'suggestie' : bewerkt?.rttiBron || 'docent',
      opties: regels(velden.opties), juist: Number(velden.juist) - 1, criteria: onderdelen,
      niveaus: bewerkt?.niveaus || [], jaren: bewerkt?.jaren || [], obit: werk.obit ? velden.obit : bewerkt?.obit || ''
    });
    werk.vragen = bewerkt ? werk.vragen.map(x => x.id === v.id ? v : x) : [...werk.vragen, v];
    sluitBewerker();
    vulKeuzes();
    teken();
    bewaar('Vraag bewaard.');
  } catch (fout) { $('vraagfout').textContent = fout.message; }
};
form.elements.type.onchange = wijzigType;
$('annuleer').onclick = sluitBewerker;
$('nieuw').onclick = () => openBewerker(null);
filter.oninput = () => { pagina = 0; teken(); };
filter.onreset = () => requestAnimationFrame(() => { pagina = 0; teken(); });
filter.onsubmit = e => e.preventDefault();
$('vorige').onclick = () => { pagina--; tekenBank(gefilterd()); };
$('volgende').onclick = () => { pagina++; tekenBank(gefilterd()); };
$('titel').onchange = () => {
  werk.titel = $('titel').value.trim() || 'Mijn toets';
  $('titel').value = werk.titel;
  bewaar();
};
$('obit').onchange = () => { werk.obit = $('obit').checked; vulKeuzes(); teken(); bewaar(); };

doel.onsubmit = e => {
  e.preventDefault();
  const leerdoel = doel.elements.leerdoel.value.trim();
  const moeilijkheid = Number(doel.elements.moeilijkheid.value);
  const aantal = doel.elements.aantal.valueAsNumber;
  if (!leerdoel) return meld('Vul eerst een leerdoel in.');
  const nieuw = werk.doelen.filter(d => d.leerdoel !== leerdoel || d.moeilijkheid !== moeilijkheid);
  if (aantal) nieuw.push({ leerdoel, moeilijkheid, aantal });
  if (nieuw.length > 300) return meld('Dit werkblad kan maximaal 300 ingestelde matrijscellen bevatten.');
  werk.doelen = nieuw;
  tekenToets(gefilterd());
  bewaar('Matrijs bijgewerkt.');
};
$('vullen').onclick = () => {
  const { ids, gemist } = vulMatrijs(werk, gefilterd());
  werk.gekozen.push(...ids);
  teken();
  bewaar(ids.length + ' vragen toegevoegd. ' + (gemist ? gemist + ' gewenste plaatsen konden met deze filters niet worden gevuld.' : 'De gevraagde aantallen zijn aangevuld.'));
};

function gewoon(html) {
  if (html == null) return '';
  const temp = maak('template');
  temp.innerHTML = String(html).replace(/<br\s*\/?>|<\/p>|<\/li>/gi, '\n')
    .replace(/<\/(td|th)>/gi, ' · ').replace(/<\/tr>/gi, '\n');
  temp.content.querySelectorAll('style,script').forEach(e => e.remove());
  return temp.content.textContent.trim();
}
function neemOver(bank) {
  if (!bank) return meld('Kies eerst een geladen vragenbank.');
  const { vragen, overgeslagen } = uitBank(bank, gewoon);
  const bestaande = new Set(werk.vragen.map(v => v.id));
  const nieuw = vragen.filter(v => !bestaande.has(v.id));
  if (werk.vragen.length + nieuw.length > MAX_VRAGEN) return meld('Deze bank past niet meer in het werkblad.');
  werk.vragen.push(...nieuw);
  vulKeuzes();
  teken();
  const alAanwezig = vragen.length - nieuw.length;
  bewaar(nieuw.length + ' toegevoegd · ' + alAanwezig + ' al aanwezig · ' + overgeslagen + ' niet geschikt voor dit werkblad.');
}
$('pilot').onclick = () => {
  const bank = lokaleBanken.get('leerstrategieen');
  if (bank) return neemOver(bank);
  $('pilot').disabled = true;
  const script = maak('script');
  window.TOETSLAB = { add: b => lokaleBanken.set(b.id, b) };
  script.src = '../banken/leerstrategieen.vragen.js';
  script.onload = () => { $('pilot').disabled = false; neemOver(lokaleBanken.get('leerstrategieen')); script.remove(); };
  script.onerror = () => { $('pilot').disabled = false; meld('De leerstrategieën-bank kon niet worden geladen.'); script.remove(); };
  document.head.append(script);
};
$('banken').onclick = () => {
  if (!$('bankkeuze').hidden) { $('bronbank').focus(); return; }
  $('banken').disabled = true;
  meld('Oefenlab-banken laden…');
  const frame = maak('iframe');
  frame.hidden = true;
  frame.title = 'Vragenbanken laden';
  frame.src = '../toetslab.html';
  frame.onload = () => {
    try {
      const banken = frame.contentWindow.TOETSLAB?.banken;
      if (!banken?.length) throw new Error();
      lokaleBanken = new Map(banken.map(b => [b.id, b]));
      zetOpties($('bronbank'), banken.filter(b => b.vragen.some(q => !q.genereer && !q.fig && ['mc', 'open'].includes(q.type)))
        .sort((a, b) => a.titel.localeCompare(b.titel, 'nl')).map(b => [b.id, b.titel]), 'Kies een bank');
      $('bankkeuze').hidden = false;
      $('bronbank').focus();
      meld('Kies welke bestaande bank je wilt overnemen.');
    } catch { meld('De banken konden niet worden geladen.'); }
    frame.remove();
    $('banken').disabled = false;
  };
  document.body.append(frame);
};
$('overneem').onclick = () => neemOver(lokaleBanken.get($('bronbank').value));

function download(bestand, code, mime) {
  const url = URL.createObjectURL(new Blob([code], { type: mime + ';charset=utf-8' }));
  const a = maak('a');
  a.href = url;
  a.download = bestand;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('json').onclick = () => download('toetswerkblad.json', JSON.stringify(werk, null, 2), 'application/json');
$('import').onchange = async () => {
  const bestand = $('import').files[0];
  importWerk = null;
  $('importkeuze').hidden = true;
  if (!bestand) return;
  try {
    if (bestand.size > 20000000) throw new Error('Dit bestand is groter dan 20 MB.');
    const kandidaat = leesWerkblad(JSON.parse(await bestand.text()));
    if ($('import').files[0] !== bestand) return;
    importWerk = kandidaat;
    $('importinfo').textContent = kandidaat.titel + ' · ' + kandidaat.vragen.length + ' vragen · ' + kandidaat.gekozen.length + ' geselecteerd';
    $('importkeuze').hidden = false;
  } catch (fout) { if ($('import').files[0] === bestand) meld('Import afgebroken. ' + fout.message); }
};
function sluitImport() {
  importWerk = null;
  $('import').value = '';
  $('importkeuze').hidden = true;
  $('import').focus();
}
$('behoud').onclick = sluitImport;
$('vervang').onclick = () => {
  if (!importWerk) return;
  if (bewerkteVraagOpen()) sluitBewerker();
  werk = importWerk;
  sluitImport();
  filter.reset();
  vulKeuzes();
  teken();
  bewaar('Werkblad geïmporteerd.');
};
function bewerkteVraagOpen() { return !$('bewerker').hidden; }
function csvCel(v) {
  const s = String(v);
  return '"' + (/^[\s]*[=+\-@]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"';
}
$('csv').onclick = () => {
  const kop = ['Leerdoel', 'Moeilijkheid', 'Gewenst', 'Beschikbare families (gefilterd)', 'Gekozen', 'Punten'];
  const rijen = matrijs(werk, gefilterd()).map(r => [r.leerdoel, MOEILIJK[r.moeilijkheid], r.doel, r.families.size, r.gekozen, r.punten]);
  download('toetsmatrijs.csv', '\uFEFF' + [kop, ...rijen].map(r => r.map(csvCel).join(';')).join('\r\n'), 'text/csv');
};
function exporteer(model) {
  const vragen = selectie();
  if (!vragen.length) return;
  const doc = document.implementation.createHTMLDocument(werk.titel + (model ? ' · Correctiemodel' : ''));
  doc.documentElement.lang = 'nl';
  const meta = doc.createElement('meta');
  meta.setAttribute('charset', 'utf-8');
  doc.head.prepend(meta);
  const style = maak('style', 'body{font:16px/1.5 system-ui,sans-serif;max-width:70ch;margin:2rem auto;padding:0 1rem}li{margin-bottom:.55rem}section{break-inside:avoid-page}p{white-space:pre-wrap}textarea{width:100%;height:4rem}small{color:#34445b}');
  doc.head.append(style);
  doc.body.append(maak('h1', doc.title), maak('p', vragen.length + ' vragen · ' + vragen.reduce((s, v) => s + v.punten, 0) + ' punten'));
  let context = '';
  vragen.forEach((v, i) => {
    const vak = maak('section');
    if (v.context && v.context !== context) vak.append(maak('p', v.context));
    context = v.context;
    vak.append(maak('h2', 'Vraag ' + (i + 1) + ' · ' + v.punten + ' p'), maak('p', v.vraag));
    if (v.type === 'mc') {
      const lijst = maak('ol');
      lijst.type = 'A';
      v.opties.forEach(t => lijst.append(maak('li', t)));
      vak.append(lijst);
      if (model) vak.append(maak('p', 'Goede keuze: ' + String.fromCharCode(65 + v.juist) + '. ' + v.opties[v.juist]));
    } else if (model) {
      vak.append(maak('p', v.model));
      const lijst = maak('ul');
      v.criteria.forEach(([c, p]) => lijst.append(maak('li', p + ' p · ' + c)));
      vak.append(lijst);
    } else {
      const invoer = maak('textarea');
      invoer.setAttribute('aria-label', 'Jouw antwoord op vraag ' + (i + 1));
      vak.append(invoer);
    }
    if (model) vak.append(maak('small', [v.leerdoel, v.rtti || 'RTTI leeg', v.bron].join(' · ')));
    doc.body.append(vak);
  });
  download(model ? 'correctiemodel.html' : 'toets.html', '<!doctype html>' + doc.documentElement.outerHTML, 'text/html');
}
$('toets').onclick = () => exporteer(false);
$('correctie').onclick = () => exporteer(true);
vulKeuzes();
teken();
