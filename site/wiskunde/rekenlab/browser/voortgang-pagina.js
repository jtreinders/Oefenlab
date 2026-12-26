// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {evidenceLabels, progressReport} from './voortgang.js';
import {startNames} from './startadvies.js';

const $ = id => document.getElementById(id);
const exerciseLink = id => `index.html?tab=oefenen&vaardigheid=${encodeURIComponent(id)}&advies=1`;
const date = new Intl.DateTimeFormat('nl-NL', {dateStyle:'medium', timeStyle:'short'});

function append(tag, parent, text) {
 const node = document.createElement(tag);
 if (text) node.textContent = text;
 parent.append(node);
 return node;
}

function readReport() {
 let learner;
 $('read-status').textContent = '';
 try {
  const raw = localStorage.getItem('rekenlab_v1');
  if (raw !== null) {
   const saved = JSON.parse(raw);
   if (saved?.learner?.schema !== 1) throw Error();
   learner = saved.learner;
  }
 } catch {
  $('read-status').textContent = 'De gegevens uit deze browser konden niet worden gelezen.';
 }
 return progressReport(learner);
}

function exercise(parent, {id, label}) {
 const link = append('a', parent, startNames[id] ?? label);
 link.href = exerciseLink(id);
}

function render() {
 const report = readReport();
 $('indication').textContent = report.indication;
 const domains = $('domains');
 domains.replaceChildren();
 for (const domain of report.domains) {
  const details = append('details', domains);
  details.className = 'ol-card';
  const summary = append('summary', details, domain.label);
  append('span', summary, `${domain.investigated} van ${domain.total} geprobeerd · ${domain.good} gaan goed · ${domain.practice} om te herhalen · ${domain.unknown} nog onduidelijk.`);
  if (!domain.skills.length) append('p', details, 'Er staan nog geen antwoorden in dit domein.');
  for (const [status, title] of Object.entries(evidenceLabels)) {
   const rows = domain.skills.filter(row => row.status === status);
   if (!rows.length) continue;
   append('h3', details, title);
   const list = append('ul', details);
   for (const row of rows) {
    const item = append('li', list);
    exercise(item, row);
    append('span', item, ` · ${row.independent} van ${row.answers} in één keer goed zonder hulp${row.correctWithHelp ? ` · ${row.correctWithHelp} goed met hulp` : ''}${row.tier ? ` · goed vanaf stap ${row.tier}` : ''}`);
   }
  }
 }

 const advice = $('advice');
 advice.replaceChildren();
 for (const suggestion of report.suggestions) {
  const item = append('li', advice);
  exercise(item, suggestion);
  if (suggestion.preparationFor) append('span', item, ` · dit helpt bij ${suggestion.preparationFor}`);
 }
 $('advice-empty').hidden = report.suggestions.length > 0;
 const recent = $('recent');
 recent.replaceChildren();
 for (const row of report.recent) {
  const item = append('li', recent);
  exercise(item, row);
  append('span', item, ` · ${date.format(row.lastAt)}`);
 }
 $('recent-empty').hidden = report.recent.length > 0;
 $('progress-export').disabled = report.recent.length === 0;
}

$('progress-export').addEventListener('click', () => {
 const report = readReport();
 if (!report.recent.length) return;
 const file = new Blob([JSON.stringify({schema:1, ...report}, null, 2)], {type:'application/json'});
 const url = URL.createObjectURL(file);
 const link = document.createElement('a');
 link.href = url;
 link.download = 'rekenlab-voortgang.json';
 link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
});
addEventListener('storage', event => { if (!event.key || event.key === 'rekenlab_v1') render(); });
addEventListener('pageshow', render);
render();
