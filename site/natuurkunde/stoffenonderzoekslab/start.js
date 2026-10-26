// Een gewoon script kan ook melden dat een module ontbreekt of wordt geweigerd.
import('./app.js').then(() => {
  document.querySelector('#lab').hidden = false;
  document.querySelector('#loadStatus').hidden = true;
}).catch(() => {
  const status = document.querySelector('#loadStatus');
  status.setAttribute('role', 'alert');
  status.textContent = 'Het leerpad kon niet worden geladen. Controleer je verbinding en laad de pagina opnieuw. Blijft dit gebeuren? Meld het bij je docent.';
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'ol-btn';
  retry.textContent = 'Pagina opnieuw laden';
  retry.addEventListener('click', () => location.reload());
  status.append(retry);
});
