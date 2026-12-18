(() => {
  const status = document.querySelector('#laden');
  const message = document.querySelector('#laadmelding');
  const retry = document.querySelector('#opnieuw-laden');
  const tabs = document.querySelector('[role="tablist"]');

  status.hidden = false;
  retry.addEventListener('click', () => location.reload());

  import('./app.js').then(app => app.initialize()).then(() => {
    tabs.hidden = false;
    status.hidden = true;
  }).catch(error => {
    for (const panel of document.querySelectorAll('[role="tabpanel"]')) panel.hidden = true;
    message.textContent = 'Wereld in cijfers is tijdelijk onbereikbaar. Laad de pagina opnieuw om het nog eens te proberen.';
    retry.hidden = false;
    console.error('Wereld in cijfers kon niet starten:', error);
  });
})();
