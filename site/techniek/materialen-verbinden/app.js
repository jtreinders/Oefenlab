/* Materialen kiezen en verbinden – koppelt kern, beeld en uitleg aan de motor van de onderbouwroutes. */
import * as K from './kern.js';
import {teken} from './beeld.js';
import {WALK} from './uitleg.js';
import '../../gedeeld/uitleghulp.js';   // vóór de hulpteksten: die melden er hun animaties aan
import {HULP} from './uitleghulp.js';
import {FOTO} from './fotos.js';
import {startRoute} from '../onderbouw/route.js';
const MATS = K.IDS.map(id => [id, K.Naam(id) + (K.MAT[id].kort ? ` (${K.MAT[id].kort})` : '')]), hoofd = t => t[0].toUpperCase() + t.slice(1);

startRoute({
  app: 'materialen-verbinden', onderdelen: K.ONDERDELEN, walk: WALK, hulp: HULP, teken, maakVraag: K.maakVraag,
  start: () => ({beeld: {scene: 'groepen'}, titel: 'Vijf groepen materialen', tekst: 'Kies een onderdeel.'}),
  foto: B => B.scene === 'verbinding' ? FOTO[B.id] : undefined,
  vrij: {
    begin: {scene: 'proef', proef: 'buigen', a: 'pp', b: 'vuren', prod: 'pan', mat: 'alu', verb: 'schroef', doe: 'maken'},
    scenes: [{id: 'proef', n: 'Materialen testen', t: 'Kies twee materialen en een proef.'}, {id: 'product', n: 'Maak een product', t: 'Kies een product en een materiaal. Haalt het alle eisen?'}, {id: 'verb', n: 'Verbindingen maken', t: 'Kies een verbinding, bekijk hem van binnen en trek eraan.'}],
    bediening: (V, s) => s.id === 'proef' ? [{soort: 'lijst', k: 'proef', label: 'Proef', opties: Object.entries(K.PROEF).map(([k, p]) => [k, p.n])}, {soort: 'lijst', k: 'a', label: 'Materiaal links', opties: MATS}, {soort: 'lijst', k: 'b', label: 'Materiaal rechts', opties: MATS}, {soort: 'doe', label: 'Doe de proef nog eens', hoofd: true, doe: V => { V.herstart = true; }}]
      : s.id === 'product' ? [{soort: 'lijst', k: 'prod', label: 'Product', opties: Object.entries(K.PRODUCT).map(([k, p]) => [k, hoofd(p.naam)])}, {soort: 'lijst', k: 'mat', label: 'Materiaal', opties: MATS}]
      : [{soort: 'lijst', k: 'verb', label: 'Verbinding', opties: K.VIDS.map(v => [v, K.VERB[v].naam]), na: V => { V.herstart = true; }}, {soort: 'knoppen', k: 'doe', label: 'Bekijk', opties: [['maken', 'Maken'], ['stil', 'Van binnen'], ['trek', 'Lostrekken'], ['schuif', 'Schuiven']], na: V => { V.herstart = true; }}],
    toestand: (V, s) => {
      if (s.id === 'proef') { const P = K.PROEF[V.proef], L = [V.a, V.b], sl = V.proef + V.a + V.b, nieuw = V.sl !== sl; V.sl = sl;
        return {beeld: {scene: 'proef', proef: V.proef, ids: L, herstart: nieuw || V.herstart}, titel: P.n, tekst: P.t, rijen: L.map(id => [K.Naam(id), P.w(id)]), uit: {buigen: 'De latten zijn even lang, breed en dik. Alleen het materiaal verschilt. Hoe minder ver hij buigt, hoe stijver het materiaal.', wegen: 'De blokken zijn even groot. Het verschil in massa komt door de dichtheid.', stroom: 'Metalen geleiden stroom. Hout, glas en de meeste kunststoffen niet.', warmte: 'Een materiaal dat warmte slecht doorgeeft, is goed voor een handvat.', vallen: 'Een bros materiaal breekt zonder eerst te buigen. Taai materiaal deukt of veert terug.', buiten: L.map(id => `<b>${K.Naam(id)}:</b> ${K.MAT[id].jaar}`).join('<br>')}[V.proef]}; }
      if (s.id === 'product') { const k = K.keur(V.prod, V.mat); return {beeld: {scene: 'product', prod: V.prod, mat: V.mat}, titel: hoofd(K.PRODUCT[V.prod].naam), tekst: K.MAT[V.mat].herken, soort: k.goed ? 'good' : 'bad', uit: k.goed ? `<b>Geschikt.</b> ${K.Naam(V.mat)} haalt alle eisen. Zoek ook een tweede materiaal dat kan.` : `<b>Niet geschikt.</b> ${k.fout.map(x => x.mis).join(' ')}`}; }
      const W = K.VERB[V.verb], kr = V.doe === 'trek' || V.doe === 'schuif' ? V.doe : '';
      return {beeld: {scene: 'verbinding', id: V.verb, naam: true, stil: V.doe === 'stil', kracht: kr, herstart: V.herstart}, titel: W.naam, tekst: V.doe === 'stil' ? 'Klik op een onderdeel in de doorsnede.' : W.wat, soort: kr ? W[kr] ? 'good' : 'bad' : 'info', rijen: [['geschikt voor', W.mat], ['weer los te maken?', W.los]], uit: kr ? `<b>${W[kr] ? 'Houdt.' : 'Laat los.'}</b> ${kr === 'trek' ? W.trekt : W.schuift}` : `<b>Zo maak je het:</b><ol style="margin:4px 0 0;padding-left:1.3em">${W.stap.map(x => `<li>${x}</li>`).join('')}</ol>`};
    }
  }
});
