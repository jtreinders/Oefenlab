/* Alleen een introductievoorkeur. Lees of wijzig nooit de spelopslag. */
(() => {
  const key = 'rekenbouw_intro_v1';
  const intro = document.getElementById('eerste-keer');
  const explanation = document.getElementById('uitleg');
  let seen = false;
  try { seen = localStorage.getItem(key) === 'gezien'; } catch { /* Uitleg blijft bruikbaar zonder opslag. */ }
  intro.hidden = seen;
  function remember() {
    try { localStorage.setItem(key, 'gezien'); } catch { /* Alleen de voorkeur kan niet worden bewaard. */ }
  }
  document.getElementById('intro-klaar').addEventListener('click', () => {
    remember();
    intro.hidden = true;
    document.querySelector('.choice').focus();
  });
  for (const id of ['help', 'meer']) document.getElementById(id).addEventListener('click', (event) => {
    event.preventDefault();
    explanation.open = true;
    explanation.querySelector('summary').focus();
    explanation.scrollIntoView({block: 'start'});
  });
  if (!seen) remember();
  if (location.hash === '#uitleg') explanation.open = true;
})();
