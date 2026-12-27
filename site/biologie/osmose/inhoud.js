// Uitleg (stap voor stap) per niveau. Elk beeld gebruikt dezelfde tekeningen als Vrij proberen.
// Een stap is [titel, tekst, beeld, id]. De hulpteksten bij een id staan in uitleghulp.js.
import { paneel } from './vragen.js';
import { baden, eindVolume } from './model.js';

const drie = (plant, fase = 'eind', extra = {}) => ['zoet', 'gelijk', 'zout'].map(k => paneel(plant, k, fase, extra));

const plantInstap = {
  naam: 'Plantencel in drie baden',
  stappen: [
    ['Een plantencel', '<p>Een plantencel heeft een stevige <strong>celwand</strong>. Daarbinnen zit de celinhoud, met het <strong>celmembraan</strong> eromheen. In het midden zit een grote <strong>vacuole</strong> met celvocht.</p>',
      { soort: 'dichtbij', paneel: paneel(true, 'gelijk', 'start', { pijlen: false }) }, 'os-plantencel'],
    ['Water gaat door het membraan', '<p>Watermoleculen kunnen door het celmembraan in <strong>beide richtingen</strong> bewegen. De opgeloste stof (de paarse blokjes) niet. Bij gelijke druk gaat er netto meer water naar de kant met de meeste opgeloste stof. De dunne pijlen laten beweging zien; de aparte dikke pijl laat het verschil (netto) zien. Bij evenwicht blijven watermoleculen beide kanten op bewegen, maar is er geen netto transport.</p>',
      { soort: 'membraan', plant: true, volume: 1, bad: 600 }, 'os-beide-kanten'],
    ['Drie baden', '<p>We zetten dezelfde cel in drie baden: zoet water, water dat even zout is als de cel, en zout water. Bij de start zien de cellen er hetzelfde uit.</p>',
      { soort: 'baden', panelen: drie(true, 'start', { pijlen: false }) }, 'os-drie-baden'],
    ['Zoet water: stevig', '<p>In zoet water gaat er netto water de cel in. De vacuole zwelt op en de celinhoud <strong>drukt tegen de celwand</strong>. De cel wordt stevig. De wand voorkomt dat de cel barst.</p>',
      { soort: 'baden', panelen: [paneel(true, 'zoet', 'onderweg')] }, 'os-stevig'],
    ['Zout water: de celinhoud laat los', '<p>In zout water gaat er netto water de cel uit. De celinhoud krimpt en <strong>laat los van de celwand</strong>. Tussen wand en celinhoud komt zout buitenwater.</p>',
      { soort: 'dichtbij', paneel: paneel(true, 'zout', 'onderweg') }, 'os-loslaten'],
    ['Alle drie naast elkaar', '<p>Zo ziet het eruit terwijl het water nog stroomt. De <strong>dikke pijl</strong> wijst de richting waarin netto water gaat: in zoet water naar binnen, in zout water naar buiten. In het middelste bad zijn de pijlen even dik. Daar gaat evenveel water in als uit. De cel verandert niet, maar de watermoleculen blijven bewegen.</p>',
      { soort: 'baden', panelen: drie(true, 'onderweg') }, 'os-naast-elkaar'],
    ['Na een tijdje', '<p>Na een tijdje verandert de cel niet meer. Nu zijn in elk bad de pijlen <strong>even dik</strong>: er gaat evenveel water in als uit. Evenwicht betekent dus niet dat de watermoleculen stil staan. De cel in zoet water blijft stevig, de cel in zout water blijft gekrompen.</p>',
      { soort: 'baden', panelen: drie(true) }, 'os-na-tijdje']
  ]
};
const dierInstap = {
  naam: 'Dierlijke cel in drie baden',
  stappen: [
    ['Een dierlijke cel', '<p>Een dierlijke cel heeft een <strong>celmembraan</strong>, maar <strong>geen celwand</strong>. Niets houdt de cel tegen als hij water opneemt.</p>',
      { soort: 'dichtbij', paneel: paneel(false, 'gelijk', 'start', { pijlen: false }) }, 'os-dierlijke-cel'],
    ['Zout water: krimpen', '<p>In zout water gaat er netto water de cel uit. De hele cel <strong>krimpt</strong> en krijgt een rimpelige rand. Zo gaat het ook met rode bloedcellen in zout water.</p>',
      { soort: 'dichtbij', paneel: paneel(false, 'zout', 'onderweg') }, 'os-krimpen'],
    ['Zoet water: barsten', '<p>In zoet water gaat er netto water de cel in. De cel zwelt op. Er is geen celwand die tegendruk geeft. Daarom kan de cel <strong>barsten</strong>.</p>',
      { soort: 'baden', panelen: [{ ...paneel(false, 'zoet'), volume: 1.3, naam: 'Zwelt op' }, { ...paneel(false, 'zoet'), naam: 'Barst' }] }, 'os-barsten'],
    ['Alle drie naast elkaar', '<p>Vergelijk met de plantencel: die wordt in zoet water stevig, de dierlijke cel barst. Ons bloed is daarom even zout als de cellen. In zout water wijst de dikke pijl naar buiten: de cel verliest nog water.</p>',
      { soort: 'baden', panelen: drie(false, 'onderweg') }, 'os-dier-naast']
  ]
};

