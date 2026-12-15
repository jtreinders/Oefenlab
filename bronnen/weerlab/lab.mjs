// Weer en klimaat — de kop van het lab: één set tabs (Oefenen · Vrij proberen · Uitleg) en de keuze
// van het onderzoek (berg, waterkringloop, wereldkaart, regio). Laadt daarna de module van dat onderzoek.
// Oude adressen blijven werken: ?proef=landschap, ?proef=waterbalans, ?onderzoek=regio, #regio=… en wereld.html
// (die stuurt door naar index.html?deel=wereld).
import {WERKVORMEN, huidigeWerkvorm, zetWerkvorm, opWerkvorm} from './werkvorm.mjs';

const $ = s => document.querySelector(s);

// Welk onderzoek hoort bij dit adres? En welke module tekent het?
export function deelUitUrl(zoek, hash) {
  const p = new URLSearchParams(zoek);
  const regio = new URLSearchParams(String(hash).replace(/^#/, '')).get('regio');
  if (p.get('proef') === 'landschap') return {deel: 'kringloop', module: 'berg'};
  const wereld = p.get('deel') === 'wereld' || p.get('onderzoek') === 'regio' || p.get('proef') === 'waterbalans' || !!regio;
  if (wereld) return {deel: regio ? 'regio' : 'wereld', module: 'wereld'};
  return {deel: 'berg', module: 'berg'};
}

function gekozenRegio() {
  try { return JSON.parse(localStorage.getItem('weerlab_v1') || 'null')?.atlas?.gekozen || 'amazone'; } catch { return 'amazone'; }
}

const start = deelUitUrl(location.search, location.hash);
const tabs = [...document.querySelectorAll('nav.tabs [data-tab]')];
let oefenen = null;

function toonWerkvorm(tab) {
  document.body.dataset.werkvorm = tab;
  for (const b of tabs) {
    const actief = b.dataset.tab === tab;
    b.setAttribute('aria-selected', String(actief)); b.tabIndex = actief ? 0 : -1;
  }
  $('#werkvlak').setAttribute('aria-labelledby', `tab-${tab}`);
  if (tab === 'oefenen' && !oefenen) {
    oefenen = import('./oefenen.mjs').then(m => m.startOefenen($('#oefenen'))).catch(() => {
      $('#oefenen').innerHTML = '<p class="fb bad" role="alert"><strong>Oefenen kon niet worden geladen.</strong> Vernieuw de pagina.</p>';
    });
  }
}

function toonDeel() {
  const {deel, module} = deelUitUrl(location.search, location.hash);
  if (module !== start.module) { location.reload(); return; }
  document.body.dataset.deel = deel;
  for (const a of document.querySelectorAll('.wl-delen [data-deel]')) {
    if (a.dataset.deel === 'regio') a.href = `index.html?onderzoek=regio#regio=${encodeURIComponent(gekozenRegio())}`;
    if (a.dataset.deel === deel) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}

for (const b of tabs) b.addEventListener('click', () => zetWerkvorm(b.dataset.tab));
$('nav.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  const j = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
  zetWerkvorm(tabs[j].dataset.tab); tabs[j].focus();
});
// Na een klik op een kaartlocatie verandert de laatst gekozen regio; houd de knop actueel.
document.addEventListener('click', () => queueMicrotask(toonDeel));
addEventListener('hashchange', toonDeel);
opWerkvorm(toonWerkvorm);

$('#deel-wereld').hidden = start.module !== 'wereld';
$('#deel-berg').hidden = start.module !== 'berg';
toonDeel();
toonWerkvorm(WERKVORMEN.includes(huidigeWerkvorm()) ? huidigeWerkvorm() : 'vrij');
if (start.module === 'wereld') await import('./wereld.mjs');
else await import('./app.mjs');
