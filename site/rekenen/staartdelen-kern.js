// Rekenkern van "Klassiek rekenen: Staartdelen" (rekenen/staartdelen.html).
// Geen DOM: ook te testen met node (bronnen/tests/staartdelen.test.mjs).
//
// staartdeling(deeltal, deler, decimalen) geeft de stappen van de klassieke
// Nederlandse staartdeling:  deler / deeltal \ uitkomst
// hapmethode(deeltal, deler, decimalen) geeft dezelfde deling met happen per plaatswaarde.

export const GRENZEN = {deeltalMax:9999999, delerMax:999, decimalenMax:4};

export function controleerInvoer(deeltal, deler, decimalen = 0){
 if(!Number.isSafeInteger(deeltal) || deeltal < 0) return 'Het deeltal moet een heel getal van 0 of meer zijn.';
 if(deeltal > GRENZEN.deeltalMax) return `Kies een deeltal tot en met ${GRENZEN.deeltalMax.toLocaleString('nl-NL')}.`;
 if(!Number.isSafeInteger(deler) || deler < 1) return 'De deler moet een heel getal van 1 of meer zijn.';
 if(deler > GRENZEN.delerMax) return `Kies een deler tot en met ${GRENZEN.delerMax}.`;
 if(!Number.isSafeInteger(decimalen) || decimalen < 0 || decimalen > GRENZEN.decimalenMax) return `Kies 0 tot en met ${GRENZEN.decimalenMax} cijfers achter de komma.`;
 return '';
}

// Schrijf een geheel getal dat met 10^dec is vermenigvuldigd als kommagetal: (12345, 2) → "123,45".
export function kommaTekst(geschaald, dec){
 if(!dec) return String(geschaald);
 const s = String(geschaald).padStart(dec + 1, '0');
 return s.slice(0, -dec) + ',' + s.slice(-dec);
}

export function staartdeling(deeltal, deler, decimalen = 0){
 const fout = controleerInvoer(deeltal, deler, decimalen);
 if(fout) throw new Error(fout);
 const heel = String(deeltal).split('');
 const intLen = heel.length;
 const cijfers = heel.concat(Array(decimalen).fill('0'));
 const stappen = [];
 let deel = 0, i = 0;
 // Begin links met zoveel cijfers dat de deler erin past (of tot het laatste cijfer).
 while(i < cijfers.length - 1 && deel * 10 + Number(cijfers[i]) < deler){ deel = deel * 10 + Number(cijfers[i]); i++; }
 const start = i;
 for(; i < cijfers.length; i++){
  deel = deel * 10 + Number(cijfers[i]);
  const q = Math.floor(deel / deler), product = q * deler, rest = deel - product;
  const heeftBij = i + 1 < cijfers.length;
  stappen.push({
   i, deel, q, product, rest,
   bij: heeftBij ? cijfers[i + 1] : null,
   bijDecimaal: heeftBij && i + 1 >= intLen,
   komma: heeftBij && i + 1 === intLen,      // na deze stap komt de komma
   volgende: heeftBij ? rest * 10 + Number(cijfers[i + 1]) : null,
   inDecimalen: i >= intLen
  });
  deel = rest;
 }
 // Tekens van de uitkomst, elk met de stap die het cijfer oplevert (-1 = vast teken).
 const uitkomst = [];
 const perPlek = new Map(stappen.map((s, k) => [s.i, k]));
 const intStappen = stappen.filter(s => s.i < intLen);
 if(intStappen.length) intStappen.forEach(s => uitkomst.push({ch:String(s.q), stap:perPlek.get(s.i)}));
 else uitkomst.push({ch:'0', stap:-1});
 if(decimalen){
  uitkomst.push({ch:',', stap:-1});
  for(let p = intLen; p < cijfers.length; p++){
   if(perPlek.has(p)) uitkomst.push({ch:String(stappen[perPlek.get(p)].q), stap:perPlek.get(p)});
   else uitkomst.push({ch:'0', stap:-1});
  }
 }
 const quotientTekst = uitkomst.map(u => u.ch).join('');
 const rest = stappen.at(-1).rest;
 const geschaald = deeltal * 10 ** decimalen;
 return {
  deeltal, deler, decimalen, cijfers, intLen, start, stappen, uitkomst, quotientTekst,
  quotientGeschaald: Math.floor(geschaald / deler), rest, exact: rest === 0,
  // De rest hoort bij de laatste plaats: bij 2 decimalen is een rest van 3 eigenlijk 0,03.
  restTekst: netjes(kommaTekst(rest, decimalen))
 };
}

