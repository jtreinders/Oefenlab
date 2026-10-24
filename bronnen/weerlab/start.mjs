import('./app.mjs').catch(() => {
  const p = document.createElement('p');
  p.setAttribute('role', 'alert');
  p.className = 'ol-feedback is-fout';
  p.textContent = 'Het Weerlab kon niet worden geladen. Vernieuw de pagina om het opnieuw te proberen.';
  document.querySelector('main').prepend(p);
});
