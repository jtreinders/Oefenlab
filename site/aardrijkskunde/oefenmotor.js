// Oefenmotor voor de aardrijkskundelabs Platentektoniek en Sluizen, dijken en polders.
// Een niveau levert met vragen() een pool van vragen. Een ronde trekt daaruit zes vragen.
// Vraagsoorten:
//   keuze: { id, v, goed, fout:[[optie, feedback], ...], uitleg, hint, beeld? }
//   getal: { id, soort:'getal', v, antwoord, eenheid, marge?, fouten?:[[waarde, feedback], ...], uitleg, hint, beeld? }
//   kaart: { id, soort:'kaart', v, goed:'plek', fout:{plek: feedback}, uitleg, hint }
// beeld: { module, p, t, metingen } laat het model zien bij de vraag. De app tekent het.

const hulpNamen = ['Met hulp', 'Minder hulp', 'Zelfstandig'];

/* Keuzes als "Bad A", "Bad B" en "Bad C" staan op volgorde van de letter; andere keuzes worden gehusseld. */
export function keuzeVolgorde(opties) {
  const begin = o => String(o).replace(/[A-Z]$/, '');
  const letters = opties.length > 1 && opties.every(o => /(^| )[A-Z]$/.test(o) && begin(o) === begin(opties[0]));
  return letters ? [...opties].sort() : hussel(opties);
}

