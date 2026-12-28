/* Taalklok: de Duitse kloktijd als tekst, een tekening van de klok en een klok die de leerling zelf draait.
   Gebruikt door duits/grammatica/kloktijden.js. De controle van de zinnen (bronnen/taallab/controleer-zinnen.mjs) rekent met dezelfde functies.
     omgangstaal(14, 35) → 'fünf nach halb drei'     officieel(14, 35) → 'vierzehn Uhr fünfunddreißig'
     klokBeeld(14, 35)   → svg-tekst                 draaiklok → { titel, html, start(el) } voor `uitleg.interactief` */
const EEN = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TIEN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
/* Een getal van 0 tot en met 999.999 in Duitse woorden. */
export function getal(n) {
  if (n < 20) return EEN[n];
  if (n < 100) return (n % 10 ? (n % 10 === 1 ? 'ein' : EEN[n % 10]) + 'und' : '') + TIEN[Math.floor(n / 10)];
  const deel = (d, woord) => { const v = Math.floor(n / d), r = n % d; return (v === 1 ? 'ein' : getal(v).replace(/eins$/, 'ein')) + woord + (r ? getal(r) : ''); };
  return n < 1000 ? deel(100, 'hundert') : deel(1000, 'tausend');
}
/* Rangtelwoord zonder uitgang: erst, zweit, dritt, siebt, zwanzigst. */
export const rang = n => ({ 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' })[n] || getal(n) + (n < 20 ? 't' : 'st');
const uurwoord = u => EEN[u % 12 || 12];
export function omgangstaal(u, m) {
  const nu = uurwoord(u), straks = uurwoord(u + 1);
  return { 0: `${nu === 'eins' ? 'ein' : nu} Uhr`, 5: `fünf nach ${nu}`, 10: `zehn nach ${nu}`, 15: `Viertel nach ${nu}`, 20: `zwanzig nach ${nu}`, 25: `fünf vor halb ${straks}`, 30: `halb ${straks}`,
    35: `fünf nach halb ${straks}`, 40: `zwanzig vor ${straks}`, 45: `Viertel vor ${straks}`, 50: `zehn vor ${straks}`, 55: `fünf vor ${straks}` }[m];
}
export const officieel = (u, m) => `${u === 1 ? 'ein' : getal(u)} Uhr${m ? ` ${getal(m)}` : ''}`;
export const cijfers = (u, m) => `${u}.${String(m).padStart(2, '0')}`;
const NLUUR = ['twaalf', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf'];
export function nederlands(u, m) {
  const nu = NLUUR[u % 12], straks = NLUUR[(u + 1) % 12];
  return { 0: `${nu} uur`, 5: `vijf over ${nu}`, 10: `tien over ${nu}`, 15: `kwart over ${nu}`, 20: `tien voor half ${straks}`, 25: `vijf voor half ${straks}`, 30: `half ${straks}`, 35: `vijf over half ${straks}`, 40: `tien over half ${straks}`, 45: `kwart voor ${straks}`, 50: `tien voor ${straks}`, 55: `vijf voor ${straks}` }[m];
}
const f = n => n.toFixed(1);
export function klokBeeld(u, m, naam = `Een klok met de tijd ${cijfers(u, m)}`) {
  const wijzer = (hoek, lang, dik, kleur) => `<line x1="100" y1="100" x2="${f(100 + lang * Math.sin(hoek))}" y2="${f(100 - lang * Math.cos(hoek))}" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/>`;
  let s = '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#16233b" stroke-width="4"/>';
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r = i % 5 ? 88 : 83; s += `<line x1="${f(100 + r * Math.sin(a))}" y1="${f(100 - r * Math.cos(a))}" x2="${f(100 + 91 * Math.sin(a))}" y2="${f(100 - 91 * Math.cos(a))}" stroke="#16233b" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${f(100 + 69 * Math.sin(a))}" y="${f(106 - 69 * Math.cos(a))}" text-anchor="middle" font-size="17" font-weight="700" fill="#16233b">${i}</text>`; }
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${naam}" class="taalklok">${s}${wijzer((u % 12 + m / 60) * Math.PI / 6, 46, 8, '#16233b')}${wijzer(m * Math.PI / 30, 74, 5, 'var(--vak,#4d7c0f)')}<circle cx="100" cy="100" r="6" fill="#16233b"/></svg>`;
}
/* De klok in Uitleg. De tijd springt per vijf minuten; slepen, knoppen en pijltjestoetsen doen hetzelfde. */
let tijd = 14 * 60 + 30;
export const draaiklok = {
  titel: 'Draai zelf aan de klok',
  html: () => `<p>Sleep de lange wijzer, of gebruik de knoppen. Je leest meteen hoe je de tijd in het Duits zegt.</p>
    <div class="klokvak"><div id="klok-beeld"></div><div class="kloktekst"><div class="klokcijfer" id="klok-cijfer"></div>
      <dl><dt>Zo zeg je het meestal</dt><dd lang="de" id="klok-omgang"></dd><dt>Op het station of op de radio</dt><dd lang="de" id="klok-officieel"></dd><dt>In het Nederlands</dt><dd id="klok-nl"></dd></dl></div></div>
    <label for="klok-schuif">Tijd</label><input type="range" id="klok-schuif" min="0" max="287" step="1">
    <div class="actions"><button type="button" class="btn sec" data-klok="-60">1 uur terug</button><button type="button" class="btn sec" data-klok="-5">5 minuten terug</button><button type="button" class="btn sec" data-klok="5">5 minuten verder</button><button type="button" class="btn sec" data-klok="60">1 uur verder</button></div>`,
  start(el) {
    const q = s => el.querySelector(s);
    const toon = () => {
      const u = Math.floor(tijd / 60), m = tijd % 60, zin = `Es ist ${omgangstaal(u, m)}.`;
      q('#klok-beeld').innerHTML = klokBeeld(u, m); q('#klok-cijfer').textContent = `${String(u).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      q('#klok-omgang').textContent = zin; q('#klok-officieel').textContent = `Es ist ${officieel(u, m)}.`; q('#klok-nl').textContent = `Het is ${nederlands(u, m)}.`;
      q('#klok-schuif').value = tijd / 5; q('#klok-schuif').setAttribute('aria-valuetext', `${cijfers(u, m)}, ${zin}`);
    };
    const zet = t => { tijd = (t + 1440) % 1440; toon(); };
    q('#klok-schuif').oninput = e => zet(+e.target.value * 5);
    el.querySelectorAll('[data-klok]').forEach(b => b.onclick = () => zet(tijd + +b.dataset.klok));
    const vak = q('#klok-beeld'); let bezig = false;
    const sleep = e => {
      const r = vak.querySelector('svg').getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2));
      const m = Math.round(((a + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 30) / 5) * 5 % 60, oud = tijd % 60;
      let d = m - oud; if (d > 30) d -= 60; if (d < -30) d += 60; // over de twaalf heen: het uur telt mee
      if (d) zet(tijd + d);
    };
    vak.onpointerdown = e => { bezig = true; vak.setPointerCapture?.(e.pointerId); sleep(e); };
    vak.onpointermove = e => { if (bezig) sleep(e); };
    vak.onpointerup = vak.onpointercancel = () => { bezig = false; };
    toon();
  }
};
