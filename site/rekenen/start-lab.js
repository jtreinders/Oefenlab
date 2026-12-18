(() => {
  const { lab } = document.currentScript.dataset;
  const root = document.getElementById('rekenen');
  const title = root.querySelector('h1');

  import('./lab.js').then(module => module.startRekenLab(lab)).catch(error => {
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = 'Dit rekenlab kon niet laden. Laad de pagina opnieuw om het nog eens te proberen.';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'ol-btn';
    retry.textContent = 'Opnieuw laden';
    retry.addEventListener('click', () => location.reload());
    root.replaceChildren(title, message, retry);
    console.error('Rekenlab kon niet starten:', error);
  });
})();
