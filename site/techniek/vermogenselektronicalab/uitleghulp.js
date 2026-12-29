import {aanloop} from '../elektromotorlab/aanloop.js';
import {gateProef} from './gate.js';
import {crossSection} from './schema.js';
import {format} from './scope.js';

export const hulp = {
  'aanloop-spoel': {snap: '<p>Denk aan een hefboom met een veer. Het magneetveld trekt aan het ijzeren anker. Alle drie contacten bewegen mee. Zodra de spoel uitgaat, brengt de veer ze terug.</p><div data-uh-anim="lijncontactor"></div>'},
  'aanloop-ster': {snap: '<p>In ster komt één uiteinde van elke wikkeling samen. Meet tussen een lijn en dat middenpunt. Daar staat minder spanning dan tussen twee lijnen.</p>'},
  'aanloop-overgang': {snap: '<p>Beide schakelstanden mogen elkaar nooit overlappen. Kijk hoe K★ eerst loslaat, waarna KΔ pas aantrekt.</p><div data-uh-anim="sterpauze"></div>'},
  'aanloop-driehoek': {meer: '<p>Na de overschakeling is de slip meestal kleiner dan bij stilstand. Daardoor is de stroom na omschakelen meestal lager dan bij direct starten. Restmagnetisme kan in een echte motor alsnog een korte stroompiek geven.</p>'},
  'aanloop-vergelijking': {snap: '<p>De spanning op één wikkeling is in ster √3 keer zo klein. Koppel verandert ongeveer met het kwadraat van de spanning. Daarom is het startkoppel ongeveer driemaal zo klein.</p>'},
  'gate-opladen': {snap: '<p>De gate ligt op een isolatielaag. Een korte laadstroom bouwt een elektrisch veld op. Dat veld maakt een geleidend kanaal tussen source en drain.</p><div data-uh-anim="gateplateau"></div>'},
  'gate-miller': {snap: '<p>Het plateau is vlak voor de gatespanning, maar de gatelading stijgt nog. Kijk tegelijk naar de drainspanning. Die neemt af terwijl de stroom hoog blijft.</p><div data-uh-anim="gateplateau"></div>'},
  'gate-geleiding': {meer: '<p>Verdubbel je de belastingstroom bij dezelfde kanaalweerstand, dan verviervoudigt het geleidingsverlies. Dat komt door P = I² × R.</p>'},
  'gate-uitschakelen': {snap: '<p>De spoelstroom kan niet ineens verdwijnen. Aan het eind van de overgang neemt de vrijloopdiode de stroom over. De MOSFET zelf voert dan steeds minder stroom.</p>'},
  'gate-koeling': {snap: '<p>De ribben maken het oppervlak groter. Bij hetzelfde warmteverlies hoeft de behuizing dan minder warm te zijn. Vergelijk op het scherm de berekende eindtemperatuur met en zonder koellichaam.</p>'},
  'gelijkrichting-midden': {snap: '<p>De aftakking in het midden is het nulpunt. De uiteinden wisselen elkaar af. Als A positief is, geleidt de diode van A. Een halve periode later geleidt de diode van B.</p>'},
  'gelijkrichting-drie': {meer: '<p>De condensator ziet zes toppen in één netperiode. Bij 50 Hz is de tijd tussen toppen 1/300 s. Daardoor hoeft hij de belasting telkens korter alleen te voeden.</p>'},
  'buckboost-inverterend': {snap: '<p>In de laadfase zorgt de bron voor spoelstroom. Na openen draait de spoelspanning om om die stroomrichting vast te houden. Daardoor wordt de uitgang ten opzichte van de gemeenschappelijke rail negatief.</p>'},
  'buckboost-vier-schakelaars': {snap: '<p>Volg de stroom door de spoel. Die loopt beide fasen van links naar rechts. De eerste schakelstand sluit de bron aan; de tweede sluit de uitgang aan.</p>'},
  'vfd-slip': {snap: '<p>De pijl draait met het magnetische veld. De rotor is het draaiende stuk in het midden. Het verschil tussen hun toerentallen heet slip. Zonder slip wekt het veld geen rotorstroom op.</p>'},
  'vfd-filter': {meer: '<p>Het meetfilter onderdrukt snelle schakelpulsen sterker dan de grondgolf. De gefilterde lijn in het beeld is een meting. De motor blijft verbonden met de onbewerkte inverteruitgang.</p>'}
};

export function registreerHulp(api) {
  const starterSettings = {keuze:'star', stertijd:3, last:0.15};
  const gateSettings = {voltage:24, current:3, gateR:33, frequency:20000, cooling:'sink', losses:'real'};
  const starter = aanloop(starterSettings).frames;
  const gate = gateProef(gateSettings).frames;
  const animations = [
    ['lijncontactor','Het anker van K1',starter.filter(f => f.t <= 0.49), 'aanloop', starterSettings, 3,
      f => f.gesloten[0] ? 'Het anker heeft de drie contacten gesloten.' : f.spoelen[0] ? 'De spoel trekt het anker aan.' : 'Zonder stuurstroom houdt de veer de contacten open.'],
    ['sterpauze','Open overgang van ster naar driehoek',starter.filter(f => f.t >= 2.95 && f.t <= 3.32), 'aanloop', starterSettings, 3,
      f => f.phase === 'star' ? 'K★ is nog dicht.' : f.phase === 'delta' ? 'KΔ is dicht.' : 'K★ en KΔ staan allebei open.'],
    ['gateplateau','De gatelading en de drainspanning',gate.filter(f => ['charge','miller','enhance'].includes(f.phase)), 'gatelading', gateSettings, 3,
      f => `Gatelading ${Math.round(f.charge)} nC. Gatespanning ${format(f.gate,1)} V. Drainspanning ${format(f.drain,1)} V.`]
  ];
  for (const [id,naam,frames,module,settings,fasen,caption] of animations) {
    api.animaties[id] = {naam, duur:7000, fasen, teken(t) {
      const frame = frames[Math.round(t * (frames.length - 1))];
      return {svg:`<svg class="proefcircuit" viewBox="0 0 500 249">${crossSection(module,frame,settings)}</svg>`,tekst:caption(frame)};
    }};
  }
}
