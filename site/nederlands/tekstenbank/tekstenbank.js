import { doelen, lengtes, brontalen, leesvaardigheden, filtervelden, indexeer, ontsluitGedichten, zoek, versie, versieLabel, bronLink, beeldLink } from './model.js';

const el = id => document.getElementById(id);
const form = el('zoeken');
const lijst = el('resultaten');
const telling = el('telling');
const nav = el('paginering');
const limit = 18;
const licentieLabel = code => ({
  'CC0-1.0': 'CC0 1.0',
  'CC-BY-3.0': 'CC BY 3.0',
  'CC-BY-4.0': 'CC BY 4.0',
  'PDM-1.0': 'Publiek domein',
  'CC-BY-SA-4.0': 'CC BY-SA 4.0',
  'CC-BY-SA-3.0': 'CC BY-SA 3.0'
})[code] ?? code;
let index = [];
let gevonden = [];
let blad = 0;
let laden = false;
let gedichtenNietGeladen = false;

function maak(tag, tekst = '', klasse = '') {
  const element = document.createElement(tag);
  if (tekst) element.textContent = tekst;
  if (klasse) element.className = klasse;
  return element;
}

function verwijzing(url, label, klasse = '') {
  const href = bronLink(url);
  if (!href) return null;
  const a = maak('a', label, klasse);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', label + ' (nieuw tabblad)');
  return a;
}

function inhoud(tekst, tussenkopjes = [], isGedicht = false) {
  const div = maak('div', '', 'tb-inhoud');
  (isGedicht ? tekst.replace(/^\n+|\n+$/g, '') : tekst.trim()).split(/\n(?:\s*\n)+/u).forEach((alinea, i) => {
    if (tussenkopjes[i]) div.append(maak('h3', tussenkopjes[i], 'tb-tussenkop'));
    if (alinea) div.append(maak('p', alinea));
  });
  return div;
}

function tekstId() {
  const id = new URLSearchParams(location.hash.slice(1)).get('tekst');
  return id && /^NL-[\w-]{1,60}$/i.test(id) ? id : '';
}

