import {T,Model} from './ruimte-viewer.js';
import {bouwTeclu,tecluVlam} from './teclu-ruimte.js';
const nf=n=>Number(n).toLocaleString('nl-NL',{maximumFractionDigits:2});
const glass={transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false};

// Volumetrische modellen voor de bestaande, van brongegevens voorziene SVG's.
// De berekeningen en de voortgang van de oorspronkelijke proef blijven leidend.
export function apparatusModel(list){
  const model=new Model();let index=0;
  for(const {kind,data:s} of list){
    const m=new Model(),t=Number(s.t||0),water=s.filt||s.liq||'#a2c9eb';
    const tube=(x,y,r=.28,h=2,color=water,level=.75)=>{
      const g=m.mesh(new T.CylinderGeometry(r,r,h,40,1,true),'#b5d9ec',[x,y,0],glass);g.renderOrder=6;
      const fill=Math.max(.001,h*level);m.mesh(new T.CylinderGeometry(r*.94,r*.94,fill,32),color,[x,y-h/2+fill/2,0],{transparent:true,opacity:.75});
      m.mesh(new T.CylinderGeometry(r,r,.035,32),'#b5d9ec',[x,y-h/2,0],glass);
    };
    const beaker=(x,y,fill=.5,color=water)=>tube(x,y,.85,1.5,color,fill);
    const flask=(x,y,color=water,level=.4)=>{
      const points=[new T.Vector2(.75,-.7),new T.Vector2(.8,-.6),new T.Vector2(.22,.55),new T.Vector2(.22,.9)];
      const g=m.mesh(new T.LatheGeometry(points,48),'#b5d9ec',[x,y,0],glass);g.renderOrder=6;
      const h=Math.max(.02,Math.min(1.1,level));m.mesh(new T.CylinderGeometry(.75-h*.4,.74,h,40),color,[x,y-.69+h/2,0],{transparent:true,opacity:.8});
    };
    const burner=(x,y)=>{
      const schaal=.28, mond=bouwTeclu(T,(geom,kleur,cx,cy,cz,opacity,glans)=>{
        const vorm=m.mesh(geom,kleur,[x+cx*schaal,y+cy*schaal,cz*schaal],{opacity,transparent:opacity<1,metalness:glans});
        vorm.scale.setScalar(schaal);return vorm;
      });
      m.mesh(tecluVlam(T,.36,.115),'#4f8ff0',[x,y+schaal*mond,0],{transparent:true,opacity:.62});
      m.mesh(tecluVlam(T,.18,.073,true),'#aedbff',[x,y+schaal*mond,0],{transparent:true,opacity:.8});
    };
    if(kind==='filtreren'){
      const funnel=m.mesh(new T.CylinderGeometry(.9,.12,1.1,48,1,true),'#b5d9ec',[0,1.3,0],glass);funnel.renderOrder=6;
      m.mesh(new T.CylinderGeometry(.82,.08,1,48,1,true),'#fff8eb',[0,1.3,0],{side:T.DoubleSide});
      m.rod([0,.75,0],[0,.1,0],.075,'#b5d9ec',glass);flask(0,-1,water,.1+t*.65);
      if(t<1)m.mesh(new T.CylinderGeometry(.65*(1-t)+.08,.08,.65*(1-t)+.02,40),s.liq||'#b9a987',[0,1.0+.3*(1-t),0],{transparent:true,opacity:.7});
      if(t>0)for(let k=0;k<12;k++){const a=k*2.4,r=.2*Math.sqrt(k/12);m.ball(.04,s.res||'#a68a62',[Math.cos(a)*r,.89+Math.sin(k)*.02,Math.sin(a)*r]);}
      if(t>0&&t<1)m.rod([0,.1,0],[0,-.8,0],.025,water);
      if(s.labels){m.label('filter',[1.3,1.6,0],.3);m.label('residu',[1.3,.9,0],.3);m.label('filtraat',[1.5,-1.4,0],.3);}
    }else if(kind==='bezinken'){
      tube(-.8,0,.4,2.8,s.liq||'#b9a987',.75);tube(.8,0,.4,2.8,'#d6e9f3',.75);
      const h=.35*Math.max(.02,t);m.mesh(new T.CylinderGeometry(.375,.375,h,28),s.sed||'#9b7b52',[.8,-1.38+h/2,0]);
      m.arrow([-.25,.1,0],[.25,.1,0],'#55647e');if(s.labels){m.label('helder',[1.6,.6,0],.3);m.label('neerslag',[1.5,-1.3,0],.3);}
    }else if(kind==='centrifugeren'){
      m.mesh(new T.CylinderGeometry(1.55,1.6,.55,48),'#a8bbce',[0,-.4,0]);m.mesh(new T.TorusGeometry(1.5,.06,12,64),'#657f97',[0,-.1,0]).rotation.x=Math.PI/2;
      m.rod([0,-.2,0],[0,.3,0],.12,'#657f97');
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+t*4*Math.PI,x=Math.cos(a),z=Math.sin(a);m.rod([0,.2,0],[x*1.25,.1,z*1.25],.04,'#657f97');
        const v=m.mesh(new T.CylinderGeometry(.14,.14,.75,28),'#d7e8f2',[x*1.2,-.05,z*1.2],glass);v.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-x*.55,.6,-z*.55).normalize());
        m.ball(.13,t>=1?'#8c6a3f':'#c4a77d',[x*1.4,-.3,z*1.4]);
      }
      if(t>=1)m.label('zware deeltjes aan de buitenkant',[0,-1.3,0],.32);
    }else if(kind==='indampen'){
      m.mesh(new T.LatheGeometry([new T.Vector2(0,-.1),new T.Vector2(.8,-.05),new T.Vector2(1.1,.25)],48),'#f8f4e8',[0,.6,0],{side:T.DoubleSide});
      if(t<.9)m.mesh(new T.CylinderGeometry(.85,.75,Math.max(.015,.18*(1-t)),40),'#83bce0',[0,.65,0],{transparent:true,opacity:.7});
      if(t>.6)for(let i=0;i<10;i++)m.box([.09,.09,.09],'#eee9d9',[Math.cos(i*2.4)*.6,.72,Math.sin(i*2.4)*.6]);
      burner(0,-1);if(s.labels)m.label('water verdampt · zout blijft achter',[0,1.7,0],.3);
    }else if(kind==='destilleren'){
      m.ball(.75,'#b5d9ec',[-2,0,0],glass);m.mesh(new T.CylinderGeometry(.21,.21,1,32,1,true),'#b5d9ec',[-2,.9,0],glass);
      m.ball(.6,s.liq||'#d79595',[-2,-.15,0],{transparent:true,opacity:.7});
      m.rod([-1.9,1.25,0],[2.1,-.25,0],.09,'#b5d9ec',glass);m.rod([-.7,.8,0],[1.65,-.08,0],.26,'#82badb',glass);
      if(s.labels){m.arrow([1.4,-.1,.35],[-.5,.65,.35],'#1d4fd8',.035);m.label('koelwater',[.7,1.4,0],.32);}
      beaker(2.1,-1.3,.05+t*.45,'#b8dbee');burner(-2,-1.8);m.rod([-2,1.1,0],[-2,2.1,0],.045,'#c2410c');
      if(s.temp!=null)m.label(nf(s.temp)+' °C',[-2,2.5,0],.32);if(s.labels){m.label('residu',[-3,-.7,0],.3);m.label('destillaat',[2.2,-2.4,0],.3);}
    }else if(kind==='extraheren'||kind==='adsorberen'){
      beaker(0,-.1,.7,kind==='adsorberen'?'#d6e5eb':t>.5?'#a66b3b':'#b8dbee');
      for(let i=0;i<18;i++){const a=i*2.4,r=.55*Math.sqrt(i/18);m.ball(.07,kind==='adsorberen'?'#333c47':'#876340',[Math.cos(a)*r,-.6,Math.sin(a)*r]);}
      if(s.labels)m.label(kind==='adsorberen'?'kleurstof hecht aan het oppervlak':'oplosbare stof gaat naar het oplosmiddel',[0,1.5,0],.3);
    }else if(kind==='capillair'){
      const d=s.d||1,k=s.liq==='water'?1:-.47,h=Math.min(150,120/d)*k/60,r=Math.max(6,d*9)/120,color=s.liq==='water'?'#528cdb':'#a6acb8';
      beaker(0,-.7,.5,color);m.mesh(new T.CylinderGeometry(r+.025,r+.025,3.7,40,1,true),'#b5d9ec',[0,.65,0],glass);
      const bottom=-1.4,top=h-.7;m.mesh(new T.CylinderGeometry(r,r,top-bottom,32),color,[0,(top+bottom)/2,0],{transparent:true,opacity:.8});
      const meniscus=[new T.Vector2(0,top-k*.045),new T.Vector2(r*.75,top),new T.Vector2(r,top+k*.025)];m.mesh(new T.LatheGeometry(meniscus,40),color,[0,0,0],{side:T.DoubleSide});
      m.label((k>0?'stijgt ':'zakt ')+nf(3/d*Math.abs(k))+' cm',[1.5,top,0],.32);m.label('buisdiameter '+nf(d)+' mm',[0,3,0],.32);
    }else if(kind==='maatcilinder'){
      const h=3.8,fill=Math.max(0,Math.min(1,s.lev/s.cap));tube(0,0,.55,h,'#96bfe9',fill);m.box([1.6,.12,1.6],'#c0d4e4',[0,-h/2-.1,0]);
      for(let k=0;k<=10;k++){const y=-h/2+k/10*h;m.rod([-.58,y,0],[-.42,y,.38],.012,'#16233b');if(k%2===0)m.label(nf(k/10*s.cap),[.85,y,0],.22);}
      if(s.stone)m.ball(.3,'#7d7f80',[0,-h/2+.3,0]);m.label('mL',[0,h/2+.45,0],.32);
    }else if(kind==='trekdraad'){
      const len=2*(1+Number(s.stretch||0));m.box([2.2,.2,1],'#8ba0b5',[0,2,0]);m.rod([0,1.9,0],[0,1.9-len,0],.025,'#667e92');m.box([.8,.6,.8],'#72899d',[0,1.6-len,0]);if(s.m)m.label('m = '+s.m,[1,1.6-len,0],.3);
    }
    m.g.position.x=index*7;model.g.add(m.g);model.labels.push(...m.labels);index++;
  }
  model.g.position.x=-(index-1)*3.5;return model;
}
