import { TOPICS, makeQuestion, evaluate, roundSchedule, saveResult, number } from './questions.mjs';

const count = 10;
const storageKey = 'bevolkingslab_voortgang';
const readProgress = () => {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {}; }
  catch { return {}; }
};
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function createPractice(container, updateVisual) {
  let level = 'vmbo';
  let progress = readProgress();
  let round = null;
  const key = topic => `${level}-${topic}`;
  const find = selector => container.querySelector(selector);

  function drawPath(focus) {
    const next = TOPICS.findIndex((_, topic) => !progress[key(topic)]?.mastered);
    container.innerHTML = `<section class="card practice-mode">
      <div class="panel-heading"><h2>Leerpad</h2><label for="level">Niveau
        <select id="level"><option value="vmbo">Vmbo-TL</option><option value="havo">Havo/vwo</option></select></label></div>
      <p>Oefen tien vragen per onderdeel. Bij acht vragen die in één keer goed zijn, beheers je het onderdeel.</p>
      <ol class="path">${TOPICS.map(([title, description, example], topic) => {
        const saved = progress[key(topic)];
        return `<li class="${topic === next ? 'next' : ''}">
          <span class="lvnum">${saved?.mastered ? '✓' : topic + 1}</span>
          <div class="lvtxt"><strong>${title}</strong><span class="small">${description}</span><span class="ex">${example}</span></div>
          <div class="lvact"><button type="button" class="btn ${topic === next ? '' : 'sec'}" data-topic="${topic}" aria-label="Start: ${title}">Start</button>
          <span class="small">${saved?.mastered ? 'beheerst' : saved ? `beste: ${saved.best}/10` : 'nog niet gedaan'}</span></div>
        </li>`;
      }).join('')}</ol>
      <p class="small">Je beheersing wordt in deze browser bewaard.</p>
    </section>`;
    find('#level').value = level;
    find('#level').onchange = event => { level = event.target.value; drawPath('#level'); };
    container.querySelectorAll('[data-topic]').forEach(button => {
      button.onclick = () => {
        const seed = Math.floor(Math.random() * 4294967296);
        round = { topic: +button.dataset.topic, seed, schedule: roundSchedule(seed % 5), results: [], support: 0 };
        drawQuestion();
        find('#question-title').focus();
      };
    });
    if (focus) find(focus)?.focus();
    updateVisual(null);
  }

  function drawQuestion() {
    const index = round.results.length;
    const question = makeQuestion(round.topic, round.schedule[index], round.seed + index * 7919, level);
    let attempts = 0;
    let usedHint = false;
    let solved = false;
    const options = question.options?.map((_, i) => (i + (round.seed >>> (index % 20))) % question.options.length);
    container.innerHTML = `<section class="card">
      <div class="panel-heading qhead"><span>${level === 'vmbo' ? 'Vmbo-TL' : 'Havo/vwo'} · Vraag ${index + 1} van ${count}</span>
        <button type="button" class="btn sec" id="stop-round">Stoppen</button></div>
      <h2 id="question-title" tabindex="-1">${TOPICS[round.topic][0]}</h2>
      <p class="prompt">${question.prompt}</p>
      <form id="answer-form">
        <h3><span class="num">1</span> Geef je antwoord</h3>
        ${options ? `<fieldset><legend class="sr-only">Kies één antwoord</legend>${options.map(i =>
          `<label class="answer-choice"><input type="radio" name="answer" value="${i}"> ${question.options[i]}</label>`).join('')}</fieldset>`
          : `<label for="answer-number">Antwoord (${question.unit})</label><br>
            <input name="answer" id="answer-number" inputmode="text" autocomplete="off" spellcheck="false">`}
        <p class="small" id="support">${['●●● Met hulp', '●●○ Minder hulp', '●○○ Zelfstandig'][round.support]}</p>
        <div class="actions">
          <button type="submit" class="btn" id="check">Controleer</button>
          <button type="button" class="btn sec" id="hint" aria-controls="hint-text" aria-expanded="${round.support === 0}">Hint</button>
          <button type="button" class="btn sec" id="retry">Opnieuw</button>
          <button type="button" class="btn sec" id="next-question" hidden>${index === count - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>
        </div>
      </form>
      <p class="hand practice-feedback" id="hint-text" hidden></p>
      <div id="feedback" class="fb" role="status"></div>
    </section>`;
    const hint = find('#hint-text');
    hint.textContent = question.hint;
    hint.hidden = round.support !== 0;
    find('#hint').onclick = event => {
      hint.hidden = !hint.hidden;
      if (!hint.hidden) usedHint = true;
      event.target.setAttribute('aria-expanded', String(!hint.hidden));
    };
    const focusInput = () => find('input[name="answer"]:checked, input[name="answer"]').focus();
    find('#retry').onclick = () => {
      find('#answer-form').reset();
      find('#feedback').textContent = '';
      focusInput();
    };
    find('#stop-round').onclick = () => {
      const topic = round.topic;
      round = null;
      drawPath(`[data-topic="${topic}"]`);
    };
    find('#answer-form').onsubmit = event => {
      event.preventDefault();
      if (solved) return;
      const raw = new FormData(event.currentTarget).get('answer') ?? '';
      const result = evaluate(question, raw, attempts);
      attempts = result.attempts;
      const feedback = find('#feedback');
      feedback.className = `fb ${result.correct ? 'good' : result.valid ? 'bad' : 'info'}`;
      feedback.innerHTML = `<strong>${result.correct ? 'Goed!' : result.valid ? 'Nog niet goed.' : 'Let op.'}</strong> ${escape(result.message)}`;
      if (!result.correct) {
        if (result.valid) {
          hint.hidden = false;
          find('#hint').setAttribute('aria-expanded', 'true');
        }
        focusInput();
        return;
      }
      solved = true;
      round.results.push({ prompt: question.prompt, firstTime: result.firstTime, usedHint,
        answer: question.options ? question.options[question.answer] : `${number(question.answer)} ${question.unit}` });
      round.support = Math.max(0, Math.min(2, round.support + (result.firstTime && !usedHint ? 1 : -1)));
      find('#answer-form').querySelectorAll('input, #retry, #check').forEach(control => { control.disabled = true; });
      find('#next-question').hidden = false;
      find('#next-question').focus();
      updateVisual(question, true);
    };
    find('#next-question').onclick = () => {
      if (round.results.length < count) {
        drawQuestion();
        find('#question-title').focus();
      } else {
        progress = saveResult(progress, key(round.topic), round.results);
        try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
        drawSummary();
      }
    };
    updateVisual(question);
  }

  function drawSummary() {
    const first = round.results.filter(result => result.firstTime).length;
    const hints = round.results.filter(result => result.usedHint).length;
    container.innerHTML = `<section class="card"><h2 id="round-summary" tabindex="-1">Je resultaat</h2>
      <p><strong>${first}/10 in één keer goed</strong> · ${count - first} verbeterd · ${hints} vragen met extra hint</p>
      <p>${first >= 8 ? '✓ Onderdeel beheerst.' : 'Oefen dit onderdeel nog een keer voor beheersing.'}</p>
      <details><summary>Bekijk jouw antwoorden</summary><ol>
        ${round.results.map(result => `<li>${result.firstTime ? '✓ In één keer goed.' : 'Verbeterd.'}
          ${result.prompt} <strong>${escape(result.answer)}</strong></li>`).join('')}
      </ol></details><button type="button" class="btn" id="back-path">Terug naar leerpad</button></section>`;
    find('#round-summary').focus();
    find('#back-path').onclick = () => { const topic = round.topic; round = null; drawPath(`[data-topic="${topic}"]`); };
    updateVisual(null);
  }
  drawPath();
}
