// A5 — "Zoom in: wat doen de watermoleculen?" op de regiopagina. Verbindt model, beeld en tekst.
import { PROCESSEN, STANDEN, maakToestand, stap, telling } from './kern/moleculen.mjs';
import { maakDoek, tekenMoleculen, LAAGNAAM } from './beeld/moleculen.mjs';
import { MOLECUULTEKST, WAAR, VOORKOMEN, STARTPROCES } from './didactiek/moleculen.mjs';

const STANDNAAM = ['', 'veel kouder', 'kouder', 'gewoon', 'warmer', 'veel warmer'];
const FASENAAM = { gas: 'als gas in de lucht', vloeibaar: 'in vloeibaar water', vast: 'in ijs' };

// el: lege sectie. regio: {id, naam}. Geeft {kies(proces), stop()} terug.
export function koppelMoleculen(el, regio) {
  const stil = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } })();
  const waar = WAAR[regio.id] || {};
  let proces = PROCESSEN[STARTPROCES[regio.id]] ? STARTPROCES[regio.id] : 'verdamping', stand = 3, loopt = !stil, t = null, vorige = 0, raf = 0, gestopt = false;

  el.innerHTML = `<h3>Zoom in: wat doen de watermoleculen?</h3>
  <p>Kies een overgang. Je ziet wat er met de watermoleculen gebeurt als je heel ver inzoomt.</p>
  <div class="mol-keuze" role="group" aria-label="Kies een overgang">${Object.keys(PROCESSEN).map(k => `<button type="button" data-mol="${k}" aria-pressed="false">${MOLECUULTEKST[k].naam}</button>`).join('')}</div>
  <div class="mol-werk">
    <figure class="mol-beeld">
      <div class="mol-kop"><span><span class="atlas-soort">Schematisch</span> <span id="mol-route"></span></span></div>
      <div class="mol-doekvak"><canvas id="mol-doek" role="img" aria-label=""></canvas><span class="mol-laag mol-laag-boven" id="mol-boven" aria-hidden="true"></span><span class="mol-laag mol-laag-onder" id="mol-onder" aria-hidden="true"></span></div>
      <figcaption><span class="mol-legenda"><i class="mol-o"></i> zuurstofatoom <i class="mol-h"></i> waterstofatoom <i class="mol-b"></i> vaste plek in ijs</span>
        <span id="mol-telling" class="mol-telling"></span></figcaption>
    </figure>
    <div class="mol-tekst">
      <h4 id="mol-naam"></h4>
      <p id="mol-wat"></p>
      <p id="mol-energie"></p>
      <p class="mol-waar"><strong>In ${regio.naam}:</strong> <span id="mol-voorkomen" class="atlas-soort"></span> <span id="mol-waartekst"></span></p>
      <label class="mol-schuif" for="mol-stand">Temperatuur: <output id="mol-standtekst" for="mol-stand"></output>
        <input type="range" id="mol-stand" min="1" max="${STANDEN}" step="1" value="3">
        <span class="mol-schaal" aria-hidden="true"><span>kouder</span><span>warmer</span></span></label>
      <p id="mol-temperatuur" class="mol-effect"></p>
      <div class="mol-knoppen"><button type="button" id="mol-speel"></button><button type="button" id="mol-opnieuw">Opnieuw</button></div>
      <p class="atlas-bron">Het beeld is een model. Echte moleculen zijn veel kleiner, met veel meer, en ze bewegen veel sneller. Het aantal moleculen in het beeld zegt niets over de hoeveelheid water in ${regio.naam}.</p>
    </div>
  </div>`;
  const $ = s => el.querySelector(s), doek = $('#mol-doek'), ctx = maakDoek(doek);

  function teken() {
    tekenMoleculen(ctx, t);
    const n = telling(t), p = PROCESSEN[proces];
    $('#mol-telling').textContent = `${n[p.boven]} ${FASENAAM[p.boven]} · ${n[p.onder]} ${FASENAAM[p.onder]}`;
  }
  function zetKnop() { const b = $('#mol-speel'); b.textContent = loopt ? '⏸ Pauzeren' : '▶ Afspelen'; }
  function kies(k, begin) {
    proces = k; t = maakToestand(proces, { stand });
    if (!loopt) for (let i = 0; i < 240; i++) stap(t, 1 / 60);       // stilstaand beeld: laat de overgang al zien
    const tx = MOLECUULTEKST[k], w = waar[k];
    el.querySelectorAll('[data-mol]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mol === k)));
    $('#mol-naam').textContent = `${tx.naam}: van ${tx.van} naar ${tx.naar}`;
    $('#mol-boven').textContent = LAAGNAAM[PROCESSEN[k].boven]; $('#mol-onder').textContent = LAAGNAAM[PROCESSEN[k].onder];
    $('#mol-route').textContent = `${tx.van} → ${tx.naar}`;
    $('#mol-wat').textContent = tx.wat; $('#mol-energie').textContent = tx.energie; $('#mol-temperatuur').textContent = tx.temperatuur;
    doek.setAttribute('aria-label', `Deeltjesmodel van ${tx.naam.toLowerCase()}. ${tx.beeld}`);
    $('#mol-voorkomen').textContent = w ? VOORKOMEN[w[0]] : ''; $('#mol-waartekst').textContent = w ? w[1] : '';
    teken(); if (!begin) $(`[data-mol="${k}"]`).focus();
  }
  function zetStand(s) { stand = s; t.stand = s; $('#mol-standtekst').textContent = STANDNAAM[s]; }
  function ronde(nu) {
    if (gestopt) return;
    if (!el.isConnected) { gestopt = true; return; }                  // de regiopagina is vervangen: stop vanzelf
    if (loopt && !document.hidden) { stap(t, vorige ? (nu - vorige) / 1000 : 0); teken(); }
    vorige = nu; raf = requestAnimationFrame(ronde);
  }

  el.querySelectorAll('[data-mol]').forEach(b => b.onclick = () => kies(b.dataset.mol));
  $('#mol-stand').oninput = e => zetStand(+e.target.value);
  $('#mol-speel').onclick = () => { loopt = !loopt; vorige = 0; zetKnop(); };
  $('#mol-opnieuw').onclick = () => { t = maakToestand(proces, { stand }); teken(); };
  kies(proces, true); zetStand(3); zetKnop();
  raf = requestAnimationFrame(ronde);
  return { kies: k => { if (PROCESSEN[k]) kies(k); }, stop: () => { gestopt = true; cancelAnimationFrame(raf); } };
}
