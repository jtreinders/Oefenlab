'use strict';

(() => {
  const M = Kansmodel, B = Kansbeeld, Q = Kansvragen;
  const klok = window.OefenlabAnimatie;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const {esc, fmt, pct, names} = B;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const experiments = Object.keys(names);
  // Oefenen heeft ook een onderdeel zonder experiment: tellen en kansen berekenen.
  const onderdelen = [...experiments, 'tellen', 'schema'];
  const naam = exp => ({tellen: 'Tellen en kansen', schema: 'Verwachting, toernooien en grafen'})[exp] || names[exp];
  const descriptions = {
    coin: 'Hoe verandert het percentage kop bij 10, 100, 1.000 en 10.000 worpen?',
    dice: 'Welke sommen zie je het vaakst met één, twee of drie dobbelstenen?',
    galton: 'Hoe verandert de verdeling als je de kans op rechts verandert?'
  };
  const levelNames = {vmbo: 'vmbo-TL', havo: 'havo/vwo'};
  const helpNames = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
  const fresh = settings => ({settings: {n: 100, speed: 1, motion: 'auto', ...settings}, proef: null, prediction: ''});
  const state = {
    mode: 'vrij', exp: 'coin', niveau: 'vmbo', ronde: null, uitleg: 0,
    vrij: {coin: fresh({p: 50}), dice: fresh({k: 2}), galton: fresh({rows: 8, p: 50})}
  };
  let mastery = {};
  try { mastery = JSON.parse(localStorage.getItem('kanslab-voortgang')) || {}; } catch {}
  if (typeof mastery !== 'object' || Array.isArray(mastery)) mastery = {};

  let tekenMechanisme, frame = 0, previousTime = null, lessonTimer = 0;
  const current = () => state.vrij[state.exp];
  const direct = () => reduced.matches || current().settings.motion === 'fast';
  const select = (key, label, options, value) => `<label>${label}<select id="${key}" data-setting="${key}">
    ${options.map(([v, name]) => `<option value="${v}" ${v === value ? 'selected' : ''}>${name}</option>`).join('')}
    </select></label>`;
  const numbers = values => values.map(value => [value, fmt(value)]);
  const btn = (id, label, secondary = false) =>
    `<button type="button" class="btn${secondary ? ' sec' : ''}" id="${id}">${label}</button>`;

  function renderControls() {
    const {settings: s} = current();
    $('#viewer-title').textContent = names[state.exp];
    $('#intro').textContent = descriptions[state.exp];
    $('#controls').innerHTML = [
      select('n', 'Aantal herhalingen', numbers([10, 100, 1000, 10000]), s.n),
      state.exp === 'dice' ? select('k', 'Aantal dobbelstenen', numbers([1, 2, 3]), s.k) :
        `<label><span>Kans op ${state.exp === 'coin' ? 'kop' : 'rechts'} <output for="p" id="pout">${s.p}%</output></span>
          <input id="p" data-setting="p" type="range" min="0" max="100" step="5" value="${s.p}" aria-valuetext="${s.p} procent"></label>`,
      state.exp === 'galton' ? select('rows', 'Aantal rijen', numbers([5, 6, 7, 8, 9, 10, 11, 12]), s.rows) : '',
      select('motion', 'Weergave', [['auto', 'Met animatie'], ['fast', 'Snel simuleren']], s.motion),
      select('speed', 'Snelheid', [.5, 1, 2, 4].map(value => [value, fmt(value) + '×']), s.speed)
    ].join('');
    $('#prediction').value = current().prediction;
    $('#combinations').hidden = state.exp !== 'dice' || s.k !== 2;
    tekenMechanisme = B.mechanisme($('#mechanism'), state.exp, s);
    renderMeasurements();
    updateButtons();
  }

  function renderMeasurements() {
    const {settings: s, proef} = current();
    const total = proef?.gedaan || 0;
    $('#counter').textContent = fmt(total) + ' / ' + fmt(s.n);
    const last = B.lastText(state.exp, proef?.laatste);
    $('#last-result').textContent = proef?.laatste ? 'Laatste uitkomst · ' + last : last;
    $('#distribution').innerHTML = B.grafiek(state.exp, s, proef);
    $('#result-table').innerHTML = B.tabel(state.exp, s, proef);
    tekenMechanisme(proef);
  }

  function updateButtons() {
    const {proef, settings} = current();
    const status = proef?.status;
    $('#run').disabled = !!proef;
    $('#pause').disabled = status !== 'loopt';
    $('#resume').disabled = status !== 'pauze';
    $('#reset').disabled = !proef;
    $('#again').disabled = status !== 'klaar';
    $('#speed').disabled = direct();
    const noun = state.exp === 'galton' ? 'balletjes' : 'worpen';
    $('#motion-note').textContent = reduced.matches
      ? 'Verminderde beweging staat aan. De uitkomsten verschijnen zonder animatie.'
      : direct() ? 'De uitkomsten verschijnen in groepen.'
        : settings.n > M.animatielimiet ? 'De eerste ' + M.animatielimiet + ' ' + noun + ' zie je één voor één. Daarna gaat de proef sneller.' : '';
    let statusText = 'Start de proef om uitkomsten te meten.';
    if (status === 'loopt') statusText = 'De proef loopt.';
    if (status === 'pauze') statusText = 'Gepauzeerd na ' + fmt(proef.gedaan) + ' ' + noun + '.';
    if (status === 'klaar') {
      statusText = 'Klaar. ' + fmt(proef.gedaan) + ' ' + noun + ' geteld.';
      if (state.exp === 'coin') statusText += ' Kop: ' + pct(proef.counts[1] / proef.gedaan) + '.';
    }
    $('#status').textContent = statusText;
  }

  function stopFrame() {
    klok.cancelFrame(frame);
    frame = 0;
    previousTime = null;
  }

  function planFrame() {
    if (!frame && state.mode === 'vrij' && !document.hidden && current().proef?.status === 'loopt') {
      frame = klok.frame(tick);
    }
  }

  function tick(time) {
    frame = 0;
    const {proef, settings} = current();
    const total = proef.gedaan;
    M.stap(proef, previousTime === null ? 0 : Math.min(64, time - previousTime),
      {snelheid: settings.speed, direct: direct()});
    previousTime = time;
    if (proef.gedaan !== total) renderMeasurements();
    else tekenMechanisme(proef);
    if (proef.status === 'klaar') {
      const wasOnPause = document.activeElement === $('#pause');
      updateButtons();
      if (wasOnPause) $('#again').focus();
    } else planFrame();
  }

  function startProef() {
    stopFrame();
    const data = current();
    data.proef = M.maakProef(state.exp, data.settings);
    renderMeasurements();
    updateButtons();
    planFrame();
  }

  function pauseProef() {
    if (current().proef?.status !== 'loopt') return;
    M.statusKnop(current().proef, 'pauze');
    stopFrame();
    updateButtons();
  }

  function focusWhenDisabled(el, next) {
    // Een zojuist gebruikte knop kan door deze handeling uitgeschakeld zijn.
    if (document.activeElement === el || document.activeElement === document.body) $(next).focus();
  }

  $('#run').onclick = () => { startProef(); focusWhenDisabled($('#run'), '#pause'); };
  $('#again').onclick = () => { startProef(); focusWhenDisabled($('#again'), '#pause'); };
  $('#pause').onclick = () => { pauseProef(); focusWhenDisabled($('#pause'), '#resume'); };
  $('#resume').onclick = () => {
    M.statusKnop(current().proef, 'verder');
    updateButtons();
    planFrame();
    focusWhenDisabled($('#resume'), '#pause');
  };
  $('#reset').onclick = () => {
    stopFrame();
    current().proef = null;
    renderMeasurements();
    updateButtons();
    focusWhenDisabled($('#reset'), '#run');
  };
  $('#experiment').onchange = event => {
    pauseProef();
    state.exp = event.target.value;
    renderControls();
  };
  $('#prediction').oninput = event => { current().prediction = event.target.value; };
  const freeViewer = $('#vrij .viewer-card');
  $('#vrij .left').addEventListener('focusin', ({target}) => {
    if (!target.matches(':focus-visible') || getComputedStyle(freeViewer).position !== 'sticky') return;
    klok.frame(() => {
      if (document.activeElement !== target) return;
      const {top, bottom} = target.getBoundingClientRect();
      const headerBottom = freeViewer.getBoundingClientRect().bottom;
      if (top < headerBottom + 6) window.scrollBy(0, top - headerBottom - 6);
      else if (bottom > innerHeight - 6) window.scrollBy(0, bottom - innerHeight + 6);
    });
  });
  $('#controls').oninput = event => {
    const {setting} = event.target.dataset;
    if (!setting) return;
    const data = current();
    data.settings[setting] = setting === 'motion' ? event.target.value : Number(event.target.value);
    if (setting === 'p') {
      $('#pout').value = data.settings.p + '%';
      event.target.setAttribute('aria-valuetext', data.settings.p + ' procent');
    }
    if (!['speed', 'motion'].includes(setting)) {
      stopFrame();
      data.proef = null;
      $('#combinations').hidden = state.exp !== 'dice' || data.settings.k !== 2;
      tekenMechanisme = B.mechanisme($('#mechanism'), state.exp, data.settings);
      renderMeasurements();
    }
    updateButtons();
  };
  reduced.addEventListener('change', () => { updateButtons(); planFrame(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopFrame();
      stopLesson();
    } else planFrame();
  });

  const tabs = $$('[role=tab]');
  function setMode(mode) {
    if (state.mode === 'vrij' && mode !== 'vrij') pauseProef();
    if (state.mode === 'uitleg' && mode !== 'uitleg') stopLesson();
    state.mode = mode;
    tabs.forEach(tab => {
      const id = tab.getAttribute('aria-controls');
      const selected = mode === id;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      $('#' + id).hidden = !selected;
    });
    document.body.classList.toggle('vraag-actief', mode === 'oefen' && !!state.ronde && !state.ronde.klaar);
    if (mode === 'oefen') renderPractice();
    if (mode === 'uitleg') renderLesson();
    if (mode === 'vrij') planFrame();
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => setMode(tab.getAttribute('aria-controls'));
    tab.onkeydown = event => {
      const next = {ArrowLeft: (i + tabs.length - 1) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    };
  });

  function masteryKey(exp) { return state.niveau + '-' + exp; }

  function bestScore(exp) {
    const score = mastery[masteryKey(exp)];
    return Number.isInteger(score) && score >= 0 && score <= Q.rondeLengte ? score : 0;
  }

  function renderPath() {
    const next = onderdelen.find(exp => bestScore(exp) < Q.grens);
    const examples = ['Kans op kop en relatieve frequentie', 'Ogen, sommen en combinaties', 'Routes, eindvakken en kansen', 'Rooster, boomdiagram, telregels en kansen berekenen', 'Verwacht aantal, competitie, afvalsysteem, kortste route en stroomdiagram'];
    $('#oefen').innerHTML = `<div class="layout"><div class="left"><section class="card">
      <h2>Leerpad</h2><p>Je begint met hulp. Gaat het goed, dan krijg je minder hulp. Maak je een fout, dan krijg je meer hulp.</p>
      ${select('level', 'Niveau', Object.entries(levelNames), state.niveau)}
      <ol class="path">${onderdelen.map((exp, i) => {
        const best = bestScore(exp);
        const mastered = best >= Q.grens;
        return `<li class="${mastered ? 'mastered' : ''} ${exp === next ? 'next' : ''}">
          <span class="lvnum" aria-hidden="true">${mastered ? '✓' : i + 1}</span>
          <span class="lvtxt"><strong>${naam(exp)}</strong><span class="small">${examples[i]}</span></span>
          <span class="lvact">${btn('start-' + exp, 'Start', exp !== next)}
            <span class="small">${mastered ? 'Beheerst · ' : ''}${best ? best + ' van 10 foutloos' : 'Nog niet gedaan'}</span></span></li>`;
      }).join('')}</ol></section></div>
      <aside class="viewer-card summary-text"><h2>Zo werkt een ronde</h2>
      <p>Je maakt tien vragen. Bij acht of meer foutloze antwoorden beheers je het onderdeel.</p>
      <p>Bij een voorspelling zie je de voorbeeldproef na je eerste antwoord.</p></aside></div>`;
    $('#level').onchange = event => {
      state.niveau = event.target.value;
      renderPath();
      $('#level').focus();
    };
    onderdelen.forEach(exp => $('#start-' + exp).onclick = () => startRound(exp));
  }

  function startRound(exp) {
    state.ronde = {
      exp, questions: Q.maakRonde(exp, state.niveau, Math.floor(Math.random() * 2 ** 32)),
      index: 0, hulp: 0, reeks: 0, resultaten: [], hints: 0
    };
    newQuestion();
  }

  function newQuestion() {
    Object.assign(state.ronde, {draft: '', hint: false, fout: false, goed: false, feedback: null});
    renderPractice();
    $('#question').focus();
  }

  function renderExample(example) {
    const {exp, data, style} = example;
    if (style === 'tabel') return `<div class="summary-text">${B.tabel(exp, data.settings, data)}</div>`;
    const graph = B.grafiek(exp, data.settings, data, {observedOnly: style === 'meting'});
    return graph + (style === 'meting' ? `<details class="summary-text uitklap">
      <summary>Bekijk de meetwaarden</summary>${B.tabel(exp, data.settings, data)}</details>` : '');
  }

  function renderPractice() {
    const r = state.ronde;
    document.body.classList.toggle('vraag-actief', !!r && !r.klaar);
    if (!r) return renderPath();
    if (r.klaar) return renderRoundResult(r);
    const q = r.questions[r.index];
    const example = r.feedback?.status === 'goed' || r.fout ? (q.after || q.before) : q.before;
    const hulp = r.hulp;
    const feedback = r.feedback;
    const disabled = r.goed ? 'disabled' : '';
    $('#oefen').innerHTML = `<div class="layout"><div class="left"><section class="card">
      <div class="qhead"><span>${naam(r.exp)} · ${levelNames[state.niveau]}</span><span class="grow"></span>
        <button type="button" id="stop-round" class="link">Stoppen</button></div>
      <div class="qhead"><span class="score">Vraag ${r.index + 1} van ${Q.rondeLengte}</span>
        <span class="sup">${helpNames.map((_, i) => `<i aria-hidden="true" class="${i < 3 - hulp ? 'on' : ''}"></i>`).join('')} ${helpNames[hulp]}</span></div>
      <div class="prompt"><p class="small">${q.type}</p><h3 id="question" tabindex="-1">${esc(q.text)}</h3></div>
      ${hulp === 0 ? `<h3><span class="num">1</span> Denk na</h3><p class="hand">${esc(q.hint)}</p>` : ''}
      <form class="step" id="answer-form" novalidate>
        <h3><span class="num">${hulp === 0 ? 2 : 1}</span> Geef je antwoord</h3>
        ${q.options ? `<fieldset class="answers" aria-label="Antwoord">${q.options.map((option, i) =>
          `<label><input name="answer" type="radio" value="${i}" ${String(i) === r.draft ? 'checked' : ''} ${disabled}> ${esc(option)}</label>`).join('')}</fieldset>`
        : `<label for="answer">Antwoord${q.eenheid ? ' (' + q.eenheid + ')' : ''}</label><div class="inrow">
          <input id="answer" name="answer" type="text" inputmode="decimal" value="${esc(r.draft)}" ${disabled}></div>`}
        <div class="actions">
          <button type="submit" class="btn" ${disabled}>Controleer</button>
          ${hulp === 1 && !r.goed ? btn('hint', 'Hint', true) : ''}
          ${r.fout && !r.goed ? btn('retry', 'Opnieuw', true) : ''}
          ${r.goed ? btn('next-question', r.index + 1 === Q.rondeLengte ? 'Bekijk je resultaat' : 'Volgende vraag →', true) : ''}
        </div>
        ${r.hint ? `<p class="hand">${esc(q.hint)}</p>` : ''}
        <div id="feedback" class="fb" role="status" tabindex="-1"></div>
      </form></section></div>
      <aside class="viewer-card"><div class="viewer-heading"><h2>${q.after && example ? 'Voorbeeldproef' : 'Bij de vraag'}</h2></div>
        ${example ? renderExample(example) : `<div class="summary-text"><p>${q.after ? 'Geef eerst je voorspelling. Daarna zie je een voorbeeldproef.' : 'Gebruik de gegevens in de vraag.'}</p></div>`}</aside></div>`;
    $('#stop-round').onclick = () => {
      state.ronde = null;
      renderPractice();
      $('#start-' + r.exp).focus();
    };
    $('#answer-form').oninput = event => { r.draft = event.target.value; };
    $('#answer-form').onsubmit = event => {
      event.preventDefault();
      if (r.goed) return;
      r.helpChange = false;
      r.feedback = Q.controleer(q, r.draft);
      if (r.feedback.status === 'fout') r.fout = true;
      if (r.feedback.status === 'goed') r.goed = true;
      renderPractice();
      $('#feedback').focus();
    };
    if ($('#hint')) $('#hint').onclick = () => {
      if (!r.hint) r.hints++;
      r.hint = true;
      renderPractice();
      $('#hint').focus();
    };
    if ($('#retry')) $('#retry').onclick = () => {
      r.draft = '';
      r.feedback = null;
      renderPractice();
      $('[name=answer]').focus();
    };
    if ($('#next-question')) $('#next-question').onclick = () => {
      r.resultaten.push({type: q.type, goed: !r.fout});
      const nextHelp = Q.pasHulpAan(r.hulp, r.reeks, !r.fout);
      r.index++;
      if (r.index === Q.rondeLengte) {
        r.klaar = true;
        const goed = r.resultaten.filter(item => item.goed).length;
        mastery[masteryKey(r.exp)] = Math.max(bestScore(r.exp), goed);
        try { localStorage.setItem('kanslab-voortgang', JSON.stringify(mastery)); } catch {}
        renderPractice();
        $('#round-result').focus();
      } else {
        r.helpChange = nextHelp.hulp !== r.hulp;
        Object.assign(r, nextHelp);
        newQuestion();

      }
    };
    if (r.helpChange && !feedback) {
      $('#feedback').classList.add('info');
      $('#feedback').textContent = 'Hulp bij deze vraag · ' + helpNames[r.hulp];
    }
    if (feedback) {
      const el = $('#feedback');
      el.classList.add({goed: 'good', fout: 'bad', leeg: 'warn'}[feedback.status]);
      const label = {goed: 'Goed!', fout: 'Niet goed.', leeg: 'Controleer je invoer.'}[feedback.status];
      el.innerHTML = `<strong>${label}</strong> ${esc(feedback.uitleg)}${feedback.status === 'fout' ? ' Probeer het nog eens.' : ''}`;
    }
  }

  function renderRoundResult(r) {
    const goed = r.resultaten.filter(item => item.goed).length;
    $('#oefen').innerHTML = `<div class="layout"><section class="card">
      <h2 id="round-result" tabindex="-1">Resultaat · ${naam(r.exp)}</h2>
      <div class="sumgrid"><div><b>${goed}</b>foutloos</div><div><b>${Q.rondeLengte - goed}</b>met een fout</div><div><b>${r.hints}</b>hints</div></div>
      ${goed >= Q.grens ? '<div class="fb good"><strong>Onderdeel beheerst.</strong> Je kunt verder met een ander onderdeel.</div>'
        : '<div class="fb bad"><strong>Nog niet gehaald.</strong> Je hebt acht foutloze vragen nodig. Oefen dit onderdeel nog een keer.</div>'}
      <ul class="reslist">${r.resultaten.map(item => `<li><span class="mk ${item.goed ? 'ok' : 'no'}" aria-hidden="true">${item.goed ? '✓' : '✗'}</span>
        ${item.type} · ${item.goed ? 'foutloos' : 'met een fout'}</li>`).join('')}</ul>
      <div class="actions">${btn('back-path', 'Naar het leerpad')}${btn('repeat-round', 'Oefen opnieuw', true)}</div>
      </section></div>`;
    $('#back-path').onclick = () => {
      state.ronde = null;
      renderPractice();
      $('#start-' + r.exp).focus();
    };
    $('#repeat-round').onclick = () => startRound(r.exp);
  }

  const coinExample = M.maakProef('coin', {n: 10, p: 50});
  [1, 1, 0, 1, 0, 0, 1, 0, 1, 1].forEach(index => M.boek(coinExample, {index}));
  const largeExample = M.simulate('coin', {n: 1000, p: 50}, M.toevalMetZaad(6543));
  const galtonExample = M.maakProef('galton', {n: 10, rows: 5, p: 50});
  const rechts = [1, 0, 1, 0, 0];
  M.boek(galtonExample, {rechts, index: M.som(rechts)});
  const lessons = [
    {id: 'toeval', title: 'Wat is toeval?', text: 'Bij toeval kun je vóór de proef niet met zekerheid zeggen wat er gebeurt. Bij een muntworp kun je wel de mogelijke uitkomsten noemen.',
      exp: 'coin', settings: coinExample.settings, caption: 'De munt kan op kop of munt landen.'},
    {id: 'uitkomst', title: 'Wat is een uitkomst?', text: 'Een uitkomst is wat er bij één proef gebeurt. Bij een muntworp is dat kop of munt. Met twee dobbelstenen kun je de geworpen ogen opschrijven en de som berekenen.',
      exp: 'dice', settings: {k: 2}, data: {laatste: {ogen: [2, 5]}}, caption: 'Deze worp geeft 2 en 5 ogen. De som is 7.'},
    {id: 'theoretisch', title: 'Wat is theoretische kans?', text: 'De theoretische kans volgt uit het kansmodel. Als alle uitkomsten even waarschijnlijk zijn, deel je het aantal gunstige uitkomsten door het aantal mogelijke uitkomsten.',
      html: () => B.grafiek('coin', coinExample.settings, null), caption: 'Een eerlijke munt heeft één kant met kop en twee even waarschijnlijke kanten. De kans op kop is 1/2 = 50%.'},
    {id: 'experimenteel', title: 'Wat is experimentele kans?', text: 'Voer dezelfde proef meerdere keren uit en tel hoe vaak de uitkomst voorkomt. De experimentele kans is een schatting op basis van die metingen.',
      html: () => B.tabel('coin', coinExample.settings, coinExample), caption: 'In deze proef viel 6 keer kop en 4 keer munt.'},
    {id: 'relatief', title: 'Wat is relatieve frequentie?', text: 'De relatieve frequentie is het deel van alle waarnemingen waarin de gekozen uitkomst voorkomt. Deel het aantal gunstige uitkomsten door het totale aantal waarnemingen. Vermenigvuldig met 100% om het deel als percentage te schrijven.',
      html: () => B.grafiek('coin', coinExample.settings, coinExample), caption: '6 van de 10 worpen geven kop. De relatieve frequentie is 6 ÷ 10 × 100% = 60%.'},
    {id: 'herhalingen', title: 'Meer herhalingen', text: 'Eén worp telt bij 1.000 worpen minder zwaar mee dan bij 10. Daardoor is de relatieve frequentie doorgaans stabieler. Soms ligt een kleine steekproef toevallig dichter bij de theoretische kans dan een grotere.',
      html: () => B.grafiek('coin', largeExample.settings, largeExample), caption: 'Blauw toont het percentage kop tot die worp. De gestreepte lijn blijft op 50%.'},
    {id: 'zeven', title: 'Waarom komt 7 vaker voor dan 2?', text: 'Met twee eerlijke dobbelstenen zijn er 36 even waarschijnlijke paren. Zes paren geven som 7 en één paar geeft som 2. De kans op 7 is dus 6/36 en de kans op 2 is 1/36.',
      html: B.combinatietabel, caption: 'Lees de eerste dobbelsteen links en de tweede bovenaan.'},
    {id: 'boom', title: 'Tellen met een boomdiagram', text: 'Kies je eerst een voorgerecht (2 soorten) en dan een hoofdgerecht (3 soorten), dan zijn er 2 × 3 = 6 menu’s. Eerst … en dan …: vermenigvuldig. Het een óf het ander: tel op.',
      html: () => `<p class="summary-text">soep → vis · vlees · vega<br>salade → vis · vlees · vega<br><b>2 × 3 = 6 menu’s</b></p>`, caption: 'Vermenigvuldigingsregel en somregel.'},
    {id: 'herhaling', title: 'Met en zonder herhaling', text: 'Een pincode van 4 cijfers waarin cijfers vaker mogen: 10 × 10 × 10 × 10 = 10.000. Mogen de cijfers niet herhalen, dan wordt het aantal keuzes elke plek één kleiner: 10 × 9 × 8 × 7 = 5.040.',
      html: () => `<p class="summary-text">met herhaling: <b>10 × 10 × 10 × 10</b><br>zonder herhaling: <b>10 × 9 × 8 × 7</b></p>`, caption: 'Mag hetzelfde nog een keer gekozen worden?'},
    {id: 'tellen', title: 'Kans berekenen door te tellen', text: 'Zijn alle uitkomsten even waarschijnlijk, dan is de kans = aantal gunstige uitkomsten : aantal mogelijke uitkomsten. Kans op dubbel met twee dobbelstenen: 6 van de 36, dus 1/6 ≈ 16,67%.',
      html: B.combinatietabel, caption: 'Tel de gunstige vakjes in het rooster.'},
    {id: 'verwacht', title: 'Verwacht aantal en toernooien', text: 'Verwacht aantal = kans × aantal keer: bij 20% kans en 50 keer verwacht je 10 keer. Halve competitie met n teams: n × (n − 1) : 2 wedstrijden. Hele competitie: n × (n − 1). Afvalsysteem: er valt per wedstrijd één speler af, dus n − 1 wedstrijden.',
      html: () => `<p class="summary-text">6 teams, halve competitie: <b>6 × 5 : 2 = 15</b><br>hele competitie: <b>6 × 5 = 30</b><br>afvalsysteem met 8 spelers: <b>7 wedstrijden</b></p>`, caption: 'Tellen bij toernooien.'},
    {id: 'graaf', title: 'Grafen', text: 'Een graaf bestaat uit punten en lijnen, bijvoorbeeld plaatsen en wegen. Bij een pijl mag je maar één kant op. Zoek de kortste route door alle mogelijke routes te vergelijken. Een stamboom en een stroomdiagram zijn ook schema’s met punten en lijnen.',
      html: () => `<p class="summary-text">A–B 4 · B–D 5 · A–C 3 · C–D 7<br>via B: <b>4 + 5 = 9</b> · via C: <b>3 + 7 = 10</b><br>kortste route: <b>A-B-D, 9 km</b></p>`, caption: 'Vergelijk de routes.'},
    {id: 'binomiaal', title: 'Hoe ontstaat de binomiale verdeling?', text: 'Bij iedere rij kiest een balletje onafhankelijk links of rechts, met steeds dezelfde kans op rechts. Het eindvak telt hoeveel keer het balletje rechts ging. Meerdere routes kunnen bij hetzelfde vak uitkomen.',
      exp: 'galton', settings: galtonExample.settings, data: galtonExample,
      html: () => B.grafiek('galton', galtonExample.settings, null),
      caption: 'Deze route gaat twee keer rechts. Bij vijf rijen zijn er tien routes naar vak 2. Iedere route met k stappen rechts heeft kans pᵏ × (1 − p)ⁿ⁻ᵏ. Hier is p de kans op rechts en n het aantal rijen. Vermenigvuldig de kans op één route met het aantal routes naar vak k.'}
  ];

  function stopLesson() {
    klok.clear(lessonTimer);
    lessonTimer = 0;
    if ($('#play')) $('#play').textContent = 'Speel alles af';
  }

  function playLesson() {
    lessonTimer = klok.timeout(() => {
      if (state.uitleg + 1 < lessons.length) state.uitleg++;
      if (state.uitleg + 1 < lessons.length) playLesson();
      else stopLesson();
      renderLesson();
    }, 6500);
  }

  function renderLesson() {
    const i = state.uitleg;
    const step = lessons[i];
    const activeId = document.activeElement?.id;
    $('#uitleg').innerHTML = `<div class="layout"><section class="card walk">
      <h2>Stap voor stap</h2>
      <div class="wprog">Stap ${i + 1} van ${lessons.length}
        <div class="wdots" role="group" aria-label="Kies een stap">${lessons.map((item, j) =>
          `<button type="button" data-step="${j}" aria-label="Stap ${j + 1} · ${item.title}" ${j === i ? 'aria-current="step"' : ''}></button>`).join('')}</div></div>
      <div class="wstep" aria-live="polite"><h3>${step.title}</h3><p>${step.text}</p></div>
      ${UitlegHulp.html(step.id, HULP_KANS, {titel: step.title, laatste: i === lessons.length - 1})}
      <div class="actions">
        <button type="button" class="btn sec" id="lesson-prev" ${i === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="lesson-next" ${i === lessons.length - 1 ? 'disabled' : ''}>Volgende →</button>
        ${!reduced.matches ? btn('play', lessonTimer ? 'Pauzeren' : 'Speel alles af', true) : ''}
      </div>
      </section><section class="viewer-card"><div class="viewer-heading"><h2>Voorbeeld</h2></div>
      ${step.exp ? '<div id="lesson-mechanism" class="summary-text"></div>' : ''}
      ${step.html ? '<div class="summary-text">' + step.html() + '</div>' : ''}
      <div class="caption">${step.caption}</div></section></div>`;
    if (step.exp) B.mechanisme($('#lesson-mechanism'), step.exp, step.settings)(step.data);
    const go = (index, focus) => {
      stopLesson();
      state.uitleg = Math.max(0, Math.min(lessons.length - 1, index));
      renderLesson();
      const target = $(focus);
      (target && !target.disabled ? target : $('[data-step="' + state.uitleg + '"]')).focus();
    };
    $('#lesson-prev').onclick = () => go(i - 1, '#lesson-prev');
    $('#lesson-next').onclick = () => go(i + 1, '#lesson-next');
    $$('[data-step]').forEach(dot => dot.onclick = () => go(Number(dot.dataset.step), '[data-step="' + dot.dataset.step + '"]'));
    if ($('#play')) $('#play').onclick = () => {
      if (lessonTimer) stopLesson();
      else {
        if (i === lessons.length - 1) state.uitleg = 0;
        playLesson();
      }
      renderLesson();
      $('#play').focus();
    };
    $('#uitleg').onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      go(i + (event.key === 'ArrowLeft' ? -1 : 1), '#lesson-' + (event.key === 'ArrowLeft' ? 'prev' : 'next'));
    };
    UitlegHulp.koppel({gaNaar: gaNaarStap});
    if (['play', 'lesson-next', 'lesson-prev'].includes(activeId) && !$('#' + activeId)?.disabled) {
      $('#' + activeId)?.focus();
    }
  }
  // Hulpknoppen (gedeeld/uitleghulp.js): spring naar een stap via zijn vaste ID; hulp openen stopt het afspelen.
  function gaNaarStap(id) {
    const index = lessons.findIndex(les => les.id === id);
    if (index < 0) return;
    stopLesson();
    state.uitleg = index;
    renderLesson();
  }
  document.addEventListener('click', event => {
    if (lessonTimer && event.target.closest('.uh-knop')) stopLesson();
  });
  reduced.addEventListener('change', () => {
    if (state.mode === 'uitleg') { stopLesson(); renderLesson(); }
  });

  $('#dice-combinations').innerHTML = B.combinatietabel();
  renderControls();
  const terug = UitlegHulp.hervat();
  if (terug) { gaNaarStap(terug); setMode('uitleg'); }
})();
