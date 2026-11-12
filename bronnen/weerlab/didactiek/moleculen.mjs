// A5 — teksten bij het moleculaire beeld (B1, je-vorm). Alleen tekst; het model staat in kern/moleculen.mjs.
export const MOLECUULTEKST = Object.freeze({
  verdamping: {
    naam: 'Verdamping', van: 'vloeibaar water', naar: 'waterdamp (gas)',
    wat: 'In vloeibaar water bewegen de moleculen dicht langs elkaar. Aan het oppervlak heeft soms een molecuul genoeg snelheid om los te komen. Het vliegt de lucht in. Dat is waterdamp. Waterdamp kun je niet zien.',
    energie: 'Verdampen kost energie. Die warmte komt uit het water en de omgeving. Daarom koelt een nat oppervlak af.',
    temperatuur: 'Warmer: de moleculen bewegen sneller. Er komen er meer los.',
    beeld: 'Onder staat vloeibaar water. Boven is lucht. Losse watermoleculen stijgen op uit het water.'
  },
  condensatie: {
    naam: 'Condensatie', van: 'waterdamp (gas)', naar: 'vloeibaar water',
    wat: 'Waterdamp bestaat uit losse moleculen die snel bewegen. Koelt de lucht af, dan bewegen ze langzamer. Botsen ze op een druppel, dan blijven ze vaker plakken. Zo groeien wolkendruppels en dauwdruppels. In de lucht begint een druppel op een stofje.',
    energie: 'Bij condenseren komt warmte vrij. Die warmt de lucht eromheen op.',
    temperatuur: 'Kouder: de moleculen bewegen langzamer. Ze blijven vaker plakken.',
    beeld: 'Onder staat de rand van een waterdruppel. Boven is lucht. Losse watermoleculen komen in de druppel terecht.'
  },
  smelten: {
    naam: 'Smelten', van: 'ijs (vast)', naar: 'vloeibaar water',
    wat: 'In ijs zit elk molecuul op een vaste plek. Het trilt alleen. Is het ijs 0 °C en komt er warmte bij, dan komen de moleculen aan de buitenkant los van hun plek. Ze schuiven langs elkaar. Dat is vloeibaar water.',
    energie: 'Smelten kost energie. Zolang het ijs smelt, blijft het 0 °C.',
    temperatuur: 'Warmer: er komt sneller warmte bij. Het ijs smelt sneller.',
    beeld: 'Onder staat ijs: de moleculen zitten in een vast patroon. Boven staat smeltwater. Het ijs wordt kleiner.'
  },
  bevriezen: {
    naam: 'Bevriezen', van: 'vloeibaar water', naar: 'ijs (vast)',
    wat: 'Koelt water af tot 0 °C en raakt het nog meer warmte kwijt, dan bewegen de moleculen te langzaam om langs elkaar te schuiven. Ze krijgen een vaste plek in een regelmatig patroon. Dat is ijs.',
    energie: 'Bij bevriezen komt warmte vrij.',
    temperatuur: 'Kouder: het water raakt zijn warmte sneller kwijt. Het bevriest sneller.',
    beeld: 'Onder staat ijs. Boven staat vloeibaar water. Moleculen uit het water krijgen een vaste plek: het ijs groeit.'
  },
  sublimatie: {
    naam: 'Sublimatie', van: 'ijs of sneeuw (vast)', naar: 'waterdamp (gas)',
    wat: 'IJs en sneeuw kunnen verdwijnen zonder te smelten. Een molecuul aan de buitenkant komt los en vliegt meteen de lucht in. Dat gebeurt in droge lucht, ook als het vriest. Zo wordt natte was buiten droog bij vorst.',
    energie: 'Sublimeren kost veel energie: ongeveer evenveel als smelten en verdampen samen.',
    temperatuur: 'Warmer (maar nog onder 0 °C): er komen meer moleculen los.',
    beeld: 'Onder staat ijs. Boven is droge, koude lucht. Moleculen gaan van het ijs direct de lucht in. Er is geen vloeibaar water.'
  },
  rijpen: {
    naam: 'Rijpen', van: 'waterdamp (gas)', naar: 'ijs (vast)',
    wat: 'Waterdamp kan direct ijs worden, zonder eerst een druppel te zijn. Losse moleculen uit de lucht komen op een oppervlak dat kouder is dan 0 °C. Ze krijgen meteen een vaste plek. Zo ontstaat rijp op het gras en zo groeien ijskristallen in hoge wolken. Een ander woord is desublimatie.',
    energie: 'Bij rijpen komt warmte vrij.',
    temperatuur: 'Kouder: de moleculen blijven vaker zitten. Het ijs groeit sneller.',
    beeld: 'Onder staat ijs. Boven is koude lucht met waterdamp. Moleculen uit de lucht krijgen direct een plek in het ijs. Er is geen vloeibaar water.'
  }
});

