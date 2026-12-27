/* Hulpknoppen onder een uitlegstap in de labs die op machines/app.js draaien (issue #2276, ronde 7).
   machines/app.js tekent de stap zelf en kent geen hulp. Dit bestand kijkt mee: staat er een nieuwe stap in #work, dan zet het
   de knoppen uit gedeeld/uitleghulp.js onder de tekst. machines/app.js blijft zo ongewijzigd.

   Gebruik in index.html, vóór start(modules):
     import {hulpknoppen} from '../mechanismenlab/uitlegknoppen.js';
     hulpknoppen(modules, HULP);
   Elke module heeft naast `steps` een lijst `stapIds`: één vaste ID per stap, in dezelfde volgorde. */
import '../../gedeeld/uitleghulp.js';

export function hulpknoppen(modules, hulp) {
  const paneel = document.querySelector('#work'), keuze = document.querySelector('#module');
  let doel = null;   // stap waar we naartoe bladeren
  const plek = () => {
    const m = modules.findIndex(x => x.id === keuze.value), vooruit = paneel.querySelector('#explain-next');
    if (m < 0 || !vooruit) return null;
    const kop = paneel.querySelector('h3').textContent, stap = modules[m].steps.findIndex(s => s[0] === kop);
    return stap < 0 ? null : { m, stap, vooruit };
  };
  function toon() {
    const p = plek();
    if (!p || paneel.querySelector('.uhulp')) return;
    const { steps, stapIds = [] } = modules[p.m], id = stapIds[p.stap];
    if (doel) {
      // De stap staat in machines/app.js zelf. Daarom bladeren we met de knoppen van het lab.
      const naar = stapIds.indexOf(doel);
      if (naar >= 0 && naar !== p.stap) { paneel.querySelector(naar > p.stap ? '#explain-next' : '#explain-back').click(); return; }
      doel = null;
    }
    if (!id) return;
    const html = window.UitlegHulp.html(id, hulp, { titel: steps[p.stap][0], laatste: p.m === modules.length - 1 && p.stap === steps.length - 1 });
    if (html) p.vooruit.parentElement.insertAdjacentHTML('beforebegin', html);
    window.UitlegHulp.koppel({ gaNaar });
  }
  function gaNaar(id) {
    const module = modules.find(m => m.stapIds?.includes(id));
    if (!module) return;
    doel = id;
    const hash = `#${module.id}/uitleg`;
    if (location.hash === hash) toonOpnieuw(); else location.hash = hash;
  }
  // Zelfde module: er verandert nog niets in het paneel, dus haal het oude hulpblok weg en blader.
  function toonOpnieuw() { paneel.querySelector('.uhulp')?.remove(); toon(); }
  new MutationObserver(toon).observe(paneel, { childList: true });
  const terug = window.UitlegHulp.hervat();
  if (terug) {
    const module = modules.find(m => m.stapIds?.includes(terug));
    if (module) { doel = terug; history.replaceState(null, '', `#${module.id}/uitleg`); }
  }
}
