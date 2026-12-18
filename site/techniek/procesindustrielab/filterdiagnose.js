import { simulate } from './model.js';

export const proefstand = {
  params: { type: 'Filterpers', pressure: 95, time: 1, solids: 21 },
  fault: 'verstopping'
};

const druk = 'Drukverschil';
const debiet = 'Actueel filtraatdebiet';
const koek = 'Filterkoek';
const format = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 });
const toon = meting => format.format(meting.value) + ' ' + meting.unit;

export function filtermeting(label, hersteld = false) {
  const { params, fault } = proefstand;
  const lees = storing => simulate('filtratie', params, storing).readings.find(r => r.label === label);
  const referentie = lees('');
  return { referentie, waarde: hersteld ? referentie : lees(fault) };
}

const stappen = [
  { titel: 'Herken het symptoom', vraag: 'Na één minuut bereikt te weinig vloeistof het opvangvat. Welk symptoom zie je?',
    opties: ['Te weinig filtraat', 'Een hogere pompdruk', 'Een volle bak met vaste stof'],
    tip: 'Kijk naar de vloeistof die de filterpers verlaat.' },
  { titel: 'Formuleer een hypothese', vraag: 'Noteer een mogelijke oorzaak en wat je dan verwacht te meten.' },
  { titel: 'Kies een meting', vraag: 'Er zijn twee vermoedens: een te lage voedingsdruk of weerstand in het filter. Welke eerste meting maakt onderscheid?',
    opties: [druk, koek, debiet],
    tips: { [koek]: 'De hoeveelheid koek hangt ook af van hoeveel suspensie het filter heeft verwerkt.', [debiet]: 'Bij beide vermoedens kan het debiet lager zijn. Meet iets dat bij een te lage voedingsdruk zelf verandert.' } },
  { titel: 'Interpreteer de meting', vraag: 'Wat zegt de gemeten druk over het lage debiet?',
    opties: ['Het drukverschil is normaal', 'Het drukverschil is te klein', 'Het drukverschil is te groot'],
    tip: 'Vergelijk de meting met de referentie in het logboek.' },
  { titel: 'Wijs de oorzaak aan', vraag: 'Het filter verwerkt steeds dezelfde suspensie. Het filterdoek is al eerder gebruikt. Wat past bij deze metingen?',
    opties: ['Verstopt filtermedium', 'Te lage voedingsdruk', 'Normale koekgroei in een schone pers'],
    tips: { 'Te lage voedingsdruk': 'Het drukverschil is normaal.', 'Normale koekgroei in een schone pers': 'De referentie geldt voor dezelfde filtertijd en bevat ook normale koekgroei.' } },
  { titel: 'Herstel de filterpers', vraag: 'De filterpers staat stil en is in dit model drukloos gemaakt. Welke actie pakt de oorzaak aan?',
    opties: ['Plaats schoon filterdoek', 'Verhoog de voedingsdruk', 'Laat de filterpers langer draaien'],
    tip: 'Herstel de doorlaat van het medium. Een grotere druk of langere looptijd verandert de oorzaak niet.' },
  { titel: 'Controleer het resultaat', vraag: 'De filterpers draait opnieuw onder dezelfde omstandigheden. Welke meting laat zien dat het symptoom weg is?',
    opties: [debiet, druk, koek],
    tip: 'Herhaal de meting van de vloeistofstroom die voor het herstel afweek.' }
];

export function toonFilterdiagnose(root, stand, terug, herteken) {
  const volgorde = [[1, 0, 2], [], [2, 1, 0], [1, 0, 2], [1, 2, 0], [0, 2, 1], [1, 0, 2]];
  const $ = sel => root.querySelector(sel);
  function logboek() {
    return stand.log.map(({ label, uitlezing }) => `<li>${label}: ${toon(uitlezing.waarde)}. Referentie: ${toon(uitlezing.referentie)}.</li>`).join('');
  }
  function meet(label, hersteld = false) {
    stand.log.push({ label, uitlezing: filtermeting(label, hersteld) });
  }
  function tekenStap() {
    const stap = stappen[stand.index];
    const antwoorden = stap?.opties?.map((_, i) => volgorde[stand.index][i]).map(i =>
      `<label class="answer-option"><input type="radio" name="keuze" value="${i}"><span>${stap.opties[i]}</span></label>`).join('');
    root.innerHTML = `<article class="card">
      <h2 tabindex="-1">${stap ? `Filterpers · stap ${stand.index + 1} van ${stappen.length}` : 'Herstel gecontroleerd'}</h2>
      <p>Vergelijk bij dezelfde filtertijd, dezelfde suspensie en dezelfde filterpers.</p>
      ${stand.log.length ? `<h3>Meetlogboek</h3><ol>${logboek()}</ol>` : ''}
      ${stap ? `<form>
        <h3>${stap.titel}</h3>
        ${antwoorden ? `<fieldset><legend>${stap.vraag}</legend><div class="answers">${antwoorden}</div></fieldset>`
          : `<label for="filter-hypothese">${stap.vraag}</label><textarea id="filter-hypothese" name="hypothese" rows="3" required></textarea>`}
        <button type="submit" class="btn">${stand.index === 2 || stand.index === 6 ? 'Meet' : stand.index === 1 ? 'Noteer hypothese' : 'Controleer'}</button>
        <p class="fb" role="status"></p></form>`
        : '<p>Het filtraatdebiet komt na herstel weer overeen met de normale waarde. Het drukverschil en de filtertijd zijn gelijk gebleven.</p>'}
      <button type="button" class="btn sec" id="diagnose-terug">Terug naar het leerpad</button>
    </article>`;
    if (stand.hypothese) {
      const tekst = document.createElement('p');
      tekst.textContent = 'Je hypothese: ' + stand.hypothese;
      $('h2').after(tekst);
    }
    $('#diagnose-terug').onclick = terug;
    if (!stap) return;
    $('form').onsubmit = event => {
      event.preventDefault();
      const invoer = new FormData(event.currentTarget);
      const keuze = invoer.get('keuze');
      const feedback = $('.fb');
      if (!antwoorden) {
        const hypothese = invoer.get('hypothese').trim();
        if (!hypothese) {
          feedback.textContent = 'Schrijf je hypothese op.';
          return;
        }
        stand.hypothese = hypothese;
      } else if (keuze !== '0') {
        feedback.className = 'fb bad';
        const afwijking = keuze === null ? '' : stap.opties[Number(keuze)];
        const resultaat = afwijking && [2, 6].includes(stand.index) ? ` Je meet ${toon(filtermeting(afwijking, stand.index === 6).waarde)}.` : '';
        feedback.textContent = keuze === null ? 'Kies eerst een antwoord.' : resultaat + ' ' + (stap.tips?.[afwijking] ?? stap.tip);
        return;
      }
      if (stand.index === 0) meet(debiet);
      if (stand.index === 2) meet(druk);
      if (stand.index === 6) meet(debiet, true);
      stand.index++;
      tekenStap();
      herteken();
      $('h2').focus();
    };
  }
  tekenStap();
}
