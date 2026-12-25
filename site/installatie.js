/* De installatie gebeurt alleen na een klik. Voor andere browsers staat de uitleg in de pagina. */
(() => {
  const blok = document.getElementById("installeren");
  const samenvatting = blok.querySelector("summary");
  const knop = document.getElementById("installatieknop");
  const status = document.getElementById("installatiestatus");
  const zelfstandig = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let aanbod;

  function toonStatus(tekst) {
    status.textContent = tekst;
    if (document.activeElement === knop) samenvatting.focus();
    knop.hidden = true;
  }

  if (location.hash === "#installeren") blok.open = true;
  const menulink = document.querySelector('.home-menu a[href="#installeren"]');
  menulink.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    menulink.closest("details").open = false;
    blok.open = true;
    samenvatting.focus();
  });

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
