import {geheel, ruitjes, toeval, werkstap} from './klassiek-rekenblad.js';

// Alle vergelijkingen gebeuren met gehele getallen op dezelfde schaal.
function leesDecimaal(invoer) {
  const match = /^(\d{1,8})(?:[,.](\d{1,8}))?$/.exec(String(invoer).trim());
  if (!match) throw new Error('Gebruik een positief getal of nul, met maximaal 8 cijfers voor en 8 achter de komma.');
  const voor = match[1].replace(/^0+(?=\d)/, ''), na = match[2] ?? '';
  return {voor, na, tekst:voor + (na ? `,${na}` : '')};
}

function decimaal(n, cijfers) {
  if (!cijfers) return String(n);
  const s = String(n).padStart(cijfers + 1, '0');
  return `${s.slice(0,-cijfers)},${s.slice(-cijfers)}`;
}

export function wortelwerk({getal, plaatsen: invoerPlaatsen}) {
  const {voor, na, tekst} = leesDecimaal(getal);
  const plaatsen = geheel(invoerPlaatsen, 6, 'Cijfers achter de komma');
  const heleGroepen = (voor.length % 2 ? ` ${voor}` : voor).match(/.{2}/g);
  const aantalHele = heleGroepen.length;
  const decimaleGroepen = na.padEnd(Math.max(2 * plaatsen, 2 * Math.ceil(na.length / 2)), '0').match(/.{2}/g) ?? [];
  const groepen = [...heleGroepen, ...decimaleGroepen];
  const einde = aantalHele + plaatsen;
  const stappen = [], standen = [];
  const gevonden = [];
  let wortel = 0n, rest = 0n, kommaGezet = false;
  const titel = `√${tekst}`;
  const begin = 'Groepeer in paren vanaf de komma. Links werk je naar links, rechts naar rechts. Vul achter de komma zonodig nullen aan.';
  const breedte = groepen.length * 2 + 1;
  const komma = 2*aantalHele;
  const uitRij = () => {
    const cellen = Array(breedte).fill('');
    cellen[0] = '=';
    gevonden.forEach((c, i) => { cellen[2*i+2] = c; });
    return {cellen, komma:kommaGezet ? komma : undefined, lijn:true};
  };
  const radicand = {cellen:['√', ...groepen.join('')], komma:decimaleGroepen.length ? komma : undefined, lijn:true};
  const berekening = (n, i, teken = '', lijn = false) => {
    const rechts = 2*i+2, cs = String(n);
    const cellen = Array(breedte).fill('');
    cellen[0] = teken;
    [...cs].forEach((c, j) => { cellen[rechts - cs.length + j + 1] = c; });
    return {cellen, lijn, actief:[rechts]};
  };
  const rijen = [];
  function bewaar(tekstStap, actief = []) {
    const eerder = rijen.slice(0, -1).map(rij => ({...rij, actief:[]}));
    standen.push({tekst:tekstStap, rijen:[uitRij(), {...radicand, actief}, ...eerder, ...rijen.slice(-1)]});
  }
  function stap(vraag, antwoord, uitleg, hint, opties, actief) {
    stappen.push(werkstap(vraag, antwoord, uitleg, hint, opties));
    bewaar(uitleg, actief);
  }
  bewaar(begin);
  groepen.slice(0, einde).forEach((paar, i) => {
    const huidige = rest * 100n + BigInt(paar.trim());
    const kolom = 2*i+2;
    const markeerGroep = [kolom-1,kolom];
    const basis = wortel * 20n;
    const proef = d => (basis + d) * d;
    let cijfer = 9n;
    while (proef(cijfer) > huidige) cijfer--;
    const product = proef(cijfer);
    const uitdrukking = d => `(${basis} + ${d}) × ${d}`;
    const label = i === aantalHele ? 'Zet de komma in de uitkomst. ' : '';
    if (i === aantalHele) kommaGezet = true;
    rijen.push(berekening(huidige, i));
    stap(`Welk getal krijg je als je groep ${paar.trim()} bijhaalt?`, huidige,
      `${label}Haal ${paar.trim()} erbij: ${rest} × 100 + ${Number(paar)} = ${huidige}.`,
      'Vermenigvuldig de rest met 100 en tel de volgende groep erbij.', {}, markeerGroep);
    gevonden.push(Number(cijfer));
    const grens = cijfer < 9n ? ` Met ${cijfer+1n} krijg je ${proef(cijfer+1n)}, dat is te veel.` : ' 9 is het grootste cijfer.';
    stap(`Welk cijfer past? Zoek de grootste d van 0 tot 9 met (${basis} + d) × d ≤ ${huidige}.`, cijfer,
      `${uitdrukking(cijfer)} = ${product}. Schrijf ${cijfer} boven de rechterpositie van dit paar.${grens}`,
      `Vermenigvuldig elk testcijfer d met ${basis} + d. Kies de grootste test die hoogstens ${huidige} geeft.`, {
        feedback:v => /^\d$/.test(v.trim()) && proef(BigInt(v)) > huidige ? 'Dat proefproduct is te groot. Probeer een kleiner cijfer.' : 'Controleer het proefproduct. Als het past, kijk dan of een groter cijfer ook nog past.'
      }, markeerGroep);
    rijen.push(berekening(product, i, '−', true));
    stap(`Welk proefproduct trek je af? Reken ${uitdrukking(cijfer)}.`, product,
      `${uitdrukking(cijfer)} = ${product}. Zet het product onder ${huidige}.`, 'Gebruik het net gekozen cijfer in beide delen van de vermenigvuldiging.', {}, markeerGroep);
    rest = huidige - product;
    rijen.push(berekening(rest, i));
    stap(`Welke rest krijg je bij ${huidige} − ${product}?`, rest,
      `${huidige} − ${product} = ${rest}. Deze rest gebruik je bij het volgende paar.`,
      'Trek het hele proefproduct af. Daarna kun je een nieuw paar bijhalen.', {}, markeerGroep);
    wortel = wortel * 10n + cijfer;
  });
  const kwadraat = wortel * wortel, hoger = (wortel + 1n) ** 2n;
  const schaal = Math.max(na.length, 2*plaatsen);
  const macht = 10n ** BigInt(schaal - 2*plaatsen);
  const radicandOpSchaal = BigInt(voor + na.padEnd(schaal, '0'));
  const exact = kwadraat*macht === radicandOpSchaal;
  const uitkomst = decimaal(wortel, plaatsen);
  const laagTekst = decimaal(kwadraat, 2*plaatsen), hoogTekst = decimaal(hoger, 2*plaatsen);
  const controle = exact ? `${uitkomst}² = ${laagTekst}. Dat is precies ${tekst}.` : `${uitkomst}² = ${laagTekst} < ${tekst} < ${hoogTekst} = ${decimaal(wortel + 1n, plaatsen)}².`;
  stap(`Kwadrateer ${uitkomst}. Wat krijg je?`, laagTekst, controle,
    `Vermenigvuldig ${uitkomst} met zichzelf. Bij het product komen ${2*plaatsen} decimalen.`, {modus:'decimal'});
  const slot = exact ? `√${tekst} = ${uitkomst}.` : `√${tekst} ≈ ${uitkomst}. Afgekapt op ${plaatsen} ${plaatsen === 1 ? 'cijfer' : 'cijfers'} achter de komma.`;
  return {titel, begin, stappen, slot, uitkomst, wortel, exact, kwadraat, hoger, radicandOpSchaal, macht, standen, skill:'rk.g.048',
    nu: exact ? `Zoek een bekend kwadraat of gebruik de worteltoets. Controleer door ${uitkomst} met zichzelf te vermenigvuldigen.` : `Zoek twee kwadraten waar ${tekst} tussen ligt. Steeds een kleinere proefstap probeert de wortel verder in te sluiten. ${controle}`,
    teken: index => {
      const stand = standen[index];
      return `<div class="kr-wortel">${ruitjes(stand.rijen, `${titel}. Cijferparen: ${heleGroepen.map(g => g.trim()).join(' | ')}${decimaleGroepen.length ? ', ' + decimaleGroepen.join(' | ') : ''}. ${stand.tekst}`)}</div>`;
    }};
}

