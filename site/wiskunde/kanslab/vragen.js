'use strict';

const Kansvragen = (() => {
  const M = typeof module === 'undefined' ? Kansmodel : require('./model.js');
  const nl = new Intl.NumberFormat('nl-NL', {maximumFractionDigits: 2});
  const fmt = value => nl.format(value);
  const rondeLengte = 10;
  const grens = 8;
  const pct = v => Math.round(10000 * v) / 100;
  const getal = (text, answer, hint, uitleg, eenheid = '') =>
    ({text, answer, hint, uitleg, eenheid});
  const procent = (text, kans, hint, uitleg) =>
    getal(text + ' Geef je antwoord in procent. Rond zo nodig af op twee decimalen.', pct(kans), hint, uitleg, '%');
  const keuze = (text, options, answer, hint, uitleg) => ({text, options, answer, hint, uitleg});
  const item = (type, maak) => ({type, maak});
  const rfHint = 'Deel het aantal gunstige uitkomsten door het totale aantal proeven.';
  const paarHint = 'Schrijf de paren op. Tel (1, 2) en (2, 1) apart.';
  const routeHint = 'Tel hoeveel keer het balletje rechts gaat. Dat is het nummer van het vak.';
  const groter = ['Bij een kleine proef', 'Bij een grote proef', 'Bij beide even vaak'];
  const steekproef = (exp, s, seed) => M.simulate(exp, s, M.toevalMetZaad(seed));
  const metBeeld = (vraag, before, after) => ({...vraag, before, after});

  const bank = {
    coin: [
      item('Theoretische kans', ({p}) => procent(`De kans op kop is ${p}%. Hoe groot is de kans op munt?`,
        1 - p / 100, 'Samen zijn de twee kansen 100%.', `100% − ${p}% = ${100 - p}%.`)),
      item('Relatieve frequentie', ({count, total}) => procent(`Bij ${total} worpen viel ${count} keer kop. Wat is de relatieve frequentie van kop?`,
        count / total, rfHint, `${count} ÷ ${total} × 100% = ${fmt(pct(count / total))}%.`)),
      item('Tabel aflezen', ({count, total}) => {
        const data = {counts: [total - count, count], gedaan: total, trace: [], settings: {p: 50, n: total}};
        return metBeeld(keuze('Je ziet een voorbeeldmeting met een eerlijke munt. Welke conclusie past bij de tabel?',
          ['Kop kwam even vaak voor als munt.', 'Munt kwam vaker voor dan kop.', 'Kop kwam vaker voor dan munt.'],
          Number(count > total / 2) * 2 + Number(count < total / 2),
          'Vergelijk de aantallen in de twee rijen.', `Kop viel ${count} keer. Munt viel ${total - count} keer.`),
        {exp: 'coin', data, style: 'tabel'});
      }),
      item('Voorspellen', ({p, seed}) => metBeeld(keuze(
        `De kans op kop is ${p}%. Wat verwacht je bij 100 worpen?`,
        ['Kop en munt ongeveer even vaak', 'Vaker kop dan munt', 'Vaker munt dan kop'],
        p > 50 ? 1 : 2, 'Vergelijk de kans op kop met 50%.',
        `De verwachting voor kop is ${p} van de 100. Eén proef kan daarvan afwijken.`),
      null, {exp: 'coin', data: steekproef('coin', {p, n: 100}, seed)})),
      item('Steekproefgrootte', ({large}) => keuze(
        `Bij een eerlijke munt vergelijk je telkens 10 worpen met ${fmt(large)} worpen. Waar verwacht je vaker een relatieve frequentie in de buurt van 50%?`,
        groter, 1, 'Denk aan de invloed van één extra keer kop.', 'Eén worp telt relatief minder mee in een grote proef. Daardoor schommelt het percentage doorgaans minder.')),
      item('Denkfout herkennen', ({streak}) => keuze(`Een eerlijke munt geeft ${streak} keer kop op rij. Hoe verandert de kans op kop bij de volgende worp?`,
        ['De kans stijgt.', 'De kans blijft 50%.', 'De kans daalt.'], 1,
        'Onafhankelijk betekent dat eerdere worpen de volgende worp niet beïnvloeden.', 'De volgende worp heeft opnieuw twee even waarschijnlijke uitkomsten.')),
      item('Verwacht aantal', ({p, large}) => getal(
        `De kans op kop is ${p}%. Hoeveel keer kop verwacht je bij ${fmt(large)} worpen?`, large * p / 100,
        'Vermenigvuldig het totale aantal met de kans als kommagetal.', `${fmt(large)} × ${p}% = ${fmt(large * p / 100)}. Dit is een verwachting.`)),
      item('Kansen combineren', ({p, high}) => high
        ? procent(`De kans op kop is ${p}%. Wat is de kans op precies één keer kop bij twee worpen?`, 2 * (p / 100) * (1 - p / 100),
          'De volgordes zijn kop–munt en munt–kop.', `Tel de twee kansen op. Elke volgorde heeft kans ${p}% × ${100 - p}%.`)
        : getal('Je werpt twee keer. Hoeveel verschillende volgordes zijn er als je kop en munt opschrijft?',
          4, 'Teken twee takken na elke mogelijke eerste worp.', 'De mogelijkheden zijn KK, KM, MK en MM.')),
      item('Schommeling verklaren', ({count, total}) => keuze(
        `In een proef viel ${count} keer kop in ${total} worpen met een eerlijke munt. Wat kun je hieruit afleiden?`,
        ['De kans op kop verandert na deze proef.', 'De munt is zeker oneerlijk.', 'De gemeten frequentie kan door toeval afwijken.'],
        2, 'Vergelijk wat het model voorspelt met wat je in één proef meet.', 'Ook bij een eerlijke munt kan een steekproef afwijken van 50%.')),
      item('Grafiek interpreteren', ({seed}) => {
        const data = steekproef('coin', {p: 50, n: 100}, seed);
        const kop = data.counts[1];
        return metBeeld(keuze('Vergelijk de lijnen na 100 worpen. Hoe ligt de meting ten opzichte van de theoretische kans?',
          ['Onder de theoretische kans', 'Precies op de theoretische kans', 'Boven de theoretische kans'],
          Math.sign(kop - 50) + 1, 'Vergelijk het laatste blauwe punt met de stippellijn.',
          `Het blauwe eindpunt is ${kop}% en de stippellijn staat op 50%.`), {exp: 'coin', data});
      })
    ],
    dice: [
      item('Theoretische kans', ({eye}) => procent(`Je rolt één eerlijke dobbelsteen. Wat is de kans op precies ${eye} ogen?`,
        1 / 6, 'Hoeveel van de zes zijden voldoen?', 'Eén zijde voldoet. De kans is 1/6.')),
      item('Combinaties tellen', ({sum}) => getal(`Op hoeveel manieren kun je met twee eerlijke dobbelstenen som ${sum} gooien? De volgorde telt mee.`,
        M.ogenverdeling(2)[sum - 2], paarHint, `Er zijn ${M.ogenverdeling(2)[sum - 2]} geordende paren die samen ${sum} geven.`)),
      item('Relatieve frequentie', ({count, total, sum}) => procent(`Bij ${total} worpen met twee dobbelstenen kwam som ${sum} precies ${count} keer voor. Wat is de relatieve frequentie?`,
        count / total, rfHint, `${count} ÷ ${total} × 100% = ${fmt(pct(count / total))}%.`)),
      item('Voorspellen', ({seed, eye}) => metBeeld(keuze(
        `Je gooit 100 keer met twee eerlijke dobbelstenen. Welke som verwacht je vaker, 7 of ${eye + 7}?`,
        ['Som 7', 'Beide even vaak', `Som ${eye + 7}`], 0, paarHint,
        `Voor 7 zijn er 6 combinaties. Voor ${eye + 7} zijn er ${M.ogenverdeling(2)[eye + 5]} combinaties.`),
      null, {exp: 'dice', data: steekproef('dice', {k: 2, n: 100}, seed)})),
      item('Histogram aflezen', ({total, seed, sum}) => {
        const data = steekproef('dice', {k: 2, n: total}, seed);
        const expected = data.counts[sum - 2] / total;
        return metBeeld(procent(`Lees het histogram. Wat is de relatieve frequentie van som ${sum}?`, expected,
          'Volg de bovenzijde van de staaf naar de verticale as. Gebruik de tabel voor de exacte waarde.',
          `De meting geeft ${data.counts[sum - 2]} op ${total}, dus ${fmt(pct(expected))}%.`),
        {exp: 'dice', data, style: 'meting'});
      }),
      item('Denkfout herkennen', () => keuze('Iemand zegt: “Met twee eerlijke dobbelstenen heeft iedere som dezelfde kans.” Wat klopt?',
        ['De uitspraak klopt, want de dobbelstenen zijn eerlijk.', 'De uitspraak klopt voor alle sommen boven 2.', 'Sommen kunnen verschillende aantallen combinaties hebben.'],
        2, 'Tel de mogelijkheden voor 2 en voor 7.', 'Som 2 heeft één combinatie en som 7 heeft er zes. Daarom verschillen de kansen.')),
      item('Kans uit combinaties', ({sum, high}) => {
        const k = high ? 3 : 2;
        const target = high ? sum + 2 : sum;
        const count = M.ogenverdeling(k)[target - k];
        return procent(`Wat is de kans op som ${target} met ${k} eerlijke dobbelstenen?`, count / 6 ** k,
          `Tel de geordende combinaties die samen ${target} geven. Deel door 6^${k}.`,
          `Van de ${6 ** k} even waarschijnlijke combinaties geven er ${count} som ${target}.`);
      }),
      item('Steekproefgrootte', ({large}) => keuze(
        `Je vergelijkt histogrammen van 10 en ${fmt(large)} worpen met twee dobbelstenen. Welke metingen veranderen relatief doorgaans het meest tussen nieuwe proeven?`,
        groter, 0, 'Denk aan het aandeel van één worp in het totaal.', 'Eén worp is 10% van 10 worpen. In een grote proef weegt die ene worp veel minder.')),
      item('Som verklaren', ({eye}) => getal(`De som van drie dobbelstenen is ${eye + 8}. De eerste twee geven ${eye} en 3 ogen. Hoeveel ogen geeft de derde?`,
        5, 'Trek de eerste twee aantallen van de som af.', `${eye + 8} − ${eye} − 3 = 5.`)),
      item('Opgetelde kansen', ({high, eye}) => {
        const max = high ? eye + 2 : eye;
        const gunstig = high ? M.ogenverdeling(2).slice(0, max - 1).reduce((a, b) => a + b, 0) : max;
        const totaal = high ? 36 : 6;
        return procent(`Je gooit met ${high ? 'twee dobbelstenen. De som' : 'één dobbelsteen. Het aantal ogen'} is hoogstens ${max}. Wat is de kans daarop?`,
          gunstig / totaal, 'Hoogstens betekent: gelijk aan of lager dan.', `${gunstig} van de ${totaal} even waarschijnlijke uitkomsten voldoen.`);
      })
    ],
    galton: [
      item('Een route lezen', ({route}) => getal(`Een balletje volgt de route ${route.map(v => v ? 'R' : 'L').join(' – ')}. In welk vak komt het? Vak 0 ligt helemaal links.`,
        M.som(route), routeHint, `Het balletje gaat ${M.som(route)} keer naar rechts en eindigt dus in vak ${M.som(route)}.`)),
      item('Theoretische kans', ({p}) => procent(`De kans op rechts is op elke rij ${p}%. Wat is de kans op links op één rij?`,
        1 - p / 100, 'Samen zijn links en rechts 100%.', `100% − ${p}% = ${100 - p}%.`)),
      item('Relatieve frequentie', ({count, total, rows}) => procent(`Van ${total} balletjes vallen er ${count} in vak ${Math.floor(rows / 2)}. Wat is de relatieve frequentie van dat vak?`,
        count / total, rfHint, `${count} ÷ ${total} × 100% = ${fmt(pct(count / total))}%.`)),
      item('Voorspellen', ({rows, p, seed}) => metBeeld(keuze(
        `Het bord heeft ${rows} rijen. De kans op rechts is ${p}%. Aan welke helft van het bord verwacht je meer balletjes?`,
        ['Links van het midden', 'Links en rechts evenveel', 'Rechts van het midden'],
        p > 50 ? 2 : 0, 'Vergelijk de kans op rechts met de kans op links.',
        `Een balletje gaat per rij vaker ${p > 50 ? 'rechts' : 'links'}. Daardoor verwacht je meer balletjes aan die kant.`),
      null, {exp: 'galton', data: steekproef('galton', {rows, p, n: 100}, seed)})),
      item('Histogram aflezen', ({total, rows, seed}) => {
        const data = steekproef('galton', {rows, p: 50, n: total}, seed);
        const vak = Math.floor(rows / 2);
        return metBeeld(procent(`Lees de meting af. Welk percentage balletjes viel in vak ${vak}?`, data.counts[vak] / total,
          'Lees de horizontale as voor het vak. Gebruik de tabel voor een precieze waarde.',
          `In vak ${vak} zitten ${data.counts[vak]} van de ${total} balletjes.`),
        {exp: 'galton', data, style: 'meting'});
      }),
      item('Steekproefgrootte', ({large}) => keuze(
        `Op hetzelfde bord vergelijk je 10 met ${fmt(large)} balletjes. Wanneer schommelen relatieve frequenties in de vakken doorgaans minder tussen proeven?`,
        groter, 1, 'Wat doet één extra balletje met het percentage van een vak?', 'Eén balletje heeft minder invloed bij een groter totaal.')),
      item('Uiterste vakken', ({rows, high}) => high
        ? procent(`Het bord heeft ${rows} rijen met 50% kans op rechts. Wat is de kans dat een balletje helemaal rechts eindigt?`,
          .5 ** rows, 'Het balletje moet bij iedere rij rechts. Vermenigvuldig de kansen.', `De enige route is ${rows} keer rechts. De kans is 0,5^${rows}.`)
        : getal(`Een balletje op een bord met ${rows} rijen gaat nooit links. In welk vak komt het?`,
          rows, routeHint, `Alle ${rows} stappen gaan naar rechts. Het eindvak heeft nummer ${rows}.`)),
      item('Routes tellen', ({rows, high}) => {
        const right = high ? 2 : 1;
        return getal(`Hoeveel routes eindigen in vak ${right} op een bord met ${rows} rijen?`,
          M.combinaties(rows, right), `Kies op welke ${right === 1 ? 'rij' : 'twee rijen'} het balletje rechts gaat.`,
          `Er zijn ${M.combinaties(rows, right)} manieren om ${right} uit ${rows} rijen te kiezen.`);
      }),
      item('Denkfout herkennen', ({rows}) => keuze(
        `Op een bord met ${rows} rijen is de kans op rechts steeds 50%. Zijn alle eindvakken even waarschijnlijk?`,
        ['Ja, want links en rechts zijn even waarschijnlijk.', 'Nee, want er leiden meer routes naar de middelste vakken.', 'Nee, de buitenste vakken zijn het waarschijnlijkst.'],
        1, 'Hoeveel routes gaan uitsluitend links? Hoeveel routes brengen je richting het midden?',
        'Elk buitenvak heeft één route. Er leiden meerdere even waarschijnlijke routes naar een vak rond het midden.')),
      item('Binomiale verdeling', ({rows, high}) => high
        ? procent(`Wat is bij ${rows} rijen en 50% kans op rechts de kans op precies twee stappen naar rechts?`,
          M.combinaties(rows, 2) * .5 ** rows,
          'Tel de routes met twee stappen naar rechts en vermenigvuldig met de kans op één route.',
          `Er zijn ${M.combinaties(rows, 2)} routes met elk kans 0,5^${rows}.`)
        : keuze(`Je verandert de kans op rechts van 50% naar 75% bij ${rows} rijen. Hoe verschuift de verdeling?`,
          ['Meer naar links', 'Meer naar rechts', 'De verdeling blijft gelijk.'], 1,
          'Waar kom je terecht als je vaker rechts gaat?', 'Bij meer stappen naar rechts eindigen meer balletjes in vakken met een hoger nummer.'))
    ],
    tellen: [
      item('Rooster', ({seed, high}) => {
        const r = M.toevalMetZaad(seed), d = high ? 1 + Math.floor(r() * 4) : 0;
        const n = d ? 2 * (6 - d) : 6;
        return getal(d ? `Je gooit met twee dobbelstenen. Op hoeveel manieren is het verschil tussen de ogen precies ${d}?` : 'Je gooit met twee dobbelstenen. Op hoeveel manieren gooi je dubbel?',
          n, 'Maak een rooster van 6 bij 6 en kleur de vakjes die voldoen.', `In het rooster voldoen ${n} van de 36 vakjes.`);
      }),
      item('Vermenigvuldigingsregel', ({seed}) => {
        const r = M.toevalMetZaad(seed), a = 2 + Math.floor(r() * 3), b = 2 + Math.floor(r() * 3), c = 2 + Math.floor(r() * 2);
        return getal(`Een menu bestaat uit een voorgerecht, een hoofdgerecht en een nagerecht. Je kiest uit ${a} voorgerechten, ${b} hoofdgerechten en ${c} nagerechten. Hoeveel verschillende menu’s zijn er?`,
          a * b * c, 'Bij elke keuze horen alle volgende keuzes. Teken een boomdiagram of vermenigvuldig.', `${a} × ${b} × ${c} = ${a * b * c}.`);
      }),
      item('Met herhaling', ({high}) => {
        const k = high ? 4 : 3;
        return getal(`Een code bestaat uit ${k} cijfers (0 tot en met 9). Een cijfer mag vaker voorkomen. Hoeveel codes zijn er?`,
          10 ** k, 'Op elke plek zijn er 10 mogelijkheden.', `${Array(k).fill(10).join(' × ')} = ${fmt(10 ** k)}.`);
      }),
      item('Zonder herhaling', ({seed, high}) => {
        const r = M.toevalMetZaad(seed), n = 5 + Math.floor(r() * 6), k = high ? 3 : 2;
        let tot = 1; for (let i = 0; i < k; i++) tot *= n - i;
        return getal(`Bij een wedstrijd doen ${n} leerlingen mee. Er zijn prijzen voor plaats 1${k === 3 ? ', 2 en 3' : ' en 2'}. Op hoeveel manieren kunnen de prijzen verdeeld worden?`,
          tot, 'Wie eerste is, kan niet ook tweede worden. Het aantal keuzes wordt elke plaats één kleiner.', `${Array.from({length: k}, (_, i) => n - i).join(' × ')} = ${tot}.`);
      }),
      item('Met of zonder herhaling', ({seed}) => {
        const r = M.toevalMetZaad(seed), met = r() < .5;
        return keuze(met ? 'Je maakt een pincode van 4 cijfers. Een cijfer mag vaker voorkomen. Welke berekening hoort erbij?' : 'Je maakt een pincode van 4 cijfers die allemaal verschillend zijn. Welke berekening hoort erbij?',
          ['10 × 10 × 10 × 10', '10 × 9 × 8 × 7', '10 + 10 + 10 + 10'], met ? 0 : 1,
          'Mag een cijfer dat je al gekozen hebt, nog een keer?', met ? 'Met herhaling: op elke plek 10 keuzes.' : 'Zonder herhaling: elke plek één keuze minder.');
      }),
      item('Somregel', ({seed}) => {
        const r = M.toevalMetZaad(seed), w = Array.from({length: 4}, () => 1 + Math.floor(r() * 4));
        return getal(`Van A naar D ga je via B of via C. Van A naar B zijn ${w[0]} wegen, van B naar D ${w[1]}, van A naar C ${w[2]} en van C naar D ${w[3]}. Hoeveel routes zijn er van A naar D?`,
          w[0] * w[1] + w[2] * w[3], 'Per route vermenigvuldig je. Via B óf via C: tel de twee op.', `${w[0]} × ${w[1]} + ${w[2]} × ${w[3]} = ${w[0] * w[1] + w[2] * w[3]}.`);
      }),
      item('Kans met een rooster', ({sum, high}) => {
        const n = M.ogenverdeling(2)[sum - 2];
        return high ? procent(`Je gooit met twee dobbelstenen. Wat is de kans dat de som minstens ${sum} is?`,
            M.ogenverdeling(2).slice(sum - 2).reduce((a, b) => a + b, 0) / 36, 'Tel in het rooster alle vakjes met een som van ' + sum + ' of meer. Deel door 36.',
            `${M.ogenverdeling(2).slice(sum - 2).reduce((a, b) => a + b, 0)} van de 36 vakjes voldoen.`)
          : procent(`Je gooit met twee dobbelstenen. Wat is de kans op som ${sum}?`, n / 36, 'Kans = aantal gunstige uitkomsten : aantal mogelijke uitkomsten. Er zijn 36 uitkomsten.', `${n} van de 36 vakjes geven som ${sum}.`);
      }),
      item('Kans met telregels', ({high}) => high
        ? procent('Iemand kiest willekeurig een code van 3 cijfers (0–9). Wat is de kans dat alle cijfers verschillend zijn?', .72,
          'Tel eerst alle codes (10 × 10 × 10). Tel dan de codes met verschillende cijfers (10 × 9 × 8).', '720 van de 1000 codes. 720 ÷ 1000 = 72%.')
        : procent('Iemand kiest willekeurig een code van 2 cijfers (0–9). Wat is de kans dat beide cijfers gelijk zijn?', .1,
          'Er zijn 10 × 10 = 100 codes. Hoeveel daarvan hebben twee gelijke cijfers?', '00, 11, …, 99: 10 van de 100 codes. Dat is 10%.')),
      item('Kans bij een vaas', ({seed}) => {
        const r = M.toevalMetZaad(seed), rood = 2 + Math.floor(r() * 5), blauw = 2 + Math.floor(r() * 5), groen = 1 + Math.floor(r() * 3), tot = rood + blauw + groen;
        return procent(`In een vaas zitten ${rood} rode, ${blauw} blauwe en ${groen} groene knikkers. Je pakt zonder te kijken één knikker. Wat is de kans op een blauwe?`,
          blauw / tot, 'Deel het aantal blauwe door het totale aantal knikkers.', `${blauw} ÷ ${tot} × 100% = ${fmt(pct(blauw / tot))}%.`);
      }),
      item('Optellen of vermenigvuldigen?', ({seed}) => {
        const r = M.toevalMetZaad(seed), en = r() < .5;
        return keuze(en ? 'Je kiest eerst een shirt (4 soorten) en daarna een broek (3 soorten). Hoe tel je het aantal outfits?' : 'Je reist via de ene route (6 mogelijkheden) óf via de andere route (5 mogelijkheden). Hoe tel je het aantal mogelijkheden?',
          ['Optellen', 'Vermenigvuldigen', 'Aftrekken'], en ? 1 : 0,
          'Eerst … en dan …: vermenigvuldigen. Het een óf het ander: optellen.', en ? '4 × 3 = 12 outfits.' : '6 + 5 = 11 mogelijkheden.');
      })
    ],
    schema: [
      item('Verwacht aantal', ({seed}) => {
        const r = M.toevalMetZaad(seed), p = [10, 15, 20, 25, 40][Math.floor(r() * 5)], n = [40, 60, 80, 200, 300][Math.floor(r() * 5)];
        return getal(`De kans dat een bus te laat is, is ${p}%. Op hoeveel van de ${n} ritten verwacht je dat de bus te laat is?`,
          p * n / 100, 'Verwacht aantal = kans × aantal keer.', `${p}% van ${n} = ${fmt(p / 100)} × ${n} = ${fmt(p * n / 100)}.`);
      }),
      item('Verwacht aantal met een dobbelsteen', ({seed}) => {
        const r = M.toevalMetZaad(seed), n = 6 * (5 + Math.floor(r() * 30)), ogen = 1 + Math.floor(r() * 6);
        return getal(`Je gooit ${n} keer met een eerlijke dobbelsteen. Hoe vaak verwacht je ${ogen} ogen?`,
          n / 6, 'Elke kant heeft kans 1/6.', `1/6 × ${n} = ${n / 6}.`);
      }),
      item('Halve competitie', ({seed}) => {
        const r = M.toevalMetZaad(seed), n = 4 + Math.floor(r() * 9);
        return getal(`In een halve competitie speelt elk team één keer tegen elk ander team. Er doen ${n} teams mee. Hoeveel wedstrijden zijn er?`,
          n * (n - 1) / 2, 'Elk team speelt tegen alle andere teams. Deel door 2, want A–B en B–A is dezelfde wedstrijd.', `${n} × ${n - 1} : 2 = ${n * (n - 1) / 2}.`);
      }),
      item('Hele competitie', ({seed}) => {
        const r = M.toevalMetZaad(seed), n = 4 + Math.floor(r() * 9);
        return getal(`In een hele competitie speelt elk team twee keer tegen elk ander team: een thuis- en een uitwedstrijd. Er doen ${n} teams mee. Hoeveel wedstrijden zijn er?`,
          n * (n - 1), 'Elk team speelt een thuiswedstrijd tegen alle andere teams.', `${n} × ${n - 1} = ${n * (n - 1)}.`);
      }),
      item('Afvalsysteem', ({seed, high}) => {
        const r = M.toevalMetZaad(seed), k = 3 + Math.floor(r() * 4), n = 2 ** k;
        return high ? getal(`Bij een afvaltoernooi met ${n} spelers valt de verliezer van elke wedstrijd af. Hoeveel rondes zijn er nodig?`,
            k, 'Na elke ronde is de helft van de spelers over.', `${n} → ${Array.from({length: k}, (_, i) => n / 2 ** (i + 1)).join(' → ')}: ${k} rondes.`)
          : getal(`Bij een afvaltoernooi met ${n} spelers valt de verliezer van elke wedstrijd af. Hoeveel wedstrijden worden er gespeeld?`,
            n - 1, 'In elke wedstrijd valt één speler af. Aan het eind is er één winnaar over.', `Er moeten ${n - 1} spelers afvallen, dus ${n - 1} wedstrijden.`);
      }),
      item('Afstandentabel', ({seed}) => {
        const r = M.toevalMetZaad(seed), w = () => 3 + Math.floor(r() * 12);
        const ab = w(), bd = w(), ac = w(), cd = w(), ad = Math.min(ab + bd, ac + cd) + [-2, 1, 3][Math.floor(r() * 3)];
        const best = Math.min(ad, ab + bd, ac + cd);
        return getal(`Een afstandentabel geeft de afstand van een rechtstreekse weg: A–B ${ab} km, B–D ${bd} km, A–C ${ac} km, C–D ${cd} km en A–D ${ad} km. Wat is de kortste afstand van A naar D?`,
          best, 'Vergelijk drie routes: rechtstreeks, via B en via C.', `Rechtstreeks ${ad}, via B ${ab} + ${bd} = ${ab + bd}, via C ${ac} + ${cd} = ${ac + cd}. De kortste is ${best} km.`, 'km');
      }),
      item('Kortste route in een graaf', ({seed}) => {
        const r = M.toevalMetZaad(seed), w = () => 2 + Math.floor(r() * 8);
        const ab = w(), ac = w(), bc = w(), bd = w(), cd = w();
        const routes = [ab + bd, ac + cd, ab + bc + cd, ac + bc + bd], best = Math.min(...routes);
        return getal(`In een graaf zijn de punten de plaatsen en de lijnen de wegen. Wegen: A–B ${ab} km, A–C ${ac} km, B–C ${bc} km, B–D ${bd} km en C–D ${cd} km. Wat is de kortste route van A naar D?`,
          best, 'Probeer A-B-D, A-C-D, A-B-C-D en A-C-B-D.', `A-B-D ${routes[0]}, A-C-D ${routes[1]}, A-B-C-D ${routes[2]}, A-C-B-D ${routes[3]} km. De kortste is ${best} km.`, 'km');
      }),
      item('Eenrichtingsverkeer', ({seed}) => {
        const r = M.toevalMetZaad(seed), w = () => 1 + Math.floor(r() * 3);
        const ab = w(), ac = w(), bc = w(), bd = w(), cd = w(), tot = ab * bd + ab * bc * cd + ac * cd;
        return getal(`In een graaf met pijlen mag je alleen in de richting van de pijl rijden. Van A naar B gaan ${ab} wegen, van A naar C ${ac}, van B naar C ${bc}, van B naar D ${bd} en van C naar D ${cd}. Er gaan geen wegen terug. Hoeveel routes zijn er van A naar D?`,
          tot, 'Routes: A-B-D, A-B-C-D en A-C-D. Vermenigvuldig per route en tel op.', `${ab} × ${bd} + ${ab} × ${bc} × ${cd} + ${ac} × ${cd} = ${tot}.`);
      }),
      item('Stamboom', ({seed}) => {
        const r = M.toevalMetZaad(seed), a = 2 + Math.floor(r() * 3), b = 2 + Math.floor(r() * 3);
        return getal(`In een stamboom heeft oma ${a} kinderen. Elk kind heeft zelf ${b} kinderen. Hoeveel kleinkinderen heeft oma?`,
          a * b, 'Elk kind van oma heeft dezelfde hoeveelheid kinderen.', `${a} × ${b} = ${a * b} kleinkinderen.`);
      }),
      item('Stroomdiagram', ({seed}) => {
        const r = M.toevalMetZaad(seed), x = 1 + Math.floor(r() * 5), f = 2 + Math.floor(r() * 2), g = 50 + 10 * Math.floor(r() * 6);
        let y = x, n = 0; while (y <= g) { y = y * f + 1; n++; }
        return getal(`Een stroomdiagram: begin met ${x}. Vermenigvuldig met ${f} en tel er 1 bij op. Is de uitkomst groter dan ${g}? Ja: stop. Nee: doe de stap opnieuw. Met welk getal stop je?`,
          y, 'Schrijf elke tussenuitkomst op en controleer telkens de vraag.', `Na ${n} stappen kom je op ${y}. Dat is groter dan ${g}.`);
      })
    ]
  };

  function maakRonde(exp, niveau, seed) {
    const random = M.toevalMetZaad(seed);
    const kies = values => values[Math.floor(random() * values.length)];
    const high = niveau === 'havo';
    return bank[exp].map(({type, maak}, index) => {
      const total = kies(high ? [80, 160, 200, 250] : [20, 50, 100]);
      const rows = kies(high ? [7, 8, 9, 10] : [5, 6, 7]);
      const p = kies(high ? [15, 35, 65, 85] : [20, 40, 60, 80]);
      const count = kies([.2, .3, .4, .6, .7, .8]) * total;
      const parameters = {
        high, total, rows, p, count: Math.round(count), large: kies([1000, 10000]),
        eye: kies([1, 2, 3, 4, 5]), sum: kies([4, 5, 6, 7, 8, 9]), streak: kies([3, 4, 5, 6]),
        route: Array.from({length: rows}, () => Number(random() < .5)),
        seed: Math.floor(random() * 2 ** 32)
      };
      const vraag = maak(parameters);
      if (vraag.options) {
        const offset = kies([0, 1, 2]);
        const options = vraag.options;
        vraag.options = options.map((_, i) => options[(i + offset) % options.length]);
        vraag.answer = (vraag.answer + options.length - offset) % options.length;
      }
      return {...vraag, type, id: exp + '-' + (index + 1), parameters};
    });
  }

  function controleer(vraag, input) {
    const raw = String(input ?? '').trim();
    if (!raw) return {status: 'leeg', uitleg: vraag.options ? 'Kies eerst een antwoord.' : 'Vul eerst een getal in.'};
    let correct;
    if (vraag.options) {
      correct = raw === String(vraag.answer);
    } else {
      let text = raw.replace(/\s/g, '');
      if (vraag.eenheid === '%') text = text.replace(/%$/, '');
      else if (/^[+-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(text)) text = text.replaceAll('.', '');
      text = text.replace(',', '.');
      if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(text)) {
        return {status: 'leeg', uitleg: 'Gebruik een getal. Je mag een komma of punt gebruiken.'};
      }
      correct = Math.abs(Number(text) - vraag.answer) < 1e-9;
    }
    return {status: correct ? 'goed' : 'fout', uitleg: vraag.uitleg};
  }

  function pasHulpAan(hulp, reeks, foutloos) {
    if (!foutloos) return {hulp: Math.max(0, hulp - 1), reeks: 0};
    if (hulp < 2 && reeks + 1 >= [2, 3][hulp]) return {hulp: hulp + 1, reeks: 0};
    return {hulp, reeks: reeks + 1};
  }

  return {maakRonde, controleer, pasHulpAan, rondeLengte, grens};
})();

if (typeof module !== 'undefined') module.exports = Kansvragen;
