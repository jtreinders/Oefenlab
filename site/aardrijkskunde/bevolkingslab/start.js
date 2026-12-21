(() => {
  const status = document.querySelector('#start-status');
  const message = document.querySelector('#start-message');
  const retry = document.querySelector('#start-retry');
  message.textContent = 'De simulatie wordt geladen…';
  retry.hidden = true;

  // terug.js voegt de vaklink toe voordat DOMContentLoaded afgaat.
  document.addEventListener('DOMContentLoaded', () => {
    const back = document.querySelector('.wrap > a');
    if (!back) return;
    const navigation = document.createElement('nav');
    navigation.className = 'back-navigation';
    navigation.setAttribute('aria-label', 'Vaknavigatie');
    back.before(navigation);
    navigation.append(back);
  }, { once: true });

  // De klassieke defer-scripts (waaronder de animatieklok) starten in documentvolgorde.
  import('./app.js').then(() => {
    document.querySelector('#simulation').hidden = false;
    document.querySelector('.tabs').hidden = false;
    status.hidden = true;
  }).catch(error => {
    message.textContent = 'De simulatie kon niet starten. Probeer de pagina opnieuw te laden.';
    retry.hidden = false;
    console.warn('Bevolking kon niet starten:', error);
  });
})();
