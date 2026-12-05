/* Alleen presentatie en vertrekbeveiliging; speltoestand blijft bij de apps. */
(() => {
  const script = document.currentScript;
  const root = new URL('../', script.src);
  const routes = [
    ['start', 'Start', 'rekenen/start/index.html'],
    ['rekenen', 'Rekenen', 'wiskunde/rekenlab/index.html'],
    ['huis', 'Huis', 'wiskunde/rekenhuis/index.html'],
    ['winkel', 'Winkel', 'wiskunde/rekenhuis/index.html#winkel'],
    ['album', 'Album', 'wiskunde/rekenhuis/album.html']
  ];
  const page = document.body.dataset.spel;
  if (!page) return;
  const compact = page === 'huis' && document.body.hasAttribute('data-huis-start');
  const trial = page === 'huis' && /(?:tuinproef|boomproef|ontwerpproef)=1/.test(location.search);
  let adapter = {}, leaving = false, pending = false;
  const main = document.querySelector('main');
  main.id ||= 'spel-inhoud'; main.tabIndex = -1;
  const header = document.createElement('div'); header.className = 'spel-header';
  const title = document.createElement('strong');
  const help = document.createElement('button'); help.type = 'button'; help.className = 'ol-btn-ghost'; help.textContent = 'Hoe werkt het?';
  const waiting = document.createElement('span'); waiting.setAttribute('role', 'status'); waiting.className = 'spel-wachten';
  header.append(title, waiting, help);
  const nav = document.createElement('nav'); nav.className = 'spel-nav'; nav.setAttribute('aria-label', 'Rekenhuis');
  for (const [id, label, path] of routes) {
    const a = document.createElement('a'); a.href = new URL(path, root); a.textContent = label; a.dataset.bestemming = id;
    if (trial && ['huis', 'winkel'].includes(id)) { const url = new URL(a.href); url.search = location.search; a.href = url; }
    nav.append(a);
  }
  const skip = document.createElement('a'); skip.className = 'spel-skip'; skip.href = '#' + main.id; skip.textContent = 'Ga naar spelinhoud';
  if (compact) main.before(skip);
  else main.before(skip, header, nav);
  const waitMessage = compact ? document.getElementById('huis-wachten') : waiting;
  function refresh() {
    const active = page === 'huis' && location.hash === '#winkel' ? 'winkel' : page;
    title.textContent = 'Rekenhuis · ' + routes.find(r => r[0] === active)[1] + (trial ? ' · Proefomgeving' : '');
    for (const a of nav.children) {
      if (a.dataset.bestemming === active) {
        a.setAttribute('aria-current', 'page');
        a.setAttribute('aria-label', a.textContent + ', huidige spelomgeving');
      } else {
        a.removeAttribute('aria-current');
        a.removeAttribute('aria-label');
      }
    }
  }
  refresh(); window.addEventListener('hashchange', refresh);
  const explanation = document.createElement('section'); explanation.className = 'spel-help ol-card'; explanation.hidden = true;
  const heading = document.createElement('h2'); heading.textContent = 'Hoe werkt het?'; heading.tabIndex = -1;
  const content = document.createElement('div');
  const close = document.createElement('button'); close.type = 'button'; close.className = 'ol-btn-ghost'; close.textContent = 'Terug naar het spel';
  explanation.append(heading, content, close); if (!compact) header.after(explanation);
  let returnFocus;
  help.onclick = () => {
    if (!explanation.hidden) { close.click(); return; }
    returnFocus = document.activeElement;
    if (page === 'rekenen') content.replaceChildren(document.querySelector('#explain').cloneNode(true));
    else if (page === 'start') content.replaceChildren(document.querySelector('#uitleg').cloneNode(true));
    else content.textContent = location.hash === '#winkel'
      ? 'Spaar munten door tien opgaven af te maken. Koop hier artikelen voor binnen of buiten. Je aankoop komt in je eigen inventaris. Kies Plaats in mijn huis om zelf een plek te kiezen. Kopen plaatst niets automatisch.'
      : page === 'album'
        ? 'XP bepaalt je verzamellevel. Munten gebruik je om te kopen. Het album toont je bezit en wat nog ontbreekt. Een verdiende setclaim blijft bewaard en geeft een blijvende muntbonus. Toekomstige inhoud is nog niet te koop.'
        : 'Koop spullen in de winkel en plaats ze vanuit je eigen inventaris. Voorbeeldkamers hebben geleende meubels. Kies Landgoed & tuin voor buiten. Bewaar via Exporteer voortgang een backup. Als opslaan niet lukt, blijft je werk alleen in deze pagina.';
    for (const el of content.querySelectorAll('[id]')) el.removeAttribute('id');
    if (content.firstElementChild) { content.firstElementChild.hidden = false; if (content.firstElementChild.tagName === 'DETAILS') content.firstElementChild.open = true; }
    explanation.hidden = false; help.setAttribute('aria-expanded', 'true'); heading.focus();
  };
  close.onclick = () => { explanation.hidden = true; help.setAttribute('aria-expanded', 'false'); returnFocus?.focus(); };
  window.addEventListener('hashchange', () => { if (!explanation.hidden) close.click(); });
  help.setAttribute('aria-expanded', 'false');
  const dialog = document.createElement('dialog'); dialog.className = 'spel-vertrek'; dialog.setAttribute('aria-labelledby', 'spel-vertrek-titel');
  dialog.innerHTML = '<h2 id="spel-vertrek-titel">Wil je het spel verlaten?</h2><p></p><div class="ol-row"><button type="button" class="ol-btn" autofocus>Blijven en verder rekenen</button><button type="button" class="ol-btn-ghost"></button></div>';
  document.body.append(dialog);
  const [stay, go] = dialog.querySelectorAll('button');
  function confirm(message, unsafe, label) {
    return new Promise(resolve => {
      const focus = document.activeElement;
      dialog.querySelector('p').textContent = message;
      stay.textContent = page === 'rekenen' ? 'Blijven en verder rekenen' : 'Blijven in het spel';
      go.textContent = unsafe ? 'Toch verlaten' : 'Verder naar ' + label;
      let result = false;
      stay.onclick = () => dialog.close(); go.onclick = () => { result = true; dialog.close(); };
      dialog.onclose = () => { focus?.focus(); resolve(result); };
      dialog.showModal(); stay.focus();
    });
  }
  async function request(url, label) {
    if (pending) return;
    pending = true;
    if(adapter.busy?.())waitMessage.textContent = 'Even wachten tot je actie klaar is…';
    const failure = adapter.failure?.() ?? 0;
    try {
      while (adapter.busy?.()) await new Promise(r => setTimeout(r, 30));
      if ((adapter.failure?.() ?? 0) !== failure) return;
      const risk = adapter.risk?.(url);
      if (risk && !await confirm(risk.message, risk.unsafe, label)) return;
      leaving = true; location.assign(url);
    } finally { pending = false; waitMessage.textContent = ''; }
  }
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (!a || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || a.download || (a.target && a.target !== '_self')) return;
    const url = new URL(a.href);
    if (!['http:', 'https:'].includes(url.protocol)) return;
    const same = url.origin === location.origin && url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '') && url.search === location.search;
    if (same && url.hash === location.hash) { event.preventDefault(); return; }
    if (same) return;
    event.preventDefault(); request(url.href, a.textContent.trim());
  }, true);
  window.addEventListener('pageshow', () => { leaving = false; pending = false; });
  window.addEventListener('beforeunload', event => {
    if (!leaving && (adapter.busy?.() || adapter.risk?.())) { event.preventDefault(); event.returnValue = ''; }
  });
  const measure = () => {
    document.documentElement.style.setProperty('--spel-nav-hoogte', (compact ? 0 : nav.getBoundingClientRect().height) + 'px');
    document.documentElement.style.setProperty('--spel-header-hoogte', (compact ? document.getElementById('huis-bovenbalk') : header).getBoundingClientRect().height + 'px');
  };
  const observer = new ResizeObserver(measure); if (compact) observer.observe(document.getElementById('huis-bovenbalk')); else { observer.observe(nav); observer.observe(header); } measure();
  window.RekenBouwNavigatie = { configure(value) { adapter = value; }, refresh };
})();

// Op het beginscherm staat de terug-link in de bovenbalk. terug.js (laadt daarna) zet zijn link
// boven de pagina; die verhuist hier naar de plek van de knop "← Rekenen", zodat er één terug-link is.
document.addEventListener('DOMContentLoaded', () => {
  const eigen = document.querySelector('[data-huis-start] #huis-bovenbalk .return-maths');
  const main = document.querySelector('main');
  const terug = main && main.firstElementChild && main.firstElementChild.matches('a[href*="index.html#vak-rekenen"]') ? main.firstElementChild : null;
  if (!eigen || !terug || terug === eigen) return;
  terug.removeAttribute('style');
  terug.className = eigen.className;
  terug.innerHTML = eigen.innerHTML;
  terug.setAttribute('aria-label', 'Terug naar Rekenen');
  eigen.replaceWith(terug);
});
