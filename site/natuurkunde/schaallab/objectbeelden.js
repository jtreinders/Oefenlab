import { beelden } from './beelden.js';
import { detailbeeldenVoor } from './detailbeelden.js';
import { aanvullendModelVoor, schaalIllustratieVoor } from './aanvullende-beelden.js';
import { nieuweWaarnemingen } from './waarnemingen.js';

const waarnemingstypen = new Set(['ruimtefoto','foto','waarneming met beperkte resolutie','microscopie']);
const heeftModelGegevens = o => /^(atoom-|kern-|maan-|sb-)/.test(o.id) || [
  'proton','plancklengte','femtometer','elektronklassiek','elektroncompton','muon','z-boson',
  'mens','papier-a4','burj-khalifa','kubus-cm','aarde-maan','maanbaan-io',
  'proxima','andromeda-afstand','m33-afstand','lichtjaar'
].includes(o.id);

export function heeftDetailtype(o, type) {
 const asset=beelden[o.id], bestaand=detailbeeldenVoor(o.id), nieuw=nieuweWaarnemingen[o.id];
 const bronbeeld=Boolean(asset?.foto || bestaand.some(b=>waarnemingstypen.has(b.type)) || nieuw&&waarnemingstypen.has(nieuw.type));
 const model=Boolean((asset&&!asset.foto) || bestaand.some(b=>!waarnemingstypen.has(b.type)) || (!bestaand.length && heeftModelGegevens(o)));
 return type==='waarneming'?bronbeeld:type==='model'?model:bronbeeld||model;
}
export function alleDetailbeeldenVoor(o, detailbeelden = detailbeeldenVoor(o.id), voorkeur='') {
 const asset=beelden[o.id];
 const model=detailbeelden.length?null:aanvullendModelVoor(o);
 const nieuw=nieuweWaarnemingen[o.id];
 const fotos = detailbeelden.slice();
 if(asset?.foto) fotos.push({
    bestand:asset.src, alt:asset.alt, breedte:asset.width, hoogte:asset.height,
    type:'ruimtefoto', bron:asset.bron, maker:asset.credit.split(' · ')[0],
    titel_bron:asset.alt, licentie:'CC BY 4.0',
    licentie_url:'https://creativecommons.org/licenses/by/4.0/', bewerking:'Verkleind.',
 });
 if(nieuw) fotos.unshift({...nieuw,fallback:model});
 if(model) fotos.push(model);
 const schaal=schaalIllustratieVoor(o,asset);
 if(schaal) fotos.push(schaal);
 if(voorkeur) {
   const gewenst=b=>waarnemingstypen.has(b.type)===(voorkeur==='waarneming');
   return [...fotos.filter(gewenst),...fotos.filter(b=>!gewenst(b))];
 }
 return fotos;
}
