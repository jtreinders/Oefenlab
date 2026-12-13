export const $ = (selector, root = document) => root.querySelector(selector);
export const fmt = new Intl.NumberFormat('nl-NL',{maximumFractionDigits:2}).format;
export const option = (value,label) => `<option value="${value}">${label}</option>`;
export const field = (name,label,options) => `<label class="veld">${label}<select name="${name}">${options}</select></label>`;
export const controls = (html) => `<div class="lab-controls">${html}</div>`;
export const button = (action, label, primary = false) => `<button class="btn${primary?'':' sec'}" type="button" data-action="${action}">${label}</button>`;
export const help = (label, text) => `<details class="info"><summary aria-label="${label}">?</summary><p>${text}</p></details>`;
export const head = (title, helpLabel, helpText) => `<div class="kop"><h2>${title}</h2>${help(helpLabel,helpText)}</div>`;
export const range = (name,title,min,max,step=1) => `<label class="veld">${title} <output data-value="${name}"></output><input name="${name}" type="range" min="${min}" max="${max}" step="${step}"></label>`;
export const tasks = entries => entries.map(([title,setup,state,prompt,answers,correct,hint,why,advanced]) =>
  ({title,setup,state,prompt,answers,correct,hint,why,advanced}));

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function write(key, value) {
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { /* Het lab werkt ook zonder opslag. */ }
}

