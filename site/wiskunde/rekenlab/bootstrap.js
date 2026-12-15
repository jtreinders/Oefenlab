// Ook een geweigerde module-import moet een zichtbare melding geven.
const root = document.querySelector('main');
import('./browser/app.js').then(({startRekenlab}) => startRekenlab(root)).catch(async fout => {
  // Eerst één keer alle bestanden vers ophalen: vaak staat er nog een oude versie in de cache.
  try { if(await (await import('./browser/vers-laden.js')).laadVersOpnieuw(fout)) return; } catch {}
  document.getElementById('start').disabled = true;
  document.getElementById('storage').textContent = 'Rekenlab kon niet laden. Vernieuw de pagina. Blijft dit gebeuren? Meld het aan je docent.';
});
