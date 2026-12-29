/* Hulpteksten bij Uitleg van Fotosynthese (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap: het vierde veld in `lessen` in fotosynthese.js.
   De uitleg wordt getekend door biologie-proeven/proef.js, dat ook andere labs gebruiken. Daarom hangt koppelFotosyntheseHulp
   de knoppen na het tekenen onder de stap, zonder dat gedeelde bestand te veranderen. */
window.HULP_FOTOSYNTHESE = {
  'eigen-voedsel': {
    meer: '<p>Waar komt het hout van een boom vandaan? Veel mensen denken: uit de grond. Bijna 400 jaar geleden zocht Van Helmont dat uit. Hij zette een boompje in een pot en woog alles, ook na vijf jaar.</p><div data-uh-anim="foto-boom"></div><p>Een boom is dus voor een groot deel gemaakt van een gas uit de lucht.</p>'
  },
  'herkomst': { geen: 'zegt per stof in één zin waar die vandaan komt; het beeld laat het zien' },
  'huidmondjes': {
    meer: '<p>Een plant heeft geen spieren. Hoe gaat een huidmondje dan open? Met <b>water</b>. Een sluitcel lijkt op een lange ballon waarvan één kant dikker is.</p><div data-uh-anim="foto-sluitcel"></div>'
  },
  'droogte': { geen: 'oorzaak en gevolg staan er al in kleine stappen' },
  'glucose': { geen: 'een opsomming; het moeilijke woord wordt in de stap zelf uitgelegd' },
  'opstelling': { geen: 'beschrijft de proef; het beeld laat de onderdelen zien' },
  'lamp-dichterbij': {
    snap: '<p>Waarom helpt meer licht op een bepaald moment niet meer? Denk aan <b>fietsen bouwen</b>. Voor elke fiets heb je één frame en twee wielen nodig.</p><div data-uh-anim="foto-fietsen"></div><p>Licht is hier als de wielen, CO₂ als de frames. Zijn de frames op, dan helpen extra wielen niet.</p>'
  },
  'meer-co2': { geen: 'één duidelijke regel' },
  'lamp-uit': { geen: 'één duidelijke regel' },
  'eerlijk': {
    snap: '<p>Stel, je bakt een cake. Je neemt meer suiker <b>en</b> je zet de oven heter. De cake mislukt. Lag het aan de suiker of aan de oven? Dat weet je niet.</p><p>Verander daarom één ding. Mislukt de cake dan, dan weet je waardoor.</p>',
    voorkennis: [{ naar: '../../natuurkunde/onderzoeken/index.html', tekst: 'Onderzoeken', waarom: 'Daar oefen je met eerlijk vergelijken.' }]
  },
  'verbranding': { geen: 'de reactie staat er al in woorden' },
  'overdag': {
    snap: '<p>Het lastige woord is <b>netto</b>: wat er overblijft als je alles verrekent. Je kent het van geld.</p><div data-uh-anim="foto-munten"></div><p>Bij de plant tel je geen euro’s, maar zuurstof. Gemaakt is erin, gebruikt is eruit.</p>'
  },
  'nacht': {
    meer: '<p>Moet een kamerplant ’s nachts je slaapkamer uit, omdat hij zuurstof gebruikt? Dat hoor je soms. Het is niet nodig.</p><p>Een plant beweegt niet en houdt zich niet warm. Hij heeft weinig energie nodig. Jij gebruikt in je slaap veel en veel meer zuurstof dan de plant naast je bed.</p>'
  },
  'evenveel': { geen: 'heeft al een controlevraag met uitleg' },
  'korrel': { geen: 'benoemt de delen; het beeld laat ze zien' },
  'naar-suikers': { geen: 'verdieping; het lab Fotosynthese van dichtbij legt dit stap voor stap uit' },
  'bruto-netto': {
    snap: '<p>Kan netto ook <b>onder nul</b> komen? Ja. Dat gebeurt als er niets binnenkomt, maar er wel iets uit blijft gaan.</p><div data-uh-anim="foto-schuld"></div><p>Zo is het ook bij een blad zonder licht. Er wordt niets vastgelegd, maar de cellen gaan door met ademen.</p>',
    voorkennis: [{ stap: 'overdag', tekst: 'Overdag', waarom: 'Daar zie je met pijlen wat netto betekent.' }]
  },
  'licht-beperkend': {
    snap: '<p>Lees de lijn van links naar rechts, als een wandeling.</p><ul><li><b>Bergop:</b> meer licht, meer fotosynthese. Licht helpt nog.</li><li><b>Vlak:</b> meer licht, maar evenveel fotosynthese. Licht helpt niet meer. Er is te weinig van iets anders.</li></ul>',
    voorkennis: [{ stap: 'lamp-dichterbij', tekst: 'Lamp dichterbij', waarom: 'Daar zie je met fietsen waarom meer licht soms niet helpt.' }]
  },
  'co2-plafond': { geen: 'het beeld zet de twee lijnen naast elkaar' },
  'temperatuur': { geen: 'het compensatiepunt staat al uitgelegd bij Evenveel gemaakt als verbruikt' },
  'zoom-plant': { geen: 'benoemt de delen bij het beeld' },
  'zoom-blad': { geen: 'benoemt de delen bij het beeld' },
  'zoom-huidmondje': { geen: 'benoemt de delen bij het beeld' },
  'zoom-cel': { geen: 'benoemt de delen bij het beeld' },
  'zoom-korrel': { geen: 'benoemt de delen bij het beeld' },
  'zoom-licht': {
    snap: '<p>Houdt een groen blad dan van groen licht? Juist niet. Je ziet de kleur die het blad het <b>minst</b> vasthoudt.</p><div data-uh-anim="foto-kleuren"></div><p>Een rode trui werkt ook zo: die kaatst vooral rood licht terug.</p>',
    meer: '<p>Waarom worden bladeren in de herfst geel? De boom breekt zijn bladgroen af en bewaart de bruikbare stoffen voor het voorjaar.</p><p>In het blad zat de hele zomer al een <b>gele</b> kleurstof. Je zag die niet, omdat er zo veel groen bij zat. Verdwijnt het groen, dan blijft het geel over.</p>'
  },
  vervolg: [
    { naar: '../ecosysteemlab.html', tekst: 'Ecosystemen', waarom: 'Kijk wie de planten eet en wat er dan met de energie gebeurt.' },
    { naar: '../transport-in-planten/index.html', tekst: 'Transport in planten', waarom: 'Voor havo en vwo: daar zie je hoe water bij het blad komt.' },
    { naar: '../fotosynthese-vwo/index.html', tekst: 'Fotosynthese van dichtbij', waarom: 'Voor havo en vwo: daar zie je wat er in de bladgroenkorrel gebeurt.' }
  ]
};
window.koppelFotosyntheseHulp = function (lessen) {
  if (typeof document === 'undefined' || !window.UitlegHulp) return;
  const werkblad = document.getElementById('werkblad'), H = window.HULP_FOTOSYNTHESE;
  const knop = a => werkblad.querySelector(`[data-actie="${a}"]`);
  function hang() {
    const kaart = werkblad.querySelector('.proef-uitleg'); if (!kaart || kaart.querySelector('.uhulp-plek')) return;
    const les = +kaart.querySelector('[data-instelling="les"]').value, nr = [...kaart.querySelectorAll('.proef-dots button')].findIndex(b => b.getAttribute('aria-current') === 'step');
    const stap = lessen[les].stappen[nr], plek = document.createElement('div'); plek.className = 'uhulp-plek';
    plek.innerHTML = window.UitlegHulp.html(stap[3], H, { titel: stap[0], laatste: les === lessen.length - 1 && nr === lessen[les].stappen.length - 1 });
    kaart.querySelector('.proef-stap').after(plek); window.UitlegHulp.koppel({ gaNaar });
  }
  function gaNaar(id) {
    const les = lessen.findIndex(l => l.stappen.some(s => s[3] === id)); if (les < 0) return;
    document.getElementById('tab-uitleg').click();
    const lijst = werkblad.querySelector('[data-instelling="les"]'); lijst.value = String(les); lijst.dispatchEvent(new Event('input', { bubbles: true }));
    knop(`les-${lessen[les].stappen.findIndex(s => s[3] === id)}`).click();
  }
  /* Opent een leerling een hulpknop terwijl alles afspeelt, dan stopt het afspelen eerst. Dat tekent de stap opnieuw. */
  werkblad.addEventListener('click', e => {
    const hulp = e.target.closest('.uh-knop'), speel = knop('afspelen'); if (!hulp || !speel || speel.textContent !== 'Pauzeren') return;
    e.stopPropagation(); const welke = hulp.dataset.uhKnop; speel.click(); hang();
    const nieuw = werkblad.querySelector(`[data-uh-knop="${welke}"]`); nieuw.click(); nieuw.focus();
  }, true);
  new MutationObserver(hang).observe(werkblad, { childList: true });
  hang();
  const terug = window.UitlegHulp.hervat(); if (terug) gaNaar(terug);
};
