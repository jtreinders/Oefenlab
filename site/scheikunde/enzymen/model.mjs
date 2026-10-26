// Didactische toestanden van een eenvoudige enzymreactie.
// Niet als moleculaire tijdschaal of volledige kinetische route interpreteren.
export const FASEN=Object.freeze([
 {code:'E + S',titel:'1. Vrij enzym en substraat',tekst:'Het substraat nadert het actieve centrum. Alleen een passend substraat kan op de bedoelde manier binden.'},
 {code:'ES',titel:'2. Enzym-substraatcomplex',tekst:'Het substraat is tijdelijk gebonden in het actieve centrum. Katalyse kan de activeringsenergie verlagen.'},
 {code:'E + P',titel:'3. Enzym en product',tekst:'Het product wordt afgegeven. Het enzym is niet opgebruikt en kan opnieuw een substraat binden.'}
]);
export function fase(index){if(!Number.isInteger(index)||index<0||index>=FASEN.length)throw new RangeError('Ongeldige fase');return FASEN[index]}
export function volgende(index){return (index+1)%FASEN.length}
