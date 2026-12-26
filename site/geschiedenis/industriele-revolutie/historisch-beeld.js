import {transports} from './model.js';

const url = name => new URL('./beeld/'+name+'.webp',import.meta.url).href;
const sl = new Map();
const onderdelen = ['landschap-brits','landschap-twente','watermolen','britse-molen','twentse-spinnerij','twentse-weverij','brits-huis','twents-huis','paard-en-wagen','trekschuit','trein-vroeg','trein-laat','jonge-arbeider','weefgetouw'];

export const context = {
  'brits-vroeg': {title:'Een Britse waterspinnerij rond 1780',alt:'Stenen spinnerij met groot waterrad naast een beek en stenen huizen',note:'Waterkracht dreef spinmachines aan. Deze reconstructie verbeeldt een voorbeeld uit de vroege Britse textielindustrie.'},
  'brits-laat': {title:'Een textielstad in Lancashire rond 1870',alt:'Bakstenen textielfabriek, arbeidershuizen en een houten kanaalboot getrokken door een paard',note:'De fabriek, woonstraat en vaarweg lagen dicht bij elkaar. De boot toont één historische vervoersmogelijkheid, niet de keuze uit jouw proef.'},
  'twents-vroeg': {title:'Een Twentse huiswever rond 1820',alt:'Wever in eenvoudige kleding achter een groot houten handweefgetouw in een woonruimte',note:'Vóór de grootschalige fabrieksproductie werkten veel wevers thuis. Dit beeld toont huisnijverheid, geen fabrieksbaan.'},
  'twents-laat': {title:'Een Enschedese textielwijk rond 1890',alt:'Lage bakstenen huizen voor textielhallen met zaagdaken, een fabrieksschoorsteen en een kleine goederentrein',note:'Tegen het einde van de eeuw werd Enschede een textielstad. De trein in deze historische reconstructie is geen uitslag van jouw proef.'}
};
const VAN_HOUTEN = 'https://id.rijksmuseum.nl/200415803';
export const tijdlijnBeelden = [
  ['tijd-mechanisatie','Houten spinraam met rijen spindels in een vroege molen','Reconstructie: vroege Britse katoenmechanisatie.'],
  ['tijd-twente','Arbeiders bedienen vroege mechanische spinmachines','Reconstructie: een vroege Twentse stoomspinnerij; geen afbeelding van één geïdentificeerde fabriek.'],
  ['tijd-spoor-brits','Vroege stoomlocomotief en korte wagens op spoor langs een stenen brug','Reconstructie: de eerste generatie treinen tussen Liverpool en Manchester.'],
  ['tijd-factory-act','Een inspecteur met notitieboek in een Britse textielfabriek','Reconstructie: fabriekstoezicht in de tijd van de Britse Factory Act.'],
  ['tijd-mines-act','Kolenmanden en een kruiwagen bij een negentiende-eeuwse mijningang','Reconstructie: een Britse mijn bovengronds. Deze wet ging over het werk onder de grond.'],
  ['tijd-spoor-twente','Stoomtrein langs een laag station in een vlak Nederlands landschap','Reconstructie: spoorverbinding in de streek rond Enschede, niet het gedocumenteerde stationsgebouw.'],
  ['tijd-kinderwetje','Een groep kinderen juicht Van Houten toe in een getekende spotprent','Johan Michaël Schmidt Crans, De fabriekskinderen: “Leve mijnheer van Houten”, 1874, Rijksmuseum (publiek domein). Dit is de reactie van een prentmaker, geen bewijs dat kinderarbeid stopte.', VAN_HOUTEN],
  ['tijd-arbeidswet','Een fabrieksmedewerkster houdt een register open voor een inspecteur naast de machines','Reconstructie: toezicht op arbeidsomstandigheden rond 1890.'],
  ['tijd-leerplicht','Schoolkinderen in houten banken, met leien en een schoolbord','Reconstructie: een Nederlands klaslokaal rond 1900. De wet trad in 1901 in werking.']
];
export function contextKey(stad,jaar) {
  return stad === 'twente' ? (jaar < 1850 ? 'twents-vroeg' : 'twents-laat')
    : (jaar < 1830 ? 'brits-vroeg' : 'brits-laat');
}
export function beeldPlan(city, settings) {
  const twente = settings.stad === 'twente';
  const railYear = twente ? 1866 : 1830;
  // De vrachtindex toont het actieve vervoer van de laatste vijfjaarsstap.
  // De extra jaartoets voorkomt dat een vroege trein door een onvolledig scenario verschijnt.
  const rail = city.year >= railYear && city.shipping === transports.rail.cost;
  const canal = !rail && city.shipping === transports.canal.cost
    && (city.year > 1780 || settings.transport !== 'road');
  const route = rail ? {name:'Spoor',y:375,sprite:city.year < 1850 ? 'trein-vroeg' : 'trein-laat'}
    : canal ? {name:'Kanaal',y:416,sprite:'trekschuit'} : {name:'Weg',y:374,sprite:'paard-en-wagen'};
  const factory = twente ? (city.year < 1830 ? 'weefgetouw' : city.year < 1875 ? 'twentse-spinnerij' : 'twentse-weverij')
    : (city.year < 1810 ? 'watermolen' : 'britse-molen');
  return {
    twente, factory, route, rail, canal,
    steam:factory !== 'watermolen' && factory !== 'weefgetouw',
    home:twente ? 'twents-huis' : 'brits-huis',
    factories:Math.min(18,Math.ceil(city.factories/3)),
    children:Math.min(48,Math.round(city.children/100)),
    homes:Math.min(48,Math.ceil(city.homes/150)),
    people:Math.max(1,Math.min(9,Math.round(city.population/Math.max(1,city.homes))))
  };
}
export function laadStadsbeelden(repaint) {
  let frame=0;
  for (const key of onderdelen) {
    const img = new Image();
    img.onload=()=>{
      sl.set(key,img);
      if (!frame) frame=requestAnimationFrame(()=>{frame=0; repaint();});
    };
    img.src=url(key);
  }
}
export function spriteKader(key,x,y,w,h) {
  const im=sl.get(key);
  if (!im) return null;
  const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight);
  const dw=im.naturalWidth*scale, dh=im.naturalHeight*scale;
  return {x:x+(w-dw)/2,y:y+h-dh,w:dw,h:dh};
}
export function sprite(ctx,key,x,y,w,h) {
  const rect=spriteKader(key,x,y,w,h);
  if (!rect) return false;
  ctx.drawImage(sl.get(key),rect.x,rect.y,rect.w,rect.h);
  return true;
}
export function contextHref(key) { return url('context-'+key); }
// Oorspronkelijke historische foto, als afzonderlijke vergelijkingsbron; geen model-sprite.
export function kinderarbeidBron() {
  const src = new URL('./beeld/bron-hine-whitnel-1908.jpg',import.meta.url).href;
  return `<details class="historische-context"><summary>Archieffoto: kinderarbeid in de VS, 1908</summary>
    <p>Vergelijk het kleine poppetje in het stadsmodel met een echte historische bron. Welke aanwijzingen voor fabrieksarbeid zie je?</p>
    <figure class="historische-afbeelding"><img src="${src}" width="1024" height="717" alt="Meisje staat naast een lange rij spinmachines in een textielfabriek" loading="lazy" decoding="async">
      <figcaption>Lewis Wickes Hine, december 1908, Whitnel, North Carolina, Verenigde Staten. National Child Labor Committee, Library of Congress (LC-DIG-nclc-01556). <a href="https://www.loc.gov/item/2018674748/">Bekijk de bron en de originele beschrijving</a>. <a href="https://creativecommons.org/publicdomain/mark/1.0/">Publiek domein</a>; ongewijzigde archiefscan.</figcaption></figure>
    <p class="small">Hine fotografeerde kinderarbeid voor een organisatie die hiertegen opkwam. De archiefbeschrijving vertelt dat het meisje al een jaar in de fabriek werkte, ook 's nachts. Haar precieze leeftijd wordt niet vastgesteld. De foto gaat over de VS in 1908, niet over Nederland of Groot-Brittannië in 1830 of 1874.</p>
    <details><summary>Wat kun je met deze bron wel en niet bewijzen?</summary><p>Je ziet dat een kind bij spinmachines staat. De bijbehorende beschrijving vertelt over haar werk. Eén foto bewijst niet hoeveel kinderen in alle fabrieken werkten, hoe lang ze dagelijks werkten of hoe de Nederlandse wet in de praktijk werkte.</p></details>
  </details>`;
}
export function tijdlijnFiguur(index) {
  const [name,alt,caption,credit] = tijdlijnBeelden[index];
  return `<figure class="historische-afbeelding"><img src="${url(name)}" alt="${alt}" loading="lazy" decoding="async">
    <figcaption>${caption}${credit ? ` <a href="${credit}">Bekijk de prent bij het Rijksmuseum</a>` : ''}</figcaption></figure>`;
}
