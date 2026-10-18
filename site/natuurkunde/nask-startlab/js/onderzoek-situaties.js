import { $, $$, btn, feedback } from './core.js';
import { toonAfbeelding } from '../../../afbeeldingen/bibliotheek.js';
export const TASTE_CASES = [
  ['Een kleurloze vloeistof zonder etiket lijkt op drinkwater.', ['Een druppel proeven', 'Laten staan en de docent waarschuwen', 'Een ander laten proeven'], 1, 'Ook een kleurloze vloeistof kan schadelijk zijn. Uiterlijk bewijst niet dat het drinkwater is.'],
  ['Een wit poeder op de practicumtafel lijkt op suiker.', ['Niet proeven; vraag de docent wat je ermee moet doen', 'Een korreltje op je tong leggen', 'Mengen met drinken om te proberen'], 0, 'Suiker, zout en schadelijke poeders kunnen op elkaar lijken. Geen practicumstof gaat in je mond.'],
  ['Op een potje zit een los etiket met “zout”. Je twijfelt of het etiket klopt.', ['Proeven om het etiket te controleren', 'Het potje aan een klasgenoot geven om te proeven', 'Potje laten staan en de docent inschakelen'], 2, 'Een etiket kan verkeerd zijn. Ook een voedselnaam maakt een practicumstof niet eetbaar.'],
  ['Een klasgenoot zegt: “Proef jij even? Een klein beetje kan geen kwaad.”', ['Weigeren, de ander tegenhouden om te proeven en de docent halen', 'Alleen de klasgenoot laten proeven', 'Een klein beetje op je vinger doen en likken'], 0, 'Ook een kleine hoeveelheid kan schadelijk zijn. Bescherm jezelf en je klasgenoot: nooit proeven.'],
];
export const SMELL_CASES = [
  ['Je vindt een fles zonder etiket. Mag je eraan ruiken?', ['Ja, als je wuift', 'Nee, laat de fles dicht en vraag de docent', 'Ja, heel even rechtstreeks'], 1, 'Een onbekende stof of mogelijk schadelijke damp onderzoek je niet door te ruiken. Wuiven maakt die niet veilig.'],
  ['De docent heeft deze stof en proef geschikt verklaard en geeft expliciet toestemming. Welke houding past?', ['Neus boven de opening', 'Buis vlak onder de neus', 'Vat op afstand, gezicht weg van de opening; voorzichtig damp toewuiven'], 2, 'Alleen bij een geschikte, toegestane proef houd je afstand en wuif je voorzichtig. Adem niet diep in.'],
  ['Een klasgenoot zegt: “Met wuiven kun je elke gevaarlijke damp veilig ruiken.” Wat klopt?', ['Onjuist: wuiven maakt schadelijke damp niet veilig', 'Juist: je hand filtert de damp', 'Juist: weinig damp is altijd veilig'], 0, 'De wuifmethode is geen bescherming tegen gevaarlijke damp. Bij twijfel niet ruiken en de docent vragen.'],
  ['Beoordeel de ruikfoto. De buis is dicht bij het gezicht. Wat moet je onthouden?', ['Elke goedgekeurde foto toont een veilige handeling', 'De houding is geen veilig voorbeeld; houd afstand en volg alleen een geschikte, toegestane proef', 'Een veiligheidsbril maakt rechtstreeks ruiken veilig'], 1, 'De foto is goedgekeurd om kritisch te beoordelen. Dat is geen goedkeuring van de houding. Afstand, geschiktheid en expliciete toestemming blijven nodig.'],
];
export function scenarios(host, fb, cases, prefix) {
  const section = document.createElement('section'); section.className='stack'; host.append(section);
  const completed = new Set();
  section.innerHTML=`<label>Kies een situatie<select id="${prefix}-case">${cases.map((_,i)=>`<option value="${i}">Situatie ${i+1} van ${cases.length}</option>`).join('')}</select></label><p id="${prefix}-progress" role="status"></p><h3 id="${prefix}-situation"></h3><div class="choices" id="${prefix}-choices"></div><div class="ol-afbeelding-host" id="${prefix}-photo" hidden></div>`;
  const photo=$('#'+prefix+'-photo',section);
  const render=()=>{
    const index=+$('#'+prefix+'-case',section).value;
    const [text,options,answer,why]=cases[index];
    $('#'+prefix+'-situation',section).textContent=text;
    $('#'+prefix+'-progress',section).textContent=`${completed.size} van ${cases.length} situaties goed geoefend. Dit is oefenen met feedback, geen bewijs van beheersing.`;
    $('#'+prefix+'-choices',section).innerHTML=options.map((s,i)=>btn(s,`data-${prefix}="${i===answer?'safe':'unsafe'}" data-scenario-answer="${i}"`)).join('');
    $$('[data-scenario-answer]',section).forEach(b=>b.onclick=()=>{
      const ok=+b.dataset.scenarioAnswer===answer; if(ok)completed.add(index);
      $('#'+prefix+'-progress',section).textContent=`${completed.size} van ${cases.length} situaties goed geoefend. Dit is oefenen met feedback, geen bewijs van beheersing.`;
      feedback(fb,ok?'goed':'fout',why+(ok?' Kies ook een andere situatie.':' Kies opnieuw de veilige handeling.'));
    });
    toonAfbeelding(photo,{id:prefix==='smell'&&index===3?'leerling-veilig-ruiken':'geen-herkenningsbeeld'});
    fb.replaceChildren();
  };
  $('#'+prefix+'-case',section).onchange=render; render();
}
