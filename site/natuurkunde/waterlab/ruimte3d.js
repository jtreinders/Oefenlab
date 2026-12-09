/* Waterlab: dezelfde H₂O-moleculen, buren en fasegrens als in de 2D-loep.
   De extra kijkdiepte dient alleen om het ruimtelijk model te kunnen draaien. */
import {Model, T, RuimteViewer} from '../../gedeeld/ruimte-viewer.js';

const SCH = 1 / 15;                    // 15 px in het 2D-vergrootglas = 1 eenheid in 3D
const O_R = .34, H_R = .22, BOND = .58, HOEK = 104.5 * Math.PI / 180;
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
const key=b=>b.soort;

export function mount(anchor, api) {
  return new RuimteViewer({
    anchor, title: 'Watermoleculen uit het vergrootglas',
    description: 'Dezelfde watermoleculen als in 2D. Rood = zuurstof, wit = waterstof. Afstanden zijn niet op schaal.',
    read() {
      if(api.V.beeld!=='pan'||!api.V.loep)return null;
      const b=api.huidigLoepBeeld(), k=key(b);
      return {key:k,note:b.bijschrift,build(){
        const model=new Model(), mol=Array.from({length:24},()=>h2o(model));
        const links=new T.BufferGeometry();
        const pos=new T.BufferAttribute(new Float32Array(24*3*6),3);
        links.setAttribute('position',pos);
        const afstanden=new T.BufferAttribute(new Float32Array(pos.count),1);
        links.setAttribute('lineDistance',afstanden);
        const lijntjes=new T.LineSegments(links,new T.LineDashedMaterial({color:LIJN,dashSize:.14,gapSize:.1}));
        lijntjes.frustumCulled=false;
        model.g.add(lijntjes);
        if(k==='oppervlak'){
          const vlak=model.mesh(new T.PlaneGeometry(9.5,4.4),'#78b8df',[0,-b.lijn*SCH,0],{side:T.DoubleSide,transparent:true,opacity:.23,depthWrite:false});
          vlak.rotation.x=-Math.PI/2;
          model.label('wateroppervlak',[4.8,-b.lijn*SCH,.8],.45);
        }
        if(k==='leeg') model.label('Hier is geen vloeibaar water',[0,0,0],.48);
        function sync(){
          const f=api.huidigLoepBeeld();
          if(key(f)!==k)return;
          mol.forEach(g=>{g.visible=false;});
          f.deeltjes.forEach(p=>{
            const g=mol[p.i];g.visible=Math.hypot(p.x,p.y)<82;
            g.position.set(p.x*SCH,-p.y*SCH,p.fase==='ijs'?0:p.z*SCH*(p.fase==='damp'?2:1));
            g.rotation.set(p.fase==='ijs'?.28:p.h*.52,0,-p.h);
          });
          let v=0;
          for(const [a,b] of f.buren){
            const A=mol[a].position,B=mol[b].position;
            pos.setXYZ(v,A.x,A.y,A.z);afstanden.setX(v++,0);
            pos.setXYZ(v,B.x,B.y,B.z);afstanden.setX(v++,A.distanceTo(B));
          }
          pos.needsUpdate=true;afstanden.needsUpdate=true;links.setDrawRange(0,v);
        }
        sync();
        return {...model,sync};
      }};
    },
  });
}
