// Kaart met een bewegend detail onder een proef: "kijk in dit onderdeel". Heeft een eigen pauzeknop en
// tekent alleen als de kaart in beeld is. haal() geeft de actuele stand uit het model, of null (kaart verborgen).
const zacht = matchMedia('(prefers-reduced-motion: reduce)');
export function maakDetailkaart(kaart, {titel, breed, hoog, teken, tekst, haal}) {
  kaart.classList.add('card', 'detailkaart');
  kaart.innerHTML = `<div class="kop"><h2></h2><button type="button" class="btn sec">Pauzeren</button></div>
    <canvas role="img" style="display:block;width:100%;max-width:${breed}px;margin:8px auto;aspect-ratio:${breed}/${hoog}"></canvas><p aria-live="polite"></p>`;
  const [kop, knop, doek, regel] = ['h2', 'button', 'canvas', 'p'].map(s => kaart.querySelector(s)), ctx = doek.getContext('2d');
  kop.textContent = titel;
  let t = 0.6, vorige = 0, loopt = !zacht.matches, zicht = false, raf = 0, zin = '';
  function toon() {
    const stand = haal();
    kaart.hidden = !stand;
    if (!stand) return;
    const b = doek.clientWidth, d = Math.min(2, devicePixelRatio || 1);
    if (b < 10) return;
    const W = Math.round(b * d), H = Math.round(b * d * hoog / breed);
    if (doek.width !== W || doek.height !== H) { doek.width = W; doek.height = H; }
    ctx.setTransform(W / breed, 0, 0, W / breed, 0, 0); ctx.clearRect(0, 0, breed, hoog);
    teken(ctx, stand, t);
    const nu = tekst(stand);
    if (nu !== zin) { zin = nu; regel.textContent = nu; doek.setAttribute('aria-label', titel + '. ' + nu); }
  }
  function stap(nu) {
    raf = 0;
    if (vorige) t += Math.min(0.06, (nu - vorige) / 1000);
    vorige = nu; toon(); plan();
  }
  function plan() { if (loopt && zicht && !document.hidden && !raf) raf = requestAnimationFrame(stap); else if (!loopt || !zicht) vorige = 0; }
  const zet = aan => { loopt = aan; vorige = 0; knop.textContent = aan ? 'Pauzeren' : 'Afspelen'; plan(); };
  knop.onclick = () => zet(!loopt);
  zet(loopt);
  zacht.addEventListener('change', e => { if (e.matches) zet(false); });
  document.addEventListener('visibilitychange', () => { vorige = 0; plan(); });
  new IntersectionObserver(([e]) => { zicht = e.isIntersecting; plan(); }).observe(kaart);
  new ResizeObserver(toon).observe(doek);
  document.fonts?.ready.then(toon);
  toon();
  return toon;
}
