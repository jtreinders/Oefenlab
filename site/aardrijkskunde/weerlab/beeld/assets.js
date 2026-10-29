export const LAGEN = Object.freeze([
  {id:'lucht', naam:'Achtergrondlucht', bron:'decoratief'},
  {id:'zee', naam:'Zee en kustlijn', bron:'schematisch'},
  {id:'relief', naam:'Bergen en reliëf', bron:'schematisch'},
  {id:'kust', naam:'Strand en kustvegetatie', bron:'schematisch'},
  {id:'water', naam:'Rivier en oppervlaktewater', bron:'schematisch'},
  {id:'vegetatie', naam:'Vegetatie en details', bron:'decoratief'},
  {id:'bodem', naam:'Bodem en grondwater', bron:'schematisch'},
  {id:'weer', naam:'Wolken en neerslag', bron:'model'},
  {id:'processen', naam:'Procespijlen en labels', bron:'schematisch'}
]);
const laagasset=(naam,alt,extra={})=>Object.freeze({src:'beeld/assets/'+naam+'.webp',alt,width:1600,height:900,atmosfeerIngebakken:false,...extra});
const varianten=(naam,alt,extra={})=>Object.freeze({varianten:Object.freeze(Object.fromEntries([500,3000].map(h=>[h,laagasset(naam+'-'+h,alt+' · '+h+' m',{berghoogte:h,...extra})])))});
export const ASSETS = Object.freeze({
  lucht:laagasset('lucht','Wolkenloze geschilderde lucht; decoratief'),
  zee:laagasset('zee-kust','Geschilderde zee met ondiepten, branding en zand-/rotskust; schematisch'),
  relief:varianten('relief','Geschilderd reliëf met exact modelprofiel',{profielContract:'weerlab-v1'}),
  water:varianten('water','Geschilderde rivier naar zee; afvoer schematisch'),
  vegetatie:varianten('vegetatie','Bossen, akkers en kleine nederzettingen; decoratief'),
  bodem:laagasset('bodem','Bodemdoorsnede met grond- en gesteentelagen; grondwater schematisch')
});
export const WEERASSETS = Object.freeze({
  wolk:{src:'beeld/assets/wolk.webp',alt:'Losse geschilderde wolk op berekende condensatiepositie; omvang schematisch',width:210,height:105},
  regen:{src:'beeld/assets/regen.webp',alt:'Regendruppels op modelneerslagpunt',width:28,height:66},
  sneeuw:{src:'beeld/assets/sneeuw.webp',alt:'Sneeuwvlokken bij modelneerslag en pakkettemperatuur onder nul',width:28,height:60}
});
export function assetVoorLaag(id, model) {
  const asset=ASSETS[id];
  return asset?.varianten ? asset.varianten[model.invoer.berghoogte] : asset;
}
export function controleerWeerasset(asset) {
  return !!asset?.src && !!asset?.alt && Number.isFinite(asset.width) && asset.width>0 &&
    Number.isFinite(asset.height) && asset.height>0;
}
export function controleerAsset(asset, laag, model) {
  if (!asset) return 'ontbreekt';
  if (laag.id==='weer') return 'ongeldig: gebruik modelgeplaatste WEERASSETS';
  if (!asset.src || !asset.alt || asset.width !== 1600 || asset.height !== 900)
    return 'ongeldig: verwacht bron, beschrijving en registratie op 1600 × 900';
  if (asset.atmosfeerIngebakken !== false) return 'ongeldig: ingebakken weer niet uitgesloten';
  if (laag.id === 'relief' && (asset.berghoogte !== model.invoer.berghoogte ||
      asset.profielContract !== 'weerlab-v1')) return 'ongeldig: bergprofiel wijkt af';
  return 'beschikbaar';
}
