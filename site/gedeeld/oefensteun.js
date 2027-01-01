/* oefensteun.js – hulp bij Oefenen die langzaam verdwijnt: eerst een voorbeeld, dan stappen, dan alleen de eindvraag.

   Een lab doet mee door in kern.js een lijst TUSSEN te zetten: patronen voor de tussenstappen, dus de stappen die een leerling
   op het hoogste niveau zelf moet bedenken. Een patroon wordt vergeleken met 'level|vraag van de stap'.

   - Met hulp en Minder hulp: knop 'Bekijk eerst een voorbeeld'. Dat is een andere opgave van dezelfde soort, stap voor stap voorgedaan.
   - Zelfstandig: klap() laat de tussenstappen weg. Met 'Deel de vraag op in stappen' (klapOpen) komen ze terug.

   Inklappen gebeurt alleen als de laatste stap een getal vraagt. Bij een keuzevraag zou de leerling dan kunnen gokken zonder te rekenen. */

/** Laat de tussenstappen van vraag Q weg. Wat zo'n stap in het beeld zou zetten, komt mee met de eerstvolgende stap.
    Verwijst een eindvraag naar een vervallen stap ('Reken om naar …'), geef die stap dan kort: een vraag die op zichzelf staat. */
export function klap(Q, level, tussen) {
  const vol = Q.stappen;
  if (!tussen?.length || vol.at(-1)?.soort !== 'getal') return Q;
  const weg = vol.map((st, i) => i < vol.length - 1 && ['keuze', 'getal'].includes(st.soort) && tussen.some(p => p.test(`${level}|${st.vraag}`)));
  if (!weg.includes(true)) return Q;
  let toon = {}; const kort = [];
  vol.forEach((st, i) => { toon = {...toon, ...st.toon}; if (!weg[i]) { kort.push({...st, vraag: weg[i - 1] && st.kort || st.vraag, toon, plek: i}); toon = {}; } });
  return Object.assign(Q, {vol, stappen: kort});
}

/** Zet de tussenstappen terug. De leerling gaat verder bij de eerste stap die nog niet gedaan is. */
export function klapOpen(Q) {
  if (!Q.vol) return;
  const vorige = Q.stappen[Q.stap - 1];
  Object.assign(Q, {stap: vorige ? vorige.plek + 1 : 0, stappen: Q.vol, vol: null, opgedeeld: true, mis: 0});
}

const kaal = t => String(t).replace(/[\d.,−⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, '#'), stappenVan = Q => Q.vol || Q.stappen;
const vorm = (Q, woorden) => `${Q.tag}|` + stappenVan(Q).map(st => `${st.soort}:${kaal(st.vraag).split(' ').slice(0, woorden).join(' ')}`).join('|');
/** Zoekt een andere opgave met dezelfde stappen en een ander antwoord. Geeft null als die er niet is, of als er niets te rekenen valt. */
export function zoekVoorbeeld(Q, maak) {
  const st = stappenVan(Q), getallen = x => stappenVan(x).filter(s => s.soort === 'getal').map(s => s.antwoord);
  if (st.length < 2 || !getallen(Q).length || st.some(s => !['keuze', 'getal'].includes(s.soort))) return null;
  const eind = getallen(Q).at(-1); let ruim = null;
  for (let i = 0; i < 120; i++) {
    const V = maak();
    if (V.stappen.length !== st.length || getallen(V).at(-1) === eind) continue;
    if (vorm(V, 99) === vorm(Q, 99)) return V;
    if (!ruim && vorm(V, 2) === vorm(Q, 2)) ruim = V;   // zelfde stappen, maar met een ander apparaat of een andere stof in de vraag
  }
  return ruim;
}

/** De knop onder de vraag: een voorbeeld, of opdelen in stappen. */
export function steunKnop(Q, zelfstandig) {
  if (Q.stap >= Q.stappen.length) return '';
  if (Q.vol) return '<div class="steun"><p class="small">Je krijgt nu alleen de eindvraag. De stappen bedenk je zelf.</p><button type="button" class="btn sec" id="opdelen">Deel de vraag op in stappen</button></div>';
  return !zelfstandig && Q.voorbeeld ? '<div class="steun"><button type="button" class="btn sec" id="voorbeeld">Bekijk eerst een voorbeeld</button></div>' : '';
}

/** Doet opgave V stap voor stap voor in het werkblad.
    o = {links, tekst: t => html, antwoord: stap => tekst, beeld: V => …, terug: () => …} */
export function toonVoorbeeld(V, o) {
  V.stap = 1;
  const teken = () => {
    const klaar = V.stap >= V.stappen.length;
    o.beeld(V);
    o.links.innerHTML = `<section class="card voorbeeld"><h2 tabindex="-1">Voorbeeld</h2><p class="small">Dit is een andere opgave van dezelfde soort. Kijk hoe je die oplost. Daarna doe je jouw vraag zelf.</p>
      <div class="prompt"><div class="ask">${o.tekst(V.prompt)}</div>${V.groot ? `<div class="big" style="font-size:clamp(1.2rem,3vw,1.7rem)">${o.tekst(V.groot)}</div>` : ''}</div>
      <div aria-live="polite">${V.stappen.slice(0, V.stap).map((st, i) => `<div class="step done" style="margin-bottom:1rem"><h3><span class="num">${i + 1}</span><span>${o.tekst(st.vraag)}</span></h3>${st.hint ? `<p class="hand">${o.tekst(st.hint)}</p>` : ''}<p><b>${o.tekst(o.antwoord(st))}</b></p></div>`).join('')}
      ${klaar && V.samen ? `<div class="fb info"><b>Samen:</b> ${o.tekst(V.samen)}</div>` : ''}</div>
      <div class="actions">${klaar ? '' : '<button type="button" class="btn" id="vbverder">Volgende stap →</button>'}<button type="button" class="btn ${klaar ? '' : 'sec'}" id="vbterug">${klaar ? 'Nu jouw vraag →' : 'Terug naar jouw vraag'}</button></div></section>`;
    const verder = o.links.querySelector('#vbverder'), terug = o.links.querySelector('#vbterug');
    if (verder) verder.onclick = () => { V.stap++; teken(); (o.links.querySelector('#vbverder') || o.links.querySelector('#vbterug')).focus(); };
    terug.onclick = o.terug;
  };
  teken(); o.links.querySelector('h2').focus();
}
