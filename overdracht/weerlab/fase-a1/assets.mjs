export const LAGEN = Object.freeze([
  {id:'lucht', naam:'Achtergrondlucht', bron:'decoratief'},
  {id:'zee', naam:'Zee en kustlijn', bron:'schematisch'},
  {id:'relief', naam:'Bergen en reliëf', bron:'model'},
  {id:'water', naam:'Rivier en oppervlaktewater', bron:'schematisch'},
  {id:'vegetatie', naam:'Vegetatie en details', bron:'decoratief'},
  {id:'bodem', naam:'Bodem en grondwater', bron:'schematisch'},
  {id:'weer', naam:'Wolken en neerslag', bron:'model'},
  {id:'processen', naam:'Procespijlen en labels', bron:'schematisch'}
]);
// Geen verzonnen assetpaden. Leveranciers vullen dit contract met echte exports.
export const ASSETS = Object.freeze({
  lucht:{src:'assets/lucht.webp',alt:'Wolkenloze geschilderde lucht; decoratief',width:1600,height:900,atmosfeerIngebakken:false}
});
// Transparante symbolen worden per modelpunt geplaatst, nooit als vaste weerplaat.
export const WEERASSETS = Object.freeze({wolk:{src:'assets/wolk.webp',alt:'Losse geschilderde wolk op berekende condensatiepositie; omvang schematisch',width:160,height:80}, regen:null, sneeuw:null});
export function assetVoorLaag(id, model) {
  return id==='relief' ? ASSETS.relief?.varianten?.[model.invoer.berghoogte] : ASSETS[id];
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
