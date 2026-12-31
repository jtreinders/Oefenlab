export const $ = (selector, root = document) => root.querySelector(selector);
export const fmt = new Intl.NumberFormat('nl-NL',{maximumFractionDigits:2}).format;
export const option = (value,label) => `<option value="${value}">${label}</option>`;
export const field = (name,label,options) => `<label class="veld">${label}<select name="${name}">${options}</select></label>`;
export const controls = (html) => `<div class="lab-controls">${html}</div>`;
export const button = (action, label, primary = false) => `<button class="btn${primary?'':' sec'}" type="button" data-action="${action}">${label}</button>`;
export const help = (label, text) => `<details class="info"><summary aria-label="${label}">?</summary><p>${text}</p></details>`;
export const head = (title, helpLabel, helpText) => `<div class="kop"><h2>${title}</h2>${help(helpLabel,helpText)}</div>`;
export const range = (name,title,min,max,step=1) => `<label class="veld">${title} <output data-value="${name}"></output><input name="${name}" type="range" min="${min}" max="${max}" step="${step}"></label>`;

/* ---------- Oefenmotor: losse rekenregels (ook in node te testen) ---------- */

export const letters = 'ABCDEFGH';
export const ROUND = 6;
export const MASTER = 5;
export const MIX_ROUND = 10;
export const MIX_MASTER = 8;

