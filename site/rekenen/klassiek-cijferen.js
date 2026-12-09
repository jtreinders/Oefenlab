import {plaatsnamen, vanRechts, leenKolom} from './cijferkolommen.js';
import {geheel, ruitjes, toeval, werkstap} from './klassiek-rekenblad.js';

const tekens = {op:'+', af:'−', keer:'×'};
const vaardigheden = {op:'rk.g.008', af:'rk.g.009', keer:'rk.g.012'};
const splits = n => [...String(n)].map((c, i, rij) => Number(c) * 10 ** (rij.length - 1 - i)).filter(Boolean);

export function cijferwerk({a: invoerA, b: invoerB, soort}) {
  if (!Object.hasOwn(tekens, soort)) throw new Error('Kies een bewerking.');
  const a = geheel(invoerA, 9999, 'Eerste getal');
  const b = geheel(invoerB, soort === 'keer' ? 999 : 9999, 'Tweede getal');
  if (soort === 'af' && b > a) throw new Error('Kies voor aftrekken een eerste getal dat minstens zo groot is als het tweede.');
  const uitkomst = soort === 'op' ? a + b : soort === 'af' ? a - b : a * b;
  const breedte = Math.max(String(a).length, String(b).length, String(uitkomst).length);
  const A = vanRechts(a), B = vanRechts(b);
  const rij = (getal, teken = '', lijn = false) => ({cellen:[teken, ...Array.from({length:breedte}, (_, j) => getal[breedte - j - 1] ?? '')], lijn});
  const boven = rij(A), onder = rij(B, tekens[soort], true);
  const nieuw = () => Array(breedte).fill('');
  const uit = nieuw(), hulp = nieuw(), werkA = [...A];
  const tussen = B.map(nieuw);
  const stappen = [], beelden = [];
  const titel = `${a} ${tekens[soort]} ${b}`;
  const kolom = i => breedte - i;
  function voegToe(stap, beeld, actiefRij, ...posities) {
    stappen.push(stap);
    beelden.push(beeld.map((r, i) => ({...r, actief:i === actiefRij ? posities.map(kolom) : []})));
  }
  const begin = 'Zet de eenheden onder elkaar. Begin met de rechterkolom.';
  beelden.push([rij(hulp), boven, onder, rij(uit, '=')]);

  function optellen(getallen, lengte, papier) {
    hulp.fill('');
    let onthoud = 0;
    for (let i = 0; i < lengte; i++) {
      const delen = getallen.map(g => Number(g[i] || 0));
      const meegenomen = onthoud;
      const som = delen.reduce((x, y) => x + y, meegenomen);
      const formule = [...delen, ...(onthoud ? [onthoud] : [])].join(' + ');
      const cijfer = som % 10, straks = Math.floor(som / 10);
      const plaats = plaatsnamen[i];
      uit[i] = cijfer;
      const beeld = papier();
      voegToe(werkstap(`Welk uitkomstcijfer schrijf je bij de ${plaats}?`, cijfer,
        `${formule} = ${som}. Schrijf ${cijfer} bij de ${plaats}.`,
        `Tel ${formule} op. Schrijf alleen het laatste cijfer.`, {
          feedback: v => meegenomen && Number(v) === (som - meegenomen) % 10 ? `Neem ook ${meegenomen} uit de vorige kolom mee.` : `Tel ${formule} op. Schrijf alleen het laatste cijfer.`
        }), beeld, beeld.length - 1, i);
      if (straks) {
        hulp[i + 1] = straks;
        voegToe(werkstap(`Hoeveel onthoud je naar de ${plaatsnamen[i + 1]}?`, straks,
          `Wissel ${straks * 10} ${plaats} in. Noteer ${straks} boven de ${plaatsnamen[i + 1]}.`,
          `Het laatste cijfer staat al op papier. Neem de groepjes van tien mee.`), papier(), 0, i + 1);
      }
      onthoud = straks;
    }
  }

  if (soort === 'op') optellen([A, B], breedte, () => [rij(hulp), boven, onder, rij(uit, '=')]);
  if (soort === 'af') {
    for (let i = 0; i < A.length; i++) {
      const y = B[i] || 0, oud = werkA[i], plaats = plaatsnamen[i];
      if (oud < y) {
        const bron = leenKolom(werkA, i);
        const passage = bron > i + 1 ? ' Onderweg blijft bij elke tussenliggende plaats 9 over.' : '';
        voegToe(werkstap(`Hoeveel ${plaats} heb je na het lenen?`, werkA[i],
          `Leen 1 bij de ${plaatsnamen[bron]}.${passage} Bij de ${plaats} wordt ${oud} nu ${werkA[i]}.`,
          `Zoek links het eerste cijfer boven nul. Wissel door tot je hier 10 erbij krijgt.`),
        [boven, rij(werkA, 'W'), onder, rij(uit, '=')], 1, ...Array.from({length:bron - i + 1}, (_, k) => i + k));
      }
      uit[i] = werkA[i] - y;
      voegToe(werkstap(`Welk uitkomstcijfer schrijf je bij de ${plaats}?`, uit[i],
        `${werkA[i]} − ${y} = ${uit[i]}. Schrijf ${uit[i]} bij de ${plaats}.`,
        `Gebruik de bovenste waarde na het lenen. Reken ${werkA[i]} − ${y}.`),
      [boven, rij(werkA, 'W'), onder, rij(uit, '=')], 3, i);
    }
  }
  if (soort === 'keer') {
    const papier = () => [rij(hulp, '', false), boven, onder, ...tussen.map((r, j) => rij(r, j === tussen.length - 1 && j > 0 ? '+' : '', j === tussen.length - 1 && j > 0)), ...(tussen.length > 1 ? [rij(uit, '=')] : [])];
    B.forEach((factor, plek) => {
      hulp.fill('');
      let onthoud = 0;
      const deel = tussen[plek];
      for (let k = 0; k < plek; k++) deel[k] = 0;
      if (plek) voegToe(werkstap(`Hoeveel plaatsnullen schrijf je voor de rij bij de ${plaatsnamen[plek]}?`, plek,
        `De rij hoort bij ${factor * 10 ** plek}. Begin ${plek} ${plek === 1 ? 'hokje' : 'hokjes'} verder links en schrijf ${plek} ${plek === 1 ? 'nul' : 'nullen'} rechts.`,
        `Bij tientallen hoort één plaatsnul. Bij honderdtallen horen twee plaatsnullen.`), papier(), plek + 3, ...Array.from({length:plek}, (_, i) => i));
      for (let i = 0; i < A.length; i++) {
        const j = i + plek, p = A[i] * factor + onthoud, cijfer = p % 10, straks = Math.floor(p / 10);
        const formule = `${A[i]} × ${factor}${onthoud ? ` + ${onthoud}` : ''}`;
        deel[j] = cijfer;
        voegToe(werkstap(`Welk cijfer komt bij de ${plaatsnamen[j]} in deelproduct ${plek + 1}?`, cijfer,
          `${formule} = ${p}. Schrijf ${cijfer} in de rij van ${factor * 10 ** plek}.`, `Reken ${formule}. Schrijf het laatste cijfer.`), papier(), plek + 3, j);
        if (straks) {
          const laatste = i === A.length - 1;
          if (laatste) deel[j + 1] = straks;
          else hulp[j + 1] = straks;
          voegToe(werkstap(laatste ? 'Welk cijfer komt vooraan in het deelproduct?' : `Welk cijfer onthoud je naar de ${plaatsnamen[j + 1]}?`, straks,
            laatste ? `Schrijf ${straks} vooraan in het deelproduct.` : `Onthoud ${straks} boven de ${plaatsnamen[j + 1]}.`,
            `Neem de tientallen uit ${p} mee naar links.`), papier(), laatste ? plek + 3 : 0, j + 1);
        }
        onthoud = straks;
      }
    });
    if (tussen.length > 1) optellen(tussen, breedte, papier);
  }
  const delen = splits(b);
  const nu = soort === 'keer'
    ? `Splits ${b} in ${delen.join(' + ') || '0'}. Bereken ${delen.map(d => `${a} × ${d}`).join(' en ') || `${a} × 0`}. Tel de deelproducten bij elkaar op: ${uitkomst}.`
    : `Rijg vanaf ${a}. ${delen.length ? `Maak sprongen van ${delen.join(', ')} ${soort === 'op' ? 'vooruit' : 'terug'}.` : 'Bij nul blijf je op dezelfde plek.'} Je komt uit op ${uitkomst}.`;
  return {titel, begin, stappen, uitkomst, beelden, nu, skill:vaardigheden[soort], slot:`${titel} = ${uitkomst}.`,
    teken: index => ruitjes(beelden[index], `Ruitjespapier. ${titel}. ${stappen[index - 1]?.tekst ?? begin}`)};
}

