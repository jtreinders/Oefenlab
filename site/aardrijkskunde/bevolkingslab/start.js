(() => {
  const status = document.querySelector('#start-status');
  const message = document.querySelector('#start-message');
  const retry = document.querySelector('#start-retry');
  message.textContent = 'De simulatie wordt geladen…';
  retry.hidden = true;

  // De klassieke defer-scripts (waaronder de animatieklok) starten in documentvolgorde.
  import('./app.js').then(() => {
    document.querySelector('#simulation').hidden = false;
    document.querySelector('.tabs').hidden = false;
    status.hidden = true;
  }).catch(error => {
    message.textContent = 'De simulatie kon niet starten. Probeer de pagina opnieuw te laden.';
    retry.hidden = false;
    console.warn('Bevolkingslab kon niet starten:', error);
  });
})();
