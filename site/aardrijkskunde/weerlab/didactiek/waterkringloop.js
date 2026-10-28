// Eén simulatie, oplopende uitleg; geen onderwijs- of leerjaarlabels.
export const PROCESSEN = [
  {id:'verdamping', naam:'Verdamping', soort:'schematisch', tekst:'Water uit zee en rivier wordt onzichtbare waterdamp. Het model berekent geen verdampingssnelheid.'},
  {id:'condensatie', naam:'Condensatie', soort:'berekend', tekst:'Stijgende lucht koelt af. Bij verzadiging ontstaan druppeltjes. De wolkpositie volgt de berekening; de wolkomvang is schematisch.'},
  {id:'neerslag', naam:'Neerslag', soort:'berekend', tekst:'Een gekozen deel van het condensaat valt uit de lucht. Regen of sneeuw staat op berekende locaties. Sneeuw is alleen een indicatie bij pakkettemperatuur ≤ 0 °C; de kern heeft geen ijsfase.'},
  {id:'afstroming', naam:'Afstroming', soort:'schematisch', tekst:'Zwaartekracht voert water van hoog naar laag, via de rivier naar zee. Dit beeld berekent geen afvoer of hoeveelheid.'},
  {id:'infiltratie', naam:'Infiltratie', soort:'schematisch', tekst:'Een deel van het water zakt in de bodem. Hoeveel dat is hangt onder meer af van de bodem. Dit wordt hier niet berekend.'},
  {id:'grondwater', naam:'Grondwater', soort:'schematisch', tekst:'Water bevindt zich in poriën en scheuren in de ondergrond. De pijl toont een mogelijke route naar zee, geen berekende grondwaterstand of stroming.'},
  {id:'transpiratie', naam:'Transpiratie', soort:'schematisch', tekst:'Planten nemen water op met hun wortels en geven onzichtbare waterdamp af via hun bladeren. Het model berekent geen plantengroei of waterverbruik.'}
];
export const OEFENINGEN = [
  {vraag:'Vochtige lucht stijgt tegen een hoge berg. Wat verwacht je?', antwoorden:['De lucht koelt af en er kunnen wolken ontstaan.','De lucht warmt op en droogt altijd uit.','Waterdamp wordt zichtbare witte rook.'], goed:0, invoer:{berghoogte:3000,rv:95,temperatuur:15,wind:'aanlandig',efficientie:1}, hint:'Denk aan de temperatuur van lucht die opstijgt.', uitleg:'Stijgende lucht zet uit en koelt af. Bij verzadiging condenseert waterdamp tot wolkendruppeltjes. Waterdamp zelf is onzichtbaar.'},
  {vraag:'Waarom valt aan de lijzijde vaak minder neerslag?', antwoorden:['De berg houdt alle waterdamp tegen.','Lucht verloor vocht en warmt bij dalen weer op.','Rivieren nemen de wolken mee.'], goed:1, invoer:{berghoogte:3000,rv:95,temperatuur:15,wind:'aanlandig',efficientie:1}, hint:'Volg hetzelfde luchtpakketje omhoog én omlaag.', uitleg:'Een deel van het vocht is als neerslag verdwenen. Dalende lucht warmt op: de relatieve luchtvochtigheid daalt. De berg blokkeert niet alle waterdamp.'},
  {vraag:'Je verhoogt de begintemperatuur van 15 naar 25 °C, bij dezelfde relatieve luchtvochtigheid. Wat klopt?', antwoorden:['Er valt altijd minder neerslag.','De wolken verdwijnen altijd.','De lucht bevat aanvankelijk meer waterdamp.'], goed:2, invoer:{berghoogte:3000,rv:95,temperatuur:25,wind:'aanlandig',efficientie:1}, hint:'Een gelijk percentage betekent bij een andere temperatuur niet dezelfde hoeveelheid waterdamp.', uitleg:'Bij dezelfde relatieve luchtvochtigheid bevat warmere lucht meer waterdamp. Bekijk de berekende wolken en neerslag; de uitkomst hangt ook af van hoogte en vochtigheid.'},
  {vraag:'Waarom stroomt rivierwater uiteindelijk naar zee?', antwoorden:['Zwaartekracht voert het water van hoog naar laag.','De zee trekt alle water als een magneet aan.','Het water volgt altijd de wind.'], goed:0, invoer:{berghoogte:500,rv:95,temperatuur:15,wind:'aanlandig',efficientie:1}, hint:'Vergelijk de hoogte van rivier en zee.', uitleg:'Water stroomt door zwaartekracht naar lagere plekken. De pijlen verbinden helling, rivier en zee schematisch. Het model berekent geen dynamische rivierafvoer.'}
];
export function feedback(vraag, keuze) {
  const o = OEFENINGEN[vraag];
  if (!Number.isInteger(keuze) || keuze < 0 || keuze >= o.antwoorden.length) return {oordeel:'! Kies eerst een voorspelling.', tekst:'Kies een antwoord en klik op Controleer.'};
  return {oordeel:keuze === o.goed ? '✓ Goed verklaard.' : '✗ Denk nog eens na.', tekst:o.uitleg};
}
export const NIVEAUS = {
  eenvoudig:'Water gaat van zee en rivier naar de lucht. Uit wolken valt water op het land. Via de bodem en rivieren komt het terug bij zee.',
  basis:'Verdamping maakt onzichtbare waterdamp. Bij afkoeling kan condensatie optreden: er ontstaan druppeltjes. Neerslag, afstroming en infiltratie brengen water terug naar land en zee.',
  verbanden:'Bij gelijke relatieve luchtvochtigheid bevat warmere lucht meer waterdamp. Stijgende lucht koelt af; dalende lucht warmt op. Onderzoek hoe vocht, temperatuur en reliëf samen de neerslag bepalen.',
  verdieping:'Het model volgt één luchtpakketje zonder menging. Droogadiabatische afkoeling is ongeveer 1 °C per 100 m; bij condensatie komt warmte vrij en is de gradiënt temperatuurafhankelijk. Neerslagefficiëntie is een modelkeuze. Neerslag staat in g/kg lucht, niet in mm per uur.'
};
