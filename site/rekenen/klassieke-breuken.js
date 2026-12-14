import {ggd, kgv, vergelijk, machtTekst} from './priemgetallen-kern.js';
import {geheel, toeval, werkstap} from './klassiek-rekenblad.js';

const tekens = {kgv:'en', op:'+', af:'−', keer:'×', deel:':', vergelijk:'?', drie:'→'};
const breuk = (n, d) => `${n}/${d}`;
const toon = (n, d) => d === 1 ? String(n) : breuk(n, d);
const euro = centen => `€ ${Math.floor(centen / 100)},${String(centen % 100).padStart(2, '0')}`;
const vaardigheden = {kgv:'rk.g.023', op:'rk.g.032', af:'rk.g.032', keer:'rk.g.034', deel:'rk.g.035', vergelijk:'rk.g.029', drie:'rk.v.004'};

export function breukenwerk(waarden) {
  const {soort} = waarden;
  if (!Object.hasOwn(tekens, soort)) throw new Error('Kies een opdracht.');
  const verhouding = soort === 'drie';
  const a = geheel(waarden.a, 99, verhouding ? 'Prijs in euro' : 'Eerste teller');
  const b = geheel(waarden.b, 99, verhouding ? 'Bekend aantal' : 'Eerste noemer', 1);
  const c = geheel(waarden.c, 99, verhouding ? 'Gevraagd aantal' : 'Tweede teller', soort === 'deel' || verhouding ? 1 : 0);
  const d = verhouding ? 1 : geheel(waarden.d, 99, 'Tweede noemer', 1);
  const links = breuk(a,b), rechts = breuk(c,d);
  const titel = verhouding ? `${b} stuks kosten € ${a}. Wat kosten ${c} stuks?` : `${links} ${tekens[soort]} ${rechts}`;
  const stappen = [];
  const voegToe = (vraag, antwoord, regel, hint, opties) => stappen.push(werkstap(vraag, antwoord, regel, hint, opties));
  let begin, slot, nu, uitkomst;
  function rondBreukAf(n, deler, eenheid = '') {
    if (n === 0) {
      uitkomst = [0, 1];
      slot = `Uitkomst: 0${eenheid}.`;
      return;
    }
    const factor = ggd(n, deler);
    const teller = n / factor, noemer = deler / factor;
    if (factor > 1) {
      voegToe('Door welk grootste gehele getal kun je teller en noemer delen?', factor,
        `ggd(${Math.abs(n)}, ${deler}) = ${factor}.`, 'Zoek de grootste gemeenschappelijke deler van teller en noemer.');
      voegToe('Wat is de vereenvoudigde teller?', teller, `${n} : ${factor} = ${teller}.`, `Deel de teller door ${factor}.`, {modus:n < 0 ? 'text' : 'numeric'});
      voegToe('Wat is de vereenvoudigde noemer?', noemer, `${deler} : ${factor} = ${noemer}.`, `Deel ook de noemer door ${factor}.`);
    }
    uitkomst = [teller, noemer];
    slot = `Uitkomst: ${toon(teller, noemer)}${eenheid}.`;
  }
  if (['kgv','op','af'].includes(soort)) {
    const gekozen = vergelijk(b,d);
    const doel = gekozen.kgv, f = doel/b, g = doel/d;
    const factoren = machtTekst(gekozen.kgvMachten);
    begin = 'Zoek het kleinste gemeenschappelijke veelvoud (kgv) van de noemers.';
    voegToe(`Wat is het kgv van ${b} en ${d}?`, doel, `kgv(${b}, ${d}) = ${factoren}${factoren === String(doel) ? '' : ` = ${doel}`}. Neem van elke priemfactor de hoogste macht die in een van beide noemers voorkomt.`,
      'Schrijf veelvouden van beide noemers. Zoek het eerste positieve getal dat in beide rijtjes staat.', {
        feedback:v => Number(v) > doel && Number(v) % doel === 0 ? 'Dat is een gemeenschappelijk veelvoud. Zoek het kleinste positieve veelvoud dat beide noemers delen.' : `Zoek een kleinste positief getal dat zowel door ${b} als door ${d} deelbaar is.`
      });
    for (const [t,n,k] of [[a,b,f],[c,d,g]]) {
      voegToe(`Met hoeveel vermenigvuldig je teller én noemer van ${breuk(t,n)}?`, k,
        `${n} × ${k} = ${doel}.`, `Deel de nieuwe noemer ${doel} door de oude noemer ${n}.`);
      voegToe(`Welke teller krijgt ${breuk(t,n)} nu?`, t*k, `${breuk(t,n)} = (${t} × ${k})/(${n} × ${k}) = ${breuk(t*k,doel)}.`, `Vermenigvuldig de oude teller ${t} ook met ${k}.`);
    }
    nu = `Zoek gezamenlijke veelvouden in twee rijtjes. Het eerste gezamenlijke getal is ${doel}. Denk daarna aan even grote stukjes: je telt of vergelijkt stukjes van 1/${doel}.`;
    if (soort === 'kgv') {
      uitkomst = [[a*f, doel], [c*g, doel]];
      slot = `Gelijknamige breuken: ${breuk(a*f,doel)} en ${breuk(c*g,doel)}.`;
    } else {
      const n = soort === 'op' ? a*f + c*g : a*f - c*g;
      voegToe(`Wat is de nieuwe teller in ${breuk(a*f,doel)} ${tekens[soort]} ${breuk(c*g,doel)}?`, n,
        `${a*f} ${tekens[soort]} ${c*g} = ${n}. De noemer blijft ${doel}: ${breuk(n,doel)}.`,
        `Reken alleen met de tellers. Elk stukje heeft grootte 1/${doel}.`, {modus:n < 0 ? 'text' : 'numeric'});
      rondBreukAf(n, doel);
    }
  } else if (soort === 'keer' || soort === 'deel') {
    const delen = soort === 'deel';
    begin = delen ? 'Laat de eerste breuk staan. Neem het omgekeerde van de deler.' : 'Vermenigvuldig de tellers. Vermenigvuldig de noemers.';
    if (delen) voegToe(`Wat is het omgekeerde van ${rechts}? Schrijf teller/noemer.`, breuk(d,c),
      `${links} : ${rechts} = ${links} × ${breuk(d,c)}.`, 'Verwissel boven en onder bij de tweede breuk. De eerste breuk blijft gelijk.', {modus:'text'});
    const tweedeTeller = delen ? d : c, tweedeNoemer = delen ? c : d;
    const n = a*tweedeTeller, deler = b*tweedeNoemer;
    voegToe('Wat is het product van de tellers?', n, `${a} × ${tweedeTeller} = ${n}.`, 'Vermenigvuldig de twee getallen boven de breukstrepen.');
    voegToe('Wat is het product van de noemers?', deler, `${b} × ${tweedeNoemer} = ${deler}. Dat geeft ${breuk(n,deler)}.`, 'Vermenigvuldig de twee getallen onder de strepen.');
    const factor = kgv(b,d);
    rondBreukAf(n, deler);
    nu = delen ? `Hoe vaak past ${rechts} in ${links}? Maak gelijke stukjes. Deel ${a*(factor/b)} stukjes door ${c*(factor/d)} stukjes per groep: ${toon(...uitkomst)}.`
      : `Neem ${rechts} deel van ${links}. Denk aan een rechthoek met ${b} gelijke stroken in de ene richting en ${d} in de andere. Van de ${deler} kleinere vakjes neem je er ${a} × ${c}. Dit beeld past als beide breuken hoogstens 1 zijn.`;
    if (!delen && (a > b || c > d)) nu = `Neem ${rechts} deel van ${links}. Deel ${links} eerst door ${d} en neem dat ${c} keer. Je krijgt ${toon(...uitkomst)}.`;
  } else if (soort === 'vergelijk') {
    const l = a*d, r = b*c;
    begin = `Maak beide noemers gelijk aan ${b} × ${d}. Dan mag je de tellers vergelijken.`;
    voegToe(`Wat is het kruisproduct ${a} × ${d}?`, l, `${a} × ${d} = ${l}.`, 'Vermenigvuldig de teller links met de noemer rechts.');
    voegToe(`Wat is het kruisproduct ${c} × ${b}?`, r, `${c} × ${b} = ${r}.`, 'Vermenigvuldig de teller rechts met de noemer links.');
    uitkomst = l < r ? '<' : l > r ? '>' : '=';
    voegToe(`Welk teken hoort tussen ${links} en ${rechts}? Typ <, > of =.`, uitkomst, `${l} ${uitkomst} ${r}, dus ${links} ${uitkomst} ${rechts}.`, `Vergelijk ${l} met ${r}. Het open uiteinde wijst naar het grootste getal.`, {modus:'text'});
    slot = 'De twee kruisproducten zijn tellers boven dezelfde positieve noemer.';
    const k = kgv(b,d);
    nu = `Je kunt ook direct naar de kleinste gelijke noemer ${k}. Vergelijk ${breuk(a*(k/b),k)} en ${breuk(c*(k/d),k)}.`;
  } else {
    begin = 'De prijs per stuk is vast. Schrijf twee gelijke prijzen per stuk: bekende prijs/bekend aantal = gevraagde prijs/gevraagd aantal.';
    voegToe('Met welk aantal vermenigvuldig je de bekende prijs bij kruislings rekenen?', c,
      `${a}/${b} = x/${c}, dus ${b} × x = ${a} × ${c}.`, 'Vermenigvuldig de bekende prijs met het nieuwe aantal aan de overkant.');
    voegToe(`Wat is ${a} × ${c}?`, a*c, `${b} × x = ${a*c}.`, 'Bereken het bekende kruisproduct.');
    voegToe('Door welk aantal deel je om x te vinden?', b, `x = (${a} × ${c}) : ${b} = ${a*c} : ${b}.`, `Deel door het bekende aantal ${b}.`);
    const centen = Math.round(100 * a * c / b), precies = (100 * a * c) % b === 0;
    const bedrag = euro(centen).slice(2);
    voegToe('Hoeveel euro kosten ze? Schrijf het bedrag in euro en centen, bijvoorbeeld 12,50.', bedrag,
      `${a*c} : ${b} = ${precies ? bedrag : `${bedrag} (afgerond op hele centen)`}. Dat is ${euro(centen)}.`,
      `Deel ${a*c} door ${b}. Schrijf twee cijfers achter de komma${precies ? '' : ' en rond af op hele centen'}.`, {modus:'decimal'});
    const factor = ggd(a*c, b);
    uitkomst = [a*c/factor, b/factor];
    slot = `Uitkomst: ${precies ? '' : 'ongeveer '}${euro(centen)}.`;
    const stukCenten = Math.round(100 * a / b), stukPrecies = (100 * a) % b === 0;
    nu = `Gebruik een verhoudingstabel. Ga eerst van ${b} stuks naar 1 stuk: dat kost ${stukPrecies ? euro(stukCenten) : `ongeveer ${euro(stukCenten)}; reken verder met ${a} : ${b} en rond pas aan het eind af`}. Ga daarna van 1 naar ${c} stuks: ${precies ? '' : 'ongeveer '}${euro(centen)}.`;
  }
  return {titel, begin, stappen, slot, nu, uitkomst, skill:vaardigheden[soort]};
}

