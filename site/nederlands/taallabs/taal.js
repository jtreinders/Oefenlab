export const $ = (selector, root = document) => root.querySelector(selector);
export const esc = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const talen = { nl: ['Nederlands', 'nl-NL'], en: ['Engels', 'en-GB'], de: ['Duits', 'de-DE'], fr: ['Frans', 'fr-FR'] };
export const niveaus = ['pre-A1', 'A1', 'A2', 'B1'];
// Starttaal uit het adres (?taal=en, fr of de), voor de tegels bij Engels, Frans en Duits.
// Dan krijgt de pagina de kleur van dat vak en gaat de terug-link naar dat vak (terug.js zet de link al vóór dit script).
const TAALVAK = { en: ['engels', 'Engels'], fr: ['frans', 'Frans'], de: ['duits', 'Duits'] };
export function startTaal() {
  const taal = new URLSearchParams(location.search).get('taal');
  if (!talen[taal]) return 'nl';
  const vak = TAALVAK[taal];
  if (vak) {
    document.body.dataset.vak = vak[0];
    const terug = document.querySelector('.wrap > a[href*="#vak-nederlands"]');
    if (terug) {
      terug.href = terug.href.replace('#vak-nederlands', `#vak-${vak[0]}`);
      terug.textContent = `← Terug naar ${vak[1]}`;
    }
  }
  return taal;
}
export const kieslijst = (id, label, waarden, actief) => `<label for="${id}">${label}<select id="${id}">${waarden.map(([id, naam]) => `<option value="${esc(id)}" ${id === actief ? 'selected' : ''}>${esc(naam)}</option>`).join('')}</select></label>`;
export const knop = (actie, tekst, primair = false) => `<button type="button" class="btn ${primair ? '' : 'sec'}" data-actie="${esc(actie)}">${esc(tekst)}</button>`;
export const acties = (...knoppen) => `<div class="actions">${knoppen.join('')}</div>`;
export const info = tekst => `<details class="info"><summary aria-label="Meer uitleg"><span aria-hidden="true">?</span></summary><div>${tekst}</div></details>`;
export const feedback = (soort, tekst) => `<div class="fb ${soort}">${tekst}</div>`;
export const audioPlus = (id, tekst = 'Luister') => acties(knop(`audio:${id}:1`, tekst), knop(`audio:${id}:0.72`, 'Langzaam'), knop('audio-stop', 'Stop audio'));
export const norm = (tekst, hoofdletters = false) => {
  const basis = tekst.normalize('NFC').trim().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/\s*[.!?]+$/, '');
  return hoofdletters ? basis : basis.toLowerCase();
};
export function schud(rij) {
  const kopie = [...rij];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// Stemkeuze per taal: Piper-stemmen (bronnen/taallabs/bouw-audio.mjs). De eerste stem per taal is de standaard.
// Welke voorbeelden een bestand per stem hebben, staat in audio/stemmen.js (geen .mjs: de webserver geeft .mjs niet als JavaScript door).
export const STEMMEN = {
  nl: [['pim', 'Pim (Nederlands)'], ['ronnie', 'Ronnie (Nederlands)'], ['nathalie', 'Nathalie (Vlaams)']],
  en: [['cori', 'Cori (Brits)'], ['alba', 'Alba (Schots)']],
  fr: [['siwis', 'Siwis'], ['jessica', 'Jessica']],
  de: [['thorsten', 'Thorsten'], ['kerstin', 'Kerstin']]
};
const STEM_LABEL = { nl: 'Nederlandse stem', en: 'Engelse stem', fr: 'Franse stem', de: 'Duitse stem' };
const stemSleutel = taal => taal === 'nl' ? 'taallabs_stem' : `taallabs_stem_${taal}`;
const gekozenStem = {};
for (const [taal, lijst] of Object.entries(STEMMEN)) {
  gekozenStem[taal] = lijst[0][0];
  try { const s = localStorage.getItem(stemSleutel(taal)); if (lijst.some(([id]) => id === s)) gekozenStem[taal] = s; } catch { /* zonder opslag: standaardstem */ }
}
export const stem = (taal = 'nl') => gekozenStem[taal];
export function kiesStem(taal, id) {
  if (!STEMMEN[taal]?.some(([s]) => s === id)) return;
  gekozenStem[taal] = id;
  try { localStorage.setItem(stemSleutel(taal), id); } catch { /* zonder opslag werkt het ook */ }
}

export function voorlezer(map) {
  const audio = new Audio();
  let stemtaal = new Map();
  import(new URL(`${map}/stemmen.js`, location.href).href).then(m => { if (m.stemtaal) stemtaal = m.stemtaal; }).catch(() => { /* geen stemmen: standaardaudio */ });
  const status = tekst => { $('#melding').textContent = tekst; };
  let verzoek = 0;
  function stop() {
    verzoek++;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }
  async function speel(id, tempo) {
    stop();
    const nr = verzoek;
    const taal = stemtaal.get(id);
    audio.src = new URL(taal ? `${map}/${gekozenStem[taal]}/${id}.mp3` : `${map}/${id}.mp3`, location.href).href;
    audio.playbackRate = tempo;
    try {
      await audio.play();
      if (nr === verzoek) status(tempo === 1 ? 'Audio speelt.' : 'Audio speelt langzaam.');
    } catch {
      if (nr === verzoek) status('Afspelen lukt niet. Gebruik de tekst of de klankuitleg.');
    }
  }
  window.addEventListener('pagehide', stop);
  return { speel, stop };
}

export function lab(weergave) {
  const tabs = [...document.querySelectorAll('nav.tabs button')];
  let tab = new URLSearchParams(location.search).get('tab');
  if (!tabs.some(b => b.dataset.tab === tab)) tab = 'vrij';
  if (weergave.hulp && window.UitlegHulp?.hervat()) tab = 'uitleg'; // terug van een hulplink naar een ander lab
  // Een lab zonder opgenomen voorbeelden (zoals de Klankmaker) zet geenAudio: dan geen voorlezer en geen stemkeuze.
  const audio = weergave.geenAudio ? { speel() {}, stop() {} } : voorlezer('audio');
  let afspelen = false, timer;
  function stopUitleg() {
    window.OefenlabAnimatie?.clear(timer);
    afspelen = false;
  }
  window.addEventListener('pagehide',stopUitleg);
  const context = {
    get tab() { return tab; },
    teken,
    meld(tekst) { $('#melding').textContent = tekst; },
    stopAudio: audio.stop,
    zetTab(nieuw) {
      if (tab !== nieuw) {
        stopUitleg();
        audio.stop();
        weergave.tabwissel?.(tab, nieuw);
      }
      tab = nieuw;
      teken();
    }
  };
  function teken(focus) {
    for (const b of tabs) {
      const actief = b.dataset.tab === tab;
      b.setAttribute('aria-selected', actief);
      b.tabIndex = actief ? 0 : -1;
    }
    const paneel = $('#werkblad');
    paneel.setAttribute('aria-labelledby', `tab-${tab}`);
    const inhoud = weergave.teken(context);
    // De stemkeuze hoort bij de taal die het lab nu laat horen (NT2: Nederlands).
    const stemtaal = STEMMEN[inhoud.stemtaal] ? inhoud.stemtaal : 'nl';
    if (!weergave.geenAudio) inhoud.instellingen = (inhoud.instellingen || '') + kieslijst(`stem-${stemtaal}`, STEM_LABEL[stemtaal], STEMMEN[stemtaal], gekozenStem[stemtaal]);
    const instellingen = $('#instellingen');
    // Alleen vervangen als de opties wijzigen. Zo blijft de native select onder focus.
    if (instellingen.dataset.inhoud !== inhoud.instellingen) {
      instellingen.innerHTML = inhoud.instellingen;
      instellingen.dataset.inhoud = inhoud.instellingen;
    }
    paneel.innerHTML = inhoud.werkblad;
    if (tab === 'uitleg' && inhoud.stappen) {
      const { index, aantal } = inhoud.stappen;
      const klok = window.OefenlabAnimatie;
      if (index >= aantal - 1 || !klok) stopUitleg();
      const punten = Array.from({ length: aantal }, (_,i) =>
        `<button type="button" class="chipbtn" data-actie="uitleg-stap:${i}" aria-label="Stap ${i+1} van ${aantal}" aria-pressed="${index === i}">${i+1}</button>`).join('');
      paneel.querySelector('section').insertAdjacentHTML('beforeend',`<div class="taal-uitlegstappen">
        <div class="taal-rij" role="group" aria-label="Uitlegstappen">${punten}</div>
        ${klok ? acties(knop('uitleg-afspelen',afspelen ? 'Stop afspelen' : 'Speel stappen af')) : ''}</div>`);
      if (afspelen) {
        klok.clear(timer);
        timer = klok.timeout(() => weergave.actie(`uitleg-stap:${index+1}`,context),3500);
      }
    }
    // Hulpknoppen: het lab geeft `hulp` mee (alle teksten) en per uitlegstap de ID in inhoud.hulp.
    if (tab === 'uitleg' && weergave.hulp && inhoud.hulp && window.UitlegHulp) {
      const { index = 0, aantal = 1 } = inhoud.stappen || {};
      paneel.querySelector('section').insertAdjacentHTML('beforeend',window.UitlegHulp.html(inhoud.hulp,weergave.hulp,{ groep: 'uitleg', laatste: index === aantal - 1 }));
      window.UitlegHulp.koppel();
    }
    $('#beeld').hidden = !inhoud.beeld;
    $('#beeld').innerHTML = inhoud.beeld || '';
    weergave.naTekenen?.(context);
    if (focus) {
      const knop = $(`[data-actie="${CSS.escape(focus)}"]:not(:disabled)`);
      (knop || document.getElementById(focus) || $('#werkblad h2'))?.focus();
    }
  }
  $('#docent').innerHTML = weergave.docent;
  tabs.forEach((b, i) => {
    b.onclick = () => context.zetTab(b.dataset.tab);
    b.onkeydown = e => {
      const richt = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!richt && !['Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const volgende = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + richt + tabs.length) % tabs.length];
      context.zetTab(volgende.dataset.tab);
      volgende.focus();
    };
  });
  document.querySelector('.wrap').addEventListener('click', e => {
    // Wie hulp opent, wil lezen: de uitleg speelt dan niet verder.
    if (afspelen && e.target.closest('.uh-knop')) {
      stopUitleg();
      $('[data-actie="uitleg-afspelen"]').textContent = 'Speel stappen af';
    }
    const b = e.target.closest('[data-actie]');
    if (!b) return;
    if (b.dataset.actie.startsWith('audio:')) {
      const [, id, tempo] = b.dataset.actie.split(':');
      audio.speel(id, Number(tempo));
      return;
    }
    if (b.dataset.actie === 'audio-stop') {
      audio.stop();
      context.meld('Audio gestopt.');
      return;
    }
    if (b.dataset.actie === 'uitleg-afspelen') {
      if (afspelen) stopUitleg();
      else {
        afspelen = true;
        window.OefenlabAnimatie.pause(false);
        return weergave.actie('uitleg-stap:0',context);
      }
      teken('uitleg-afspelen');
      return;
    }
    stopUitleg();
    weergave.actie(b.dataset.actie, context);
  });
  $('#instellingen').onchange = e => {
    const id = e.target.id;
    stopUitleg();
    audio.stop();
    if (id.startsWith('stem-')) {
      const taal = id.slice(5);
      kiesStem(taal, e.target.value);
      context.meld(`Stem gekozen: ${STEMMEN[taal]?.find(([s]) => s === e.target.value)?.[1] || ''}.`);
      teken();
      document.getElementById(id)?.focus();
      return;
    }
    weergave.kies(id, e.target.value, context);
    teken();
    if (document.activeElement === document.body) $(`#${id}`)?.focus();
  };
  teken();
}
