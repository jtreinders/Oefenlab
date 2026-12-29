/* Hulpteksten en korte animaties bij Automaat, CVT en lagers (issue #2276). Getest in bronnen/techniek-c1/model.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, OLIE, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, stroom, golf, veer, strooi, water, vlam, vink, kruis } from '../mechanismenlab/animatiedelen.js';

const waaier = (x, y, hoek, k) => Array.from({ length: 4 }, (_, i) => draai(hoek + i * 90, x, y, `<ellipse cx="${f1(x)}" cy="${f1(y - 27)}" rx="10" ry="25" fill="${k}" stroke="${INKT}" stroke-width="2"/>`)).join('') + rond(x, y, 7, INKT);
export const animaties = {
  'tr-plank': maak({
    duur: 14000, hoogte: 200, naam: 'Een plank ligt op een rol. Schuift de plank 2 meter, dan gaat het midden van de rol 1 meter vooruit.',
    teksten: ['Een plank ligt op een ronde paal. De paal ligt op de grond.', 'Duw de plank 1 meter naar rechts. De paal rolt mee, maar komt maar een halve meter verder.', 'Bij 2 meter is de paal 1 meter verder. Het midden gaat steeds half zo snel als de plank.'],
    teken(p) {
      const d = p * 62, x = 150 + d / 2; return lijn(10, 142, 350, 142, VAK, 4) + rond(x, 112, 28, HOUT, INKT, 3) + draai(d / 2 / 28 * 180 / Math.PI, x, 112, lijn(x, 112, x, 87, INKT, 3)) + rond(x, 112, 4, FOUT, FOUT) + vlak(40 + d, 70, 160, 13, HOUT, 2, INKT, 3) + popje(24 + d, 141, .85)
        + (d > 8 ? pijl(200, 52, d, 0, KOUD, 5) + pijl(150, 162, d / 2, 0, FOUT, 5) : '') + tekst(200, 38, 'plank ' + komma(p) + ' m', { a: 'start', b: 1, k: DONKER }) + tekst(110, 188, 'midden van de paal ' + komma(p / 2) + ' m', { a: 'start', b: 1 });
    }
  }),
  'tr-ventilators': maak({
    duur: 15000, hoogte: 196, naam: 'Een ventilator blaast tegen een tweede ventilator zonder stekker. Die gaat ook draaien, maar langzamer.',
    teksten: ['Twee ventilators staan tegenover elkaar. Alleen de linker heeft een stekker.', 'De linker gaat aan. De lucht blaast tegen de rechter en die begint te draaien.', 'De rechter draait nu snel mee, maar altijd iets langzamer. Ze raken elkaar niet.'],
    teken(p, k) {
      const a = p * 900 * k(1), b = p * p * 330 * k(1); let s = lijn(10, 170, 350, 170, VAK, 3) + lijn(84, 84, 84, 168, INKT, 6) + lijn(276, 84, 276, 168, INKT, 6) + waaier(84, 84, a, KOUD) + waaier(276, 84, b, TWEE) + pad([[84, 168], [40, 168], [40, 150], [20, 150]], INKT, 3) + vlak(10, 143, 12, 14, INKT, 2);
      s += schijn(k(1), [0, 1, 2].map(i => pijl(142 + ((p * 60 + i * 9) % 18), 58 + i * 26, 58, 0, WATER, 5)).join(''));
      return s + tekst(84, 190, 'pomp', { b: 1 }) + tekst(276, 190, 'turbine', { b: 1 });
    }
  }),
  'tr-kommen': maak({
    duur: 14000, hoogte: 200, naam: 'Een bal ligt tussen twee schuine schalen. Duw je de schalen naar elkaar toe, dan gaat de bal omhoog.',
    teksten: ['Een bal ligt tussen twee schuine wanden.', 'Duw de wanden naar elkaar toe. De bal wordt omhoog geduwd.', 'Haal je ze uit elkaar, dan zakt de bal weer.'],
    teken(p, k) {
      const g = op([30, 10, 40], k), y = 168 - (27.4 - g / 2) / .3125; const w = i => pad([[180 + i * (g / 2 + 4), 168], [180 + i * (g / 2 + 44), 40], [180 + i * (g / 2 + 110), 40], [180 + i * (g / 2 + 110), 168]], INKT, 3, ZACHT, true);
      return w(-1) + w(1) + rond(180, y, 30, TWEE, INKT, 3) + schijn(k(1) * (1 - k(2)), pijl(16, 186, 60, 0, INKT, 6) + pijl(344, 186, -60, 0, INKT, 6)) + schijn(k(2), pijl(80, 186, -60, 0, INKT, 6) + pijl(280, 186, 60, 0, INKT, 6));
    }
  }),
  'tr-paal': maak({
    duur: 15000, hoogte: 206, naam: 'Een schip hangt met een touw aan een paal. Hoe meer het touw om de paal ligt, hoe minder kracht je hoeft te houden.',
    teksten: ['Een schip trekt met 1000 N aan een touw. Het touw ligt een halve slag om de paal.', 'Met anderhalve slag heb je nog maar 60 N nodig.', 'Met tweeënhalve slag is 10 N genoeg. De wrijving om de paal doet het werk.'],
    teken(p, k) {
      const n = Math.round(op([1, 2, 3], k)); let s = vlak(150, 34, 60, 134, HOUT, 6, INKT, 3); for (let i = 0; i < n; i++) s += lijn(148, 78 + i * 13, 212, 72 + i * 13, INKT, 8) + lijn(148, 78 + i * 13, 212, 72 + i * 13, '#f0dca8', 4);
      s += lijn(212, 72, 316, 72, INKT, 5) + pijl(270, 50, 74, 0, HEET, 7) + tekst(300, 34, '1000 N', { b: 1 }) + lijn(148, 78 + (n - 1) * 13, 58, 104, INKT, 5) + popje(44, 176, .8) + lijn(10, 176, 350, 176, VAK, 3);
      return s + tekst(44, 72, [390, 59, 9].map(q => q > 100 ? '390 N' : q > 20 ? '60 N' : '10 N')[Math.round(p)], { b: 1 }) + tekst(180, 198, ['halve slag', 'anderhalve slag', 'tweeënhalve slag'][Math.round(p)], { b: 1 });
    }
  }),
  'tr-waterski': maak({
    duur: 15000, hoogte: 190, naam: 'Een waterskiër zakt bij lage snelheid weg. Bij hoge snelheid drukt het water de ski omhoog.',
    teksten: ['Een waterskiër ligt bijna stil. De ski zakt weg in het water.', 'De boot trekt sneller. Het water wordt onder de schuine ski geperst en duwt terug.', 'Bij hoge snelheid draagt een dun laagje water de hele skiër.'],
    teken(p, k) {
      const y = op([112, 100, 86], k), v = op([.2, .7, 1], k); let s = water(0, 96, 360, 60) + golf(0, 360, 96, 3, 60, p * 4, KOUD, 2.5);
      s += draai(op([-20, -12, -5], k), 150, y, vlak(104, y, 92, 8, VAK, 4)) + popje(150, y + 1, .72) + lijn(166, y - 44, 350, 58, INKT, 2) + [0, 1, 2].map(i => pijl(118 + i * 26, y + 42, 0, -(8 + 18 * v), KOUD, 4)).join('') + pijl(250, 40, 20 + 60 * v, 0, INKT, 6);
      return s + tekst(180, 180, ['langzaam', 'sneller', 'snel: een dun laagje draagt'][Math.round(p)], { b: 1 });
    }
  })
};
registreer(animaties);

export const HULP = {
  'pl-delen': { geen: 'De tekening benoemt de vier delen.' },
  'pl-vast': { voorkennis: [{ naar: 'index.html', tekst: 'Overbrengingen', waarom: 'Daar zie je eerst hoe gewone tandwielen elkaar aandrijven.' }], snap: `<p>Waarom gaat de drager langzamer dan het wiel dat duwt? Leg een plank op een ronde paal en kijk.</p>
      <div data-uh-anim="tr-plank"></div>
      <p>De paal is het planeetwiel. De grond is het vaste ringwiel en de plank is het zonnewiel. De drager zit vast aan het midden van de paal.</p>` },
  'pl-achteruit': { geen: 'Twee wielen met een tussenwiel staan al uitgelegd bij Tandwielen en versnellingsbak.' },
  'pl-samen': { geen: 'Kies Zon en ring gekoppeld en kijk: alles draait als één blok.' },
  'ko-pomp': { snap: `<p>Hoe kan iets kracht doorgeven zonder dat de delen elkaar raken? Zet twee ventilators tegenover elkaar.</p>
      <div data-uh-anim="tr-ventilators"></div>
      <p>In de koppelomvormer stroomt geen lucht maar olie. Die is veel zwaarder en kan dus veel harder duwen.</p>` },
  'ko-leidwiel': { geen: 'Kies Schoepen uitgerold en volg de olie langs de drie wielen.' },
  'ko-vrijloop': { geen: 'Een vrijloop ken je van de fiets: trappers stil, wiel draait door. Het beeld laat zien wanneer het leidwiel meedraait.' },
  'ko-dicht': { geen: 'Zet de overbruggingskoppeling dicht. De warmte in de olie gaat dan naar nul.' },
  'au-delen': { geen: 'De tekening benoemt de delen en kleurt wat meedraait.' },
  'au-een': { geen: 'De meetwaarden tonen welke delen dicht zijn.' },
  'au-twee': { geen: 'Vergelijk met de eerste versnelling: er wisselt maar één onderdeel.' },
  'au-drie': { geen: 'Alles draait als één blok, net als bij het planeetwielstel.' },
  'au-schakelen': { geen: 'De schakellijnen in het diagram laten het verschil tussen op- en terugschakelen zien.' },
  'cvt-kegels': { snap: `<p>Hoe kan een riem hoger gaan lopen als je de schijven naar elkaar duwt? Kijk naar een bal tussen twee schuine wanden.</p>
      <div data-uh-anim="tr-kommen"></div>
      <p>De riem is de bal. Loopt hij verder naar buiten, dan is het wiel voor de riem groter geworden.</p>` },
  'cvt-wegrijden': { geen: 'Hier geldt dezelfde regel als bij tandwielen: klein drijft groot aan.' },
  'cvt-snelweg': { geen: 'Dit is het spiegelbeeld van de vorige stap.' },
  'cvt-toerental': { geen: 'Het diagram laat het verschil met vaste versnellingen zien.' },
  'ri-parten': { geen: 'De kleur en dikte in de tekening laten het strakke en het slappe part zien.' },
  'ri-slip': { snap: `<p>Waarom helpt het als de riem verder om de schijf ligt? Een schipper weet dat al lang.</p>
      <div data-uh-anim="tr-paal"></div>
      <p>Bij een kleine schijf ligt de riem minder ver om. Daarom slipt een riem meestal het eerst op de kleinste schijf.</p>`,
    meer: `<p>Bij een vlak touw geldt: de verhouding van de trekkrachten groeit met de <strong>omslagboog</strong> α (in radialen) en het wrijvingsgetal μ.</p>
      <p class="uh-som">F(strak) : F(slap) = e<sup>μ·α</sup></p>
      <p>In het voorbeeld met de paal is μ = 0,3. Een halve slag is α = 3,14. Dan is de verhouding 2,6.</p>` },
  'ri-tand': { geen: 'De tekening laat zien hoe de tanden in de schijf vallen.' },
  'ri-ketting': { geen: 'Een ketting ken je van de fiets.' },
  'gl-stil': { geen: 'De tekening overdrijft de speling, zodat je de plek van de as goed ziet.' },
  'gl-start': { geen: 'Zet het toerental op de laagste stand en kijk naar het contact onderin.' },
  'gl-film': { snap: `<p>Hoe kan dunne olie een zware as optillen? Denk aan een waterskiër.</p>
      <div data-uh-anim="tr-waterski"></div>
      <p>De draaiende as trekt olie de smalle spleet in. Daar loopt de druk op, net als onder de ski.</p>` },
  'gl-kromme': { geen: 'Verander het toerental en volg het punt in het diagram.' },
  vervolg: [
    { naar: '../mechanismenlab/index.html', tekst: 'Lagers, koppelingen en mechanismen', waarom: 'Daar bekijk je de lagers en koppelingen die een as dragen en verbinden.' }
  ]
};