function bouwKaart(r, openen) {
  const kaart = maak('details', '', 'tb-item');
  kaart.id = r.id;
  kaart.open = openen;
  const sam = maak('summary');
  sam.append(maak('strong', r.titel));
  const genre = r.tekstsoort ? r.tekstsoort + ' · ' : '';
  const tel = Number.isFinite(r.woorden) ? r.woorden + ' woorden' : '';
  const sub = maak('span', '', 'tb-item-bijschrift');
  if (versie(r) === 'bewerkt') sub.append(maak('span', versieLabel(r), 'tb-badge'));
  if (r.oefening) sub.append(maak('span', leesvaardigheden[r.oefening.vaardigheid], 'tb-badge'));
  if (r.herkomst === 'originele oefentekst') sub.append(maak('span', 'Oefentekst', 'tb-badge'));
  if (r.leesselectie === 'klassieke-kinderboeken') sub.append(maak('span', 'Klassieker · uit het ' + r.oorspronkelijke_taal, 'tb-badge'));
  else if (r.brontaal === 'en') sub.append(maak('span', 'Vertaald uit het Engels', 'tb-badge'));
  const isGedicht = r.leesselectie === 'gedichten';
  sub.append(document.createTextNode((isGedicht ? r.auteur + ' · ' : '') + genre + tel));
  if (['op-weg-1f', 'oefenteksten-op-weg-1f'].includes(r.leesselectie)) sub.append(document.createTextNode(' · Op weg naar 1F'));
  if (r.referentieniveau_inschatting) sub.append(document.createTextNode(' · ' + r.referentieniveau_inschatting + ' (inschatting)'));
  if (r.afbeelding) sub.append(document.createTextNode(' · Met afbeelding'));
  sam.append(sub);
  kaart.append(sam);

  function uitvouwen() {
    if (kaart.querySelector('.tb-lezen')) return;
    const lezer = maak('div', '', 'tb-lezen');
    if (versie(r) === 'bewerkt') {
      lezer.append(maak('p', 'Je leest een bewerking naar modern Nederlands. Dit is niet de oorspronkelijke tekst.', 'tb-details ol-muted'));
    }
    const pad = beeldLink(r.afbeelding);
    if (pad) {
      const figuur = maak('figure', '', 'tb-art');
      const img = maak('img');
      img.alt = r.afbeelding_alt || 'Historische reclame: ' + r.titel;
      img.src = pad;
      img.loading = 'lazy';
      const kunstenaar = [r.auteur, r.bron, licentieLabel(r.licentie)].filter(Boolean).join(' · ');
      figuur.append(img, maak('figcaption', kunstenaar));
      lezer.append(figuur);
    }
    const tekstblok = inhoud(r.tekst, r.tussenkopjes, isGedicht);
    if (isGedicht) tekstblok.classList.add('tb-poezie');
    lezer.append(tekstblok);
    if (r.woordsteun) {
      const hulp = maak('details', '', 'tb-origineel');
      hulp.append(maak('summary', 'Extra leeshulp'), maak('p', r.woordsteun, 'tb-details'));
      lezer.append(hulp);
    }
    if (r.oefening) voegOpdrachtToe(lezer, r);

    const oud = r.origineel;
    if (typeof oud?.tekst === 'string' && oud.tekst.trim()) {
      const origineel = maak('details', '', 'tb-origineel');
      origineel.append(maak('summary', 'Lees het oorspronkelijke fragment'), inhoud(oud.tekst));
      const link = verwijzing(oud.bron_url || r.bron_url, 'Bron van het oorspronkelijke fragment');
      if (link) {
        const links = maak('p', '', 'tb-bronnen');
        links.append(link);
        origineel.append(links);
      }
      lezer.append(origineel);
    }

    const metadata = maak('details', '', 'tb-metadata');
    metadata.append(maak('summary', 'Tekstdoel en bron'));
    const doelen = r.primair_tekstdoel + (r.secundair_tekstdoel ? '; ook ' + r.secundair_tekstdoel : '');
    metadata.append(maak('p', 'Voorgesteld tekstdoel: ' + doelen, 'tb-details'));
    if (r.doel_motivering) metadata.append(maak('p', r.doel_motivering, 'tb-details'));
    const makers = [r.auteur, r.bron, r.brondatering || r.publicatiejaar].filter(Boolean).join(' · ');
    if (makers) metadata.append(maak('p', makers, 'tb-details'));
    if (versie(r) !== 'hedendaags') metadata.append(maak('p', versieLabel(r), 'tb-details'));
    if (r.oefening) metadata.append(maak('p', 'Geschreven voor Oefenlab. Situaties, namen en metingen zijn fictief. Niveau en opdracht zijn voorlopig ingeschaald.', 'tb-details'));
    else if (r.herkomst === 'originele oefentekst') metadata.append(maak('p', 'Zelfstandig geschreven voor Oefenlab. De feitenbron is niet de auteur van deze tekst.', 'tb-details'));
    if (r.oorspronkelijke_titel) {
      const regel = maak('p', 'Titel van de brontekst: ', 'tb-details');
      const titel = maak('bdi', r.oorspronkelijke_titel);
      if (Object.hasOwn(brontalen, r.brontaal)) titel.lang = r.brontaal;
      regel.append(titel);
      metadata.append(regel);
    }
    if (r.leesselectie === 'klassieke-kinderboeken') metadata.append(maak('p', 'Taal van de gebruikte brontekst: ' + r.oorspronkelijke_taal + '. Fragment: ' + r.tekstlocatie, 'tb-details'));
    if (r.leesselectie === 'gedichten') {
      metadata.append(maak('p', 'Vindplaats: ' + r.tekstlocatie, 'tb-details'));
      metadata.append(maak('p', 'Historisch origineel; gedigitaliseerde weergave zonder illustraties, noten of typografische effecten.', 'tb-details'));
    }
    if (r.bewerkingen) metadata.append(maak('p', r.bewerkingen, 'tb-details'));
    if (r.auteursvermelding) metadata.append(maak('p', 'Naamsvermelding: ' + r.auteursvermelding, 'tb-details'));
    const bronnen = maak('ul', '', 'tb-bronnen');
    for (const [url, label] of [
      [r.versie_url || r.bron_url, r.oefening ? 'Open het oefenmateriaal' : r.herkomst === 'originele oefentekst' ? 'Open de feitenbron' : r.brontaal === 'en' ? 'Open de Engelstalige brontekst' : 'Open de brontekst'],
      [r.licentie_url, r.leesselectie === 'klassieke-kinderboeken' ? 'Publiek domein: oorspronkelijk werk' : licentieLabel(r.licentie) || 'Licentie'],
      [r.leesselectie === 'gedichten' || r.oefening ? r.licentie_bewijs_url : null, 'Hergebruikbewijs voor deze bron'],
      [r.bewerkers_url, 'Bekijk de bijdragers'],
      [r.sterfjaar_bron, 'Bron van het sterfjaar van de auteur'],
      [r.bron_rechten_url, 'Historische uitgave en hergebruik']
    ]) {
      const link = verwijzing(url, label);
      if (link) {
        const li = maak('li');
        li.append(link);
        bronnen.append(li);
      }
    }
    if (bronnen.childElementCount) metadata.append(bronnen);
    const deel = maak('a', 'Link naar deze tekst', 'tb-deellink');
    deel.href = '#tekst=' + encodeURIComponent(r.id);
    lezer.append(metadata, deel);
    kaart.append(lezer);
  }

  kaart.addEventListener('toggle', () => { if (kaart.open) uitvouwen(); });
  if (openen) uitvouwen();
  return kaart;
}

