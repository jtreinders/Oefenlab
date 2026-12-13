import { dag, datum, vandaag, legePlanning, leesPlanning, verdeel, werkvorm, MAX_DAGEN, MAX_DOELEN } from './model.js';

const $ = id => document.getElementById(id);
const labs = new Map(window.LEREN_LABS.map(l => [l.id, l.titel]));
const sleutel = 'oefenlab-studieplanner-v1';
const doelForm = $('doelform');
const tijdForm = $('tijdform');
const labKeuze = doelForm.elements.lab;
const voorselectie = new URLSearchParams(location.search).get('lab');
const datumFormat = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'full', timeZone: 'UTC' });
const mooi = iso => datumFormat.format(dag(iso) * 86400000);
let planning = legePlanning();
let bewerkId = '';
let invoer;
try {
  const opgeslagen = localStorage.getItem(sleutel);
  if (opgeslagen) planning = leesPlanning(JSON.parse(opgeslagen), labs);
} catch { meld('Een eerdere planning kon niet worden geladen.'); }
for (const [id, titel] of [...labs].sort((a, b) => a[1].localeCompare(b[1], 'nl'))) labKeuze.add(new Option(titel, id));
const week = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag'];
const dagVelden = week.map(naam => {
  const label = element('label', naam);
  const invoer = element('input');
  Object.assign(invoer, { className: 'ol-input', type: 'number', min: 0, max: 240, required: true });
  label.append(invoer);
  $('tijd').append(label);
  return invoer;
});
function element(tag, tekst = '') {
  const e = document.createElement(tag);
  e.textContent = tekst;
  return e;
}
function knop(tekst, actie) {
  const e = element('button', tekst);
  e.className = 'ol-btn-ghost';
  e.type = 'button';
  e.onclick = actie;
  return e;
}
function meld(bericht) { $('status').textContent = bericht; }
function bewaar(bericht) {
  try { localStorage.setItem(sleutel, JSON.stringify(planning)); }
  catch { bericht += ' Download de planning om deze na het sluiten te bewaren.'; }
  meld(bericht);
}
function zetFormulier(doel) {
  bewerkId = doel?.id || '';
  doelForm.reset();
  const velden = doelForm.elements;
  velden.toets.min = datum(dag(vandaag()) + 1);
  velden.toets.max = datum(dag(vandaag()) + MAX_DAGEN);
  if (doel) {
    for (const veld of ['titel', 'toets', 'minuten', 'herhalingen', 'lab']) velden[veld].value = doel[veld];
  } else if (labs.has(voorselectie)) labKeuze.value = voorselectie;
  $('doelkop').textContent = doel ? 'Leerdoel bewerken' : 'Leerdoel toevoegen';
  $('annuleer').hidden = !doel;
}
function opnieuwPlannen() {
  const resultaat = verdeel(planning, vandaag());
  planning.taken = resultaat.taken;
  teken();
  if (resultaat.gemist.length) {
    const doelen = new Set(resultaat.gemist.map(t => planning.doelen.find(d => d.id === t.doel).titel));
    return resultaat.gemist.length + ' sessie(s) passen niet vóór de toets voor: ' + [...doelen].join(', ') + '.';
  }
  return 'Studiesessies bijgewerkt.';
}
function tekenVoortgang() {
  const klaar = planning.taken.filter(t => t.klaar).length;
  $('voortganglabel').textContent = klaar + ' van ' + planning.taken.length + ' sessies klaar';
  $('voortgang').max = planning.taken.length || 1;
  $('voortgang').value = klaar;
}
function teken() {
  tekenVoortgang();
  $('doelen').replaceChildren();
  $('agenda').replaceChildren();
  for (const d of planning.doelen) {
    const li = element('li');
    const rij = element('div');
    rij.className = 'ol-row';
    const verwijderen = knop('Verwijder', () => {
      const bevestig = knop('Verwijder leerdoel en sessies', () => {
        planning.doelen = planning.doelen.filter(x => x.id !== d.id);
        planning.taken = planning.taken.filter(t => t.doel !== d.id);
        if (bewerkId === d.id) zetFormulier();
        bewaar(opnieuwPlannen());
        doelForm.elements.titel.focus();
      });
      const terug = knop('Annuleren', () => { rij.replaceChildren(bewerken, verwijderen); verwijderen.focus(); });
      rij.replaceChildren(bevestig, terug);
      terug.focus();
    });
    const bewerken = knop('Bewerk', () => { zetFormulier(d); doelForm.elements.titel.focus(); });
    rij.append(bewerken, verwijderen);
    li.append(element('strong', d.titel), element('div', 'Toets op ' + mooi(d.toets)), rij);
    $('doelen').append(li);
  }
  const dagen = Map.groupBy(planning.taken, t => t.datum);
  for (const [iso, taken] of dagen) {
    const dagkaart = element('section');
    dagkaart.className = 'dag';
    const kop = element('h3', mooi(iso) + ' ');
    kop.append(element('span', '· ' + taken.reduce((som, t) => som + t.minuten, 0) + ' min'));
    const lijst = element('ul');
    for (const taak of taken) {
      const doel = planning.doelen.find(d => d.id === taak.doel);
      const li = element('li');
      li.className = 'studietaak';
      const label = element('label');
      const check = element('input');
      Object.assign(check, { type: 'checkbox', checked: taak.klaar });
      check.onchange = () => {
        taak.klaar = check.checked;
        if (!taak.klaar && (taak.ronde > doel.herhalingen || taak.datum >= doel.toets)) {
          planning.taken = planning.taken.filter(t => t !== taak);
          teken();
        }
        tekenVoortgang();
        bewaar(check.checked ? 'Sessie afgevinkt.' : 'Sessie weer open.');
      };
      label.append(check, element('span', doel.titel));
      li.append(label, element('div', werkvorm(taak.ronde) + ' · ' + taak.minuten + ' min'));
      if (doel.lab) {
        const a = element('a', 'Oefen in ' + labs.get(doel.lab));
        a.href = '../index.html?lab=' + encodeURIComponent(doel.lab);
        li.append(a);
      }
      lijst.append(li);
    }
    dagkaart.append(kop, lijst);
    $('agenda').append(dagkaart);
  }
  if (!dagen.size) $('agenda').append(element('p', 'Voeg een leerdoel en beschikbare tijd toe om studiesessies te plannen.'));
}
function toonTijd() { dagVelden.forEach((v, i) => { v.value = planning.tijd[i]; }); }
doelForm.onsubmit = e => {
  e.preventDefault();
  if (!bewerkId && planning.doelen.length >= MAX_DOELEN) return meld('Je kunt maximaal 60 leerdoelen bijhouden.');
  const velden = doelForm.elements;
  const titel = velden.titel.value.trim();
  if (!titel) { velden.titel.focus(); return meld('Schrijf eerst op wat je wilt kunnen.'); }
  const doel = { id: bewerkId || globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2), titel, toets: velden.toets.value,
    minuten: velden.minuten.valueAsNumber, herhalingen: Number(velden.herhalingen.value), lab: labKeuze.value };
  const n = planning.doelen.findIndex(d => d.id === doel.id);
  if (n < 0) planning.doelen.push(doel);
  else planning.doelen[n] = doel;
  zetFormulier();
  bewaar(opnieuwPlannen());
};
$('annuleer').onclick = () => zetFormulier();
tijdForm.onsubmit = e => {
  e.preventDefault();
  planning.tijd = dagVelden.map(v => v.valueAsNumber);
  bewaar(opnieuwPlannen());
};
$('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(planning, null, 2)], { type: 'application/json' }));
  const a = element('a');
  a.href = url;
  a.download = 'studieplanning-' + vandaag() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$('import').onchange = async () => {
  const bestand = $('import').files[0];
  const kies = $('importkeuze');
  kies.hidden = true;
  invoer = null;
  try {
    if (!bestand || bestand.size > 200000) throw new Error();
    const voorstel = leesPlanning(JSON.parse(await bestand.text()), labs);
    if ($('import').files[0] !== bestand) return;
    invoer = voorstel;
    $('importinfo').textContent = invoer.doelen.length + ' leerdoelen en ' + invoer.taken.length + ' sessies in het bestand.';
    kies.hidden = false;
  } catch { if ($('import').files[0] === bestand) meld('Dit bestand kon niet worden geopend als studieplanning.'); }
};
function sluitImport() {
  invoer = null;
  $('import').value = '';
  $('importkeuze').hidden = true;
  $('import').focus();
}
$('behoud').onclick = sluitImport;
$('vervang').onclick = () => {
  if (!invoer) return;
  planning = invoer;
  sluitImport();
  zetFormulier();
  toonTijd();
  teken();
  bewaar('Planning geïmporteerd.');
};
zetFormulier();
toonTijd();
teken();
