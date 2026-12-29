// Hulpknoppen bij x (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const INKT = '#1d211c', anim = n => `<div data-uh-anim="${n}"></div>`, MND = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
const tekst = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:calc(var(--bs,1)*26px);font-weight:700;fill:${INKT}">${t}</text>`;
/* Eén jaar: de natuur maakt 1,5 globale hectare per persoon, gebruikt wordt 2,6 (cijfers uit de stap, 2023). */
window.UitlegHulp.animaties['voet-voorraad'] = { duur: 12000, fasen: 4, naam: 'Eerst raakt op wat dit jaar groeit, daarna gaat het van de voorraad af', teken: t => {
  const op = 1.5 / 2.6, over = Math.max(0, 1 - t / op), diep = Math.max(0, t - op) / (1 - op), h = 210 * over, v = 230 - 60 * diep, m = Math.min(11, Math.floor(t * 12));
  let s = `<rect width="900" height="430" fill="#eef2ee"/><rect x="130" y="110" width="220" height="210" fill="#fff" stroke="${INKT}" stroke-width="4"/><rect x="132" y="${320 - h}" width="216" height="${h}" fill="#7fb377"/>` + tekst(240, 90, 'dit jaar gegroeid');
  s += `<rect x="520" y="90" width="280" height="230" fill="#fff" stroke="${INKT}" stroke-width="4"/><rect x="522" y="${320 - v}" width="276" height="${v}" fill="#3f7d3a"/>` + tekst(660, 70, 'voorraad: bos, vis, bodem');
  MND.forEach((q, i) => { s += `<rect x="${36 + i * 69}" y="352" width="64" height="48" rx="6" fill="${i > m ? '#fff' : i / 12 < op ? '#cfe3c8' : '#f3c6bf'}" stroke="${INKT}" stroke-width="2"/>` + tekst(68 + i * 69, 385, q); });
  return { svg: `<svg viewBox="0 0 900 430">${s}</svg>`, tekst: t < op ? 'We leven van wat er dit jaar bijgroeit.' : 'Dat is op. De rest van het jaar gaat er af van de voorraad.' }; } };

export const HULP = {
  ruimte: { geen: `Inleidende stap met voorbeelden.` },
  afdruk: { snap: `<p>Een voetafdruk in het zand laat zien hoeveel plek je voet inneemt. Deze voetafdruk laat zien hoeveel plek je hele manier van leven inneemt: je eten, je huis, je kleren en je reizen. Die plek ligt verspreid over de hele wereld.</p>${anim('voet-zandvoet')}` },
  capaciteit: { snap: `<p>Twee woorden, twee kanten:</p><ul><li><b>Voetafdruk:</b> wat mensen <b>gebruiken</b>.</li><li><b>Biocapaciteit:</b> wat de natuur kan <b>leveren</b>.</li></ul><p>Je kunt ze vergelijken omdat ze dezelfde eenheid hebben.</p>${anim('voet-weeg')}` },
  draagkracht: { snap: `<p>Je hebt een appelboom. Eet je alleen de appels, dan heb je volgend jaar weer appels. Hak je ook takken af om te stoken, dan komen er elk jaar minder. Zo teer je in op de voorraad.</p>${anim('voet-voorraad')}` },
  "persoon-totaal": { snap: `<p>Rekenvoorbeeld met verzonnen landen.</p><p class="uh-som">Land A: 8 hectare × 1 miljoen mensen = 8 miljoen hectare</p><p class="uh-som">Land B: 2 hectare × 50 miljoen mensen = 100 miljoen hectare</p><p>Een inwoner van A gebruikt het meest. Land B gebruikt als geheel het meest.</p>` },
  arm: { geen: `Duidelijke redenering in de stap zelf.` },
  water: { voorkennis: [{ naar: '../waterbalans/index.html', tekst: 'Waterbalans en watertekort', waarom: 'Daar zie je waar het water voor de landbouw vandaan komt.' }], snap: `<p>Het water zit niet <b>in</b> het T-shirt. Het is gebruikt om het te maken. Het meeste ging naar de katoenplant, die maandenlang moest groeien. Een deel was nodig om te verven en te wassen.</p>${anim('voet-shirt')}` },
  "regen-rivier": { geen: `De stap geeft zelf de vergelijking.` },
  vlees: { snap: `<p>Je kunt een boon zelf opeten. Of je geeft veel bonen aan een dier en eet daarna het vlees. Bij die extra stap gaat het grootste deel verloren aan warmte en beweging.</p>${anim('voet-bonen')}`, meer: `<p>Ongeveer de helft van het bewoonbare land op aarde is landbouwgrond. Het grootste deel daarvan is weiland en grond voor veevoer. Toch leveren vlees en zuivel samen minder dan een vijfde van alle calorieën die mensen eten.</p>` },
  elders: { geen: `Het begrip staat er met een voorbeeld bij.` },
  helpt: { geen: `De stap ordent zelf al; oefenen kan bij Vrij proberen.` },
  grenzen: { snap: `<p>Vergelijk het met je gemiddelde cijfer. Handig, want het is één getal. Maar je ziet er niet aan dat je een 9 hebt voor Engels en een 4 voor wiskunde. Een optelsom verbergt altijd iets.</p>${anim('voet-cijfer')}` },
  duurzaam: { snap: `<p>Er zijn twee grenzen. De <b>onderkant</b>: niemand mag te weinig hebben. De <b>bovenkant</b>: samen mogen we niet meer gebruiken dan de aarde aankan. Duurzaam leven zit ertussenin.</p>${anim('voet-tussen')}`, meer: `<p>Om te meten of mensen goed leven, gebruikt men vaak de <b>Human Development Index</b>. Die combineert levensverwachting, onderwijs en inkomen in één getal tussen 0 en 1.</p><p>Bijna geen enkel land scoort daarop hoog én blijft binnen één aarde. Dat maakt duurzame ontwikkeling zo lastig: er is nog geen land dat precies voordoet hoe het moet.</p>` },
  vervolg: [
    { naar: '../energietransitie/index.html', tekst: 'Energietransitie', waarom: 'Het grootste deel van de afdruk komt van energie.' }
  ]
};