const voorbeeld = (naam, soort, a, b) => ({naam, waarden:{soort, a, b}});
export const lab = {
  id:'klassiek-cijferen', bouw:cijferwerk,
  velden:[{naam:'soort', label:'Bewerking', keuzes:[['op','Optellen'], ['af','Aftrekken'], ['keer','Vermenigvuldigen']]}, {naam:'a', label:'Eerste getal', lengte:5}, {naam:'b', label:'Tweede getal', lengte:5}],
  voorbeelden:[voorbeeld('Optellen met onthouden · 687 + 258', 'op', 687, 258), voorbeeld('Aftrekken met lenen · 762 − 248', 'af', 762, 248),
    voorbeeld('Lenen over nullen · 5002 − 186', 'af', 5002, 186), voorbeeld('Deelproducten · 347 × 26', 'keer', 347, 26),
    voorbeeld('Een nul in de vermenigvuldiger · 208 × 305', 'keer', 208, 305)],
  lessen:[
    {id:'op', titel:'Optellen en onthouden', doel:'Tel per kolom en geef een tiental door.', voorbeeld:0, uitleg:'Elk hokje heeft een plaatswaarde. Tien eenheden kun je wisselen voor één tiental.', plan:['Zet eenheden onder eenheden en tientallen onder tientallen.', 'Tel van rechts naar links. Neem het onthouden cijfer mee.', 'Schrijf het laatste cijfer op. Noteer eventuele tientallen een kolom naar links.']},
    {id:'af', titel:'Aftrekken en lenen', doel:'Wissel een groepje in voor tien kleinere groepjes.', voorbeeld:1, uitleg:'Is het bovenste cijfer te klein? Wissel dan bij een hogere plaatswaarde. Zo verandert het bovenste getal alleen van vorm.', plan:['Begin rechts.', 'Leen waar nodig en schrijf de nieuwe waarden in de wisselrij met W.', 'Trek het onderste cijfer af van de nieuwe waarde erboven.']},
    {id:'nul', titel:'Lenen over nullen', doel:'Volg de plaatswaarden tussen bron en doel.', voorbeeld:2, uitleg:'Bij een nul valt niets te lenen. Ga door naar het eerste cijfer dat groter is dan nul. Elke tussenliggende nul krijgt tien en geeft er één door. Er blijft negen over.', plan:['Zoek een plaats links waar je kunt lenen.', 'Wissel door tot je in de goede kolom bent.', 'Trek kolom voor kolom af.']},
    {id:'keer', titel:'Vermenigvuldigen met deelproducten', doel:'Geef elke rij de juiste plaatswaarde en tel op.', voorbeeld:3, uitleg:'Een deelproduct is de uitkomst van vermenigvuldigen met één deel van het onderste getal. Bij 26 zijn dat 6 en 20.', plan:['Vermenigvuldig eerst met de eenheden.', 'Maak een rij voor de tientallen en zo nodig de honderdtallen. Vul de plaatsnullen in.', 'Tel de rijen per kolom op.']}
  ],
  nu:'Bij rijgen reken je met hele plaatswaarden. Dat werkt vaak prettig uit het hoofd. Bij vermenigvuldigen kun je de som splitsen in losse sommen. Cijferen zet diezelfde deelproducten compact onder elkaar.',
  oefen(les, beurt) {
    if (les === 'op') return {soort:'op', a:toeval(150, 899), b:toeval(150, 899)};
    if (les === 'af') return {soort:'af', a:toeval(3, 9) * 100 + toeval(2, 9) * 10 + toeval(0, 3), b:toeval(1, 2) * 100 + toeval(1, 8) * 10 + toeval(5, 9)};
    if (les === 'nul') return {soort:'af', a:toeval(2, 9) * 1000 + toeval(0, 3), b:toeval(1, 9) * 100 + toeval(1, 9) * 10 + toeval(5, 9)};
    return {soort:'keer', a:toeval(21, 179), b:beurt < 3 ? toeval(3, 9) : beurt < 8 ? toeval(12, 49) : toeval(1, 4) * 100 + toeval(2, 9)};
  }
};
