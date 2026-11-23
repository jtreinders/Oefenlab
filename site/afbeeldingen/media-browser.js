import { laadMedia, maakVideo, maakDraaier } from './media.js';
const $ = (s) => document.querySelector(s);
const tabs = [...document.querySelectorAll('[role="tab"]')];

function kies(tab, focus = false) {
  for (const t of tabs) {
    const aan = t === tab;
    t.setAttribute('aria-selected', String(aan));
    t.tabIndex = aan ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !aan;
  }
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => kies(t));
  t.addEventListener('keydown', (e) => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (n) { e.preventDefault(); kies(tabs[(i + n + tabs.length) % tabs.length], true); }
  });
});

function kaart(m, figuur) {
  const art = document.createElement('article');
  art.className = 'ol-card media-kaart';
  const h = document.createElement('h2'); h.textContent = m.titel;
  const id = document.createElement('p'); id.textContent = m.id;
  const st = document.createElement('p'); st.className = 'afbeelding-status'; st.textContent = m.status;
  const gb = document.createElement('p'); gb.textContent = 'Gebruikt in: ' + (m.gebruikt_in.join(', ') || 'geen labs');
  art.append(figuur, h, id, st, gb);
  return art;
}

try {
  const lijst = await laadMedia();
  for (const [soort, maak, doel, melding] of [
    ['video', maakVideo, '#overzicht-videos', '#melding-videos'],
    ['draaier', maakDraaier, '#overzicht-draaiers', '#melding-draaiers'],
  ]) {
    const items = lijst.filter((m) => m.soort === soort);
    $(doel).replaceChildren(...items.map((m) => kaart(m, maak(m))));
    $(melding).textContent = `${items.length} ${soort === 'video' ? "video's" : 'draaiers'}`;
  }
} catch (fout) {
  $('#melding-videos').textContent = $('#melding-draaiers').textContent = fout.message + ' Probeer de pagina opnieuw te laden.';
}
