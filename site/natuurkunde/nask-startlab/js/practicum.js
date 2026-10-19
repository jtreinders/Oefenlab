import { $ } from './core.js';
import { bank13, applications13 } from './practicumbank.js';
import { safety13 } from './practicum-veiligheid.js';
import { burner13 } from './practicum-brander.js';
export function practicum(host,activity='practicumbank') {
 host.innerHTML=`<div class="workspace practicum13"><section class="ol-card"><h2>${activity==='brander'?'Brandersimulator':activity==='veiligheid'?'Veilig in het practicumlokaal':activity==='toepassingen'?'Materiaal kiezen en combineren':'Virtuele practicumbank'}</h2><div class="stack" id="practicum-controls"></div><div class="feedback" id="practicum-feedback" aria-live="polite"></div></section><section class="stage" id="practicum-image"></section></div>`;
 const f=activity==='brander'?burner13:activity==='veiligheid'?safety13:activity==='toepassingen'?applications13:bank13;
 return f($('#practicum-controls',host),$('#practicum-image',host),$('#practicum-feedback',host));
}