/* vraag-in-beeld.js – telefoon: het plakkende beeld mag de vraag niet bedekken (#1578).

   Laad dit bestand in de <head>:  <script src="../../gedeeld/vraag-in-beeld.js"></script>
   Roep na het tekenen van een nieuwe vraag vraagInBeeld() aan. De vraag schuift dan net onder het beeld.
   Op een breed scherm, of als de vraag al vrij staat, gebeurt er niets.
   Hoort bij de klasse .beeld-klein in lab.css. Heet het werkblad of beeld anders, geef dan een eigen selector mee. */
window.vraagInBeeld = function ({vraag = '#left', beeld = '.viewer-card', ruimte = 8} = {}) {
  if (!matchMedia('(max-width:880px)').matches) return;
  const v = document.querySelector(vraag), b = document.querySelector(beeld);
  if (!v || !b) return;
  const d = v.getBoundingClientRect().top - b.getBoundingClientRect().height - ruimte;
  if (d < 0) window.scrollBy(0, d);
};
