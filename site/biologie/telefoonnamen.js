/* Op een smal scherm zijn namen in een tekening te klein. Dan komt er een nummer in de tekening en de naam in een lijst eronder,
   zoals bij Cellen. Werkt voor tekeningen met naamgroepen .vp-lbl (Voortplanting) en .ad-lbl (Ademhaling). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', bezig = false;
  var stijl = document.createElement('style');
  stijl.textContent = '.tn-nr,.tn-lijst{display:none}.tn-lijst{list-style:none;margin:8px 0 0;padding:0;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px 10px}' +
    '.tn-lijst li{display:flex;align-items:center;gap:8px;font-size:1rem;line-height:1.25;overflow-wrap:anywhere}' +
    '.tn-lijst b{flex:none;display:inline-grid;place-items:center;width:26px;height:26px;border:2px solid var(--ol-ink);border-radius:50%;font-size:.9rem;background:#fff}' +
    '@media (max-width:620px){.tn-klaar .tn-naam{display:none}.tn-klaar .tn-nr{display:inline}.tn-klaar+.tn-lijst{display:grid}.tn-knop{margin-top:46px}}';
  document.head.appendChild(stijl);
  function maak(naam, eig, tekst) { var e = document.createElementNS(NS, naam); Object.keys(eig).forEach(function (k) { e.setAttribute(k, eig[k]); }); if (tekst) e.textContent = tekst; return e; }

  function teksten(lbl) {
    var deel = lbl.closest('.vp-deel'), hele = deel && deel.querySelectorAll('.vp-lbl').length === 1 ? deel : lbl;
    return Array.prototype.slice.call(hele.querySelectorAll('text'));
  }
  function nummer(svg) {
    var labels = Array.prototype.filter.call(svg.querySelectorAll('.vp-lbl,.ad-lbl'), function (l) { return teksten(l).length && l.getClientRects().length; });
    var na = svg.nextElementSibling, oud = na && na.classList.contains('tn-lijst') ? na : null;
    if (!labels.length || labels.length < 3) { if (oud) oud.remove(); return; }
    if (svg.classList.contains('tn-klaar') && oud) return;
    if (oud) oud.remove();
    var r = svg.viewBox.baseVal.width / 340 * 11.5, vorig = {}, lijst = document.createElement('ol');
    lijst.className = 'tn-lijst'; lijst.setAttribute('aria-hidden', 'true');
    var rij = labels.map(function (l) {
      var t = teksten(l), eind = t[0].getAttribute('text-anchor') === 'end', y = t.reduce(function (s, e) { return s + Number(e.getAttribute('y')); }, 0) / t.length - 5;
      return {l: l, t: t, eind: eind, x: Number(t[0].getAttribute('x')), y: y, naam: t.map(function (e) { return e.textContent.trim(); }).join(' ').replace(/- /g, '')};
    }).sort(function (a, b) { return (a.eind === b.eind ? 0 : a.eind ? -1 : 1) || a.y - b.y; });
    rij.forEach(function (o, i) {
      var kant = (o.eind ? 'l' : 'r') + Math.round(o.x / 60), v = vorig[kant], uit = v && o.y - v.y < 2.1 * r && !v.uit, s = o.eind ? -1 : 1;
      vorig[kant] = {y: o.y, uit: uit};
      var vb = svg.viewBox.baseVal, rand = 1.15 * r, x = o.x + s * (r + (uit ? 2.3 * r : 0));
      if (uit && (x < vb.x + rand || x > vb.x + vb.width - rand)) x = o.x - s * 1.3 * r;
      x = Math.max(vb.x + rand, Math.min(vb.x + vb.width - rand, x)); o.y = Math.max(vb.y + rand, Math.min(vb.y + vb.height - rand, o.y));
      var g = maak('g', {'class': 'tn-nr'});
      if (uit) g.appendChild(maak('path', {d: 'M' + o.x + ' ' + o.y + 'H' + x, stroke: '#16233b', 'stroke-width': r / 10}));
      g.appendChild(maak('circle', {cx: x, cy: o.y, r: r, fill: '#fff', stroke: '#16233b', 'stroke-width': r / 7}));
      var t = maak('text', {x: x, y: o.y + r * .42, 'text-anchor': 'middle'}, String(i + 1)); t.style.cssText = 'font-size:' + r * 1.2 + 'px;font-weight:700;fill:#16233b;stroke:none'; g.appendChild(t);
      o.t.forEach(function (e) { e.classList.add('tn-naam'); }); o.l.appendChild(g);
      var li = document.createElement('li'), b = document.createElement('b'), n = document.createElement('span'); b.textContent = i + 1; n.textContent = o.naam.replace(/(baarmoeder|plasbuis|tussenrib)(?=[a-z]{4})/g, '$1\u00AD'); li.appendChild(b); li.appendChild(n); lijst.appendChild(li);
    });
    // Staat er een afspeelknop over de tekening, dan zakt de tekening tot onder die knop.
    if (Array.prototype.some.call((svg.closest('.figuur') || svg.parentNode).parentNode.querySelectorAll('button'), function (b) { return getComputedStyle(b).position === 'absolute'; })) svg.classList.add('tn-knop');
    svg.classList.add('tn-klaar'); svg.parentNode.insertBefore(lijst, svg.nextSibling);
  }
  function alles() { bezig = false; Array.prototype.forEach.call(document.querySelectorAll('svg'), function (s) { if (s.viewBox && s.viewBox.baseVal && s.viewBox.baseVal.width && s.querySelector('.vp-lbl,.ad-lbl')) nummer(s); }); }
  function plan() { if (!bezig) { bezig = true; requestAnimationFrame(alles); } }
  new MutationObserver(function (m) { if (m.some(function (x) { return x.type === 'attributes' ? x.target.tagName === 'svg' && /zonder-namen/.test((x.oldValue || '') + ' ' + x.target.getAttribute('class')) : Array.prototype.some.call(x.addedNodes, function (n) { return n.nodeType === 1 && !n.classList.contains('tn-lijst') && !n.classList.contains('tn-nr') && (n.tagName === 'svg' || n.querySelector('svg')); }); })) plan(); })
    .observe(document.body, {childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class']});
  addEventListener('hashchange', plan); addEventListener('click', plan); addEventListener('resize', plan); plan();
})();
