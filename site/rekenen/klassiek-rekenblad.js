import {rekenreeks} from './rekenreeks.js';

const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
export const geheel = (value, max, label, min = 0) => {
  const text = String(value).trim();
  const n = Number(text);
  if (!/^\d+$/.test(text) || n < min || n > max) throw new Error(`${label}: gebruik een heel getal van ${min} tot ${max}.`);
  return n;
};
export const toeval = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
export const werkstap = (vraag, antwoord, tekst, hint, opties = {}) => ({vraag, antwoord, tekst, hint, ...opties});

// Iedere rij heeft dezelfde breedte. Een lege cel bewaart haar plaatswaarde.
export function ruitjes(rijen, beschrijving) {
  const breedte = rijen[0].cellen.length;
  return `<div class="kr-scroll" tabindex="0" role="group" aria-label="${esc(beschrijving)}"><div class="kr-ruitjes" aria-hidden="true" style="--kolommen:${breedte}">${rijen.map(({cellen, lijn, actief = [], klein, komma}) =>
    `<div class="kr-rij${lijn ? ' kr-lijn' : ''}${klein ? ' kr-klein' : ''}">${cellen.map((cel, i) =>
      `<span class="${actief.includes(i) ? 'kr-actief' : ''}${komma === i ? ' kr-komma' : ''}">${esc(cel ?? '')}</span>`).join('')}</div>`).join('')}</div></div>`;
}

const antwoordVorm = value => String(value).trim().toLowerCase().replace(/\s*\/\s*/g, '/').replace(/−/g, '-').replace(',', '.');
export function zelfdeAntwoord(invoer, doel) {
  const a = antwoordVorm(invoer), b = antwoordVorm(doel);
  const numeriek = /^(-?\d+)(?:\.(\d+))?$/;
  const x = numeriek.exec(a), y = numeriek.exec(b);
  if (!x || !y) return a === b;
  const schaal = Math.max(x[2]?.length ?? 0, y[2]?.length ?? 0);
  const vast = ([, geheel, fractie = '']) => BigInt(geheel + fractie.padEnd(schaal, '0'));
  return vast(x) === vast(y);
}

