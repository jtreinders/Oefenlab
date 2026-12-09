/* Hetzelfde Teclu-silhouet in 3D. De maker van de scène beheert
   materialen, belichting, opruimen en de didactische stromen. */
export function bouwTeclu(T, voegToe, {lucht=.5, doorsnede=false, onderdelen=false}={}) {
  const chroom = '#aebbc6', donker = '#28333d', rood = '#9b5149';
  const cil = (boven, onder, hoogte, x, y, z, kleur, glans = .2) =>
    voegToe(new T.CylinderGeometry(boven,onder,hoogte,40),kleur,x,y,z,1,glans);
  const doos = (r,h,kleur,x,y,z,glans=.2) => cil(r,r,h,x,y,z,kleur,glans);
  const aanwijzen = (object,id) => {if(onderdelen) object.userData.pick=id; return object;};
  cil(.61,.67,.15,0,.09,0,'#788793');
  cil(.53,.61,.09,0,.21,0,chroom,.4);
  doos(.105,.69,chroom,0,.55,0,.35);
  const profiel = [[.333,.79],[.35,.86],[.27,1.08],[.18,1.33],[.113,1.55],[.105,2.29]]
    .map(([r,y])=>new T.Vector2(r,y));
  aanwijzen(voegToe(new T.LatheGeometry(profiel,48),chroom,0,0,0,doorsnede?.28:1,.36),'chimney');
  // De donkere luchtopeningen zitten in de kap direct boven de regelring.
  aanwijzen(doos(.337,.086,'#8596a3',0,.809,0,.24),'air');
  for(const hoek of [0,Math.PI/2,Math.PI,3*Math.PI/2]) {
    const lip = aanwijzen(doos(.068,.023,donker,.347*Math.sin(hoek),.817,.347*Math.cos(hoek),0),'openings');
    lip.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(hoek),0,Math.cos(hoek)));
    lip.scale.set(.55+.45*lucht,1,.48);
  }
  aanwijzen(doos(.362,.075,'#828f99',0,.733,0,.3),'air');
  for(let i=0;i<32;i++) {
    const hoek=i*Math.PI/16;
    const nerf=aanwijzen(voegToe(new T.BoxGeometry(.012,.036,.012),'#4d5b66',.359*Math.sin(hoek),.733,.359*Math.cos(hoek),1,.1),'air');
    nerf.rotation.y=hoek;
  }
  aanwijzen(doos(.135,.139,donker,0,2.31,0,.1),'chimney');
  const mond = voegToe(new T.TorusGeometry(.098,.019,10,40),'#687680',0,2.383,0,1,.1);
  mond.rotation.x=Math.PI/2;
  const knopAs = cil(.055,.067,.37,-.208,.49,.065,chroom,.35);
  knopAs.rotation.z=Math.PI/2;
  const knop=aanwijzen(doos(.134,.17,donker,-.423,.49,.065,.03),'gas');
  knop.rotation.z=Math.PI/2;
  const inlaat=aanwijzen(cil(.05,.074,.39,.244,.49,0,chroom,.35),'feed');
  inlaat.rotation.z=Math.PI/2;
  for(let i=0;i<4;i++) {
    const ring=aanwijzen(doos(.069,.034,'#75828c',.316+.035*i,.49,0,.25),'feed');
    ring.rotation.z=Math.PI/2;
  }
  const route=new T.CatmullRomCurve3([[.432,.49,0],[.65,.43,.01],[.81,.17,.025],[1.08,.12,.08]].map(p=>new T.Vector3(...p)));
  aanwijzen(voegToe(new T.TubeGeometry(route,20,.054,12,false),rood,0,0,0,1,.02),'feed');
  return 2.384;
}

/* Afgeronde buitenvlam en kleinere binnenkegel, elk met dezelfde mond als voet. */
export function tecluVlam(T, hoogte, straal, binnen = false) {
  const b = binnen ? [[.69,0],[.82,.14],[.73,.32],[.49,.57],[.21,.81],[0,1]]
    : [[.7,0],[.98,.14],[1,.29],[.85,.49],[.61,.68],[.32,.84],[.12,.94],[0,1]];
  return new T.LatheGeometry(b.map(([r,y])=>new T.Vector2(r*straal,y*hoogte)),32);
}
