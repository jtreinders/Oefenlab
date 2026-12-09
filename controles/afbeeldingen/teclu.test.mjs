import assert from 'node:assert/strict';
import {test} from 'node:test';
import {branderSVG,branderToestand} from '../../site/gedeeld/brander.js';
import {tecluLijf} from '../../site/gedeeld/teclu-beeld.js';
import {bouwTeclu} from '../../site/gedeeld/teclu-ruimte.js';
import * as T from '../../site/gedeeld/three/three.module.min.js';

test('Teclu-vorm in alle vlamstanden en vaste ankers voor bestaande opstellingen', () => {
  for (const [lucht,gas,soort] of [[0,0,'uit'],[0,1,'geel'],[.5,1,'blauw'],[1,1,'ruisend']]) {
    const svg=branderSVG({lucht,gas,los:true,x:180,y:251,schaal:.5});
    assert.match(svg,/translate\(130 76\) scale\(0.5\)/);
    assert.match(svg,/data-brander-model="teclu"/);
    assert.equal(branderToestand(lucht,gas).soort,soort);
    assert.equal(/fill="url\(#blb/.test(svg),gas>0);
  }
  assert.match(branderSVG({labels:true}),/schoorsteen.*schouw.*luchtinlaat.*luchtregelring.*gasregelaar.*gasinlaat/s);
});
test('Meerdere branders gebruiken unieke SVG-verlopen en de leerlaag is optioneel', () => {
  const links=tecluLijf(), rechts=tecluLijf({slang:false,gas:1,stroom:0});
  const ids = svg => Array.from(svg.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
  assert.ok(ids(links).length > 2);
  assert.ok(ids(links).every(id=>!ids(rechts).includes(id)));
  assert.doesNotMatch(links,/stroke-dasharray/);
  assert.match(rechts,/stroke-dasharray/);
  assert.doesNotMatch(rechts,/#743e39/);
});
test('3D houdt de vijf herkenbare onderdelen en de doorsnede selecteerbaar', () => {
  const delen = [];
  const mond = bouwTeclu(T, (geom,kleur,x,y,z,opacity)=>{
    const mesh = new T.Mesh(geom, new T.MeshBasicMaterial({color:kleur}));
    mesh.position.set(x,y,z);
    delen.push({mesh,opacity});return mesh;
  }, {lucht:0, doorsnede:true, onderdelen:true});
  assert.equal(mond,2.384);
  assert.deepEqual(new Set(delen.map(d=>d.mesh.userData.pick).filter(Boolean)), new Set(['air','chimney','openings','gas','feed']));
  assert.ok(delen.some(d=>d.mesh.userData.pick==='chimney' && d.opacity<1));
  assert.ok(delen.some(d=>d.mesh.geometry.type==='LatheGeometry'));
});
