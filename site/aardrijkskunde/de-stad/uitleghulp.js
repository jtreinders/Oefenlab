// Hulpknoppen bij De stad (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { straat } from './beeld.js';
import { wijk } from './model.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const anim = n => `<div data-uh-anim="${n}"></div>`;
window.UitlegHulp.animaties['stad-gentri'] = { duur: 15000, fasen: 5, naam: 'Een straat in twintig jaar', teken: t => { const j = Math.round(t * 20), w = wijk('vrij', j); return { svg: `<svg viewBox="0 0 900 430">${straat(w, wijk('vrij', Math.max(0, j - 1)), 3 + t * 15)}</svg>`, tekst: `<b>Na ${j} jaar.</b> Elk raam is één huishouden. Oranje is een laag inkomen, blauw een hoog inkomen: ${w.laag} en ${w.hoog} van de 100.` }; } };

export const HULP = {
  ringen: { snap: `<p>Denk aan een boom. Het oudste hout zit in het midden en elk jaar komt er buitenom een ring bij. Een stad groeit ook van binnen naar buiten. Anders dan bij een boom kan een stad in het midden wel vernieuwd worden.</p>${anim('stad-ringen')}` },
  binnenstad: { geen: `Herkenningsstap met een foto; het begrip functie staat er met voorbeelden bij.` },
  arbeiders: { geen: `Herkenningsstap met een foto.` },
  flats: { geen: `Herkenningsstap met een foto.` },
  nieuw: { geen: `Herkenningsstap met een foto.` },
  graad: { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je wat een procent is.' }], snap: `<p>De twee woorden lijken op elkaar. Vergelijk ze met een bad dat volloopt.</p><ul><li><b>Graad:</b> hoe vol is het bad nu? Een momentopname in procenten.</li><li><b>Tempo:</b> hoe snel stijgt het water? Een verandering per jaar.</li></ul><p>Een bijna vol bad kan niet snel verder stijgen. Daarom is het tempo in rijke landen meestal laag.</p>${anim('stad-badvol')}`, meer: `<p>Cijfers over steden zijn lastig te vergelijken. Het ene land noemt een plaats met 2000 inwoners een stad, het andere pas bij 50 000. De Verenigde Naties rekenen sinds kort ook met één methode voor de hele wereld, met satellietbeelden en bevolkingsdichtheid.</p><p>De verstedelijking van een land verloopt vaak in een S-vorm: eerst langzaam, dan snel, en dan vlakt het af.</p>` },
  primate: { snap: `<p>Kijk niet hoe groot de stad is, maar hoe groot hij is <b>vergeleken met de tweede stad</b>. Is de grootste stad vele malen groter dan nummer twee, dan is het een primate city. New York is reusachtig, maar Los Angeles en Chicago zijn ook heel groot. New York is dus geen primate city.</p>${anim('stad-twee')}`, meer: `<p>Vaak speelt de geschiedenis mee. In een kolonie ging alles via één haven: grondstoffen eruit, producten erin. Daar kwamen het bestuur, de spoorlijnen en de scholen. Na de onafhankelijkheid bleef die stad de belangrijkste. Parijs laat zien dat het ook in rijke landen voorkomt, door een sterk centraal bestuur.</p>` },
  zelfbouw: { voorkennis: [{ naar: '../bevolkingslab/index.html', tekst: 'Bevolking', waarom: 'Daar zie je waardoor een bevolking groeit.' }], snap: `<p>Bij ons gaat het zo: eerst de plannen, dan leidingen en wegen, dan de huizen, dan de mensen. In een zelfbouwwijk is de volgorde <b>omgekeerd</b>: eerst komen de mensen, dan de huizen, en pas later de leidingen en wegen.</p>${anim('stad-volgorde')}` },
  aansluiten: { geen: `Eén concreet voorbeeld met een duidelijk gevolg.` },
  gentri: { snap: `<p>Volg de prijs. De wijk wordt leuker, dus meer mensen willen er wonen. Daardoor stijgen de huren. Wie dat niet kan betalen, moet weg. Niemand hoeft dat zo bedoeld te hebben.</p>${anim('stad-gentri')}`, meer: `<p>Of gentrificatie goed of slecht is, hangt af van wie je het vraagt. Een huiseigenaar ziet zijn huis meer waard worden. Een winkelier kan nieuwe klanten krijgen, maar ook een hogere huur. Een huurder kan zijn buurt kwijtraken.</p><p>Gemeenten kunnen sturen: een deel sociale huur verplichten, huurstijging beperken of bewoners laten meebeslissen. In <i>Een wijk opknappen</i> kun je drie plannen vergelijken.</p>` },
  compact: { snap: `<p>Leg tien huizen naast elkaar met elk een grote tuin, of stapel ze in één flat. Er wonen evenveel mensen. Bij de eerste keuze gebruik je veel meer grond en is alles verder lopen.</p>${anim('stad-stapelen')}` },
  vervolg: [
    { naar: '../wereldcijferslab/index.html', tekst: 'Wereld in cijfers', waarom: 'Vergelijk zelf de verstedelijking van twee landen.' },
    { naar: '../randstad-en-wijk/index.html', tekst: 'Randstad, wijk en buurt', waarom: 'Voor havo en vwo: daar onderzoek je de Randstad, wijken en buurten.' },
    { naar: '../wereldsteden-vs/index.html', tekst: 'Wereldsteden in de VS', waarom: 'Voor havo en vwo: daar vergelijk je drie grote steden in Amerika.' }
  ]
};