function voegOpdrachtToe(lezer, record) {
  const { opdracht, modelantwoord } = record.oefening;
  const vak = maak('section', '', 'tb-opdracht');
  const kop = maak('h3', 'Leesopdracht', 'ol-h2');
  kop.id = 'opdracht-' + record.id;
  vak.setAttribute('aria-labelledby', kop.id);
  const label = maak('label', opdracht);
  const antwoord = maak('textarea', '', 'ol-input');
  antwoord.rows = 3;
  antwoord.placeholder = 'Schrijf je antwoord in je eigen woorden';
  label.append(antwoord);
  const knop = maak('button', 'Vergelijk met het voorbeeldantwoord', 'ol-btn-ghost');
  knop.type = 'button';
  const feedback = maak('p', '', 'tb-model');
  feedback.setAttribute('role', 'status');
  knop.setAttribute('aria-expanded', 'false');
  feedback.hidden = true;
  knop.onclick = () => {
    feedback.hidden = !feedback.hidden;
    knop.setAttribute('aria-expanded', String(!feedback.hidden));
    knop.textContent = feedback.hidden ? 'Vergelijk met het voorbeeldantwoord' : 'Verberg het voorbeeldantwoord';
    feedback.textContent = feedback.hidden ? '' : modelantwoord + ' Vergelijk de inhoud met je eigen antwoord.';
  };
  vak.append(kop, label, knop, feedback);
  lezer.append(vak);
}

function renders(gekozen = '') {
  const paginaAantal = Math.ceil(gevonden.length / limit);
  const selectie = el('selectie');
  el('resultaattitel').textContent = selectie.value ? selectie.selectedOptions[0].textContent : 'Teksten';
  telling.textContent = gedichtenNietGeladen && el('selectie').value === 'gedichten'
    ? 'Gedichten tijdelijk niet beschikbaar'
    : gevonden.length === 1 ? '1 tekst' : gevonden.length + ' teksten';
  if (gedichtenNietGeladen && (el('selectie').value === 'gedichten' || tekstId().startsWith('NL-gedicht-'))) {
    const opnieuw = maak('button', 'Gedichten opnieuw laden', 'ol-btn-ghost');
    opnieuw.type = 'button';
    opnieuw.addEventListener('click', laad);
    const melding = maak('div', '', 'ol-card tb-fout');
    melding.append(maak('p', 'De gedichten zijn tijdelijk niet beschikbaar.'), opnieuw);
    lijst.replaceChildren(melding);
  } else if (!gevonden.length) {
    lijst.replaceChildren(maak('p', 'Geen teksten gevonden. Probeer een ander zoekwoord of wis een filter.', 'ol-card tb-lege'));
  } else {
    lijst.replaceChildren(...gevonden.slice(blad * limit, (blad + 1) * limit).map(r => bouwKaart(r, r.id === gekozen)));
  }
  nav.hidden = paginaAantal < 2;
  el('vorige').disabled = blad <= 0;
  el('volgende').disabled = blad + 1 >= paginaAantal;
  el('paginastatus').textContent = 'Pagina ' + (blad + 1) + ' van ' + paginaAantal;
}

function uitvoeren({ deep = false } = {}) {
  if (laden || !index.length) return;
  const filters = Object.fromEntries(filtervelden.map(id => [id, el(id).value]));
  gevonden = zoek(index, filters);
  blad = 0;
  const gekozen = deep ? tekstId() : '';
  if (gekozen) {
    // Deellinks naar een tekst blijven werken, ook wanneer een filter die tekst uitsluit.
    const alle = zoek(index, {});
    if (alle.some(r => r.id === gekozen) && !gevonden.some(r => r.id === gekozen)) {
      for (const id of filtervelden) el(id).value = '';
      gevonden = alle;
    }
    const positie = gevonden.findIndex(r => r.id === gekozen);
    if (positie >= 0) {
      blad = Math.floor(positie / limit);
      renders(gekozen);
      requestAnimationFrame(() => el(gekozen)?.scrollIntoView());
      return;
    }
  }
  renders();
}