export const VOORKOMEN = Object.freeze({ veel: 'komt hier veel voor', soms: 'hangt af van het seizoen', zelden: 'komt hier zelden voor', niet: 'komt hier aan de grond niet voor' });

// Waar zie je het proces in deze regio? Schematisch: wat je kunt verwachten, niet gemeten.
export const WAAR = Object.freeze({
  amazone: {
    verdamping: ['veel', 'Water verdampt uit de rivier, uit de natte bodem en van natte bladeren.'],
    condensatie: ['veel', 'Warme, vochtige lucht stijgt op en koelt af. Er ontstaan stapelwolken en buien.'],
    smelten: ['niet', 'Het is hier het hele jaar warm. Er ligt geen sneeuw of ijs.'],
    bevriezen: ['niet', 'Het vriest hier niet. Alleen hoog in buienwolken bevriezen druppels.'],
    sublimatie: ['niet', 'Er ligt hier geen sneeuw of ijs.'],
    rijpen: ['niet', 'Het vriest hier niet. Hoog in buienwolken groeien wel ijskristallen.']
  },
  sahara: {
    verdamping: ['zelden', 'Er is bijna geen water. Na een zeldzame bui verdampt het water snel.'],
    condensatie: ['zelden', 'De lucht is droog. Na een koude, heldere nacht kan er soms dauw liggen.'],
    smelten: ['niet', 'Er ligt hier geen sneeuw of ijs.'],
    bevriezen: ['zelden', 'In een heldere winternacht kan het in de woestijn licht vriezen.'],
    sublimatie: ['niet', 'Er ligt hier geen sneeuw of ijs.'],
    rijpen: ['zelden', 'Na een nacht met vorst kan er heel soms rijp liggen.']
  },
  griekenland: {
    verdamping: ['veel', 'In de warme, droge zomer verdampt veel water uit de zee en uit de bodem.'],
    condensatie: ['soms', 'Vooral in de winter: dan komen er regengebieden met wolken over.'],
    smelten: ['soms', 'In het voorjaar smelt de sneeuw in de bergen.'],
    bevriezen: ['soms', 'In de winter vriest het in de bergen.'],
    sublimatie: ['zelden', 'Alleen bij sneeuw in de bergen, in droge en zonnige lucht.'],
    rijpen: ['soms', 'In koude winternachten in de bergen en in het binnenland.']
  },
  canada: {
    verdamping: ['soms', 'In de zomer verdampt water uit meren, moerassen en de bodem.'],
    condensatie: ['veel', 'Wolken, mist boven meren en dauw. In de winter valt de neerslag als sneeuw.'],
    smelten: ['soms', 'In het voorjaar smelt de sneeuw van de hele winter: de dooi.'],
    bevriezen: ['soms', 'In de herfst bevriezen de meren en de bovenste laag van de bodem.'],
    sublimatie: ['soms', 'In de winter verdwijnt sneeuw in droge, koude wind zonder te smelten.'],
    rijpen: ['soms', 'In koude, heldere nachten komt er rijp op takken en gras.']
  },
  groenland: {
    verdamping: ['zelden', 'Het is koud. Alleen in de zomer verdampt er wat smeltwater aan de rand van het ijs.'],
    condensatie: ['soms', 'Er zijn wolken, maar de neerslag valt bijna altijd als sneeuw.'],
    smelten: ['soms', 'In de zomer smelt sneeuw en ijs aan de rand van de ijskap.'],
    bevriezen: ['veel', 'Smeltwater dat in de sneeuw zakt, bevriest daar weer.'],
    sublimatie: ['veel', 'Droge wind over de ijskap neemt waterdamp mee, direct uit de sneeuw.'],
    rijpen: ['veel', 'Waterdamp uit de lucht wordt direct ijs op de koude sneeuw.']
  }
});

// Met welk proces begint het beeld in een regio?
export const STARTPROCES = Object.freeze({ amazone: 'verdamping', sahara: 'verdamping', griekenland: 'verdamping', canada: 'smelten', groenland: 'sublimatie' });
