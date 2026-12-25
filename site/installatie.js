/* De installatie gebeurt alleen na een klik. Voor andere browsers staat de uitleg in de pagina. */
(() => {
  const knop = document.getElementById("installatieknop");
  const status = document.getElementById("installatiestatus");
  const zelfstandig = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let aanbod;

  function toonStatus(tekst) {
    status.textContent = tekst;
    if (document.activeElement === knop) document.querySelector("#installeren summary").focus();
    knop.hidden = true;
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    if (zelfstandig) return;
    aanbod = event;
    knop.hidden = false;
  });

  knop.addEventListener("click", async () => {
    if (!aanbod) return;
    const event = aanbod;
    aanbod = null;
    try {
      const keuze = await event.prompt();
      if (keuze.outcome === "accepted") toonStatus("Je browser installeert Oefenlab.");
      else if (!aanbod) toonStatus("Je kunt Oefenlab ook installeren via het menu van je browser.");
    } catch {
      if (!aanbod) toonStatus("Probeer te installeren via het menu van je browser.");
    }
  });

  window.addEventListener("appinstalled", () => {
    aanbod = null;
    toonStatus("Oefenlab is geïnstalleerd.");
  });
})();