export function hussel(items) {
  const kopie = [...items];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// Leest een getal zoals een leerling het typt: komma of punt, spaties, een minteken.
export function leesGetal(tekst) {
  const schoon = String(tekst).trim().replace(/\s/g, '').replace(/−/g, '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(schoon)) return null;
  return Number(schoon);
}

export function getalGoed(invoer, antwoord, marge = 0.02) {
  if (invoer === null || !Number.isFinite(invoer)) return false;
  if (antwoord === 0) return Math.abs(invoer) < 1e-9;
  return Math.abs(invoer - antwoord) <= Math.abs(antwoord) * marge;
}

// Trekt een ronde. Vragen uit de vorige ronde komen pas terug als de pool te klein is.
// De eerste vraag is nooit dezelfde als de laatst gestelde vraag.
export function trekRonde(pool, aantal, vorige = [], laatste = null) {
  const nieuw = hussel(pool.filter(q => !vorige.includes(q.id)));
  const oud = hussel(pool.filter(q => vorige.includes(q.id)));
  const ronde = [...nieuw, ...oud].slice(0, aantal);
  if (ronde.length > 1 && ronde[0].id === laatste) ronde.push(ronde.shift());
  return ronde;
}

const fmt = n => n.toLocaleString('nl-NL', { maximumFractionDigits: 2 });

export function maakOefenen({ panel, levels, sleutel, toonBeeld, rondeGrootte = 6,
  intro = 'Begin bovenaan. Na een reeks goede antwoorden krijg je minder hulp. Bij veel vragen hoort een beeld van het model.' }) {
  const $ = s => panel.querySelector(s);
  let voortgang = {};
  try {
    const opgeslagen = JSON.parse(localStorage.getItem(sleutel));
    if (opgeslagen && typeof opgeslagen === 'object' && !Array.isArray(opgeslagen)) voortgang = opgeslagen;
  } catch {}
  const vorigeRonde = new Map();
  let laatste = null;
  let ronde = null;

  function bewaar() {
    try { localStorage.setItem(sleutel, JSON.stringify(voortgang)); } catch {}
  }

  function start(level) {
    const pool = levels[level].vragen();
    const qs = trekRonde(pool, rondeGrootte, vorigeRonde.get(level) || [], laatste);
    vorigeRonde.set(level, qs.map(q => q.id));
    ronde = { level, qs, index: 0, resultaten: [], hulp: level > 1 ? 1 : 0, reeks: 0 };
    nieuweVraag();
    render(true);
  }

  function nieuweVraag() {
    const vraag = ronde.qs[ronde.index];
    laatste = vraag.id;
    const opties = vraag.soort ? [] : keuzeVolgorde([vraag.goed, ...vraag.fout.map(([optie]) => optie)]);
    ronde.q = { opties, keuze: null, invoer: '', schoon: true, klaar: false, hint: false, status: '', feedback: '' };
  }

  function kies(waarde) {
    if (!ronde?.q || ronde.q.klaar) return;
    ronde.q.keuze = waarde;
    const gekozen = $('#gekozen');
    if (gekozen) gekozen.textContent = 'Gekozen: ' + waarde;
  }

  function beoordeel(vraag, q) {
    if (vraag.soort === 'getal') {
      const waarde = leesGetal(q.invoer);
      if (waarde === null) return { status: 'info', tekst: '<strong>Typ eerst een getal.</strong> Gebruik een komma voor decimalen.' };
      if (getalGoed(waarde, vraag.antwoord, vraag.marge ?? 0.02)) return { goed: true };
      const bekend = (vraag.fouten || []).find(([fout]) => getalGoed(waarde, fout, vraag.marge ?? 0.02));
      return { tekst: bekend ? bekend[1] : 'Je uitkomst klopt nog niet. Controleer de stappen en de eenheid.' };
    }
    if (q.keuze === null) return { status: 'info', tekst: vraag.soort === 'kaart'
      ? '<strong>Kies eerst een plek op de kaart.</strong>' : '<strong>Kies eerst een antwoord.</strong>' };
    if (q.keuze === vraag.goed) return { goed: true };
    if (vraag.soort === 'kaart') return { tekst: vraag.fout?.[q.keuze] || 'Op deze plek gebeurt iets anders.' };
    const fout = vraag.fout.find(([optie]) => optie === q.keuze);
    return { tekst: fout ? fout[1] : 'Dit antwoord past niet bij de vraag.' };
  }

  function overzicht() {
    const volgende = levels.findIndex((_, n) => !voortgang[n]);
    panel.innerHTML = `<section class="card"><div class="kop"><h2 id="vraagkop" tabindex="-1">Leerpad</h2>
      <details class="info"><summary aria-label="Hulp bij oefenen">?</summary><p>Een ronde telt ${rondeGrootte} vragen. Vijf vragen in één keer goed zonder hint betekent beheerst. Een nieuwe ronde geeft zoveel mogelijk andere vragen.</p></details></div>
      <p>${intro}</p>
      <ol class="levels">${levels.map((level, i) => `<li><span class="lvnum">${i + 1}</span><div>
      <strong>${level.title}</strong><p>${level.desc}</p><p>${voortgang[i] ? '✓ Beheerst' : 'Nog te beheersen'}</p></div>
      <button type="button" class="btn ${i === volgende ? '' : 'sec'}" data-level="${i}" aria-label="Start ${level.title}">Start</button></li>`).join('')}</ol></section>`;
    panel.querySelectorAll('[data-level]').forEach(button => button.onclick = () => start(Number(button.dataset.level)));
    toonBeeld(null);
  }

  function resultaat() {
    const score = ronde.resultaten.filter(item => item.schoon).length;
    const grens = Math.min(5, ronde.qs.length);
    const volgende = score >= grens && levels[ronde.level + 1] ? ronde.level + 1 : null;
    panel.innerHTML = `<section class="card"><h2 id="vraagkop" tabindex="-1">Je resultaat</h2>
      <p class="fb ${score >= grens ? 'good' : 'info'}"><strong>${score} van ${ronde.qs.length} in één keer goed.</strong>
      ${score >= grens ? 'Dit niveau is beheerst.' : 'Probeer dit niveau nog eens. Je krijgt dan zoveel mogelijk andere vragen.'}</p>
      <ol>${ronde.resultaten.map(({ v, schoon }) => `<li>${schoon ? '✓ In één keer goed' : '◇ Met herkansing'} · ${v}</li>`).join('')}</ol>
      <div class="antwoordknoppen">${volgende !== null ? `<button type="button" class="btn" id="volgend-niveau">Volgend niveau →</button>` : ''}
      <button type="button" class="btn ${volgende !== null ? 'sec' : ''}" id="opnieuw">Nieuwe ronde</button>
      <button type="button" class="btn sec" id="stop">Terug naar het leerpad</button></div></section>`;
    $('#opnieuw').onclick = () => start(ronde.level);
    if ($('#volgend-niveau')) $('#volgend-niveau').onclick = () => start(volgende);
    toonBeeld(null);
  }

  function vraagScherm() {
    const { q, index, level, hulp } = ronde;
    const vraag = ronde.qs[index];
    const denk = q.hint || hulp === 0 ? vraag.hint : 'Bepaal eerst welke regel of welk deel van het beeld je nodig hebt.';
    let invoer;
    if (vraag.soort === 'getal') {
      invoer = `<h3><span class="num">2</span> Reken en vul in</h3>
        <label class="getalveld" for="getal">Antwoord <span class="getalrij"><input id="getal" type="text" inputmode="decimal" autocomplete="off" value="${q.invoer}" ${q.klaar ? 'disabled' : ''}> <span>${vraag.eenheid || ''}</span></span></label>`;
    } else if (vraag.soort === 'kaart') {
      invoer = `<h3><span class="num">2</span> Kies op de kaart</h3>
        <p>Klik op de wereldkaart op een van de vijf plekken. Druk daarna op Controleer.</p>
        <p id="gekozen" class="gekozen" aria-live="polite">${q.keuze ? 'Gekozen: ' + q.keuze : 'Nog geen plek gekozen.'}</p>`;
    } else {
      invoer = `<h3><span class="num">2</span> Kies je antwoord</h3>
        <div role="group" aria-label="Antwoordkeuzes">${q.opties.map(optie => `<label class="answer">
        <input type="radio" name="keuze" value="${optie.replace(/"/g, '&quot;')}" ${q.keuze === optie ? 'checked' : ''} ${q.klaar ? 'disabled' : ''}> ${optie}</label>`).join('')}</div>`;
    }
    panel.innerHTML = `<section class="card">
      <div class="qhead"><strong>${levels[level].title} · Vraag ${index + 1} van ${ronde.qs.length}</strong>
      <span class="sup"><span aria-hidden="true">${['●●●', '●●○', '●○○'][hulp]}</span> ${hulpNamen[hulp]}</span>
      <button class="btn sec" type="button" id="stop">Stoppen</button></div>
      <h2 id="vraagkop" tabindex="-1">${vraag.v}</h2>
      ${vraag.beeld ? '<p class="beeldwijzer">Gebruik het beeld bij deze vraag.</p>' : ''}
      <form id="antwoord" novalidate><div class="card step"><h3><span class="num">1</span> Denk na</h3><p>${denk}</p></div>
      <div class="card step">${invoer}
      <div class="antwoordknoppen">
        <button class="btn" type="submit" ${q.klaar ? 'disabled' : ''}>Controleer</button>
        ${!q.klaar && hulp === 1 && !q.hint ? '<button class="btn sec" type="button" id="hint">Hint</button>' : ''}
        ${q.klaar ? `<button class="btn sec" type="button" id="next">${index === ronde.qs.length - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
      </div><div class="fb ${q.status}" id="feedback" aria-live="polite" tabindex="-1">${q.feedback}</div></div></form></section>`;
    const form = $('#antwoord');
    form.onchange = event => { if (event.target.name === 'keuze') q.keuze = event.target.value; };
    form.oninput = event => { if (event.target.id === 'getal') q.invoer = event.target.value; };
    form.onsubmit = event => {
      event.preventDefault();
      if (q.klaar) return;
      if (vraag.soort === 'getal') q.invoer = $('#getal').value;
      const uitkomst = beoordeel(vraag, q);
      if (uitkomst.goed) {
        q.klaar = true;
        q.status = 'good';
        q.feedback = '<strong>Goed!</strong> ' + vraag.uitleg;
      } else if (uitkomst.status === 'info') {
        q.status = 'hint';
        q.feedback = uitkomst.tekst;
      } else {
        q.schoon = false;
        q.hint = true;
        q.status = 'bad';
        q.feedback = `<strong>Nog niet goed.</strong> ${uitkomst.tekst} ${vraag.soort === 'getal' ? 'Pas je antwoord aan.' : 'Kies daarna opnieuw.'}`;
      }
      render();
      $('#feedback').focus();
    };
    if ($('#hint')) $('#hint').onclick = () => {
      q.hint = true; q.schoon = false;
      q.status = 'hint'; q.feedback = '<strong>Hint.</strong> Bekijk stap 1.';
      render();
      $('#feedback').focus();
    };
    if ($('#next')) $('#next').onclick = () => {
      ronde.resultaten.push({ v: vraag.v, schoon: q.schoon });
      ronde.reeks = q.schoon ? ronde.reeks + 1 : 0;
      if (!q.schoon) ronde.hulp = Math.max(0, ronde.hulp - 1);
      else if (ronde.hulp < 2 && ronde.reeks >= ronde.hulp + 2) { ronde.hulp += 1; ronde.reeks = 0; }
      ronde.index++;
      if (ronde.index < ronde.qs.length) nieuweVraag();
      else if (ronde.resultaten.filter(item => item.schoon).length >= Math.min(5, ronde.qs.length)) {
        voortgang[ronde.level] = true;
        bewaar();
      }
      render(true);
    };
    toonBeeld(vraag, kies, q);
  }

  function render(focus = false) {
    if (!ronde) overzicht();
    else if (ronde.index === ronde.qs.length) resultaat();
    else vraagScherm();
    if ($('#stop')) $('#stop').onclick = () => { ronde = null; render(true); };
    if (focus) $('#vraagkop')?.focus();
  }

  return { render, stop() { ronde = null; } };
}

export { fmt };