export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length-1; i > 0; i--) {
    const j = Math.floor(random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}

/** Schudt een volgorde zo dat hij niet al goed staat (bij twee of meer items). */
export function scramble(count, random = Math.random) {
  const order = [...Array(count).keys()];
  if (count < 2) return order;
  let mixed = shuffle(order,random);
  for (let tries = 0; mixed.every((value,index) => value === index) && tries < 20; tries++) mixed = shuffle(order,random);
  if (mixed.every((value,index) => value === index)) mixed = [...order.slice(1),order[0]];
  return mixed;
}

/** Leest een getal zoals leerlingen het typen: met komma of punt, spaties en een eenheid erachter. */
export function readNumber(text) {
  const clean = String(text ?? '').trim().replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');
  const match = clean.match(/^-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

/** Beoordeelt een getalantwoord. Geeft 'goed', een bekende denkfout of 'fout'. */
export function judgeNumber(text, step) {
  const value = readNumber(text);
  if (value === null) return {result:'leeg'};
  const tolerance = step.tol ?? 0;
  if (Math.abs(value-step.answer) <= tolerance) return {result:'goed',value};
  const known = (step.typical ?? []).find(([wrong]) => Math.abs(value-wrong) <= tolerance);
  return known ? {result:'denkfout',value,text:known[1]} : {result:'fout',value};
}

/** Beoordeelt een volgorde. `order` bevat de indexen van de items zoals de leerling ze heeft gezet. */
export function judgeOrder(order) {
  const wrong = order.map((value,index) => value === index ? -1 : index).filter(index => index >= 0);
  if (!wrong.length) return {result:'goed'};
  const reversed = order.every((value,index) => value === order.length-1-index);
  return {result:reversed ? 'omgedraaid' : 'fout',wrong};
}

export function insidePolygon([x,y], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length-1; i < polygon.length; j = i++) {
    const [xi,yi] = polygon[i];
    const [xj,yj] = polygon[j];
    if ((yi > y) !== (yj > y) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) inside = !inside;
  }
  return inside;
}

/** Kiest het aangeklikte doel: eerst een gebied waarin je klikt, anders het dichtstbijzijnde punt. */
export function hitTarget(point, targets, radius = 46) {
  const area = targets.find(target => target.area && insidePolygon(point,target.area));
  if (area) return area.id;
  const near = targets.map(target => [target.id,Math.hypot(point[0]-target.at[0],point[1]-target.at[1])])
    .sort((a,b) => a[1]-b[1])[0];
  return near && near[1] <= radius ? near[0] : null;
}

/** Stelt een ronde samen: losse vragen uit één niveau, of uit alle niveaus bij 'Alles door elkaar'. */
export function buildRound(levels, levelIndex, random = Math.random) {
  const mix = levelIndex === levels.length;
  const pool = mix ? levels.flatMap((level,l) => level.tasks.map((_,t) => [l,t]))
    : levels[levelIndex].tasks.map((_,t) => [levelIndex,t]);
  const length = Math.min(mix ? MIX_ROUND : ROUND,pool.length);
  const master = mix ? Math.min(MIX_MASTER,Math.ceil(length*.8)) : Math.min(MASTER,Math.ceil(length*.8));
  return {queue:shuffle(pool,random).slice(0,length),master};
}

/** Welke stappen ziet de leerling? Hulpstappen vallen weg bij Zelfstandig; extra stappen horen bij havo/vwo. */
export function visibleSteps(task, support, level) {
  return [...task.steps,...(level === 'verdieping' ? task.extra ?? [] : [])]
    .filter(step => !step.hulp || support > 0);
}

export function adapt(support, streak, correctFirstTime) {
  if (!correctFirstTime) return {support:Math.min(2,support+1),streak:0,change:support<2?'meer':''};
  const next = streak+1;
  if (next >= (support === 2 ? 2 : 3) && support > 0) return {support:support-1,streak:0,change:'minder'};
  return {support,streak:next,change:''};
}

/* ---------- Opslag ---------- */

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function write(key, value) {
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { /* Het lab werkt ook zonder opslag. */ }
}

const supportNames = ['Zelfstandig','Minder hulp','Met hulp'];
const esc = text => String(text).replace(/[&<>"]/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/** Alleen wat bij het niveau hoort. `min` is het laagste niveau waarop een stap, niveau of vraag voorkomt; zonder `min` geldt het altijd. */
export function pastBij(item, level, niveaus) {
  const rang = id => niveaus.findIndex(niveau => niveau.id === id);
  return !item.min || rang(level) >= rang(item.min);
}

/** Het leerpad van een niveau: onderdelen en vragen die te hoog zijn, vallen weg. */
export function levelsVoor(levels, level, niveaus) {
  return levels.filter(item => pastBij(item,level,niveaus))
    .map(item => ({...item,tasks:item.tasks.filter(task => pastBij(task,level,niveaus))}));
}

/* Extra mogelijkheden voor een lab (zie koude-oorlog/): app.niveaus met eigen niveaus en knoppen in #niv,
   app.delen met onderdelen van de uitleg ([{id, naam, min?}], en deel: 'id' bij elke les), en `min` bij een les, niveau of vraag. */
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
  const stored = read(progress,{});
  const best = stored && stored.v === 2 ? stored : {v:2};
  const free = app.restore(read(settings,{}));
  /* Eén niveaukeuze voor de hele site (gedeeld/niveau.js). De ids basis en verdieping blijven, zodat voortgang en instellingen blijven werken. */
  const NIVEAUS = app.niveaus ?? [{id: 'basis', naam: 'vmbo'}, {id: 'verdieping', naam: 'havo/vwo', extra: app.extra || 'een verdieping bij de uitleg en een extra stap bij de opdrachten'}];
  for (const {id} of NIVEAUS) best[id] ??= {};
  let level = free.level = window.Niveau.start(NIVEAUS,free.level);
  let levels = levelsVoor(app.levels,level,NIVEAUS);
  let deel = null;
  const delen = () => (app.delen ?? []).filter(item => pastBij(item,level,NIVEAUS));
  const alleLessen = () => app.lessons.filter(item => pastBij(item,level,NIVEAUS));
  const lessen = () => {
    if (!app.delen) return alleLessen();
    if (!delen().some(({id}) => id === deel)) deel = delen()[0].id;
    return alleLessen().filter(item => item.deel === deel);
  };
  const nivlabel = item => app.niveaus ? window.Niveau.label(NIVEAUS,level,id => pastBij(item,id,NIVEAUS)) : '';
  let mode = '';
  let step = 0;
  let round = null;
  const rounds = Object.fromEntries(NIVEAUS.map(({id}) => [id,null]));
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
      const state = displayState();
      if (!state) return;
      app.paint(ctx,state,phase,api);
      paintOverlay(state);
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

  /* ---------- Wat staat er in beeld? ---------- */

  const currentTask = () => round && !round.done ? levels[round.queue[round.index][0]].tasks[round.queue[round.index][1]] : null;
  const currentSteps = () => round?.steps ?? [];
  const activeStep = () => currentSteps()[round?.stepIndex] ?? null;

  function displayState() {
    if (mode === 'uitleg') return lessen()[step].state;
    if (mode === 'oefen') {
      const task = currentTask();
      if (!task) return null;
      if (round.frames) return round.frames[round.frame];
      if (round.view && task.alternate) return task.alternate.state;
      return activeStep()?.state ?? task.state;
    }
    return free;
  }

  function klikStep() {
    const current = activeStep();
    return mode === 'oefen' && current?.kind === 'klik' && !round.frames && !round.view ? current : null;
  }

  function projectedTargets(current, state) {
    const project = app.project(state);
    return current.targets.map((target,index) => ({
      id:target.id, letter:letters[index],
      at:project(target.at),
      area:target.area ? target.area.map(project) : null
    }));
  }

  function paintOverlay(state) {
    if (mode !== 'oefen') return;
    const task = currentTask();
    if (task?.cover && !round.frames) {
      const {x,y,w,h,text} = task.cover;
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#263950';
      ctx.lineWidth = 2;
      ctx.fillRect(x,y,w,h);
      ctx.strokeRect(x,y,w,h);
      ctx.fillStyle = '#203443';
      ctx.font = '700 22px "Atkinson Hyperlegible", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(text,x+12,y+h/2+8);
      ctx.restore();
    }
    const current = klikStep();
    if (!current) return;
    const state_ = round.answers[round.stepIndex];
    for (const target of projectedTargets(current,state)) {
      const chosen = state_?.value === target.id;
      const [x,y] = target.at;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x,y,chosen?19:16,0,Math.PI*2);
      ctx.fillStyle = chosen ? '#263950' : '#ffffff';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#263950';
      ctx.stroke();
      ctx.fillStyle = chosen ? '#ffffff' : '#263950';
      ctx.font = '700 21px "Atkinson Hyperlegible", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(target.letter,x,y+7);
      ctx.restore();
    }
  }

  function show() {
    const state = displayState();
    viewer.hidden = !state;
    document.body.classList.toggle('vraag-actief',mode === 'oefen' && Boolean(currentTask()));
    document.body.classList.toggle('vraag-klik',Boolean(klikStep()));
    for (const toolbar of viewer.querySelectorAll('[data-free-toolbar]')) toolbar.hidden = mode !== 'vrij';
    if (!state) return;
    api.repaint();
    let [title, description, legend] = app.caption(state,api);
    const task = currentTask();
    if (mode === 'oefen' && task?.blind && !round.frames) {
      title = task.title;
      description = klikStep() ? 'Kies een letter op de kaart of in de lijst.' : 'Gebruik wat je op de kaart ziet.';
      legend = '';
    }
    canvas.setAttribute('aria-label',title);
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
  const levelButtons = [...document.querySelectorAll('#niv button')];
  function kiesNiveau(id) {
    stop();
    const les = lessen()[step]?.id;
    rounds[level] = round;
    free.level = level = id;
    levels = levelsVoor(app.levels,level,NIVEAUS);
    round = rounds[level];
    step = Math.max(0,lessen().findIndex(item => les && item.id === les));
    toonNiveau();
    window.Niveau.bewaar(NIVEAUS,level);
    window.Niveau.regel(NIVEAUS,level);
    write(settings,free);
    if (mode === 'oefen') renderPractice();
    if (mode === 'uitleg') renderLesson();
    api.refresh();
  }
  function toonNiveau() {
    if (levelSelect) levelSelect.value = level;
    for (const knop of levelButtons) knop.setAttribute('aria-pressed',String(knop.dataset.n === level));
  }
  toonNiveau();
  window.Niveau.regel(NIVEAUS,level);
  levelSelect?.addEventListener('change',() => kiesNiveau(levelSelect.value));
  for (const knop of levelButtons) knop.addEventListener('click',() => kiesNiveau(knop.dataset.n));

  /* ---------- Uitleg ---------- */

  function renderLesson() {
    const lessons = lessen();
    const lesson = lessons[step];
    const panel = panels.uitleg;
    const term = lesson.term ? `<p class="perspectief"><strong>${lesson.term[0]}</strong>: ${lesson.term[1]}</p>` : '';
    panel.innerHTML = `<section class="card walk" aria-label="Stap voor stap">
      <h2>Stap voor stap</h2>
      ${app.delen ? `<select data-onderdeel aria-label="Kies een onderdeel">${delen().map(({id,naam}) => `<option value="${id}" ${id===deel?'selected':''}>${naam}</option>`).join('')}</select>
      <div class="wprog">Stap ${step+1} van ${lessons.length}<span class="wdots">${lessons.map((item,index) => `<button type="button" data-step="${index}" aria-label="Stap ${index+1}: ${item.short}" ${index===step?'aria-current="step" class="on"':index<step?'class="done"':''}></button>`).join('')}</span></div>`
      : `<div class="lab-controls" role="group" aria-label="Kies een stap">
      ${lessons.map((item,index) => `<button class="chipbtn" type="button" data-step="${index}" aria-pressed="${index===step}">${index+1}. ${item.short}</button>`).join('')}
      </div>
      <p class="small">Stap ${step+1} van ${lessons.length}</p>`}
      <div class="wstep"><h3>${lesson.title}${nivlabel(lesson)}</h3><p>${typeof lesson.text === 'function' ? lesson.text(level) : lesson.text}</p>${term}
      ${lesson.look ? `<p class="hand"><strong>Kijk in het beeld:</strong> ${lesson.look}</p>` : ''}
      ${level === 'verdieping' && lesson.advanced ? `<p><strong>Verdieping.</strong> ${lesson.advanced}</p>` : ''}</div>
      ${app.hulp ? window.UitlegHulp.html(lesson.id,app.hulp,{titel:lesson.title,laatste:lesson.id === alleLessen().at(-1).id}) : ''}
      <div class="lab-controls">${button('lesson-prev','← Vorige')}${button('lesson-next','Volgende →',true)}
      ${app.delen ? '' : '<button type="button" class="btn sec" data-action="lesson-play" data-play="lesson" data-label="Speel alles af">Speel alles af</button>'}</div>
      </section>${typeof app.reference === 'function' ? app.reference(level) : app.reference}`;
    $('[data-action=lesson-prev]',panel).disabled = step === 0;
    $('[data-action=lesson-next]',panel).disabled = step === lessons.length-1;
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

  /** Naar een stap uit een ander onderdeel, bijvoorbeeld vanuit een hulptekst. */
  function naarLes(id) {
    const les = alleLessen().find(item => item.id === id);
    if (!les) return false;
    deel = les.deel ?? null;
    step = lessen().indexOf(les);
    return true;
  }

  panels.uitleg.addEventListener('change',event => {
    if (!event.target.matches('[data-onderdeel]')) return;
    stop();
    deel = event.target.value;
    go(0,'[data-onderdeel]');
  });

  panels.uitleg.addEventListener('click',event => {
    const control = event.target.closest('button');
    if (!control) return;
    if (control.closest('.uhulp')) { // Hulp openen zet automatisch afspelen stil.
      if (control.matches('.uh-knop') && activeAnimation === 'lesson') stop();
      return;
    }
    if (control.hasAttribute('data-step')) {
      stop();
      go(+control.dataset.step,`[data-step="${control.dataset.step}"]`);
    } else if (control.dataset.action === 'lesson-play') {
      if (activeAnimation !== 'lesson' && step === lessen().length-1) go(0,'[data-play=lesson]');
      api.sequence('lesson',6000,() => {
        const focus = document.activeElement?.dataset.play === 'lesson' ? '[data-play=lesson]' : null;
        go(Math.min(lessen().length-1,step+1),focus);
        if (step === lessen().length-1) stop();
      });
    } else if (control.dataset.action) {
      stop();
      go(step+(control.dataset.action==='lesson-next'?1:-1),`[data-action="${control.dataset.action}"]`);
    }
  });

  panels.uitleg.addEventListener('keydown',event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.target.closest('select,input')) return;
    const next = step+(event.key==='ArrowRight'?1:-1);
    if (next < 0 || next >= lessen().length) return;
    event.preventDefault();
    stop();
    go(next,'[data-action="lesson-next"]');
  });

  /* ---------- Oefenen ---------- */

  const progressOf = index => best[level]?.[index < levels.length ? levels[index].id : 'mix'] ?? {best:0,mastered:false};
  const levelName = index => index < levels.length ? levels[index].title : 'Alles door elkaar';

  function renderPath() {
    const panel = panels.oefen;
    const all = [...levels.map((item,index) => [item,index]),[{title:'Alles door elkaar',text:'Vragen uit alle niveaus. 10 vragen, 8 in één keer goed = beheerst.'},levels.length]];
    const next = all.findIndex(([,index]) => !progressOf(index).mastered);
    panel.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p>Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <ol class="path">${all.map(([item,index],position) => {
        const done = progressOf(index);
        const size = index < levels.length ? Math.min(ROUND,item.tasks.length) : MIX_ROUND;
        return `<li class="${done.mastered?'mastered':''} ${position===next?'next':''}">
          <span class="lvnum" aria-hidden="true">${done.mastered?'✓':position+1}</span>
          <span class="lvtxt"><strong>${item.title}${item.tasks ? nivlabel(item) : ''}</strong><span class="small">${item.text}</span></span>
          <span class="lvact"><span class="small">${done.mastered?'Beheerst · ':''}Beste: ${done.best} van ${size}</span>
          <button class="btn sec" type="button" data-action="start" data-level="${index}" aria-label="Start ${esc(item.title)}">${done.best?'Opnieuw':'Start'}</button></span>
        </li>`;}).join('')}</ol></section>`;
  }

  function renderResult() {
    const panel = panels.oefen;
    const total = round.queue.length;
    const mastered = round.first >= round.master;
    panel.innerHTML = `<section class="card"><h2>Je resultaat</h2>
      <p><strong>${round.first} van ${total} in één keer goed.</strong>
      ${mastered ? `Je beheerst ${esc(levelName(round.level))}.` : `Voor beheersen heb je ${round.master} van ${total} nodig. Herhaal de ronde en gebruik de hint als je vastzit.`}</p>
      <ol class="reslist">${round.queue.map(([l,t],index) => `<li>${round.results[index]?'✓':'✗'} ${levels[l].tasks[t].title} <span class="small">${round.results[index]?'in één keer goed':'verbeterd na feedback'}</span></li>`).join('')}</ol>
      <p class="small">Beste resultaat op dit niveau: ${progressOf(round.level).best} van ${total}.</p>
      <div class="lab-controls"><button class="btn" type="button" data-action="start" data-level="${round.level}">Opnieuw</button>${button('path','Naar het leerpad')}</div></section>`;
  }

  function choiceInput(current, state, locked, kind) {
    const order = state.order;
    const name = `antwoord-${round.stepIndex}`;
    const items = kind === 'klik'
      ? order.map(index => [index,`${letters[index]}${current.targets[index].name ? ` · ${current.targets[index].name}` : ''}`])
      : order.map(index => [index,current.answers[index][0]]);
    return `<fieldset><legend>${current.prompt}</legend>
      ${items.map(([index,label]) => `<label class="choice fact-choice"><input type="radio" name="${name}" value="${index}" ${state.value===(kind==='klik'?current.targets[index].id:index)?'checked':''} ${locked?'disabled':''}> <span>${kind==='klik'?`<strong>${label}</strong>`:label}</span></label>`).join('')}
      </fieldset>`;
  }

  function orderInput(current, state, locked) {
    return `<fieldset><legend>${current.prompt}</legend>
      <ol class="volgorde">${state.order.map((item,position) => `<li><span class="volgorde-tekst">${current.items[item]}</span>
      <span class="volgorde-knoppen"><button class="btn sec" type="button" data-move="${position}" data-dir="-1" aria-label="${esc(current.items[item])} omhoog" ${position===0||locked?'disabled':''}>↑</button>
      <button class="btn sec" type="button" data-move="${position}" data-dir="1" aria-label="${esc(current.items[item])} omlaag" ${position===state.order.length-1||locked?'disabled':''}>↓</button></span></li>`).join('')}</ol>
      <p class="small">${current.ends ?? 'Bovenaan staat de eerste.'}</p></fieldset>`;
  }

  function numberInput(current, state, locked) {
    return `<label class="veld getal-veld">${current.prompt}
      <span class="getal-rij"><input type="text" inputmode="decimal" autocomplete="off" name="getal-${round.stepIndex}" value="${esc(state.value ?? '')}" ${locked?'disabled':''}> ${current.unit ?? ''}</span></label>`;
  }

  function stepCard(current, index) {
    const state = round.answers[index];
    const locked = state.done;
    const isActive = index === round.stepIndex;
    let input = '';
    if (current.kind === 'keuze' || current.kind === 'voorspel') input = choiceInput(current,state,locked || state.ran,'keuze');
    if (current.kind === 'klik') input = choiceInput(current,state,locked,'klik');
    if (current.kind === 'volgorde') input = orderInput(current,state,locked);
    if (current.kind === 'getal') input = numberInput(current,state,locked);
    const label = current.label ?? (current.kind === 'voorspel' ? 'Voorspel eerst' : current.kind === 'klik' ? 'Wijs aan op de kaart' : current.kind === 'volgorde' ? 'Zet op volgorde' : current.kind === 'getal' ? 'Reken uit' : 'Kies');
    let buttons = '';
    if (isActive && !locked) {
      if (current.kind === 'voorspel') {
        buttons = state.ran ? '' : `<button class="btn" type="submit">${current.run.label}</button>`;
      } else buttons = '<button class="btn" type="submit">Controleer</button>';
      if (!state.hint && current.hint) buttons += button('hint','Hint');
    }
    return `<section class="card step ${locked?'done':''}" data-stap="${index}">
      <h3><span class="num">${index+1}</span> ${label}${current.hulp?' <span class="small">(hulpstap)</span>':''}</h3>
      <form class="exercise-form" data-form="${index}">${input}
        ${buttons?`<div class="lab-controls">${buttons}</div>`:''}
      </form>
      ${state.hint && !locked ? `<p class="fb hint"><b>Hint.</b> ${current.hint}</p>` : ''}
      <div class="fb ${state.feedback?.kind ?? ''}" role="status">${state.feedback?.html ?? ''}</div>
      </section>`;
  }

  function renderTask() {
    const panel = panels.oefen;
    const task = currentTask();
    const steps = currentSteps();
    const visible = steps.slice(0,round.stepIndex+1);
    const finished = round.stepIndex >= steps.length;
    panel.innerHTML = `<div class="qhead"><span>${esc(levelName(round.level))} · vraag ${round.index+1} van ${round.queue.length}</span>
      <span class="grow"></span>
      <span class="sup" title="Hoeveel hulp je krijgt">${[0,1,2].map(n => `<i class="${n<=round.support?'on':''}"></i>`).join('')} ${supportNames[round.support]}</span>
      ${button('stop','Stoppen')}</div>
      <section class="card"><h2>${task.title}</h2><p>${task.setup}</p>
      ${task.source ? `<blockquote class="bronfragment"><p>${task.source.text}</p><footer class="small">${task.source.cite}</footer>
        ${task.source.quote ? `<p class="origineel"><span class="small">Origineel citaat:</span> <q lang="${task.source.quote.lang ?? 'nl'}">${task.source.quote.text}</q></p><footer class="small">${task.source.quote.cite}</footer>` : ''}</blockquote>` : ''}
      ${task.alternate ? `<div class="lab-controls"><button class="btn sec" type="button" data-action="alternate" aria-pressed="${Boolean(round.view)}">${round.view ? 'Terug naar het eerste beeld' : task.alternate.label}</button></div>` : ''}
      <a class="bron" href="#viewer">Bekijk het beeld</a></section>
      ${visible.map((current,index) => stepCard(current,index)).join('')}
      ${finished ? `<section class="card"><p class="fb ${round.results[round.index]?'good':'info'}">${round.results[round.index]
          ? '<b>Vraag in één keer goed.</b> '+(round.message ?? '')
          : '<b>Vraag afgerond.</b> Je hebt hem verbeterd na feedback. '+(round.message ?? '')}</p>
        <div class="lab-controls">${button('next',round.index===round.queue.length-1?'Bekijk je resultaat':'Volgende vraag →',true)}</div></section>` : ''}`;
  }

  function renderPractice() {
    const pending = activeStep();
    if (pending?.kind === 'voorspel' && round.answers[round.stepIndex].ran && activeAnimation !== 'model') {
      completePrediction(pending,round.answers[round.stepIndex]);
    }
    if (!round) renderPath();
    else if (round.done) renderResult();
    else renderTask();
    show();
  }

  function prepareTask() {
    const task = currentTask();
    round.steps = visibleSteps(task,round.support,level)
      .map(current => current.kind === 'klik' ? {...current,targets:shuffle(current.targets)} : current);
    round.stepIndex = 0;
    round.frames = null;
    round.view = false;
    round.wrong = false;
    round.message = '';
    round.answers = round.steps.map(current => ({
      order: current.kind === 'volgorde' ? scramble(current.items.length)
        : current.kind === 'klik' ? [...current.targets.keys()]
        : current.answers ? shuffle([...current.answers.keys()]) : null,
      value:null,hint:false,done:false,feedback:null,ran:false
    }));
  }

  function startRound(index) {
    const {queue,master} = buildRound(levels,index);
    round = {level:index,queue,master,index:0,support:2,streak:0,first:0,results:[],done:false};
    prepareTask();
    renderPractice();
    focusStep();
  }

  function focusStep() {
    const card = $(`[data-stap="${round?.stepIndex}"]`,panels.oefen);
    (card?.querySelector('input:not([disabled]),button:not([disabled])') ?? $('[data-action=next]',panels.oefen))?.focus();
  }

  function feedbackWrong(text) {
    return {kind:'bad',html:`<b>Nog niet goed.</b> ${text} <span class="volgende">Probeer het opnieuw. Zit je vast? Klik op Hint.</span>`};
  }

  function finishStep(current, state, extraHtml = '') {
    state.done = true;
    state.feedback = {kind:'good',html:`<b>Goed.</b> ${current.why ?? ''}${extraHtml}`};
    round.stepIndex++;
    if (round.stepIndex >= round.steps.length) finishTask();
  }

  function finishTask() {
    const firstTime = !round.wrong;
    round.results[round.index] = firstTime;
    if (firstTime) round.first++;
    const before = round.support;
    const next = adapt(round.support,round.streak,firstTime);
    round.support = next.support;
    round.streak = next.streak;
    round.message = next.support < before ? `Goed bezig! Bij de volgende vraag krijg je minder hulp: ${supportNames[next.support]}.`
      : next.support > before ? `Bij de volgende vraag krijg je weer meer hulp: ${supportNames[next.support]}.` : '';
  }

  function check(index) {
    const current = round.steps[index];
    const state = round.answers[index];
    if (state.done) return;
    const form = $(`[data-form="${index}"]`,panels.oefen);
    if (current.kind === 'getal') state.value = $('input',form).value;
    if (current.kind === 'voorspel') {
      if (state.value === null) { state.feedback = {kind:'hint',html:'<b>Kies eerst een voorspelling.</b> Er is geen fout antwoord: je test straks zelf.'}; return; }
      return runModel(current,state);
    }
    if (current.kind !== 'volgorde' && (state.value === null || state.value === '')) {
      state.feedback = {kind:'hint',html:`<b>Nog geen antwoord.</b> ${current.kind==='klik'?'Klik op een letter op de kaart of kies er een in de lijst.':current.kind==='getal'?'Typ eerst een getal.':'Kies eerst een antwoord.'}`};
      return;
    }
    if (current.kind === 'keuze') {
      if (state.value === current.correct) return finishStep(current,state);
      round.wrong = true;
      state.feedback = feedbackWrong(current.answers[state.value][1] ?? 'Lees de vraag nog eens.');
    }
    if (current.kind === 'klik') {
      if (state.value === current.correct) return finishStep(current,state);
      round.wrong = true;
      state.feedback = feedbackWrong(current.mis?.[state.value] ?? 'Dit is een ander gebied.');
    }
    if (current.kind === 'volgorde') {
      const verdict = judgeOrder(state.order);
      if (verdict.result === 'goed') return finishStep(current,state);
      round.wrong = true;
      state.feedback = feedbackWrong(verdict.result === 'omgedraaid' ? (current.reversed ?? 'Je hebt de volgorde precies omgedraaid. Kijk wat bovenaan moet.')
        : `${verdict.wrong.length} van de ${state.order.length} staan nog niet op de goede plek. ${current.mis ?? ''}`);
    }
    if (current.kind === 'getal') {
      const verdict = judgeNumber(state.value,current);
      if (verdict.result === 'leeg') { state.feedback = {kind:'hint',html:'<b>Dit is geen getal.</b> Typ alleen een getal, bijvoorbeeld 28.'}; return; }
      if (verdict.result === 'goed') return finishStep(current,state);
      round.wrong = true;
      state.feedback = feedbackWrong(verdict.result === 'denkfout' ? verdict.text : (current.mis ?? 'Reken het nog eens na, stap voor stap.'));
    }
    round.support = Math.min(2,round.support+1);
    round.streak = 0;
  }

  function completePrediction(current, state) {
    round.frames = current.run.frames;
    round.frame = round.frames.length-1;
    const right = state.value === current.correct;
    const chosen = current.answers[state.value][0];
    state.done = true;
    state.feedback = right
      ? {kind:'good',html:`<b>Je voorspelling klopt.</b> ${current.result}`}
      : {kind:'hint',html:`<b>Het model laat iets anders zien.</b> Je voorspelde: “${chosen}”. ${current.result} Dat is niet erg: van een verkeerde voorspelling leer je juist veel.`};
    round.stepIndex++;
    if (round.stepIndex >= round.steps.length) finishTask();
  }

  function runModel(current, state) {
    state.ran = true;
    state.feedback = {kind:'info',html:'<b>Het model loopt.</b> Kijk naar het beeld. Je ziet de jaren voorbijgaan.'};
    const frames = current.run.frames;
    round.frames = frames;
    round.frame = 0;
    const done = () => {
      stop(false);
      completePrediction(current,state);
      renderPractice();
      focusStep();
    };
    if (reduced.matches || document.hidden || frames.length < 2) { done(); return 'async'; }
    api.sequence('model',450,() => {
      if (round?.frames !== frames) { stop(false); return; }
      round.frame++;
      if (round.frame >= frames.length-1) done();
      else show();
    });
    renderPractice();
    return 'async';
  }

  const practice = panels.oefen;
  practice.addEventListener('click',event => {
    const control = event.target.closest('button');
    if (!control) return;
    const action = control.dataset.action;
    if (control.hasAttribute('data-move')) {
      const state = round.answers[round.stepIndex];
      const from = +control.dataset.move;
      const to = from + +control.dataset.dir;
      [state.order[from],state.order[to]] = [state.order[to],state.order[from]];
      renderPractice();
      const target = $(`[data-move="${to}"][data-dir="${control.dataset.dir}"]`,practice) ?? $(`[data-move="${to}"]`,practice);
      target?.focus();
      return;
    }
    if (action === 'start') { stop(); startRound(+control.dataset.level); return; }
    if (action === 'path' || action === 'stop') {
      stop();
      round = null;
      renderPractice();
      $('[data-action=start]',practice)?.focus();
      return;
    }
    if (action === 'alternate') {
      round.view = !round.view;
      renderPractice();
      $('[data-action=alternate]',practice)?.focus();
      return;
    }
    if (action === 'hint') {
      round.answers[round.stepIndex].hint = true;
      renderPractice();
      $(`[data-stap="${round.stepIndex}"] .fb.hint`,practice)?.setAttribute('tabindex','-1');
      $(`[data-stap="${round.stepIndex}"] .fb.hint`,practice)?.focus();
      return;
    }
    if (action === 'next') {
      if (round.index === round.queue.length-1) {
        round.done = true;
        const id = round.level < levels.length ? levels[round.level].id : 'mix';
        const old = best[level][id] ?? {best:0,mastered:false};
        best[level][id] = {best:Math.max(old.best,round.first),mastered:old.mastered || round.first >= round.master};
        write(progress,best);
        renderPractice();
        $('[data-action=start]',practice)?.focus();
      } else {
        round.index++;
        prepareTask();
        renderPractice();
        focusStep();
      }
    }
  });

  practice.addEventListener('change',event => {
    const form = event.target.closest('[data-form]');
    if (!form || event.target.type !== 'radio') return;
    const index = +form.dataset.form;
    const current = round.steps[index];
    round.answers[index].value = current.kind === 'klik' ? current.targets[+event.target.value].id : +event.target.value;
    if (current.kind === 'klik') show();
  });

  practice.addEventListener('submit',event => {
    event.preventDefault();
    const index = +event.target.dataset.form;
    if (!round || index !== round.stepIndex) return;
    const result = check(index);
    if (result === 'async') return;
    renderPractice();
    const card = $(`[data-stap="${index}"]`,practice);
    const done = round.answers[index].done;
    if (done) focusStep();
    else card?.querySelector('input:checked,input[type=text]')?.focus();
  });

  canvas.addEventListener('click',event => {
    const current = klikStep();
    if (!current) return;
    const state = round.answers[round.stepIndex];
    if (state.done) return;
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width/canvas.width,rect.height/canvas.height);
    const x = (event.clientX-rect.left-(rect.width-canvas.width*scale)/2)/scale;
    const y = (event.clientY-rect.top-(rect.height-canvas.height*scale)/2)/scale;
    const hit = hitTarget([x,y],projectedTargets(current,displayState()));
    if (!hit) return;
    state.value = hit;
    state.feedback = null;
    renderPractice();
    const index = current.targets.findIndex(target => target.id === hit);
    $(`[data-form="${round.stepIndex}"] input[value="${index}"]`,practice)?.focus();
  });

  if (app.hulp) window.UitlegHulp.koppel({gaNaar:id => { stop(); if (naarLes(id)) go(step); }});
  panels.vrij.innerHTML = app.explore;
  app.bind(panels.vrij,api);
  app.attach?.(api);
  const preferred = new URLSearchParams(location.search).get('werkvorm');
  const terug = app.hulp ? window.UitlegHulp.hervat() : null;
  switchMode(terug && naarLes(terug) ? 'uitleg' : Object.hasOwn(panels,preferred) ? preferred : 'vrij');
}
