/* Waterlab: de moleculen uit het vergrootglas in 3D (gedeeld/ruimte-viewer.js).
   Het 2D-beeld blijft de bron: dezelfde moleculen, dezelfde fase, dezelfde beweging.
   - ijs: drie lagen van het zeshoekige rooster, met stippellijnen tussen de buren (en tussen de lagen);
   - water: de moleculen uit het vergrootglas, met een eigen diepte;
   - boven het water: de paar gasmoleculen.
   Gebruik: mount(svg, api) vanuit waterlab.js. */
import {Model, T, RuimteViewer} from '../../gedeeld/ruimte-viewer.js';

const SCH = 1 / 15;                    // 15 px in het 2D-vergrootglas = 1 eenheid in 3D
const O_R = .34, H_R = .22, BOND = .58, HOEK = 104.5 * Math.PI / 180;
const LAAG = 1.45;                      // afstand tussen de ijslagen
const RODE = '#ef6a6a', WIT = '#f4f4f0', STAAF = '#71849a', LIJN = 0x7d96ad;

/* één H2O-molecuul, in het vlak van de groep; draaien gebeurt met de groep */
function h2o(model) {
  const g = new T.Group();
  const o = new T.Mesh(new T.SphereGeometry(O_R, 20, 14), model.mat(RODE)); o.userData.element = 'O'; g.add(o);
  for (const s of [-1, 1]) {
    const a = s * HOEK / 2, p = [Math.cos(a) * BOND, Math.sin(a) * BOND, 0];
    const h = new T.Mesh(new T.SphereGeometry(H_R, 16, 12), model.mat(WIT)); h.position.set(...p); h.userData.element = 'H'; g.add(h);
    const rod = model.rod([0, 0, 0], p, .06, STAAF); model.g.remove(rod); g.add(rod);
  }
  model.g.add(g); return g;
}
function stippel(model, a, b) {
  const geo = new T.BufferGeometry().setFromPoints([new T.Vector3(...a), new T.Vector3(...b)]);
  const l = new T.Line(geo, new T.LineDashedMaterial({color: LIJN, dashSize: .12, gapSize: .09})); l.computeLineDistances(); model.g.add(l);
}
/* vaste diepte per molecuul, zodat het water een klont wordt en geen plat schijfje */
const diepte = Array.from({length: 40}, (_, i) => { const f = Math.sin(i * 12.9898) * 43758.5453 % 1; return (f + 1) % 1 * 1.8; });

export function mount(anchor, api) {
  const stand = () => {
    const {V, S} = api;
    if (V.beeld !== 'pan' || !V.loep) return null;
    if (V.kijk === 'lucht') return api.heeftWater() ? 'lucht' + (S.T >= 99.9 ? 4 : S.T > 60 ? 2 : 1) : 'leeg';
    if (S.ijs / (api.M - S.damp) > .5) return 'ijs';
    return api.heeftWater() || S.ijs > 0 ? 'water' : 'leeg';
  };
  const NOTE = {
    ijs: 'IJs: de moleculen zitten op vaste plaatsen, in een zeshoekig patroon. Ze trillen alleen een beetje. Draai het beeld: van boven zie je de zeshoeken.',
    water: 'Water: de moleculen zitten dicht op elkaar, maar bewegen langs elkaar.',
    leeg: 'Hier zijn geen watermoleculen te zien.',
  };
  const viewer = new RuimteViewer({
    anchor, title: 'Watermoleculen uit het vergrootglas',
    description: 'De moleculen uit het vergrootglas in 3D: rood = zuurstof, wit = waterstof. Sleep om te draaien, of gebruik de knoppen of de pijltjestoetsen.',
    read() {
      const k = stand(); if (!k) return null;
      return {key: k, note: k.startsWith('lucht') ? 'Waterdamp: de moleculen zitten ver uit elkaar en bewegen vrij door de lucht.' : NOTE[k], build() {
        const model = new Model(), mol = [];
        if (k === 'ijs') {
          // een kleiner stuk rooster dan in 2D (twee ringen zeshoeken), in twee lagen: zo blijft het patroon te zien
          const {HEX, BURES} = api, binnen = HEX.map(p => Math.hypot(p.x, p.y) < 33), Z = [-LAAG / 2, LAAG / 2];
          Z.forEach((z, l) => {
            HEX.forEach((p, i) => { if (!binnen[i]) return; const g = h2o(model); g.rotation.z = p.k ? Math.PI / 6 : Math.PI * 7 / 6;
              mol.push({g, x: p.x * 1.45 * SCH, y: -p.y * 1.45 * SCH, z, i: i + l * 97}); });
            for (const [i, j] of BURES) if (binnen[i] && binnen[j]) { const a = HEX[i], b = HEX[j]; stippel(model, [a.x * 1.45 * SCH, -a.y * 1.45 * SCH, z], [b.x * 1.45 * SCH, -b.y * 1.45 * SCH, z]); }
          });
          HEX.forEach((p, i) => { if (binnen[i] && p.k) stippel(model, [p.x * 1.45 * SCH, -p.y * 1.45 * SCH, Z[0]], [p.x * 1.45 * SCH, -p.y * 1.45 * SCH, Z[1]]); });
          model.label('ijs: vaste plaatsen', [0, 4.2, 0], .6);
        } else if (k === 'water') {
          api.VL.forEach((m, i) => mol.push({g: h2o(model), m, z: diepte[i] - .9}));
          model.label('water: langs elkaar', [0, 5, 0], .6);
        } else if (k.startsWith('lucht')) {
          api.GASM.slice(0, +k.slice(5)).forEach((m, i) => mol.push({g: h2o(model), m, z: (diepte[i + 30] - .9) * 3}));
          model.label('waterdamp: ver uit elkaar', [0, 4.2, 0], .6);
          // een doorzichtige bol als grens, zodat je ziet hoe leeg het is
          model.mesh(new T.SphereGeometry(5.2, 32, 20), '#c9dcef', [0, 0, 0], {transparent: true, opacity: .07, depthWrite: false});
        } else {
          model.label('geen water', [0, 0, 0], .6);
        }
        function sync() {
          const t = performance.now() / 1000, tril = api.stil() || api.V.pauze ? 0 : Math.min(1, Math.max(.15, (api.S.T + 40) / 60)) * .1;
          for (const q of mol) {
            if (q.m) { q.g.position.set(q.m.x * SCH, -q.m.y * SCH, q.z); q.g.rotation.z = -q.m.h; q.g.rotation.x = q.m.h * .7; }
            else q.g.position.set(q.x + Math.sin(t * 9 + q.i * 1.7) * tril, q.y + Math.cos(t * 8 + q.i * 2.3) * tril, q.z + Math.sin(t * 7 + q.i) * tril);
          }
        }
        sync();
        return {...model, sync};
      }};
    },
  });
  return viewer;
}
