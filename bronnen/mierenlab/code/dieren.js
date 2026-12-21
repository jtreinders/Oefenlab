/* Group wildlife combat. No DOM; one call to stap per simulation tick. */
'use strict';
const DIEREN = (() => {
  const soorten = {
    bladluis: { naam:'bladluis', hp:46, voer:35, rand:.99 },
    spin: { naam: 'spin', hp: 160, voer: 90, rand: 1.45 },
    rups: { naam: 'rups', hp: 88, voer: 63, rand: 1.13 },
    mierenleeuw: { naam: 'mierenleeuw', hp: 115, voer: 78, rand: 2.3 },
  };
  const afstand = (x, y, b) => Math.hypot(x - b.x, y - b.y);
  const levend = a => a && a.hp > 0 && a.loc === 'o' && a.c === 0;
  const levendDier = a => a && (a.hp == null || a.hp > 0);
  function dier(S, soort, i) {
    if (soort === 'spin') return S.spin;
    if (soort === 'rups') return S.rups;
    if (soort === 'bladluis') return S.bladluis;
    if (soort === 'mierenleeuw') return S.opp?.kuilen?.[i];
    return null;
  }
  function doel(S, soort, i) {
    const d = dier(S,soort,i);
    if (!levendDier(d)) return null;
    const soortData = soorten[soort];
    return {soort,i,x:d.x,y:d.y,hp:d.hp??soortData.hp,max:d.max??soortData.hp};
  }
  function doelen(S) {
    if (!S) return [];
    return [doel(S,'spin',0),doel(S,'rups',0),doel(S,'bladluis',0),
      ...(S.opp?.kuilen??[]).map((_,i)=>doel(S,'mierenleeuw',i))].filter(Boolean);
  }
  function valAan(S, soort, i=0) {
    if (!S||S.afgelopen||S.dierAanval) return false;
    const a=doel(S,soort,i), g=S.mieren.find(m=>m.id===S.geel);
    if (!a||!levend(g)||!S.volgers?.size||afstand(a.x,a.y,g)>24) return false;
    const groep=S.mieren.filter(m=>levend(m)&&m.id!==g.id&&S.volgers.has(m.id)&&afstand(g.x,g.y,m)<19)
      .sort((u,v)=>afstand(a.x,a.y,u)-afstand(a.x,a.y,v)).slice(0,16).map(m=>m.id);
    // Yellow ant plus at least two recruited allies.
    if(groep.length<2)return false;
    S.dierAanval={soort,i,groep,start:S.t,x:a.x,y:a.y};
    return true;
  }
  function stop(S) { if(S)S.dierAanval=null; }
  function bezig(S,a){
    const s=S?.dierAanval;
    return !!s&&levend(a)&&a.id!==S.geel&&S.volgers?.has(a.id)&&s.groep.includes(a.id);
  }
  function veilig(S,x,y,api){
    return (!api.vrij||api.vrij(x,y))&&
      !(S.opp?.kuilen??[]).some(p=>afstand(x,y,p)<p.r+.31);
  }
  function stuur(S,a,tx,ty,api){
    const h=Math.atan2(ty-a.y,tx-a.x), sp=(a.kaste==='s'?.28:.30)*(S.regen>0?.6:1);
    // Candidate steps can skirt irregular stones, but must never enter a pit.
    for(const delta of [0,.48,-.48,.93,-.93,1.52,-1.52,2.1,-2.1]){
      const hoek=h+delta,x=a.x+Math.cos(hoek)*sp,y=a.y+Math.sin(hoek)*sp;
      if(veilig(S,x,y,api)){a.x=x;a.y=y;a.hoek=hoek;return;}
    }
  }
  function stap(S,api={}) {
    const aanval=S.dierAanval;if(!aanval)return;
    const {soort,i}=aanval, d=dier(S,soort,i), g=S.mieren.find(a=>a.id===S.geel);
    if(!levendDier(d)||!levend(g)||S.afgelopen){stop(S);return;}
    const v=soorten[soort], team=S.mieren.filter(a=>bezig(S,a)), rand=soort==='mierenleeuw'?Math.max(v.rand,d.r+.61):v.rand;
    if(team.length<2||S.t-aanval.start>690){
      stop(S);api.bericht?.(team.length<2?'Te weinig mieren om het dier aan te vallen.':'De mieren keren terug: ze kwamen niet bij het dier.','info');return;
    }
    aanval.x=d.x;aanval.y=d.y;
    let kracht=0,nabij=0;const terras=[];
    for(const a of team){
      const r=afstand(d.x,d.y,a);
      if(a.vecht) continue;
      if(r<=rand+1.1 && r>=rand-.42){
        a.hoek=Math.atan2(d.y-a.y,d.x-a.x);
        nabij++;kracht+=a.kaste==='s'?1.5:.85;terras.push(a);
      }else{
        const h=Math.atan2(a.y-d.y,a.x-d.x);
        stuur(S,a,d.x+Math.cos(h)*(rand+.15),d.y+Math.sin(h)*(rand+.15),api);
      }
    }
    if(nabij>=2&&afstand(d.x,d.y,g)<=rand+2.6){nabij++;kracht+=g.kaste==='s'?1.1:.7;}
    aanval.nabij=nabij;
    if(nabij<3||S.t%4!==0)return;
    d.max??=v.hp;d.hp=Math.max(0,(d.hp??d.max)-kracht*1.7);
    if(d.hp===0){
      const {x,y}=d;
      if(soort==='spin'){
        S.spin=null;S.spinWacht=4000;
      }else if(soort==='rups')S.rups=null;
      else if(soort==='bladluis')S.bladluis=null;
      else S.opp.kuilen.splice(i,1);
      stop(S);
      api.voer?.(x,y,v.voer);
      api.bericht?.('De '+v.naam+' is verslagen! Breng het voedsel naar je nest.','goed');
      api.geluid?.('dood');
    }else if(soort!=='spin'&&S.t%40===0&&terras.length){
      const a=terras[(S.t/40)%terras.length];
      a.hp-=soort==='mierenleeuw'?2:1;
      if(a.hp<=0)api.sterf?.(a,'geraakt door de '+v.naam);
    }
  }
  return {doelen,valAan,bezig,stap,stop};
})();
if(typeof module!=='undefined')module.exports=DIEREN;
