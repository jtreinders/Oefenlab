// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle, table } from '../../gegevens4q/gegevens.js';

const groepen = ['de hele klas','alle leerlingen op school','alle jongeren in Nederland'];
const situaties = [
  ['leerlingen uit klas 1A op maandag', 'het vervoermiddel naar school', ['fiets','bus','lopen']],
  ['de deelnemers aan het sportuur', 'de gekozen sport', ['voetbal','hockey','volleybal']],
  ['leerlingen uit klas 2B op dinsdag', 'het gekozen fruit bij de lunch', ['appel','peer','banaan']],
  ['leerlingen die zich vrijwillig meldden', 'de voorkeur voor een uitstapje', ['museum','dierentuin','strand']],
  ['leerlingen die de vragenlijst invulden', 'de favoriete pauzeactiviteit', ['lezen','sporten','praten']],
];

export const conclusiebereik = kandidaat('rk.b.039',['tellen-in-context','conclusie-beoordelen'],(tier,variant,trek)=>{
  const [groep, kenmerk, keuzes] = situaties[tier-1];
  const aantalPerKeuze = [trek(4,8+tier),trek(2,5+tier),trek(1,4+tier)];
  const hoogste = Math.max(...aantalPerKeuze);
  if (aantalPerKeuze.filter(a=>a===hoogste).length>1) aantalPerKeuze[aantalPerKeuze.indexOf(hoogste)]++;
  const leeg = tier === 5 ? trek(2,6) : 0;
  const geteld = aantalPerKeuze.reduce((a,b)=>a+b,0);
  const telt = variant === 'tellen-in-context';
  const opties = shuffle([groep,...groepen.filter(naam=>naam!==groep)].slice(0,3),trek);
  const meest = aantalPerKeuze.indexOf(Math.max(...aantalPerKeuze));
  const uitspraak = i => `Bij ${groep} is ${keuzes[i]} het vaakst genoemd.`;
  const gewogen = uitspraak(meest);
  const verworpen = [uitspraak((meest+1)%3), 'De tabel laat zien wat leerlingen morgen kiezen.', 'De uitkomst geldt voor alle jongeren.'];
  return {
    prompt:`Een leerling verzamelde antwoorden over ${kenmerk} bij ${groep}. ${leeg?`Van ${leeg} extra uitgedeelde formulieren kwam geen antwoord terug. `:''}${telt?
      'Wie staan in de tabel en hoeveel antwoorden zijn geteld?':'Welke conclusie volgt rechtstreeks uit de tabel?'}`,
    visual:{soort:'tabellen',tafels:[table('Getelde antwoorden',['Keuze','Aantal'],keuzes.map((keuze,i)=>[keuze,aantalPerKeuze[i]]))]},
    velden:telt?[
      keuze('groep','Voor welke groep staan er getelde antwoorden?', 'Kijk wie er werkelijk zijn gevraagd en geantwoord hebben.',opties),
      getal('aantal','Aantal getelde antwoorden','Tel de drie rijen op. Ontbrekende antwoorden tellen niet mee.',{notation:'integer'}),
    ]:[
      keuze('conclusie','Conclusie binnen de gegevens','Kies een uitspraak over wie werkelijk is gemeten en wat is geteld.',shuffle([gewogen,...verworpen],trek)),
      keuze('kern','Wat is geteld?', 'Lees welke vraag aan de groep is gesteld.', shuffle([kenmerk,'de voorkeur van alle jongeren','de uitkomst op een latere dag'],trek)),
    ],
    oplossingen:telt?{groep,aantal:geteld}:{conclusie:gewogen,kern:kenmerk},
    signalen:[variant],
    hints:[
      'Zoek in de vraag wie er gegevens hebben gegeven.',
      'Een uitspraak over een andere groep, tijd of meting heeft eigen gegevens nodig.',
      telt?`De rijen horen bij ${groep}. Tel ${aantalPerKeuze.join(' + ')} antwoorden.`
        : 'Kies de zin die de gemeten groep noemt en die het hoogste aantal in de tabel volgt.',
    ],
    uitleg:telt?`De tabel bevat ${geteld} antwoorden van ${groep}.`:gewogen,
  };
});
