// Ook een geweigerde module-import moet een zichtbare melding geven.
const root = document.querySelector('main');
import('./browser/app.js').then(({startRekenlab}) => startRekenlab(root)).catch(() => {
  document.getElementById('start').disabled = true;
  document.getElementById('storage').textContent = 'Rekenlab kon niet laden. Vernieuw de pagina. Blijft dit gebeuren? Meld het aan je docent.';
});