const voorbeeld = (naam, getal, plaatsen) => ({naam, waarden:{getal, plaatsen}});
export const lab = {
  id:'worteltrekken', bouw:wortelwerk,
  velden:[{naam:'getal', label:'Getal onder de wortel', modus:'decimal', lengte:17}, {naam:'plaatsen', label:'Cijfers achter de komma', lengte:1}],
  voorbeelden:[voorbeeld('Volledig kwadraat · √2025','2025',0), voorbeeld('Nul in de wortel · √10201','10201',0),
    voorbeeld('Wortel met decimalen · √2','2',4), voorbeeld('Een getal met komma · √12,25','12,25',2),
    voorbeeld('Wortel kleiner dan 1 · √0,0009','0,0009',3), voorbeeld('Achter de gekozen grens staan nog cijfers · √4,0001','4,0001',1)],
  lessen:[
    {id:'kwadraat', titel:'Volledige kwadraten', doel:'Zoek de wortel per cijfergroep van twee.', voorbeeld:0, uitleg:'Een vierkantswortel is het niet-negatieve getal dat, met zichzelf vermenigvuldigd, het getal onder de wortel geeft. Bij een volledig kwadraat zoals 2025 is de wortel een heel getal.', plan:['Groepeer vanaf rechts in paren. Een losse eerste positie mag.', 'Zoek bij het eerste paar het grootste kwadraat dat past.', 'Haal een volgend paar erbij en kies weer het grootste cijfer dat past.']},
    {id:'nul', titel:'Een nul in de uitkomst', doel:'Schrijf ook een nul op als geen groter cijfer past.', voorbeeld:1, uitleg:'Elk paar krijgt één wortelcijfer. Past alleen het proefproduct met 0? Schrijf 0 op en ga daarna naar het volgende paar.', plan:['Haal de groep bij de rest.', 'Verdubbel de wortel die je al hebt en schuif één plaats op. Dat is 20 × de wortel tot nu toe, zonder komma.', 'Zoek het volgende cijfer d met (20 × wortel tot nu toe + d) × d.']},
    {id:'komma', titel:'Wortels met decimalen', doel:'Plaats de komma en toets de nauwkeurigheid.', voorbeeld:2, uitleg:'Zodra je alle paren vóór de komma hebt gebruikt, komt ook in de wortel een komma. Een paar nullen achter de komma levert één extra wortelcijfer.', plan:['Schrijf de komma na het laatste hele wortelcijfer.', 'Haal echte cijferparen of extra paren 00 bij.', 'Kwadrateer je resultaat. Bij afkappen geven jouw kwadraat en het volgende kwadraat de grenzen.']},
    {id:'invoer', titel:'Een kommagetal onder de wortel', doel:'Maak paren aan beide kanten van de komma.', voorbeeld:3, uitleg:'Groepjes links en rechts beginnen bij de komma. Een losse laatste decimaal vul je rechts aan met een nul. Zo wordt bijvoorbeeld 7,5 in paren 7 | 50.', plan:['Bundel de cijfers tot paren, vanaf de komma naar buiten.', 'Gebruik een eventuele extra nul na het laatste cijfer.', 'Gebruik of voeg genoeg paren toe voor het gevraagde aantal cijfers.']}
  ],
  nu:'Vaak leer je eerst bekende kwadraten herkennen en wortels schatten tussen twee getallen. Een rekenmachine kan meer cijfers laten zien. Terugkwadrateren controleert de gevonden waarde.',
  oefen(les, beurt) {
    if (les === 'kwadraat') return {getal:toeval(11,99) ** 2, plaatsen:0};
    if (les === 'nul') return {getal:(toeval(1,7)*100 + toeval(1,9)) ** 2, plaatsen:0};
    if (les === 'komma') return {getal:[2,3,5,6,7,8,10,11,12,13][beurt], plaatsen:2};
    const getal = toeval(11,99);
    return {getal:decimaal(BigInt(getal*getal), 2), plaatsen:2};
  }
};