const voorbeeld = (naam, soort, a,b,c,d) => ({naam, waarden:{soort,a,b,c,d}});
export const lab = {
  id:'klassieke-breuken', bouw:breukenwerk,
  velden:[{naam:'soort', label:'Opdracht', keuzes:[['kgv','Gelijknamig maken'], ['op','Optellen'], ['af','Aftrekken'], ['keer','Vermenigvuldigen'], ['deel','Delen'], ['vergelijk','Kruislings vergelijken'], ['drie','Regel van drieën']]},
    {naam:'a', label:'Eerste teller', labelBij:{drie:'Prijs in euro'}, lengte:2}, {naam:'b', label:'Eerste noemer', labelBij:{drie:'Bekend aantal stuks'}, lengte:2},
    {naam:'c', label:'Tweede teller', labelBij:{drie:'Gevraagd aantal stuks'}, lengte:2}, {naam:'d', label:'Tweede noemer', verbergBij:['drie'], lengte:2}],
  voorbeelden:[voorbeeld('Gelijknamig maken · 5/12 en 7/18','kgv',5,12,7,18), voorbeeld('Optellen · 3/8 + 1/6','op',3,8,1,6),
    voorbeeld('Aftrekken · 5/6 − 1/4','af',5,6,1,4), voorbeeld('Vermenigvuldigen · 2/3 × 3/8','keer',2,3,3,8),
    voorbeeld('Delen · 3/4 : 2/5','deel',3,4,2,5), voorbeeld('Kruislings vergelijken · 5/8 en 7/12','vergelijk',5,8,7,12),
    voorbeeld('Regel van drieën · 4 stuks voor € 6','drie',6,4,10,1)],
  lessen:[
    {id:'kgv', titel:'Gelijknamig maken via het kgv', doel:'Zoek de kleinste gelijke noemer.', voorbeeld:0, uitleg:'Breuken zijn gelijknamig als ze dezelfde noemer hebben. De stukjes zijn dan even groot. Als je teller en noemer met hetzelfde getal vermenigvuldigt, blijft de waarde van de breuk gelijk.', plan:['Zoek het kgv van de twee noemers.', 'Bereken per breuk de factor naar die noemer.', 'Vermenigvuldig teller én noemer met die factor.']},
    {id:'op', titel:'Breuken optellen en aftrekken', doel:'Reken met de tellers van even grote stukjes.', voorbeeld:1, uitleg:'Je kunt halven en derden nog niet als even grote stukken optellen. Maak de breuken eerst gelijknamig. De noemer vertelt hoe groot een stukje is.', plan:['Maak de breuken gelijknamig.', 'Tel de tellers op of trek ze af. Hou de noemer gelijk.', 'Vereenvoudig waar dat kan.']},
    {id:'keer', titel:'Breuken vermenigvuldigen', doel:'Neem een deel van een deel.', voorbeeld:3, uitleg:'Neem bijvoorbeeld één halve van drie kwarten. Verdeel ieder kwart in tweeën. Je houdt drie achtsten over.', plan:['Vermenigvuldig teller met teller.', 'Vermenigvuldig noemer met noemer.', 'Vereenvoudig de uitkomst.']},
    {id:'deel', titel:'Delen met het omgekeerde', doel:'Draai alleen de deler om.', voorbeeld:4, uitleg:'Delen door 2/5 vraagt hoeveel groepjes van twee vijfde passen. Vermenigvuldigen met 5 en daarna delen door 2 doet precies dat. Door nul delen kan niet.', plan:['Laat de eerste breuk staan.', 'Draai de tweede breuk om en verander het deelteken in een maalteken.', 'Bereken en vereenvoudig het product.']},
    {id:'vergelijk', titel:'Breuken kruislings vergelijken', doel:'Vergelijk breuken via twee kruisproducten.', voorbeeld:5, uitleg:'Als je beide breuken omzet naar de noemer b × d, worden de nieuwe tellers a × d en c × b. De grootste teller hoort bij de grootste breuk.', plan:['Vermenigvuldig de teller links met de noemer rechts.', 'Vermenigvuldig de teller rechts met de noemer links.', 'Vergelijk de twee producten.']},
    {id:'drie', titel:'De regel van drieën', doel:'Bereken een ontbrekende prijs bij een vaste stukprijs.', voorbeeld:6, uitleg:'Twee keer zoveel stuks kosten twee keer zoveel geld als de stukprijs vast is. De regel van drieën werkt bij zulke evenredige situaties. Een vast startbedrag vraagt een andere berekening.', plan:['Zet twee gelijke prijzen per stuk naast elkaar.', 'Vermenigvuldig de bekende prijs met het gevraagde aantal.', 'Deel door het bekende aantal.']}
  ],
  nu:'Een breukenstrook laat zien waarom gelijke noemers handig zijn. Bij verhoudingen is een verhoudingstabel met een tussenstap naar 1 vaak overzichtelijk. Welke aanpak kinderen leren verschilt per school.',
  oefen(les, beurt) {
    const [b,d] = [[6,8],[4,6],[9,12],[5,7],[6,9]][beurt % 5];
    let a = toeval(1,b-1), c = toeval(1,d-1);
    if (les === 'drie') {
      let prijs, aantal, gevraagd;
      do { prijs = toeval(3,27); aantal = toeval(2,9); gevraagd = toeval(10,20); } while ((100 * prijs * gevraagd) % aantal !== 0);
      return {soort:les, a:prijs, b:aantal, c:gevraagd};
    }
    const soort = les === 'op' && beurt % 2 ? 'af' : les;
    if (soort !== 'af') return {soort, a,b,c,d};
    while (a * d === c * b) { a = toeval(1,b-1); c = toeval(1,d-1); }
    return a * d > c * b ? {soort, a,b,c,d} : {soort, a:c, b:d, c:a, d:b};
  }
};
