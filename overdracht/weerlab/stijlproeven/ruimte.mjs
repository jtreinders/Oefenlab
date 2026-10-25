import {RuimteViewer,Model,T} from '../../../site/gedeeld/ruimte-viewer.js';
import {terreinhoogte} from '../../../bronnen/weerlab/kern/landschap.mjs';
export function start(host,res){
 let show=false;
 const h=x=>terreinhoogte(x,2500)/500,px=x=>x/2.5-10;
 function build(){const m=new Model();
 // Een geëxtrudeerde doorsnede: de hoogte is over de hele diepte gelijk.
 const shape=new T.Shape();shape.moveTo(-10,-2);shape.lineTo(10,-2);for(let x=50;x>=0;x-=.25)shape.lineTo(px(x),h(x));shape.closePath();
 const geometry=new T.ExtrudeGeometry(shape,{depth:5,bevelEnabled:false,steps:1});geometry.translate(0,0,-2.5);m.mesh(geometry,'#9a8d75');
 // Geologische banden aan beide snijvlakken, illustratief en zonder extra reliëf.
 for(let j=0;j<7;j++){const band=new T.Shape(),lo=j/7,hi=(j+1)/7;for(let x=0;x<=50;x+=.25){const y=-2+(h(x)+2)*hi;if(x===0)band.moveTo(px(x),y);else band.lineTo(px(x),y);}for(let x=50;x>=0;x-=.25)band.lineTo(px(x),-2+(h(x)+2)*lo);band.closePath();for(const z of [-2.505,2.505]){const g=new T.ShapeGeometry(band);m.mesh(g,['#758486','#9c9e88','#b7aa8c','#8d8a74','#c1b597','#9f9e86','#a9ac8e'][j],[0,0,z],{side:T.DoubleSide,roughness:1});}}
 // Toplint met per-vertexkleuren: bos, hooggebergte, sneeuw op berekende koude punten.
 const verts=[],colors=[],snow=res.punten.filter(p=>p.T<=0&&p.z>0),snowline=snow.length?Math.min(...snow.map(p=>p.z)):Infinity;
 for(let x=12;x<50;x+=.25){const a=px(x),b=px(x+.25),ya=h(x),yb=h(x+.25);for(const [xx,yy,z] of [[a,ya,-2.5],[a,ya,2.5],[b,yb,2.5],[a,ya,-2.5],[b,yb,2.5],[b,yb,-2.5]]){verts.push(xx,yy+.02,z);const c=new T.Color(yy*500>=snowline?'#ecf1eb':yy>3.2?'#8b9383':x<26?'#738d55':'#a4a56a');colors.push(c.r,c.g,c.b);}}
 const top=new T.BufferGeometry();top.setAttribute('position',new T.Float32BufferAttribute(verts,3));top.setAttribute('color',new T.Float32BufferAttribute(colors,3));top.computeVertexNormals();m.g.add(new T.Mesh(top,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide})));
 m.box([4.8,.13,5.04],'#3b94ad',[-7.6,.01,0],{roughness:.28,metalness:.12});m.box([.16,.08,5.06],'#dfd0a6',[-5.17,.02,0]);
 let seed=7;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<130;i++){const x=12.6+rand()*35;if(h(x)>3.2||(x>26&&rand()>.32))continue;const z=-2.3+rand()*4.6,y=h(x),r=.1+rand()*.07;m.rod([px(x),y,z],[px(x),y+.4,z],.025,'#66583f');m.mesh(new T.ConeGeometry(r,.55,7),'#3b6549',[px(x),y+.45,z]);}
 // Beek en grondwater in de richting van afnemende hoogte/druk.
 for(let x=24;x>12.3;x-=.35)m.rod([px(x),h(x)+.06,.45+Math.sin(x)*.12],[px(x-.35),h(x-.35)+.06,.45+Math.sin(x-.35)*.12],.045,'#328bac');
 if(show){m.arrow([2,-1.55,2.54],[-4.8,-1.55,2.54],'#277b9f',.04);m.arrow([-3,-.15,2.54],[-3,-1.4,2.54],'#277b9f',.035);m.arrow([-3,h(17.5)+.7,1],[-3,h(17.5)+1.6,1],'#2d7843',.035);m.arrow([-8,7,0],[-6,5.5,0],'#be6c24',.05);}
 const wet=res.punten.filter(p=>p.regen>.003);for(const p of wet.filter((_,i)=>i%7===0)){const x=px(p.x),y=h(p.x)+1.55;for(let j=0;j<4;j++)m.mesh(new T.SphereGeometry(.3+rand()*.12,12,8),'#e5e9e3',[x+(j-1.5)*.23,y+rand()*.2,-.25],{roughness:1});for(let j=0;j<3;j++){const xx=x+(j-1)*.12;if(p.T<=0)m.ball(.035,'#f7fcff',[xx,y-.65,-.25]);else m.rod([xx,y-.4,-.25],[xx,y-.9,-.25],.012,'#387f9e');}}
 m.label('Zee',[-8,.3,2.7],.32);m.label('2500 m',[.4,5.4,2.5],.32);m.label('Grondwater · schematisch',[1,-1.6,2.7],.28);return m;
 }
 const viewer=new RuimteViewer({anchor:host,title:'Landschapsblok',description:'Sleep om te draaien. Gebruik de knoppen of pijltjestoetsen, +, − en Home. De doorsnede is naar achteren doorgetrokken; lucht gaat over de berg.',read:()=>({key:'2500-aanlandig-'+show,build})});
 // De gedeelde viewer meldt contextverlies, deze proef schakelt ook direct terug.
 const baseFit=viewer.fit.bind(viewer);viewer.fit=()=>{baseFit();if(viewer.camera){viewer.camera.position.copy(viewer.controls.target).add(new T.Vector3(-.35,.55,1).normalize().multiplyScalar(viewer.distance));viewer.controls.update();}};
 const original=viewer.init.bind(viewer);viewer.init=()=>{original();viewer.renderer.setClearColor('#dce9e9');viewer.scene.children.filter(o=>o.isDirectionalLight).forEach(o=>o.position.set(-10,15,10));viewer.renderer.domElement.addEventListener('webglcontextlost',()=>{viewer.setMode('2d');viewer.panel.hidden=false;viewer.status.textContent='WebGL is onderbroken. Je ziet nu hetzelfde landschap in 2D.';});};
 window.addEventListener('stijl-processen',e=>{show=e.detail;if(viewer.mode==='3d'&&viewer.renderer)viewer.update();});
 viewer.setMode('3d');window.stijlViewer=viewer;
}