const begrippenLes = {
  naam: 'Osmose, turgor en plasmolyse',
  stappen: [
    ['Semipermeabel membraan', '<p>Het celmembraan is <strong>semipermeabel</strong> (selectief doorlaatbaar). Water kan erdoor, de opgeloste stof in dit model niet. Watermoleculen bewegen in beide richtingen; bij gelijke waterpotentiaal gaan er evenveel heen als terug. De twee dunne pijlen blijven zichtbaar, ook zonder netto transport.</p>',
      { soort: 'membraan', plant: true, volume: 1, bad: 300 }, 'os-semi'],
    ['Osmose', '<p><strong>Osmose</strong> is de netto beweging van water door een semipermeabel membraan. Bij gelijke druk gaat water netto naar de kant met de hoogste concentratie opgeloste stof. De twee dunne pijlen tonen beweging in beide richtingen; de aparte dikke pijl toont waar per saldo meer water naartoe gaat.</p>',
      { soort: 'membraan', plant: true, volume: 1, bad: 600 }, 'os-osmose'],
    ['Turgor', '<p>In zoet water neemt de vacuole water op. De celinhoud drukt tegen de celwand. Die druk heet <strong>turgor</strong>. Door turgor staat een plant stevig.</p>',
      { soort: 'dichtbij', paneel: paneel(true, 'zoet', 'onderweg') }, 'os-turgor'],
    ['Plasmolyse', '<p>In zout water verliest de cel water. Het celmembraan laat los van de celwand. Dat heet <strong>plasmolyse</strong>.</p>',
      { soort: 'dichtbij', paneel: paneel(true, 'zout', 'onderweg') }, 'os-plasmolyse'],
    ['Echte cellen', '<p>Zo ziet plasmolyse eruit onder de microscoop. Tussen de roze celinhoud en de wand zit ruimte.</p>',
      { soort: 'foto', foto: 'plasmolyse' }, 'os-echte-cellen']
  ]
};

const mosmLes = {
  naam: 'Concentratie en richting',
  stappen: [
    ['Concentratie in mOsm/L', '<p>De concentratie opgeloste deeltjes geef je aan in <strong>mOsm/L</strong> (milliosmol per liter). Een dierlijke cel bevat ongeveer 300 mOsm/L.</p>',
      { soort: 'dichtbij', paneel: { plant: false, bad: 300, volume: 1, naam: '' }, metingen: [['Binnen', '300 mOsm/L'], ['Buiten', '300 mOsm/L']] }, 'os-mosm'],
    ['Hypo-, iso- en hypertoon', '<p>Een bad met minder deeltjes dan de cel is <strong>hypotoon</strong>, met evenveel <strong>isotoon</strong>, met meer <strong>hypertoon</strong>. Bij gelijke druk gaat er netto water naar de hypertone kant.</p>',
      { soort: 'baden', panelen: [[100, 'Hypotoon'], [300, 'Isotoon'], [500, 'Hypertoon']].map(([bad, naam]) => ({ plant: false, bad, volume: 1, naam })) }, 'os-tonen'],
    ['Volume en concentratie', '<p>De opgeloste stof blijft in de cel. Concentratie × volume blijft dus gelijk. In 600 mOsm/L krimpt een dierlijke cel tot 300/600 = 50 % van zijn volume.</p>',
      { soort: 'dichtbij', paneel: { plant: false, bad: 600, volume: 0.5, naam: '' }, metingen: [['Volume', '50 %'], ['Binnen', '600 mOsm/L'], ['Buiten', '600 mOsm/L']] }, 'os-volume']
  ]
};
const vTurgor = eindVolume(true, 100);
const psiLes = {
  naam: 'Turgor en waterpotentiaal',
  stappen: [
    ['Waterpotentiaal', '<p>Bij vwo gebruik je de <strong>waterpotentiaal</strong> ψ. Zuiver water heeft ψ = 0. Opgeloste stof maakt ψ negatief (ψs). Water stroomt van hoge naar lage ψ.</p>',
      { soort: 'dichtbij', paneel: { plant: true, bad: 100, volume: 1, naam: '' }, metingen: 'psi' }, 'os-psi'],
    ['Druk telt mee', '<p>In een plantencel met turgor duwt de celwand terug. Die druk heet de drukpotentiaal ψp en is positief. ψ = ψs + ψp.</p>',
      { soort: 'dichtbij', paneel: { plant: true, bad: 100, volume: 1.03, naam: '' }, metingen: 'psi' }, 'os-psi-druk'],
    ['Evenwicht met turgor', '<p>Bij evenwicht is ψ binnen gelijk aan ψ buiten. Watermoleculen bewegen dan nog steeds beide kanten op, maar er is geen netto transport. De concentratie binnen is dan nog steeds hoger dan buiten. De turgordruk maakt het verschil goed.</p>',
      { soort: 'dichtbij', paneel: { plant: true, bad: 100, volume: vTurgor, naam: '' }, metingen: 'psi' }, 'os-psi-evenwicht'],
    ['Plasmolyse: ψp = 0', '<p>Bij plasmolyse raakt de celinhoud de wand niet. Dan is ψp = 0 en is ψ binnen gelijk aan ψs. Evenwicht ontstaat pas als binnen even geconcentreerd is als buiten.</p>',
      { soort: 'dichtbij', paneel: { plant: true, bad: baden.zout, volume: eindVolume(true, baden.zout), naam: '' }, metingen: 'psi' }, 'os-psi-plasmolyse']
  ]
};

export const lessen = {
  bk: [plantInstap, dierInstap],
  gt: [plantInstap, dierInstap, begrippenLes],
  hv: [begrippenLes, mosmLes, psiLes]
};
