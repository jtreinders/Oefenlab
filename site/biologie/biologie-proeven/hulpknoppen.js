/* Hulpknoppen (gedeeld/uitleghulp.js) onder een uitlegstap in een lab op proef.js. proef.js zelf kent de knoppen niet.
   Gebruik: koppelProefHulp(lab.lessen, HULP). De id van een stap is het vierde veld van die stap in `lessen`. */
export function koppelProefHulp(lessen, HULP) {
  if (typeof document === 'undefined' || !window.UitlegHulp || !HULP) return;
  const werkblad = document.getElementById('werkblad'); if (!werkblad?.querySelector) return;
  const knop = a => werkblad.querySelector(`[data-actie="${a}"]`);
  function hang() {
    const kaart = werkblad.querySelector('.proef-uitleg'); if (!kaart || kaart.querySelector('.uhulp-plek')) return;
    const les = +kaart.querySelector('[data-instelling="les"]').value, nr = [...kaart.querySelectorAll('.proef-dots button')].findIndex(b => b.getAttribute('aria-current') === 'step');
    const stap = lessen[les].stappen[nr], plek = document.createElement('div'); plek.className = 'uhulp-plek';
    plek.innerHTML = window.UitlegHulp.html(stap[3], HULP, { titel: stap[0], laatste: les === lessen.length - 1 && nr === lessen[les].stappen.length - 1 });
    kaart.querySelector('.proef-stap').after(plek); window.UitlegHulp.koppel({ gaNaar });
  }
  function gaNaar(id) {
    const les = lessen.findIndex(l => l.stappen.some(s => s[3] === id)); if (les < 0) return;
    document.getElementById('tab-uitleg').click();
    const lijst = werkblad.querySelector('[data-instelling="les"]'); lijst.value = String(les); lijst.dispatchEvent(new Event('input', { bubbles: true }));
    knop(`les-${lessen[les].stappen.findIndex(s => s[3] === id)}`).click();
  }
  /* Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen eerst. Dat tekent de stap opnieuw. */
  werkblad.addEventListener('click', e => {
    const hulp = e.target.closest('.uh-knop'), speel = knop('afspelen'); if (!hulp || !speel || speel.textContent !== 'Pauzeren') return;
    e.stopPropagation(); const welke = hulp.dataset.uhKnop; speel.click(); hang();
    const nieuw = werkblad.querySelector(`[data-uh-knop="${welke}"]`); nieuw.click(); nieuw.focus();
  }, true);
  new MutationObserver(hang).observe(werkblad, { childList: true });
  hang();
  const terug = window.UitlegHulp.hervat(); if (terug) gaNaar(terug);
}
