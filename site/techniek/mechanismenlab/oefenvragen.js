import { keuzeStap, getalStap } from '../oefenen/motor.js';
import { BALLEN, KOOI, lager, radialen } from './model.js';
import { lagerBeeld } from './beeld.js';

const passage = {
  id: 'passagefrequentie', niveau: 1, doel: 'Kogelpassage buitenring', eenheid: 'Hz', digits: 1,
  gegeven: ['rpm'],
  vraag: () => 'In de doorsnede zie je de kogels. De kooi maakt 0,39 ronde per asomwenteling. Hoeveel kogels passeren per seconde één punt op de buitenring?',
  formule: { juist: 'f = aantal kogels × 0,39 × n / 60',
    fout: [['f = 0,39 × n / 60', 'Hier tel je rondes van de kooi. Per kooironde passeren meerdere kogels.'],
      ['f = aantal kogels × n / 60', 'De kogels bewegen met de kooi. Die draait langzamer dan de as.']] },
  bereken: g => BALLEN * KOOI * g.rpm / 60,
  fouten: [[g => KOOI * g.rpm / 60, 'Dit is het aantal kooirondes per seconde. Denk aan het aantal passerende kogels.'],
    [g => BALLEN * g.rpm / 60, 'Je rekent alsof de kooi even snel draait als de as.']]
};

const lagertest = {
  id: 'lagermeting', stap: 'voorspel', soort: 'eigen', niveau: 1,
  maak: (_rng, { module, standaard }) => {
    const params = { ...standaard, loopbaan: 'Put in de buitenring' };
    const normaal = { ...params, loopbaan: 'Onbeschadigd' };
    const grafiek = p => lagerBeeld(p, module.model(p, 0), 0, { overlay: 'Grafiek' });
    const hz = lager(0, params).passageHz;
    const periode = 1000 / hz;
    return {
      vraag: 'Na onderhoud hoor je korte tikken bij gelijkblijvend toerental. Een meting op het lagerhuis levert het getoonde signaal. De verticale schaal is relatief.',
      groot: 'Welke oorzaak past bij het signaal?', svg: grafiek(params), params, t: 0,
      na: { svg: grafiek(normaal), tekst: 'Na virtuele vervanging van het lager zie je bij hetzelfde toerental geen korte pieken meer.' },
      stappen: [
        getalStap('Meet de tijd tussen twee pieken', 'Lees op de tijdas af. Geef je antwoord in milliseconden.', periode, 'ms',
          { tol: 2, digits: 1, hint: 'Neem het tijdsverschil tussen meerdere opeenvolgende pieken en deel door het aantal tussenruimten.' }),
        keuzeStap('Kies de oorzaak', 'De kooi geeft ongeveer 47 kogelpassages per seconde langs één punt van de buitenring. Welke verklaring past bij de meting?',
          'Put in de buitenring', [['Alleen een lagere olieviscositeit', 'Een dunnere smeerfilm verhoogt in dit model de achtergrondtrilling. Vergelijk met de korte herhaalde pieken.'],
            ['Eenmalige tik op het lagerhuis', 'Een eenmalige tik herhaalt zich niet met dezelfde tussenpoos.']],
          { hint: 'Vergelijk de regelmaat van de pieken met de kogelpassages.' }),
        keuzeStap('Controleer na herstel', 'Welke proef laat bij hetzelfde toerental zien dat de tikken weg zijn?',
          'Meet opnieuw op het lagerhuis en vergelijk de pieken', [['Meet alleen het toerental van de as', 'Het toerental was ook bij de storing gelijk.'],
            ['Verander toerental én olie en luister opnieuw', 'Dan veranderen meerdere omstandigheden tegelijk.']],
          { hint: 'Houd de proefomstandigheden gelijk en meet wat vóór herstel afweek.' })
      ]
    };
  }
};

const vliegwiel = {
  id: 'energie-vliegwiel', niveau: 1, doel: 'Opgeslagen draai-energie', eenheid: 'J', digits: 0,
  gegeven: ['rpm', 'traagheid'], kies: (_, p) => ({ ...p, aandrijving: 'Regelmatig' }),
  vraag: () => 'Bereken de opgeslagen draai-energie in de getoonde beginstand. Zet het toerental eerst om naar rad/s.',
  formule: { juist: 'E = ½ I ω²', fout: [['E = I ω', 'Dit heeft de eenheid van impulsmoment. Voor energie moet je de hoeksnelheid kwadrateren.'],
    ['E = ½ I ω', 'De energie groeit sneller dan de hoeksnelheid. Controleer het kwadraat.']] },
  bereken: g => 0.5 * g.traagheid * radialen(6 * g.rpm) ** 2,
  fouten: [[g => 0.5 * g.traagheid * g.rpm ** 2, 'Je hebt omw/min ingevuld op de plek van rad/s. Reken eerst de hoeksnelheid om.']]
};

const cardan = {
  id: 'cardan-piek', niveau: 1, doel: 'Uitgaand toerental', eenheid: 'omw/min', digits: 0,
  gegeven: ['rpm', 'knik'], geldig: g => g.knik >= 15,
  vraag: () => 'De ingaande as staat een kwart omwenteling verder dan de beginstand. Bereken het momentane uitgaande toerental in deze stand.',
  formule: { juist: 'nᵤᵢₜ = nᵢₙ / cos(hoek tussen de assen)',
    fout: [['nᵤᵢₜ = nᵢₙ × cos(hoek tussen de assen)', 'Dat geeft de andere uiterste waarde, bij de beginstand.'],
      ['nᵤᵢₜ = nᵢₙ', 'Gemiddeld over een omwenteling klopt dit, maar op deze plek draait de uitgaande as sneller.']] },
  bereken: g => g.rpm / Math.cos(radialen(g.knik)),
  fouten: [[g => g.rpm * Math.cos(radialen(g.knik)), 'Je hebt vermenigvuldigd. Controleer welke van de twee uiterste standen in het beeld staat.']]
};

const buiging = {
  id: 'buigspanning', niveau: 2, doel: 'Nominale buigspanning', eenheid: 'MPa', digits: 1,
  gegeven: ['kracht', 'diameter'],
  vraag: () => 'De dwarskracht grijpt op 100 mm aan. Bereken de nominale buigspanning bij de overgang van de ronde as.',
  formule: { juist: 'σ = 32 F l / (π d³)',
    fout: [['σ = F / (π d² / 4)', 'Deze verhouding past bij gelijkmatige trek of druk. In het beeld zie je een buigmoment.'],
      ['σ = 32 F / (π d³)', 'Je mist de arm van de kracht. Gebruik eerst het moment F × l.']] },
  bereken: g => 32 * g.kracht * 100 / (Math.PI * g.diameter ** 3),
  fouten: [[g => g.kracht / (Math.PI * g.diameter ** 2 / 4), 'Je deelt de kracht door de doorsnede. Gebruik bij buiging het moment en het weerstandsmoment.']]
};

export const oefenvragen = {
  lager: { reken: [passage], vragen: [lagertest] },
  vliegwiel: { tijd: 0, reken: [vliegwiel] },
  cardan: { tijd: 2, reken: [cardan] },
  vermoeiing: { reken: [buiging] }
};
