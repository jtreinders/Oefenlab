/* Schakelingen bouwen en Practicum elektriciteit: inklapbare panelen op een telefoon en een kijkje in het relais. */
(() => {
  'use strict';
  /* ---------- het relais open: spoel, anker en contact ---------- */
  window.relaisBeeld = {
    svg() {
      const w = Array.from({ length: 8 }, (_, i) => `<path d="M30 ${52 + i * 7}h36" stroke="#b5602a" stroke-width="5" stroke-linecap="round"/>`).join('');
      return `<svg viewBox="0 0 236 146" width="236" height="146" aria-hidden="true" class="relaisbeeld">
        <g class="rb-veld" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 4"><path d="M44 46C8 30 4 118 44 110"/><path d="M52 46C88 34 92 118 52 110"/></g>
        <rect x="40" y="44" width="16" height="68" fill="#8a94a0" stroke="#1d2433"/>${w}
        <path d="M30 52H14V124M30 101H22V124" fill="none" stroke="#1d2433" stroke-width="2"/>
        <path class="rb-duw" d="M96 78H132" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <g class="rb-anker"><path d="M32 33H108V84H100V41H32Z" fill="#cbd5e1" stroke="#1d2433" stroke-width="1.5"/></g><circle cx="104" cy="37" r="3.5" fill="#1d2433"/>
        <path d="M118 22V50" stroke="#1d2433" stroke-width="3"/><circle cx="121" cy="50" r="5" fill="#e0b23c" stroke="#1d2433"/>
        <path d="M164 22V50" stroke="#1d2433" stroke-width="3"/><circle cx="161" cy="50" r="5" fill="#e0b23c" stroke="#1d2433"/>
        <g class="rb-com"><path d="M136 122L131 46" stroke="#1d4fd8" stroke-width="4" stroke-linecap="round"/><circle cx="131" cy="50" r="5" fill="#e0b23c" stroke="#1d2433"/></g>
        <g font-size="14" font-weight="700" fill="#1d2433"><text x="118" y="16" text-anchor="middle">NC</text><text x="166" y="16" text-anchor="middle">NO</text><text x="138" y="141" text-anchor="middle">COM</text><text x="48" y="132" text-anchor="middle">spoel</text><text x="60" y="26" text-anchor="middle">anker</text></g></svg>`;
    },
    zet(el, aan, stroom) { el.classList.toggle('rb-aan', aan); el.classList.toggle('rb-stroom', Math.abs(stroom) > .002); },
  };
  const css = document.createElement('style');
  css.textContent = `
  .relaisbeeld{display:block;max-width:100%;height:auto}
  .rb-anker{transform-origin:104px 37px;transition:transform .16s}.rb-aan .rb-anker{transform:rotate(-6deg)}
  .rb-com{transform-origin:136px 122px;transition:transform .16s}.rb-aan .rb-com{transform:rotate(16.5deg)}
  .rb-duw{transition:transform .16s}.rb-aan .rb-duw{transform:translateX(12px)}
  .rb-veld{opacity:0}.rb-stroom .rb-veld{opacity:.55}.rb-aan .rb-veld{opacity:1}
  .tel-panelen{display:none}
  @media (prefers-reduced-motion:reduce){.rb-anker,.rb-com,.rb-duw{transition:none}}
  @media (max-width:760px){
    .tel-panelen{display:flex;gap:8px;position:absolute;left:8px;top:8px;z-index:4}
    .tel-panelen button{min-height:44px;padding:6px 14px;font:inherit;font-size:15px;font-weight:600;border-radius:10px;border:1.5px solid var(--line);background:#fff;color:var(--ink);cursor:pointer}
    .tel-panelen button[aria-expanded="true"]{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}
    body:not(.tel-kist) #toolbox,body.tel-metinst:not(.tel-inst) #panel,body:not(.tel-taak) #task{display:none}
    body #task{top:60px;left:8px;right:8px;width:auto;max-height:calc(100% - 124px)}
    body #toolbox{top:60px;left:8px} body #panel,body #panel:has(#btnKirchhoff){top:60px;right:8px;max-height:calc(100% - 124px)}
    body #zoom{left:8px} body.tel-kist #zoom{left:146px}
    body #edit{max-width:calc(100% - 16px);bottom:118px;z-index:4}
    body .ol-animatie-bediening{left:8px!important;top:56px!important}
    body.tel-kist .ol-animatie-bediening,body.tel-taak .ol-animatie-bediening,body.tel-taak #zoom,body.tel-inst .ol-animatie-bediening{display:none!important}
    body #meas{right:8px} body #warnbox{max-width:calc(100% - 16px);top:112px}
  }`;
  document.head.append(css);

  /* ---------- telefoon: panelen dicht, met een knop per paneel ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const main = document.querySelector('main'), kist = document.querySelector('#toolbox'), taak = document.querySelector('#task');
    if (!main || !kist) return;
    const balk = document.createElement('div'); balk.className = 'tel-panelen'; balk.setAttribute('role', 'group'); balk.setAttribute('aria-label', 'Panelen');
    const knoppen = [['tel-kist', 'Onderdelen', 'toolbox']]; knoppen.push(taak ? ['tel-taak', 'Opdracht', 'task'] : ['tel-inst', 'Instellingen', 'panel']);
    document.body.classList.toggle('tel-metinst', !taak);
    const zet = open => { for (const b of balk.children) { const aan = b.dataset.kl === open; document.body.classList.toggle(b.dataset.kl, aan); b.setAttribute('aria-expanded', String(aan)); } };
    for (const [kl, naam, id] of knoppen) { const b = document.createElement('button'); b.type = 'button'; b.textContent = naam; b.dataset.kl = kl; b.setAttribute('aria-controls', id); b.setAttribute('aria-expanded', 'false'); b.onclick = () => zet(document.body.classList.contains(kl) ? '' : kl); balk.append(b); }
    kist.before(balk);
    if (taak) { zet('tel-taak'); document.addEventListener('click', e => { if (e.target.closest('.lcard')) zet('tel-taak'); }); }
    let sleept = false;   // na het neerzetten van een onderdeel gaat de kist dicht: dan zie je je schakeling
    kist.addEventListener('pointerdown', e => { sleept = !!e.target.closest('.tool'); });
    window.addEventListener('pointerup', e => { if (sleept && e.clientX > kist.getBoundingClientRect().right) setTimeout(() => zet(''), 0); sleept = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') zet(''); });
  });
})();
