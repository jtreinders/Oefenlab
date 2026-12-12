// Eén recorder per pagina. Geen opslag buiten het geheugen van de geopende pagina.
export function recorder(wijzig) {
  const beschikbaar = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  let stream, recorder, timer, objectUrl, generatie = 0;
  let toestand = { fase: beschikbaar ? 'gereed' : 'onbeschikbaar', blob: null, url: null, bericht: '' };
  function zet(deel) {
    toestand = { ...toestand, ...deel };
    wijzig(toestand);
  }
  function vrijgeven() {
    clearTimeout(timer);
    stream?.getTracks().forEach(t => t.stop());
    stream = null;
  }
  function wis(bericht = 'Opname gewist.') {
    generatie++;
    if (recorder?.state === 'recording') recorder.stop();
    recorder = null;
    vrijgeven();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null;
    zet({ fase: beschikbaar ? 'gereed' : 'onbeschikbaar', blob: null, url: null, bericht });
  }
  function stop() {
    if (recorder?.state === 'recording') {
      recorder.stop();
      vrijgeven();
      zet({ fase: 'verwerken', bericht: 'Opname afronden…' });
    } else if (toestand.fase === 'toestemming') wis('Aanvraag geannuleerd.');
  }
  async function start() {
    if (!beschikbaar || toestand.fase !== 'gereed') return;
    const nr = ++generatie;
    zet({ fase: 'toestemming', bericht: 'Kies in je browser of de microfoon aan mag.' });
    try {
      const bron = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      if (nr !== generatie) { bron.getTracks().forEach(t => t.stop()); return; }
      stream = bron;
      recorder = new MediaRecorder(stream);
      const delen = [];
      recorder.ondataavailable = e => { if (e.data.size) delen.push(e.data); };
      recorder.onstop = () => {
        if (nr !== generatie) return;
        const blob = new Blob(delen,{ type: recorder.mimeType || delen[0]?.type });
        recorder = null;
        vrijgeven();
        if (!blob.size) return wis('Geen geluid ontvangen. Probeer opnieuw of oefen zonder microfoon.');
        objectUrl = URL.createObjectURL(blob);
        zet({ fase: 'klaar', blob, url: objectUrl, bericht: 'Opname klaar. Luister terug of wis de opname.' });
      };
      recorder.onerror = () => { if (nr === generatie) wis('Opnemen lukt niet. Je kunt hardop oefenen zonder microfoon.'); };
      recorder.start();
      timer = setTimeout(stop,15000);
      zet({ fase: 'opname', bericht: 'Opname loopt. Spreek nu. De opname stopt na maximaal 15 seconden.' });
    } catch {
      if (nr === generatie) wis('De microfoon is niet beschikbaar of is geweigerd. Oefen hardop met de voorbeeldspraak.');
    }
  }
  window.addEventListener('pagehide',() => wis(''));
  return { get toestand() { return toestand; }, start, stop, wis };
}