function opties(id, waarden, label = x => x) {
  const select = el(id);
  if (select.options.length > 1) return;
  for (const waarde of waarden) select.add(new Option(label(waarde), waarde));
}

async function laad() {
  if (laden) return;
  laden = true;
  form.setAttribute('aria-busy', 'true');
  telling.textContent = 'Teksten laden…';
  lijst.replaceChildren();
  try {
    const json = async pad => {
      const reactie = await fetch(pad);
      if (!reactie.ok) throw new Error('Bestand ontbreekt: ' + reactie.status);
      return reactie.json();
    };
    const [basis, gedichten] = await Promise.all([
      json('./data/tekstenbank.json'),
      Promise.all([1, 2, 3, 4].map(n => json(`./data/gedichten-${n}.json`)))
        .then(bundels => bundels.flatMap(ontsluitGedichten)).catch(() => null)
    ]);
    gedichtenNietGeladen = gedichten === null;
    index = indexeer({...basis, teksten:[...basis.teksten, ...(gedichten || [])]});
    if (!index.length) throw new Error('De tekstenbank is leeg');
    const velden = veld => [...new Set(index.map(r => r.tekst[veld]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'nl'));
    const hoofd = s => s[0].toLocaleUpperCase('nl') + s.slice(1);
    opties('doel', doelen, hoofd);
    opties('lengte', lengtes, hoofd);
    const parameters = new URLSearchParams(location.search);
    // Een gewone start is voor leerlingen; een gekozen route of deellink houdt voorrang.
    const leerlingstart = ![...parameters].length && !tekstId();
    const gewensteSelectie = leerlingstart ? 'korte-1f' : parameters.get('selectie');
    const gewenstNiveau = parameters.get('niveau');
    if (gewenstNiveau && [...el('niveau').options].some(o => o.value === gewenstNiveau)) {
      el('niveau').value = gewenstNiveau;
    }
    opties('vaardigheid', Object.keys(leesvaardigheden), x => leesvaardigheden[x]);
    if (Object.hasOwn(leesvaardigheden, parameters.get('vaardigheid'))) {
      el('vaardigheid').value = parameters.get('vaardigheid');
      el('meer-filters').open = true;
    }
    if (gewensteSelectie && [...el('selectie').options].some(o => o.value === gewensteSelectie)) {
      el('selectie').value = gewensteSelectie;
      if (!leerlingstart) el('meer-filters').open = true;
    }
    const gekozenBron = el('bron').value;
    el('bron').length = 1;
    opties('bron', velden('bron'));
    if (velden('bron').includes(gekozenBron)) el('bron').value = gekozenBron;
    const beschikbareTalen = velden('brontaal').filter(t => Object.hasOwn(brontalen, t))
      .sort((a, b) => brontalen[a].localeCompare(brontalen[b], 'nl'));
    opties('brontaal', beschikbareTalen, t => brontalen[t]);
    const gewensteTaal = new URLSearchParams(location.search).get('brontaal');
    if (beschikbareTalen.includes(gewensteTaal)) {
      el('brontaal').value = gewensteTaal;
      el('meer-filters').open = true;
    }
    opties('licentie', velden('licentie'), licentieLabel);
  } catch {
    index = [];
    nav.hidden = true;
    telling.textContent = 'De teksten konden niet worden geladen.';
    const melding = maak('div', '', 'ol-card tb-fout');
    const opnieuw = maak('button', 'Opnieuw laden', 'ol-btn-ghost');
    opnieuw.type = 'button';
    opnieuw.addEventListener('click', laad);
    melding.append(maak('p', 'Probeer het opnieuw. Lukt het nog niet? Open de tekstenbank later opnieuw.', 'tb-fout'), opnieuw);
    lijst.replaceChildren(melding);
  } finally {
    laden = false;
    form.removeAttribute('aria-busy');
  }
  uitvoeren({ deep: true });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  uitvoeren();
});
form.addEventListener('change', event => {
  if (event.target instanceof HTMLSelectElement) uitvoeren();
});
form.addEventListener('reset', () => requestAnimationFrame(() => uitvoeren()));
el('zoek').addEventListener('search', () => { if (!el('zoek').value) uitvoeren(); });
window.addEventListener('hashchange', () => { if (tekstId()) uitvoeren({ deep: true }); });
for (const [id, delta] of [['vorige', -1], ['volgende', 1]]) {
  el(id).addEventListener('click', () => {
    blad += delta;
    renders();
    el('resultaattitel').focus();
  });
}

el('resultaattitel').tabIndex = -1;
laad();