/* hulp: de hulpteksten per onderwerp uit klassiek-uitleghulp.js (sleutel = de id van de les), of niets. */
export function startKlassiek({id, velden, lessen, voorbeelden, bouw, oefen, nu}, hulp) {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const speelweer = matchMedia('(prefers-reduced-motion: reduce)');
  const reeks = rekenreeks($('munten'), id);
  const sleutel = `klassiek-leerpad-v1:${id}`;
  const beheerst = new Set();
  try { for (const les of lessen) if (JSON.parse(localStorage.getItem(sleutel))?.includes(les.id)) beheerst.add(les.id); } catch {}
  let tab = 'vrij', timer, afspelen = false, gepauzeerd = false;
  let ronde, opgave;
  const demo = {};
  const voorbeeldKnoppen = voorbeelden.map((v, i) => `<option value="${i}">${esc(v.naam)}</option>`).join('');
  const speler = prefix => `<div class="kr-knoppen" id="${prefix}-bediening">
    <button type="button" class="btn" data-stap="volgende">Volgende stap</button>
    <button type="button" class="btn sec" data-stap="speel">Speel af</button>
    <button type="button" class="btn sec" data-stap="alles">Toon alles</button>
    <button type="button" class="btn sec" data-stap="opnieuw">Opnieuw</button>
  </div>`;
  $('paneel-vrij').innerHTML = `<section class="card"><h2>Vrij proberen</h2>
    <label class="kr-label">Voorbeeld<select id="vrij-voorbeeld">${voorbeeldKnoppen}<option value="eigen">Eigen invoer</option></select></label>
    <form id="vrij-form" novalidate><div class="kr-velden">${velden.map(({naam, label, keuzes, modus = 'numeric', lengte = 24}) =>
      `<label class="kr-label" data-veld="${naam}"><span>${esc(label)}</span>${keuzes ? `<select name="${naam}">${keuzes.map(([value, tekst]) => `<option value="${esc(value)}">${esc(tekst)}</option>`).join('')}</select>` : `<input name="${naam}" inputmode="${modus}" maxlength="${lengte}" autocomplete="off" required>`}</label>`).join('')}</div>
    <button type="submit" class="btn">Zet op papier</button><div id="vrij-melding" role="alert"></div></form>
    <hr>${speler('vrij')}</section>`;
  $('paneel-uitleg').innerHTML = `<section class="card"><h2>Uitleg</h2>
    <label class="kr-label">Onderwerp<select id="uitleg-les">${lessen.map(les => `<option value="${les.id}">${esc(les.titel)}</option>`).join('')}</select></label>
    <div id="les-inhoud"></div>${speler('uitleg')}</section>
    <section class="card"><h2>Zo leert je kind het nu</h2><p>${esc(nu)}</p><p id="nu-voorbeeld"></p></section>`;
  for (const naam of ['vrij', 'uitleg']) {
    $(`${naam}-bediening`).addEventListener('click', event => {
      const actie = event.target.dataset.stap;
      if (!actie) return;
      if (actie === 'speel') {
        if (afspelen && !gepauzeerd) pauze();
        else { afspelen = true; gepauzeerd = false; plan(); teken(); }
        return;
      }
      stop();
      const stand = demo[naam];
      if (actie === 'volgende') stand.index++;
      if (actie === 'alles') stand.index = stand.werk.stappen.length;
      if (actie === 'opnieuw') stand.index = 0;
      teken();
    });
  }
  const vrijForm = $('vrij-form');
  function pasVeldenAan() {
    const soort = vrijForm.elements.soort?.value;
    for (const {naam, label, labelBij, verbergBij} of velden) {
      const veld = vrijForm.querySelector(`[data-veld="${naam}"]`);
      veld.hidden = verbergBij?.includes(soort) ?? false;
      vrijForm.elements[naam].disabled = veld.hidden;
      veld.querySelector('span').textContent = labelBij?.[soort] ?? label;
    }
  }
  function laadVoorbeeld(v) {
    for (const {naam} of velden) vrijForm.elements[naam].value = v.waarden[naam] ?? '';
    pasVeldenAan();
    startVrij();
  }
  function startVrij() {
    stop();
    try {
      const werk = bouw(Object.fromEntries(new FormData(vrijForm)));
      demo.vrij = {werk, index:0};
      $('vrij-melding').textContent = '';
      teken();
    } catch (error) {
      $('vrij-melding').textContent = error.message;
      teken();
    }
  }
  $('vrij-voorbeeld').addEventListener('change', event => {
    if (event.target.value === 'eigen') vrijForm.elements[velden[0].naam].focus();
    else laadVoorbeeld(voorbeelden[Number(event.target.value)]);
  });
  vrijForm.addEventListener('input', () => { $('vrij-voorbeeld').value = 'eigen'; });
  vrijForm.addEventListener('change', pasVeldenAan);
  vrijForm.addEventListener('submit', event => { event.preventDefault(); startVrij(); });
  function uitleg(lesId) {
    const les = lessen.find(x => x.id === lesId);
    $('uitleg-les').value = lesId;
    const voorbeeld = voorbeelden[les.voorbeeld];
    const werk = bouw(voorbeeld.waarden);
    $('les-inhoud').innerHTML = `<p>${esc(les.uitleg)}</p><ol>${les.plan.map(stap => `<li>${esc(stap)}</li>`).join('')}</ol>
      ${hulp ? UitlegHulp.html(les.id, hulp, {titel:les.titel, laatste:les === lessen.at(-1)}) : ''}
      <p><strong>Voorbeeld</strong> ${esc(voorbeeld.naam)}</p>`;
    if (hulp) UitlegHulp.koppel({gaNaar:uitleg});
    $('nu-voorbeeld').textContent = werk.nu ?? '';
    demo.uitleg = {werk, index:0};
    stop();
    teken();
  }
  $('uitleg-les').addEventListener('change', event => uitleg(event.target.value));

  function plan() {
    timer = setTimeout(() => {
      demo[tab].index++;
      if (demo[tab].index >= demo[tab].werk.stappen.length) stop();
      else plan();
      teken();
    }, speelweer.matches ? 3200 : 2100);
  }
  function stop() { clearTimeout(timer); afspelen = false; gepauzeerd = false; }
  function pauze() { clearTimeout(timer); gepauzeerd = true; teken(); }
  document.addEventListener('visibilitychange', () => { if (document.hidden && afspelen) pauze(); });

  function wissel(naam, focus = false) {
    stop();
    tab = naam;
    for (const knop of tabs) {
      const actief = knop.dataset.tab === naam;
      knop.setAttribute('aria-selected', actief);
      knop.tabIndex = actief ? 0 : -1;
      $(knop.getAttribute('aria-controls')).hidden = !actief;
      if (actief && focus) knop.focus();
    }
    $('munten').hidden = naam !== 'oefen';
    teken();
  }
  tabs.forEach(knop => {
    knop.addEventListener('click', () => wissel(knop.dataset.tab));
    knop.addEventListener('keydown', event => {
      const doelen = {ArrowLeft:-1, ArrowRight:1, Home:0, End:tabs.length - 1};
      if (!(event.key in doelen)) return;
      event.preventDefault();
      const i = event.key.startsWith('Arrow') ? (tabs.indexOf(knop) + doelen[event.key] + tabs.length) % tabs.length : doelen[event.key];
      wissel(tabs[i].dataset.tab, true);
    });
  });

  function teken() {
    const stand = tab === 'oefen' ? opgave : demo[tab];
    if (!stand) {
      $('stage').innerHTML = '<p>Kies een onderdeel. Je som verschijnt hier.</p>';
      $('caption').textContent = '';
      return;
    }
    const {werk, index} = stand;
    const stappen = werk.stappen.slice(0, index);
    const laatste = stappen.at(-1);
    const klaar = index === werk.stappen.length;
    $('stage').innerHTML = werk.teken ? werk.teken(index) : `<div class="kr-formules"><strong>${esc(werk.titel)}</strong><ol>${stappen.map(s => `<li>${esc(s.regel ?? s.tekst)}</li>`).join('')}</ol></div>`;
    $('stage').scrollTop = index ? $('stage').scrollHeight : 0;
    $('caption').textContent = klaar ? `${laatste.tekst} ${werk.slot}` : `Stap ${index} van ${werk.stappen.length}. ${laatste?.tekst ?? werk.begin}`;
    if (tab === 'oefen') return;
    const bediening = $(`${tab}-bediening`);
    bediening.querySelector('[data-stap="volgende"]').disabled = klaar;
    bediening.querySelector('[data-stap="alles"]').disabled = klaar;
    bediening.querySelector('[data-stap="opnieuw"]').disabled = !index && !afspelen;
    const speel = bediening.querySelector('[data-stap="speel"]');
    speel.disabled = klaar;
    speel.textContent = afspelen ? gepauzeerd ? 'Hervatten' : 'Pauzeren' : 'Speel af';
  }

  const oefenPaneel = $('paneel-oefen');
  const uitlegKnop = '<button type="button" class="btn sec" data-uitleg>Bekijk de uitleg</button>';
  function leerpad() {
    oefenPaneel.innerHTML = `<section class="card"><h2>Leerpad</h2><p>Maak per onderdeel 10 sommen. Bij 8 sommen in één keer goed is het onderdeel beheerst.</p>
      <ol class="kr-pad">${lessen.map(les => `<li><h3>${esc(les.titel)}</h3><p>${esc(les.doel)}${beheerst.has(les.id) ? ' ✓ Beheerst.' : ''}</p>
        <div class="kr-knoppen"><button type="button" class="btn" data-start="${les.id}">Oefenen</button><button type="button" class="btn sec" data-les="${les.id}">Bekijk de uitleg</button></div></li>`).join('')}</ol></section>`;
  }
  function nieuweOpgave() {
    opgave = {werk:bouw(oefen(ronde.les.id, ronde.aantal)), index:0, fout:false, id:globalThis.crypto?.randomUUID?.()};
    oefenPaneel.innerHTML = `<section class="card"><h2>${esc(ronde.les.titel)}</h2><p>Som ${ronde.aantal + 1} van 10 · ${esc(opgave.werk.titel)}</p>
      <form id="antwoord-form" novalidate><label class="kr-label"><span id="vraag"></span><input id="antwoord" maxlength="60" autocomplete="off" aria-describedby="antwoord-feedback"></label>
        <div class="kr-knoppen"><button type="submit" class="btn">Controleer</button><button type="button" class="btn sec" data-hint>Hint</button></div></form>
      <div id="antwoord-feedback" role="status" aria-live="polite"></div>
      <div id="na-antwoord" class="kr-knoppen" hidden><button type="button" class="btn" data-verder>Volgende som</button></div>
      <div class="kr-knoppen kr-onder">${uitlegKnop}<button type="button" class="btn sec" data-stop>Terug naar leerpad</button></div></section>`;
    toonVraag();
    if (ronde.aantal < 2) feedback('info', 'Hulp bij deze stap.', opgave.werk.stappen[0].hint);
    $('antwoord-form').addEventListener('submit', nakijken);
    $('antwoord').focus();
    teken();
  }
  function toonVraag() {
    const stap = opgave.werk.stappen[opgave.index];
    $('vraag').textContent = stap.vraag;
    $('antwoord').inputMode = stap.modus ?? 'numeric';
  }
  function feedback(soort, kop, tekst) {
    $('antwoord-feedback').innerHTML = `<div class="ol-feedback is-${soort}"><span class="ol-fb-icon" aria-hidden="true">${{goed:'✓', fout:'✗', info:'!'}[soort]}</span><p><strong>${esc(kop)}</strong> ${esc(tekst)}</p></div>`;
  }
  function nakijken(event) {
    event.preventDefault();
    const input = $('antwoord'), stap = opgave.werk.stappen[opgave.index];
    if (!stap) return;
    if (!input.value.trim()) { feedback('info', 'Vul de stap in.', stap.hint); input.focus(); return; }
    if (!zelfdeAntwoord(input.value, stap.antwoord)) {
      opgave.fout = true;
      input.setAttribute('aria-invalid', 'true');
      feedback('fout', 'Probeer opnieuw.', stap.feedback?.(input.value) ?? stap.hint);
      input.select();
      return;
    }
    opgave.index++;
    feedback('goed', 'Goed.', stap.tekst);
    if (opgave.index < opgave.werk.stappen.length) {
      input.removeAttribute('aria-invalid');
      input.value = '';
      toonVraag();
      input.focus();
    } else {
      ronde.aantal++;
      if (!opgave.fout) ronde.goed++;
      if (ronde.aantal === 10 && ronde.goed >= 8) {
        beheerst.add(ronde.les.id);
        try { localStorage.setItem(sleutel, JSON.stringify([...beheerst])); } catch {}
      }
      void reeks.voltooid(opgave.werk.skill, !opgave.fout, opgave.id);
      $('antwoord-form').hidden = true;
      $('na-antwoord').hidden = false;
      const verder = $('na-antwoord').querySelector('button');
      verder.textContent = ronde.aantal === 10 ? 'Bekijk resultaat' : 'Volgende som';
      verder.focus();
    }
    teken();
  }
  function rondAf() {
    oefenPaneel.innerHTML = `<section class="card"><h2>Ronde klaar</h2><p>${ronde.goed} van 10 sommen in één keer goed. ${ronde.goed >= 8 ? '✓ Onderdeel beheerst.' : 'Bekijk de uitleg en probeer dit onderdeel nog eens.'}</p>
      <div class="kr-knoppen">${uitlegKnop}<button type="button" class="btn sec" data-stop>Terug naar leerpad</button></div></section>`;
    oefenPaneel.querySelector('[data-stop]').focus();
  }
  oefenPaneel.addEventListener('click', event => {
    const knop = event.target.closest('button');
    if (!knop) return;
    if (knop.dataset.start) { ronde = {les:lessen.find(l => l.id === knop.dataset.start), aantal:0, goed:0}; nieuweOpgave(); }
    if (knop.hasAttribute('data-hint')) feedback('info', 'Hint.', opgave.werk.stappen[opgave.index].hint);
    if (knop.hasAttribute('data-verder')) { if (ronde.aantal === 10) rondAf(); else nieuweOpgave(); }
    if (knop.hasAttribute('data-stop')) { opgave = null; ronde = null; leerpad(); teken(); oefenPaneel.querySelector('[data-start]').focus(); }
    const lesId = knop.dataset.les ?? (knop.hasAttribute('data-uitleg') ? ronde.les.id : null);
    if (lesId) { uitleg(lesId); wissel('uitleg', true); }
  });
  leerpad();
  laadVoorbeeld(voorbeelden[0]);
  const terug = hulp && UitlegHulp.hervat();
  const hervat = lessen.find(les => les.id === terug);
  uitleg((hervat ?? lessen[0]).id);
  wissel(hervat ? 'uitleg' : 'vrij');
}