// Zonder overbodige nullen achter de komma: "0,800" → "0,8", "2,000" → "2".
export function netjes(tekst){
 return String(tekst).includes(',') ? String(tekst).replace(/0+$/, '').replace(/,$/, '') : String(tekst);
}

// Antwoord zoals een leerling het opschrijft.
export function antwoordTekst(sd){
 if(sd.decimalen === 0) return sd.rest ? `${sd.quotientTekst} rest ${sd.rest}` : sd.quotientTekst;
 return sd.exact ? sd.quotientTekst : `${sd.quotientTekst}…`;
}

// Hapmethode: neem steeds de grootste hap die past, per plaatswaarde (100×, 10×, 1×, 0,1× …).
export function hapmethode(deeltal, deler, decimalen = 0){
 const fout = controleerInvoer(deeltal, deler, decimalen);
 if(fout) throw new Error(fout);
 const schaal = 10 ** decimalen;
 let over = deeltal * schaal;            // alles in hele getallen, geschaald
 const happen = [];
 let p = String(Math.floor(over / deler)).length - 1;
 for(; p >= 0; p--){
  const plaats = 10 ** p;                // geschaalde plaatswaarde
  const keer = Math.floor(over / (deler * plaats));
  if(!keer) continue;
  const hap = keer * plaats * deler;
  happen.push({keerGeschaald:keer * plaats, hapGeschaald:hap, overVoor:over, overNa:over - hap});
  over -= hap;
 }
 const totaal = happen.reduce((s, h) => s + h.keerGeschaald, 0);
 return {
  deeltal, deler, decimalen,
  happen: happen.map(h => ({...h, keer:netjes(kommaTekst(h.keerGeschaald, decimalen)), hap:netjes(kommaTekst(h.hapGeschaald, decimalen)), voor:netjes(kommaTekst(h.overVoor, decimalen)), na:netjes(kommaTekst(h.overNa, decimalen))})),
  totaal:netjes(kommaTekst(totaal, decimalen)), rest:netjes(kommaTekst(over, decimalen)), restGeschaald:over,
  begin:String(deeltal)
 };
}

// Kleinste aantal decimalen (≤ max) waarbij de deling precies uitkomt; null als dat niet lukt.
export function decimalenTotExact(deeltal, deler, max = 3){
 for(let d = 0; d <= max; d++) if((deeltal * 10 ** d) % deler === 0) return d;
 return null;
}

// Lees een antwoord van een leerling: "176", "176 rest 2", "0,875", "0.875".
// Een punt is een komma, behalve als 'verwacht' gegeven is en de punten duizendtallen scheiden
// ("1.234" met verwacht "1234", of "12.345,6"): dan telt de punt als duizendtalpunt.
export function leesGetal(tekst, verwacht){
 let t = String(tekst).trim().replace(/\s+/g, '');
 if(/^[1-9]\d{0,2}(\.\d{3})+,\d+$/.test(t)) t = t.replace(/\./g, '');
 else if(verwacht !== undefined && /^[1-9]\d{0,2}(\.\d{3})+$/.test(t) && leesGetal(t.replace(/\./g, '')) === verwacht) t = t.replace(/\./g, '');
 t = t.replace('.', ',');
 if(!/^\d+(,\d+)?$/.test(t)) return null;
 return t.replace(/^0+(?=\d)/, '').replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
}
