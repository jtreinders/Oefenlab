// Los van de runtimebank vastgelegde risicovormen. Geen import of automatische
// kopie uit het lexicon. Dit is een interne referentie, geen externe docentvalidatie.
export const irregular = {
  helpen: ["helpt", "hielp", "hielpen", "geholpen"],
  bezoeken: ["bezoekt", "bezocht", "bezochten", "bezocht"],
  zien: ["ziet", "zag", "zagen", "gezien"],
  verstaan: ["verstaat", "verstond", "verstonden", "verstaan"],
  ondervragen: ["ondervraagt", "ondervroeg", "ondervroegen", "ondervraagd"],
  informeren: ["informeert", "informeerde", "informeerden", "geïnformeerd"],
  lachen: ["lacht", "lachte", "lachten", "gelachen"],
  lezen: ["leest", "las", "lazen", "gelezen"],
  schrijven: ["schrijft", "schreef", "schreven", "geschreven"],
  begrijpen: ["begrijpt", "begreep", "begrepen", "begrepen"],
  herlezen: ["herleest", "herlas", "herlazen", "herlezen"],
  bekijken: ["bekijkt", "bekeek", "bekeken", "bekeken"],
  zoeken: ["zoekt", "zocht", "zochten", "gezocht"],
  vinden: ["vindt", "vond", "vonden", "gevonden"],
  kopen: ["koopt", "kocht", "kochten", "gekocht"],
  verkopen: ["verkoopt", "verkocht", "verkochten", "verkocht"],
  dragen: ["draagt", "droeg", "droegen", "gedragen"],
  vergelijken: ["vergelijkt", "vergeleek", "vergeleken", "vergeleken"],
  eten: ["eet", "at", "aten", "gegeten"],
  geven: ["geeft", "gaf", "gaven", "gegeven"],
  schenken: ["schenkt", "schonk", "schonken", "geschonken"],
  brengen: ["brengt", "bracht", "brachten", "gebracht"],
  slapen: ["slaapt", "sliep", "sliepen", "geslapen"],
  zingen: ["zingt", "zong", "zongen", "gezongen"],
};
// Basislemma, stam, verleden-tijduitgang, deelwoordprefix. De controle stelt de
// regelmatige vormen zelf samen en leest die niet uit de runtimevelden.
export const regular = `groeien groei d ge
bestuderen bestudeer d -
maken maak t ge
bewaren bewaar d -
pakken pak t ge
verplaatsen verplaats t -
verzamelen verzamel d -
sorteren sorteer d ge
tellen tel d ge
fotograferen fotografeer d ge
tekenen teken d ge
proeven proef d ge
bereiden bereid d -
delen deel d ge
planten plant t ge
verzorgen verzorg d -
repareren repareer d ge
controleren controleer d ge
gebruiken gebruik t -
tonen toon d ge
sturen stuur d ge
lenen leen d ge
werken werk t ge
dansen dans t ge
spelen speel d ge
praten praat t ge
rennen ren d ge
wandelen wandel d ge
begroeten begroet t -
bedanken bedank t -
begeleiden begeleid d -
adviseren adviseer d ge
waarschuwen waarschuw d ge
feliciteren feliciteer d ge
ontmoeten ontmoet t -
vertrouwen vertrouw d -
herkennen herken d -
horen hoor d ge
bellen bel d ge
volgen volg d ge
steunen steun d ge
troosten troost t ge`
  .split("\n")
  .map((row) => row.split(" "));
export const nounReference = {
  boek: ["het", "boeken"],
  brief: ["de", "brieven"],
  meisje: ["het", "meisjes"],
  kind: ["het", "kinderen"],
  stad: ["de", "steden"],
  museum: ["het", "musea"],
  ei: ["het", "eieren"],
  schip: ["het", "schepen"],
  foto: ["de", "foto’s"],
  koe: ["de", "koeien"],
  muis: ["de", "muizen"],
  gans: ["de", "ganzen"],
  glas: ["het", "glazen"],
  weg: ["de", "wegen"],
  kasteel: ["het", "kastelen"],
  potlood: ["het", "potloden"],
  apparaat: ["het", "apparaten"],
  docent: ["de", "docenten"],
  jongen: ["de", "jongens"],
};