export function mount(app) {
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const panels = Object.fromEntries(tabs.map(tab => [tab.dataset.tab,document.getElementById(tab.getAttribute('aria-controls'))]));
  const canvas = $('#beeld');
  const ctx = canvas.getContext('2d');
  const viewer = $('#viewer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = document.body.dataset.lab;
  const settings = key+'-instellingen';
  const progress = key+'-voortgang';
  const best = read(progress,{});
  const free = app.restore(read(settings,{}));
  let level = free.level;
  let mode = '';
  let step = 0;
  let round = null;
  const rounds = {basis:null,verdieping:null};
  let timer = null;
  let activeAnimation = null;
  let frame = null;
  let motion = null;


  const api = {
    free, canvas, ctx,
    get level() { return level; },
    get mode() { return mode; },
    get playing() { return activeAnimation; },
    get reduced() { return reduced.matches; },
    repaint(phase) {
      app.paint(ctx,displayState(),phase,api);
    },
    refresh() {
      if (mode === 'vrij') {
        app.sync(panels.vrij,free,api);
        write(settings,free);
      }
      show();
    },
    sequence(name, ms, tick) {
      if (activeAnimation === name) { stop(); return; }
      stop();
      if (reduced.matches || document.hidden) { tick(); return; }
      activeAnimation = name;
      timer = setInterval(() => {
        if (document.hidden) { stop(); return; }
        tick();
      },ms);
      updatePlayButtons();
    },
    animate(name) {
      if (activeAnimation === name) { stop(false); return; }
      stop();
      if (reduced.matches || document.hidden) return;
      activeAnimation = name;
      let start;
      motion = (now) => {
        start ??= now;
        api.repaint((now-start)/1000);
        frame = requestAnimationFrame(motion);
      };
      frame = requestAnimationFrame(motion);
      updatePlayButtons();
    },
    stop
  };

  function updatePlayButtons() {
    for (const control of document.querySelectorAll('[data-play]')) {
      const playing = control.dataset.play === activeAnimation;
      control.textContent = playing ? 'Pauzeren' : control.dataset.label;
      control.setAttribute('aria-pressed',String(playing));
    }
  }

  function stop(reset = true) {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    const repaint = motion !== null;
    activeAnimation = null;
    motion = null;
    if (repaint && reset) api.repaint();
    updatePlayButtons();
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && motion) stop();
  });
  observer.observe(viewer);
  document.addEventListener('visibilitychange',() => { if (document.hidden) stop(); });
  reduced.addEventListener('change',() => { if (reduced.matches) stop(); api.refresh(); });

  function displayState() {
    if (mode === 'uitleg') return app.lessons[step].state;
    if (mode === 'oefen') {
      if (!round?.inspected || round.done) return null;
      const task = app.tasks[round.index];
      return round.view ? task.alternate.state : task.state;
    }
    return free;
  }

  function show() {
    const state = displayState();
    viewer.hidden = !state;
    for (const toolbar of viewer.querySelectorAll('[data-free-toolbar]')) toolbar.hidden = mode !== 'vrij';
    if (!state) return;
    api.repaint();
    const [title, description, legend] = app.caption(state,api);
    $('#beeld').setAttribute('aria-label',title);
    $('#legenda').innerHTML = legend ?? '';
    $('#caption').replaceChildren(Object.assign(document.createElement('strong'),{textContent:title}),
      document.createElement('br'),document.createTextNode(description));
    updatePlayButtons();
  }

  function switchMode(next) {
    stop();
    mode = next;
    for (const tab of tabs) {
      const selected = tab.dataset.tab === next;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected',String(selected));
      panels[tab.dataset.tab].hidden = !selected;
    }
    if (next === 'uitleg') renderLesson();
    if (next === 'oefen') renderPractice();
    if (next === 'vrij') api.refresh();
    else show();
  }

  for (const tab of tabs) {
    tab.addEventListener('click',() => switchMode(tab.dataset.tab));
    tab.addEventListener('keydown',event => {
      const offsets = {ArrowLeft:-1,ArrowRight:1};
      const index = tabs.indexOf(tab);
      if (!Object.hasOwn(offsets,event.key) && !['Home','End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1)
        : tabs[(index+offsets[event.key]+tabs.length)%tabs.length];
      next.click();
      next.focus();
    });
  }

  const levelSelect = $('#niveau');
  levelSelect.value = level;
  levelSelect.addEventListener('change',() => {
    rounds[level] = round;
    free.level = level = levelSelect.value;
    round = rounds[level];
    write(settings,free);
    if (mode === 'oefen') renderPractice();
    if (mode === 'uitleg') renderLesson();
    api.refresh();
  });

  function renderLesson() {
    const lesson = app.lessons[step];
    const panel = panels.uitleg;
    panel.innerHTML = `<section class="card walk" aria-label="Stap voor stap">
      <h2>Stap voor stap</h2>
      <div class="lab-controls" role="group" aria-label="Kies een voorbeeld">
      ${app.lessons.map((item,index) => `<button class="chipbtn" type="button" data-step="${index}" aria-pressed="${index===step}">${item.short}</button>`).join('')}
      </div>
      <p class="small">Stap ${step+1} van ${app.lessons.length}</p>
      <div class="wstep"><h3>${lesson.title}</h3><p>${lesson.text}</p>
      ${level === 'verdieping' && lesson.advanced ? `<p><strong>Verdieping.</strong> ${lesson.advanced}</p>` : ''}</div>
      <div class="lab-controls">${button('lesson-prev','← Vorige')}${button('lesson-next','Volgende →',true)}
      <button type="button" class="btn sec" data-action="lesson-play" data-play="lesson" data-label="Speel alles af">Speel alles af</button></div>
      </section>${app.reference}`;
    $('[data-action=lesson-prev]',panel).disabled = step === 0;
    $('[data-action=lesson-next]',panel).disabled = step === app.lessons.length-1;
    updatePlayButtons();
  }

  function go(to, focus) {
    step = to;
    renderLesson();
    show();
    const target = focus ? $(focus,panels.uitleg) : null;
    if (target?.disabled) $('.wstep h3',panels.uitleg).setAttribute('tabindex','-1');
    (target?.disabled ? $('.wstep h3',panels.uitleg) : target)?.focus();
  }

  panels.uitleg.addEventListener('click',event => {
    const control = event.target.closest('button');
    if (!control) return;
    if (control.hasAttribute('data-step')) {
      stop();
      go(+control.dataset.step,`[data-step="${control.dataset.step}"]`);
    } else if (control.dataset.action === 'lesson-play') {
      if (activeAnimation !== 'lesson' && step === app.lessons.length-1) go(0,'[data-play=lesson]');
      api.sequence('lesson',3500,() => {
        const focus = document.activeElement?.dataset.play === 'lesson' ? '[data-play=lesson]' : null;
        go(Math.min(app.lessons.length-1,step+1),focus);
        if (step === app.lessons.length-1) stop();
      });
    } else {
      stop();
      go(step+(control.dataset.action==='lesson-next'?1:-1),`[data-action="${control.dataset.action}"]`);
    }
  });

  function renderPractice() {
    const panel = panels.oefen;
    if (!round || round.done) {
      panel.innerHTML = `<section class="card"><h2>${round?.done?'Je resultaat':'Leerpad'}</h2>
        ${round?.done ? `<p><strong>${round.first} van ${app.tasks.length} in één keer goed.</strong>
        ${round.first>=5?'Je beheerst deze onderzoeksronde.':'Herhaal de ronde en gebruik de aanwijzingen.'}</p>`
        : '<p>Onderzoek het beeld en kies welke conclusie bij je waarneming past. De hulp past zich aan je antwoorden aan.</p>'}
        <ol class="onderzoekspad">${app.tasks.map((task,index) => `<li>${task.title}${round?.done ? (round.results[index]?' · ✓ in één keer goed':' · verbeterd na feedback') : ''}</li>`).join('')}</ol>
        <p class="small">Beste resultaat op dit niveau: ${best[level] ?? 0} van ${app.tasks.length} in één keer goed.</p>
        <div>${button('start',round?.done?'Opnieuw':'Start',true)}</div></section>`;
      return;
    }

    const task = app.tasks[round.index];
    const question = level === 'verdieping' && task.advanced ? task.advanced : task;
    const hint = round.hint || round.support === 2;
    panel.innerHTML = `<div class="qhead"><span>Opdracht ${round.index+1} van ${app.tasks.length}</span>
      <span class="sup"><span aria-hidden="true">${'●'.repeat(round.support+1)}${'○'.repeat(2-round.support)}</span> ${['Zelfstandig','Minder hulp','Met hulp'][round.support]}</span>
      ${button('stop','Stoppen')}</div>
      <section class="card step ${round.inspected?'done':''}">
      <h3><span class="num">1</span> ${task.title}</h3><p>${task.setup}</p>
      ${round.inspected ? `<div class="lab-controls">
        ${task.alternate ? `<button class="btn sec" type="button" data-action="inspect-alternate">${round.view ? 'Terug naar eerste beeld' : task.alternate.label}</button>` : ''}
        <a class="bron" href="#viewer">Bekijk het beeld ↑</a></div>` : `<div>${button('inspect','Toon het beeld',true)}</div>`}</section>
      ${round.inspected ? `<section class="card step"><h3><span class="num">2</span> Trek een conclusie</h3>
      <form class="exercise-form">
        <fieldset><legend>${question.prompt}</legend>
        ${(round.order ?? question.answers.map((_,index)=>index)).filter(index=>index<question.answers.length).map(index => [question.answers[index],index]).map(([answer,index]) => `<label class="choice fact-choice"><input type="radio" name="answer" value="${index}" ${round.answer===index?'checked':''} ${round.correct?'disabled':''}> <span>${answer}</span></label>`).join('')}
        </fieldset>
        <div class="lab-controls"><button class="btn" ${round.correct?'disabled':''}>Controleer</button>
        ${round.support===1&&!round.correct&&!hint?button('hint','Hint'):''}
        ${round.correct?button('practice-next',round.index===app.tasks.length-1?'Bekijk je resultaat':'Volgende opdracht →'):''}</div>
      </form>
      ${hint&&!round.correct?`<p class="hand">${question.hint}</p>`:''}
      <div class="fb ${round.correct?'good':round.attempted?'bad':''}" role="status">${round.correct?`<b>Goed.</b> ${question.why}`:round.attempted?`<b>Probeer opnieuw.</b> ${question.hint}`:''}</div>
      </section>` : ''}`;
  }

  function newTask() {
    const order = [0,1,2,3,4,5];
    for (let i=order.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; }
    Object.assign(round,{inspected:false,attempted:false,correct:false,hint:false,answer:null,view:false,order});
    renderPractice();
    show();
    $('[data-action=inspect]')?.focus();
  }

  const practice = panels.oefen;
  practice.addEventListener('click',event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'start') {
      round = {index:0,support:2,streak:0,first:0,results:[],done:false};
      newTask();
    }
    if (action === 'stop') {
      round = null;
      renderPractice();
      show();
      $('[data-action=start]')?.focus();
    }
    if (action === 'inspect') {
      round.inspected = true;
      renderPractice();
      show();
      $('input[name=answer]',practice)?.focus();
    }
    if (action === 'inspect-alternate') {
      round.view = !round.view;
      renderPractice();
      show();
      $('[data-action=inspect-alternate]',practice)?.focus();
    }
    if (action === 'hint') {
      round.hint = true;
      renderPractice();
      $('input[name=answer]:checked',practice)?.focus();
      if (round.answer===null) $('input[name=answer]',practice)?.focus();
    }
    if (action === 'practice-next') {
      if (round.index === app.tasks.length-1) {
        round.done = true;
        best[level] = Math.max(best[level] ?? 0,round.first);
        write(progress,best);
        renderPractice();
        viewer.hidden = true;
        $('[data-action=start]')?.focus();
      } else {
        round.index++;
        newTask();
      }
    }
  });

  practice.addEventListener('change',event => {
    if (event.target.name === 'answer') round.answer = +event.target.value;
  });

  practice.addEventListener('submit',event => {
    event.preventDefault();
    if (!round || round.correct) return;
    const task = app.tasks[round.index];
    const question = level === 'verdieping' && task.advanced ? task.advanced : task;
    if (round.answer === null) {
      const feedback = $('.fb',practice);
      feedback.className = 'fb hint';
      feedback.textContent = 'Kies eerst een conclusie.';
      return;
    }
    if (round.answer !== question.correct) {
      round.attempted = true;
      round.streak = 0;
      round.support = Math.min(2,round.support+1);
    } else {
      round.correct = true;
      round.results.push(!round.attempted);
      if (!round.attempted) {
        round.first++;
        round.streak++;
        if (round.streak >= (round.support === 2 ? 2 : 3)) {
          round.support = Math.max(0,round.support-1);
          round.streak = 0;
        }
      }
    }
    renderPractice();
    (round.correct ? $('[data-action=practice-next]',practice) : $('input[name=answer]:checked',practice))?.focus();
  });

  panels.vrij.innerHTML = app.explore;
  app.bind(panels.vrij,api);
  app.attach?.(api);
  const preferred = new URLSearchParams(location.search).get('werkvorm');
  switchMode(Object.hasOwn(panels,preferred) ? preferred : 'vrij');
}
