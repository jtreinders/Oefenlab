// Uitgewerkt voorbeeld vóór Start; gebruikt uitsluitend bestaande kaartdata, nooit een ronde of score.
import {kaderVan,richting,ligging} from './model.js';

export function maakVoorbeeld(vorm,lijst,koppel,itemVan,soortNaam,zonderKaart=false,typen=false) {
  const doel = itemVan(lijst.items[0]);
  if (!doel) return null;
  const naam = item => lijst.alle.some(id => id !== item.id && itemVan(id).naam === item.naam)
    ? item.naam + ' (' + (item.bij ?? soortNaam(item).toLowerCase()) + ')' : item.naam;
  const plaats = item => ligging(richting(item.anker,kaderVan(lijst.alle.map(itemVan))));
  const mark = (item, label=naam(item)) => ({item,soort:'doel',label});
  if (vorm === 'koppelen' && koppel?.paren.length) {
    const [a,b] = koppel.paren[0].map(itemVan);
    const soortB = koppel.soortB ?? 'hoofdstad';
    return {vraag:`Wat is de ${soortB} van ${naam(a)}?`,antwoord:naam(b),
      uitleg:`De gemarkeerde plek ${naam(b)} hoort bij ${naam(a)}. Zoek eerst het gebied, daarna de ${soortB}.`,
      markeer:[mark(a,null),mark(b)]};
  }
  if (vorm === 'benoemen') return {
    vraag:'Hoe heet de gemarkeerde plek op de kaart?',
    antwoord:naam(doel),
    uitleg:`De plek ligt ${plaats(doel)} vergeleken met de andere plekken uit deze lijst. ${typen ? 'Typ de naam.' : 'Kies de naam.'} Hier zie je het antwoord al.`,
    markeer:[mark(doel)]};
  const vraag = zonderKaart ? `Waar ligt ${naam(doel)} vergeleken met de andere plekken uit de lijst?` : `Wijs ${naam(doel)} aan op de kaart.`;
  return {vraag,antwoord:zonderKaart ? plaats(doel) : naam(doel),
    uitleg:vorm === 'toets' ? 'Dit is één uitgewerkt voorbeeld van een aanwijsvraag in de toets. Tijdens de echte toets krijg je geen hints; je score zie je pas aan het eind.'
      : (zonderKaart ? 'Vergelijk de plek met de andere plekken uit de lijst en kies de windrichting.' : 'Zoek de plek. De kaart markeert hier het antwoord met een rand of symbool en de naam.'),
    markeer:[mark(doel)]};
}
