/* Vervoegingsinvasie: zelfstandige spelstand zonder taalinhoud. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const c = $('baan'), g = c.getContext('2d'), W = c.width, H = c.height;
  const pixels = [
    ['001000100','000101000','001111100','011010110','111111111','101111101','101000101','000101000'],
    ['000111000','001111100','011111110','110111011','111111111','001010100','010101010','101000101'],
    ['001111100','011111110','110101011','111111111','001111100','011010110','110000011','010000010']
  ];
  const schip = ['000010000','000111000','000111000','001111100','011101110','111111111','111111111'];
  const kleuren = ['#ff4fd8','#3ee8ff','#5dff8f'];
  const recordSleutel = 'vervoegingsinvasie_klassieker_record';
  let record = 0;
  try { record = Math.max(0, +localStorage.getItem(recordSleutel) || 0); } catch {}
  const knoppen = { links:'links', rechts:'rechts', vuur:'vuur' };
  const toetsen = new Map(), aanraking = new Map();
  let toestand = 'menu', vorige = 0, s;
  const klem = (x,l,h) => Math.min(h,Math.max(l,x));
  const actief = a => [...toetsen.values(), ...aanraking.values()].includes(a);
  function wis() {
    toetsen.clear(); aanraking.clear();
    for (const id of Object.keys(knoppen)) $(id).removeAttribute('data-ingedrukt');
  }
  function leesHud() {
    for(const k of ['score','golf','levens']) $(k).textContent = s[k];
    $('record').textContent = record;
  }
  function nieuweGolf() {
    s.inv = [];
    const cols = 7, rows = Math.min(5, 3 + Math.floor((s.golf-1)/2));
    for(let rij=0;rij<rows;rij++)for(let kol=0;kol<cols;kol++){
      s.inv.push({x:57+61*kol,y:66+33*rij,rij,kol});
    }
    s.schoten=[]; s.pulsen=[]; s.dir=1; s.wacht=.7; s.bom=2.2;
    s.schilden=[];
    for(const cx of [112,240,368])for(let rij=0;rij<3;rij++)for(let kol=0;kol<6;kol++){
      if ((rij===0&&(kol===0||kol===5))||(rij===2&&(kol===2||kol===3))) continue;
      s.schilden.push({x:cx-21+7*kol,y:H-90+7*rij});
    }
    leesHud();
  }
  function nieuw() {
    s={score:0,golf:1,levens:3,x:W/2,afkoel:0,ongrijpbaar:0,rest:[],t:0};
    nieuweGolf();
  }
  function kaart(kop,tekst,actie,stop) {
    $('kop').textContent=kop; $('uitleg').textContent=tekst;
    $('actie').textContent=actie; $('stop').hidden=!stop;
    $('kaart').hidden=false;
    for(const id of ['links','rechts','vuur','pauze']) $(id).disabled=true;
    $('actie').focus({preventScroll:true});
  }
  function speel() {
    if(toestand!=='pauze')nieuw();
    toestand='speelt'; wis(); vorige=0; $('kaart').hidden=true;
    for(const id of ['links','rechts','vuur','pauze']) $(id).disabled=false;
    c.focus({preventScroll:true});
  }
  function pauze() {
    if(toestand==='pauze') return speel();
    if(toestand!=='speelt')return;
    toestand='pauze';wis();kaart('Pauze','Je kunt verder waar je was.','Verder ▶',true);
  }
  function klaar() {
    toestand='einde';wis();
    const verbeterd=s.score>record;
    if(verbeterd){
      record=s.score;
      try{localStorage.setItem(recordSleutel,String(record));}catch{}
    }
    leesHud();kaart(verbeterd?'Nieuw record!':'Einde spel',s.score+' punten · golf '+s.golf,'Opnieuw ▶',true);
  }
  function pulseer() {
    if(s.afkoel>0)return;
    s.schoten.push({x:s.x,y:H-43});s.afkoel=.22;
  }
  function vonk(x,y,kleur) {
    for(let i=0;i<8;i++){
      const a=i/8*Math.PI*2;
      s.rest.push({x,y,vx:Math.cos(a)*72,vy:Math.sin(a)*72,kleur,t:.27});
    }
  }
  function raak() {
    if(s.ongrijpbaar>0)return;
    s.levens--;s.ongrijpbaar=1.45;s.pulsen=[];
    leesHud();$('melding').textContent=s.levens+' levens over.';
    vonk(s.x,H-34,'#ffe14d');
    if(!s.levens)klaar();
  }
  function schild(p) {
    const i=s.schilden.findIndex(b=>Math.abs(p.x-b.x-3)<6&&p.y>=b.y-5&&p.y<=b.y+9);
    if(i<0)return false;
    s.schilden.splice(i,1);return true;
  }
  function stap(dt) {
    s.t+=dt;s.afkoel=Math.max(0,s.afkoel-dt);s.ongrijpbaar=Math.max(0,s.ongrijpbaar-dt);
    s.x=klem(s.x+((+actief('rechts'))-(+actief('links')))*320*dt,24,W-24);
    if(actief('vuur'))pulseer();
    for(const p of s.rest){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt;}
    s.rest=s.rest.filter(p=>p.t>0);
    if(s.wacht>0){s.wacht-=dt;return;}
    const v=Math.min(170,38+11*s.golf+(23-s.inv.length)*2)*s.dir;
    if(s.inv.some(p=>p.x+v*dt<24||p.x+v*dt>W-24)){
      s.dir*=-1;s.inv.forEach(p=>{p.y+=14;});
      if(s.inv.some(p=>p.y>H-109)){
        s.ongrijpbaar=0;raak();
        if(toestand==='speelt')nieuweGolf();
        return;
      }
    }else s.inv.forEach(p=>{p.x+=v*dt;});
    for(const p of s.schoten){
      p.y-=460*dt;
      if(p.y<0||schild(p)){p.weg=true;continue;}
      const i=s.inv.findIndex(b=>Math.abs(p.x-b.x)<17&&Math.abs(p.y-b.y)<13);
      if(i<0)continue;
      const b=s.inv[i];s.inv.splice(i,1);p.weg=true;
      s.score+=30-b.rij*4;leesHud();vonk(b.x,b.y,kleuren[b.rij%3]);
    }
    s.schoten=s.schoten.filter(p=>!p.weg);
    if(!s.inv.length){s.score+=100;s.golf++;nieuweGolf();$('melding').textContent='Golf '+s.golf+'.';return;}
    s.bom-=dt;
    if(s.bom<=0){
      const kolommen=new Map();
      for(const b of s.inv)kolommen.set(b.kol,b);
      const laag=[...kolommen.values()];
      const b=laag[Math.floor(Math.random()*laag.length)];
      s.pulsen.push({x:b.x,y:b.y+14});s.bom=Math.max(.56,1.82-s.golf*.11);
    }
    for(const p of s.pulsen){
      p.y+=(126+Math.min(s.golf,13)*9)*dt;
      if(p.y>H||schild(p)){p.weg=true;continue;}
      if(p.y>=H-43&&p.y<=H-17&&Math.abs(p.x-s.x)<16){p.weg=true;raak();}
    }
    s.pulsen=s.pulsen.filter(p=>!p.weg);
  }
  function sprite(p,x,y,k,kleur) {
    g.fillStyle=kleur;
    p.forEach((rij,j)=>[...rij].forEach((a,i)=>{if(a==='1')g.fillRect(Math.round(x-p[0].length*k/2)+i*k,Math.round(y-p.length*k/2)+j*k,k,k);}));
  }
  const lucht=g.createLinearGradient(0,0,0,H);
  lucht.addColorStop(0,'#090717');lucht.addColorStop(1,'#241337');
  function teken() {
    g.fillStyle=lucht;g.fillRect(0,0,W,H);
    for(let i=0;i<95;i++){
      g.fillStyle=i%8?'#55447b':'#c6afe5';
      g.fillRect(i*137%W,(i*71+i*i*3)%H,i%8?1:2,i%8?1:2);
    }
    g.fillStyle='#252647';
    for(let x=0;x<W;x+=32)g.fillRect(x,H-15,19,1);
    for(const p of s.schilden){g.fillStyle='#4bb0bd';g.fillRect(p.x,p.y,6,6);}
    for(const b of s.inv)sprite(pixels[b.rij%3],b.x,b.y,3,kleuren[b.rij%3]);
    for(const p of s.pulsen){g.fillStyle='#ffae73';g.fillRect(p.x-2,p.y-4,4,9);}
    for(const p of s.schoten){g.fillStyle='#e5ffbd';g.fillRect(p.x-2,p.y-6,4,12);}
    sprite(schip,s.x,H-30,4,s.ongrijpbaar>0?'#ffe14d':'#adfaff');
    for(const p of s.rest){g.fillStyle=p.kleur;g.fillRect(p.x,p.y,3,3);}
    if(s.wacht>0&&toestand==='speelt'){
      g.textAlign='center';g.font='700 18px Atkinson Hyperlegible, sans-serif';g.fillStyle='#ffe14d';g.fillText('GOLF '+s.golf,W/2,32);
    }
  }
  const toets = k => ({ArrowLeft:'links',ArrowRight:'rechts',a:'links',A:'links',d:'rechts',D:'rechts',' ':'vuur'})[k];
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.key==='Escape'||e.key.toLowerCase()==='p'){if(!e.repeat)pauze();return;}
    const a=toets(e.key);
    if(toestand!=='speelt'||!a||e.target instanceof HTMLButtonElement&&e.key===' ')return;
    e.preventDefault();toetsen.set(e.code||e.key,a);
  });
  addEventListener('keyup',e=>toetsen.delete(e.code||e.key));
  addEventListener('blur',()=>{if(toestand==='speelt')pauze();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&toestand==='speelt')pauze();});
  for(const [id,a] of Object.entries(knoppen)){
    const b=$(id);
    b.onpointerdown=e=>{
      if(toestand!=='speelt'||e.button!==0)return;
      e.preventDefault();aanraking.set(e.pointerId,a);
      b.setPointerCapture(e.pointerId);b.setAttribute('data-ingedrukt','');
      if(a==='vuur')pulseer(); else s.x=klem(s.x+(a==='links'?-8:8),24,W-24);
    };
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
      aanraking.delete(e.pointerId);
      if(![...aanraking.values()].includes(a))b.removeAttribute('data-ingedrukt');
    };
    b.onclick=e=>{
      if(toestand!=='speelt'||e.detail!==0)return;
      if(a==='vuur')pulseer();
      else s.x=klem(s.x+(a==='links'?-32:32),24,W-24);
    };
  }
  $('actie').onclick=speel;$('pauze').onclick=pauze;
  function lus(t){
    const dt=vorige?Math.min(.025,(t-vorige)/1000):0;vorige=t;
    if(toestand==='speelt')stap(dt);
    teken();requestAnimationFrame(lus);
  }
  nieuw();requestAnimationFrame(lus);
})();
