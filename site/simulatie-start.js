(() => {
  const script = document.currentScript;
  const melding = document.getElementById('simulatie-startmelding');
  const moduleUrl = new URL(script.dataset.module, document.baseURI);

  import(moduleUrl.href).then(() => {
    melding.hidden = true;
  }).catch(error => {
    melding.textContent = 'De simulatie kon niet starten. Laad de pagina opnieuw. Lukt het nog niet? Meld dit bij je docent.';
    console.error('De simulatie kon niet starten:', error);
  });
})();
