import { toonAfbeelding } from './bibliotheek.js';

// Labs zetten een expliciet onderwerp op een lege plek. Geen trefwoordgok op vraagteksten.
export function koppelAfbeeldingen(root = document) {
  const gezien = new WeakSet();
  const selector = '[data-afbeelding-onderwerp]';
  function vul(el) {
    if (gezien.has(el)) return;
    gezien.add(el);
    toonAfbeelding(el, {
      onderwerp: el.dataset.afbeeldingOnderwerp,
      categorie: el.dataset.afbeeldingCategorie,
      type: el.dataset.afbeeldingType,
    });
  }
  function scan(node) {
    if (node.nodeType === 1 && node.matches(selector)) vul(node);
    node.querySelectorAll?.(selector).forEach(vul);
  }
  scan(root);
  const observer = new MutationObserver((mutaties) => {
    for (const m of mutaties) for (const node of m.addedNodes) scan(node);
  });
  observer.observe(root, { childList: true, subtree: true });
  return () => observer.disconnect();
}
koppelAfbeeldingen();
