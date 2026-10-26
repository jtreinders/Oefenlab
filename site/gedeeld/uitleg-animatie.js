/* Rustige wisseling van uitlegbeelden; bestaande lesklokken blijven leidend. */
(function () {
  'use strict';
  const state = new WeakMap();
  const style = document.createElement('style');
  style.textContent = `.ol-uitleg-frame{border:1px solid var(--ol-line,#c9d4e5);border-radius:8px;background:var(--ol-surface,#fff);overflow:hidden}
    .ol-uitleg-notitie{font:600 23px/1.35 "Caveat",var(--ol-font,sans-serif);color:var(--ol-ink,#16233b);padding:12px 16px;margin:0;max-width:68ch;white-space:normal;overflow-wrap:anywhere}
    .ol-uitleg-frame>.ol-uitleg-notitie{border:0;border-bottom:1px solid var(--ol-line,#c9d4e5);border-radius:0;min-height:0}
    .abox>.ol-uitleg-notitie{border-top:1px solid var(--line,#c9d4e5)}
    .ol-uitleg-notitie p:last-child{margin-bottom:0}`;
  document.head.appendChild(style);
  function wissel(host, render, key) {
    if (!host) {render();return;}
    const previous = state.get(host);
    if (previous) {previous.animations.forEach(a=>a.cancel());previous.ghost?.remove();}
    const changed = previous?.key !== key;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ghost = changed && !reduced && host.namespaceURI === 'http://www.w3.org/2000/svg' ? host.cloneNode(true) : null;
    render();
    const next = {key, animations:[], ghost:null};state.set(host,next);
    if (!changed || reduced || typeof host.animate !== 'function') return;
    if (ghost && host.parentNode) {
      ghost.removeAttribute('id');
      ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
      ghost.setAttribute('aria-hidden','true');ghost.setAttribute('pointer-events','none');
      host.parentNode.insertBefore(ghost,host);next.ghost=ghost;
      const fade = ghost.animate([{opacity:1},{opacity:0}],{duration:550,easing:'ease-in-out'});
      fade.onfinish=()=>{ghost.remove();if(next.ghost===ghost)next.ghost=null;};
      next.animations.push(fade);
    }
    next.animations.push(host.animate([{opacity:.15},{opacity:1}],{duration:550,easing:'ease-in-out'}));
  }
  window.OefenlabUitleg={wissel};
})();
