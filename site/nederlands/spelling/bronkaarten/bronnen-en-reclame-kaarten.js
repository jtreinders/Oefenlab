import { bronnen, uitleg } from './bronnen-en-reclame-bronnen.js';
import { HULP } from './uitleghulp.js';

const { UitlegHulp } = window;

const links = document.querySelector('#left');
const beeld = document.querySelector('#stage');
const score = document.querySelector('#score');
const bijschrift = document.querySelector('#caption');
const tabs = [...document.querySelectorAll('[role="tab"]')];
const startTab = new URLSearchParams(location.search).get('tab');
let tab = tabs.some(knop => knop.dataset.tab === startTab) ? startTab : 'vrij';
let vrij = { kaart: 0, veld: '' };
let ronde;
let stap = 0;

const velden = { afzender: 'Afzender', datum: 'Datum', label: 'Label', titel: 'Kop', tekst: 'Berichttekst' };
const esc = tekst => String(tekst).replace(/[&<>"']/g, teken => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[teken]));

function hussel(lijst) {
  const uitkomst = [...lijst];
  for (let i = uitkomst.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uitkomst[i], uitkomst[j]] = [uitkomst[j], uitkomst[i]];
  }
  return uitkomst;
}

function toonBron(bron, actief, kiesbaar) {
  const deel = veld => {
    const tekst = esc(bron[veld]);
    const klasse = `brondeel brondeel-${veld}${actief === veld ? ' gekozen' : ''}`;
    return kiesbaar
      ? `<button type="button" class="${klasse}" data-veld="${veld}" aria-pressed="${actief === veld}">${tekst}</button>`
      : `<span class="${klasse}">${tekst}</span>`;
  };
  beeld.innerHTML = `<article class="bronkaart" data-soort="${esc(bron.soort)}">
    <p class="bronvorm">${esc(bron.soort)}</p>
    <div class="bronmeta">${deel('afzender')}${deel('datum')}</div>
    ${bron.label ? deel('label') : ''}
    <h2>${deel('titel')}</h2>
    <p class="brontekst">${deel('tekst')}</p>
  </article>`;
  bijschrift.textContent = 'Voorbeeldbron · verzonnen voor deze oefening';
}

function tekenVrij() {
  const bron = bronnen[vrij.kaart];
  const toelichting = {
    afzender: 'Wie is dit? Bedenk wat deze persoon of organisatie over het onderwerp kan weten.',
    datum: 'Van wanneer is het bericht? Kijk ook voor welke periode de informatie geldt.',
    label: 'Wat zegt dit label over wie voor het bericht betaalt?',
    titel: 'Wat belooft of beweert de kop? Lees ook de rest van het bericht.',
    tekst: 'Wat beweert het bericht? Zoek een voorwaarde, een herkomst of een bewijs dat je kunt controleren.',
  };
  links.innerHTML = `<section class="card">
    <div class="kop"><h2>Onderzoek de bron</h2><details class="info"><summary aria-label="Extra uitleg">?</summary>
    <p>Vergelijk de post met het nieuwsbericht. Welke bron heeft een financieel belang? Welke aanwijzing gebruik je?</p></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies een bron en klik in de kaart op een onderdeel.</p>
    <div class="pick"><label for="bronkeuze">Kies een bron</label>
    <select id="bronkeuze">${bronnen.map((item, index) => `<option value="${index}"${index === vrij.kaart ? ' selected' : ''}>${esc(item.soort)} · ${esc(item.titel)}</option>`).join('')}</select></div>
    <p id="bronobservatie" role="status">${vrij.veld ? `<b>${velden[vrij.veld]}</b> · ${toelichting[vrij.veld]}` : 'Zoek wie het bericht maakt, wanneer het verscheen en welk belang er kan spelen.'}</p>
    <button class="btn sec" id="opnieuw" type="button">Opnieuw</button>
  </section>`;
  toonBron(bron, vrij.veld, true);
}

function tekenUitleg() {
  const [titel, tekst, id] = uitleg[stap];
  links.innerHTML = `<section class="card walk">
    <h2>Een bron controleren</h2>
    <p>Stap ${stap + 1} van ${uitleg.length}</p>
    <div class="wdots" aria-label="Uitlegstappen">${uitleg.map(([naam], i) => `<button type="button" data-stap="${i}" aria-label="${esc(naam)}" aria-current="${i === stap ? 'step' : 'false'}"></button>`).join('')}</div>
    <div class="wstep"><h3 tabindex="-1">${titel}</h3><p>${tekst}</p></div>
    ${UitlegHulp.html(id, HULP, { titel: esc(titel), laatste: stap === uitleg.length - 1 })}
    <div class="actions">
      <button class="btn sec" type="button" data-stap="${stap - 1}" ${stap === 0 ? 'disabled' : ''}>← Vorige</button>
      <button class="btn" type="button" data-stap="${stap + 1}" ${stap === uitleg.length - 1 ? 'disabled' : ''}>Volgende →</button>
    </div>
  </section>`;
  toonBron(bronnen[stap < 2 ? 0 : 1], ['afzender', 'datum', 'label', 'tekst'][stap], false);
  UitlegHulp.koppel({ gaNaar: naar => { stap = uitleg.findIndex(u => u[2] === naar); teken('.wstep h3'); } });
}

function nieuweRonde() {
  ronde = { lijst: hussel(bronnen), nummer: 0, foutloos: 0 };
  nieuweVraag();
}

function nieuweVraag() {
  ronde.vraag = { veld: '', opties: hussel([0, 1, 2]), antwoord: null, fase: 'bewijs', hulp: false, fout: false, feedback: '' };
}

function tekenOefenen() {
  if (!ronde) {
    links.innerHTML = `<section class="card"><h2>Leerpad</h2><p>Beoordeel zes bronnen. Wijs eerst een aanwijzing aan. Kies daarna welk oordeel of welke vervolgstap past.</p>
    <button class="btn" id="start" type="button">Start</button></section>`;
    beeld.innerHTML = '<div class="stage-msg">Tijdens de ronde verschijnt hier de bron.</div>';
    bijschrift.textContent = '';
    return;
  }
  if (ronde.nummer === ronde.lijst.length) {
    links.innerHTML = `<section class="card"><h2>Je resultaat</h2><p>${ronde.foutloos} van de ${ronde.lijst.length} bronnen foutloos, zonder hint.</p>
    <p>${ronde.foutloos >= 5 ? 'Pak nu een bericht dat je nog niet kent. Controleer het voor je het deelt.' : 'Bekijk de uitleg. Probeer daarna opnieuw met de bronnen in een andere volgorde.'}</p>
    <button class="btn" id="start" type="button">Opnieuw</button></section>`;
    beeld.innerHTML = '<div class="stage-msg">De ronde is klaar.</div>';
    bijschrift.textContent = '';
    return;
  }
  const bron = ronde.lijst[ronde.nummer];
  const vraag = ronde.vraag;
  const zoekt = vraag.fase === 'bewijs';
  const klaar = vraag.fase === 'klaar';
  score.textContent = `Bron ${ronde.nummer + 1} van ${ronde.lijst.length}`;
  links.innerHTML = `<section class="card step">
    <div class="qhead"><b>${score.textContent} · stap ${zoekt ? '1' : '2'} van 2</b><button class="btn sec" id="stop" type="button">Stoppen</button></div>
    <div class="prompt"><p class="ask" tabindex="-1">${esc(zoekt ? bron.aanwijzing : bron.vraag)}</p></div>
    ${zoekt
      ? (vraag.veld ? `<p>Jouw keuze · ${esc(bron[vraag.veld])}</p>` : '<p>Kies een onderdeel in de bronkaart.</p>')
      : `<p>${esc(bron.gevonden)}</p><div class="bronopties" role="group" aria-label="Antwoorden">${vraag.opties.map(i => `<button type="button" class="opt" data-antwoord="${i}" aria-pressed="${i === vraag.antwoord}" ${klaar ? 'disabled' : ''}>${esc(bron.opties[i][0])}</button>`).join('')}</div>`}
    <div class="actions">
      ${klaar ? `<button class="btn" id="verder" type="button">${ronde.nummer + 1 === ronde.lijst.length ? 'Bekijk je resultaat' : 'Volgende bron →'}</button>`
        : `<button class="btn" id="controleer" type="button">Controleer</button>
          <button class="btn sec" id="hint" type="button">Hint</button>`}
    </div>
    <div role="status" id="bronfeedback" tabindex="-1"${vraag.feedback ? ` class="fb ${vraag.soort}"` : ''}>${vraag.feedback}</div>
  </section>`;
  toonBron(bron, vraag.veld, zoekt);
}

function teken(focus) {
  tabs.forEach(knop => {
    const gekozen = knop.dataset.tab === tab;
    knop.setAttribute('aria-selected', gekozen);
    knop.tabIndex = gekozen ? 0 : -1;
  });
  const actief = tabs.find(knop => knop.dataset.tab === tab);
  actief.setAttribute('aria-controls', links.id);
  links.setAttribute('aria-labelledby', actief.id);
  score.textContent = '';
  if (tab === 'vrij') tekenVrij();
  if (tab === 'uitleg') tekenUitleg();
  if (tab === 'oefen') tekenOefenen();
  if (focus) document.querySelector(focus)?.focus();
}

function feedback(soort, tekst) {
  Object.assign(ronde.vraag, { soort, feedback: tekst });
}

function controleer() {
  const bron = ronde.lijst[ronde.nummer];
  const vraag = ronde.vraag;
  if (vraag.fase === 'bewijs') {
    if (!vraag.veld) return feedback('info', 'Kies eerst een onderdeel van de bronkaart.');
    if (vraag.veld === bron.bewijs) {
      Object.assign(vraag, { fase: 'oordeel', feedback: '' });
      return;
    }
    vraag.fout = true;
    feedback('bad', `<b>Niet goed.</b> ${esc(bron.tip)} Probeer opnieuw.`);
    return;
  }
  if (vraag.antwoord === null) return feedback('info', 'Kies eerst een antwoord.');
  const goed = vraag.antwoord === 0;
  if (!goed && !vraag.foutOordeel) {
    vraag.fout = vraag.foutOordeel = true;
    return feedback('bad', `<b>Niet goed.</b> ${esc(bron.opties[vraag.antwoord][1])} Probeer opnieuw.`);
  }
  vraag.fase = 'klaar';
  if (goed && !vraag.fout && !vraag.hulp) ronde.foutloos++;
  feedback(goed ? 'good' : 'bad', goed
    ? `<b>Goed!</b> ${esc(bron.opties[0][1])}`
    : `<b>Niet goed.</b> ${esc(bron.opties[vraag.antwoord][1])} Kies in dit geval: ${esc(bron.opties[0][0])} ${esc(bron.opties[0][1])}`);
}

tabs.forEach((knop, index) => {
  knop.addEventListener('click', () => { tab = knop.dataset.tab; teken(); });
  knop.addEventListener('keydown', gebeurtenis => {
    const naar = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[gebeurtenis.key];
    if (naar === undefined) return;
    gebeurtenis.preventDefault();
    tabs[naar].click();
    tabs[naar].focus();
  });
});

links.addEventListener('change', gebeurtenis => {
  if (gebeurtenis.target.id !== 'bronkeuze') return;
  vrij = { kaart: Number(gebeurtenis.target.value), veld: '' };
  teken('#bronkeuze');
});

beeld.addEventListener('click', gebeurtenis => {
  const knop = gebeurtenis.target.closest('[data-veld]');
  if (!knop) return;
  const veld = knop.dataset.veld;
  if (tab === 'vrij') vrij.veld = veld;
  if (tab === 'oefen') ronde.vraag.veld = veld;
  teken(`[data-veld="${veld}"]`);
});

links.addEventListener('click', gebeurtenis => {
  const knop = gebeurtenis.target.closest('button');
  if (!knop) return;
  if (knop.dataset.stap !== undefined) {
    stap = Number(knop.dataset.stap);
    return teken('.wstep h3');
  }
  if (knop.dataset.antwoord !== undefined) {
    ronde.vraag.antwoord = Number(knop.dataset.antwoord);
    return teken(`[data-antwoord="${knop.dataset.antwoord}"]`);
  }
  switch (knop.id) {
    case 'opnieuw': vrij = { kaart: 0, veld: '' }; return teken('#bronkeuze');
    case 'start': nieuweRonde(); return teken('.ask');
    case 'stop': ronde = undefined; return teken('#start');
    case 'controleer': controleer(); return teken(ronde.vraag.feedback ? '#bronfeedback' : '.ask');
    case 'hint': {
      const bron = ronde.lijst[ronde.nummer];
      ronde.vraag.hulp = true;
      feedback('hint', esc(ronde.vraag.fase === 'bewijs' ? bron.tip : bron.hint));
      return teken('#bronfeedback');
    }
    case 'verder':
      ronde.nummer++;
      if (ronde.nummer < ronde.lijst.length) nieuweVraag();
      return teken(ronde.nummer < ronde.lijst.length ? '.ask' : '#start');
  }
});

const terug = UitlegHulp.hervat();
const hervatStap = uitleg.findIndex(u => u[2] === terug);
if (hervatStap >= 0) { tab = 'uitleg'; stap = hervatStap; }
teken();
