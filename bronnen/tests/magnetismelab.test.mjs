// Tests voor de kern van het Magnetismelab. Draai: node --test bronnen/tests/magnetismelab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const K=await import('../../site/natuurkunde/magnetismelab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('veld van een staafmagneet: van N naar Z buiten de magneet',()=>{
  const m=K.magneet(300,200,0);           // noordpool rechts
  assert.equal(K.richtingWoord(K.veld(m,450,200)),'rechts','voorbij de noordpool: van de magneet af');
  assert.equal(K.richtingWoord(K.veld(m,150,200)),'rechts','voorbij de zuidpool: naar de magneet toe');
  assert.equal(K.richtingWoord(K.veld(m,300,110)),'links','boven het midden: van N naar Z');
  assert.equal(K.richtingWoord(K.veld(m,300,290)),'links','onder het midden: van N naar Z');
  const om=K.magneet(300,200,180);assert.equal(K.richtingWoord(K.veld(om,300,110)),'rechts');
  assert.ok(K.grootte(K.veld(m,380,200))>K.grootte(K.veld(m,300,130)),'bij de polen sterker dan aan de zijkant');
});

test('kompas: ver weg wijst het naar het noorden (aardveld), dichtbij volgt het de magneet',()=>{
  const m=K.magneet(300,200,0);
  assert.equal(K.richtingWoord(K.veld(m,5000,5000,K.AARDE)),'omhoog');
  for(const [x,y] of K.KOMPASPLEKKEN)for(const h of [0,180])
    assert.ok(K.afwijking(K.veld(K.magneet(300,200,h),x,y,K.AARDE))<10,`kompasvraag op (${x},${y}) moet eenduidig zijn`);
});

test('veldlijnen beginnen bij N en eindigen bij Z',()=>{
  const m=K.magneet(300,200,0),lijnen=K.veldlijnen(m,10);
  assert.equal(lijnen.length,10);
  let naarZ=0;for(const l of lijnen){const [x,y]=l.at(-1),bijZ=Math.hypot(x-m[1].x,y-m[1].y)<8,buiten=x<-55||x>K.B+55||y<-55||y>K.H+55;
    assert.ok(bijZ||buiten,`lijn eindigt bij (${x|0},${y|0})`);if(bijZ)naarZ++;}
  assert.ok(naarZ>=5,`${naarZ} van 10 lijnen komen in beeld bij de zuidpool aan`);
  assert.deepEqual([...K.verspreid(8)].sort((a,b)=>a-b),[0,1,2,3,4,5,6,7]);
});

test('aantrekken en afstoten',()=>{
  const A=K.magneet(180,200,0);                    // N rechts
  const NN=K.magneet(420,200,180),NZ=K.magneet(420,200,0);
  assert.ok(K.krachtX(A,NN)>0,'N tegenover N: B wordt weggeduwd');
  assert.ok(K.krachtX(A,NZ)<0,'N tegenover Z: B wordt aangetrokken');
});

test('elektromagneet: windingen, stroom en kern maken hem sterker; stroom om = polen om',()=>{
  const s=(n,i,k)=>K.spoelSterkte(n,i,k);
  assert.ok(s(400,1,true)>s(200,1,true));assert.ok(s(200,2,true)>s(200,1,true));assert.ok(s(200,1,true)>s(200,1,false));
  assert.equal(s(200,1,true),1);
  const p=K.spoelPolen(200,1,true),q=K.spoelPolen(200,-1,true);
  assert.ok(p[0].q>0&&q[0].q<0,'rechts N bij positieve stroom, Z bij negatieve');
  assert.ok(K.paperclips(200,1,true)>K.paperclips(200,1,false));assert.equal(K.paperclips(200,0,true),0);
  assert.ok(Math.abs(K.wisselstroom(1,1,0.25)-1)<1e-9&&Math.abs(K.wisselstroom(1,1,0.75)+1)<1e-9,'wisselstroom keert om');
});

test('inductie: alleen spanning bij beweging, omgekeerd bij terugbewegen',()=>{
  assert.equal(K.inductie(200,0.3,0),0);
  const heen=K.inductie(200,-0.3,1),terug=K.inductie(200,-0.3,-1);
  assert.ok(heen!==0&&Math.sign(heen)===-Math.sign(terug));
  assert.ok(Math.abs(K.inductie(400,-0.3,1))>Math.abs(heen),'meer windingen: meer spanning');
  assert.ok(Math.abs(K.inductie(200,-0.3,2))>Math.abs(heen),'sneller: meer spanning');
  assert.ok(K.dynamoMax(200,2)>K.dynamoMax(200,1));assert.equal(K.frequentie(50),50);
});

test('transformator',()=>{
  assert.equal(K.secundaireSpanning(230,1150,60),12);assert.equal(K.secundaireSpanning(230,1150,60,false),0);
  assert.equal(K.soortTrafo(100,3800),'omhoog');assert.equal(K.soortTrafo(1000,23),'omlaag');
  assert.ok(Math.abs(K.primaireStroom(1,1150,60)*230-12)<1e-9,'ideaal: Pp = Ps');
  for(const p of K.PRESETS.filter(p=>p.id!=='vrij'))assert.ok(K.secundaireSpanning(p.Up,p.Np,p.Ns)>0);
  const c=K.PRESETS.find(p=>p.id==='centrale');assert.equal(K.secundaireSpanning(c.Up,c.Np,c.Ns),380000);
  const w=K.PRESETS.find(p=>p.id==='wijk');assert.equal(K.secundaireSpanning(w.Up,w.Np,w.Ns),230);
});

test('vragen: 3000 stuks, elke stap heeft één goed antwoord dat klopt',()=>{
  const r=rng(9);
  for(let i=0;i<3000;i++){
    const niv=1+(i%7),q=K.maakVraag(niv,r);
    assert.ok(q.stappen.length>=1&&q.groot&&q.uitleg&&q.kort&&q.beeld&&q.beeld.opstelling,`niveau ${niv}`);
    assert.ok(!q.stappen.at(-1).tussen,'de laatste stap is de eindvraag');
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.goed>=0&&s.goed<s.opties.length,q.kort);assert.equal(new Set(s.opties).size,s.opties.length,`${q.kort}: dubbele opties`);}
      else{
        assert.ok(Number.isFinite(s.antwoord)&&K.getalGoed(s,s.antwoord),q.kort);
        const d=Math.abs(s.antwoord)<1?3:Math.abs(s.antwoord)<10?2:1;
        assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,d))),`${q.kort}: afgerond antwoord moet goed zijn`);
        assert.ok(!K.getalGoed(s,s.antwoord*1.15+0.1),`${q.kort}: 15% ernaast mag niet goed zijn`);
      }
    }
    if(q.tag==='kompas'&&q.beeld.kompas){
      const [x,y]=q.beeld.kompas,e=q.stappen.at(-1);
      assert.equal(e.opties[e.goed],K.richtingWoord(K.veld(K.magneet(300,200,q.beeld.hoekA),x,y,K.AARDE)));
    }
    if(q.tag==='rekenen'&&q.groot.includes('Us')){const b=q.beeld,e=q.stappen.at(-1);assert.ok(Math.abs(e.antwoord-b.Up*b.Ns/b.Np)<1e-9);}
    if(q.tag==='welke spoel'){const b=q.beeld,e=q.stappen.at(-1);assert.equal(e.opties[e.goed],b.Ns>b.Np?'de secundaire spoel':'de primaire spoel');}
  }
});

test('getallen lezen',()=>{
  assert.equal(K.leesGetal('11,5'),11.5);assert.equal(K.leesGetal('0.052'),0.052);assert.ok(Number.isNaN(K.leesGetal('twaalf')));
  const s={antwoord:0.052,tol:0.02};assert.ok(K.getalGoed(s,0.05));assert.ok(!K.getalGoed(s,0.1),'0,1 is te ruim voor 0,052');
});

test('primaire stroom Ip: een goed afgerond antwoord (2 decimalen) is goed',()=>{
  // Alle presets en secundaire stromen uit vraagTrafo. Voorbeeld uit de audit: 230 V → 12 V, Is = 0,5 A geeft Ip = 0,026 A; 0,03 moet goed zijn.
  const presets=[[230,1000,50],[230,1150,60],[230,460,24],[12,100,500],[230,2300,90],[10000,1000,23],[230,920,48],[6,200,1000]];
  let gezien=0;
  for(let seed=1;seed<4000;seed++){
    const q=K.maakVraag(6,rng(seed));if(q.tag!=='ideale transformator')continue;
    const s=q.stappen.at(-1);gezien++;
    const r2=Math.round(s.antwoord*100)/100,r3=Math.round(s.antwoord*1000)/1000;
    if(r2>0)assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,2))),`${q.vraag}: ${K.komma(s.antwoord,2)} A moet goed zijn`);
    assert.ok(K.getalGoed(s,r3),`${q.vraag}: ${r3} A moet goed zijn`);
    assert.ok(!K.getalGoed(s,s.antwoord*10),`${q.vraag}: factor 10 ernaast mag niet goed zijn`);
    if(s.antwoord<0.1)assert.ok(!K.getalGoed(s,s.antwoord+0.02),`${q.vraag}: 0,02 A ernaast mag niet goed zijn`);
  }
  assert.ok(gezien>20,`te weinig Ip-vragen getest (${gezien})`);
  // Rechtstreeks: alle 40 combinaties van preset en Is.
  for(const [Up,Np,Ns] of presets)for(const Is of [0.5,1,2,2.5,4]){
    const Ip=Up*Ns/Np*Is/Up,s={antwoord:Ip,tol:0.02,afrond:2};
    if(Math.round(Ip*100)>0)assert.ok(K.getalGoed(s,Math.round(Ip*100)/100),`Ip = ${Ip}: ${Math.round(Ip*100)/100} moet goed zijn`);
  }
  assert.ok(K.getalGoed({antwoord:0.026,tol:0.02,afrond:2},0.03));
  assert.ok(K.getalGoed({antwoord:0.023,tol:0.02,afrond:2},0.02));
  assert.ok(!K.getalGoed({antwoord:0.026,tol:0.02,afrond:2},0),'0 is geen afgerond antwoord');
});

test('transformator: het onderschrift verklapt de hoogste spanning niet vóór het antwoord',()=>{
  const src=readFileSync(new URL('../../site/natuurkunde/magnetismelab/index.html',import.meta.url),'utf8');
  assert.match(src,/if\(!M\.verbergUs\)s\+=tekst\(300,392,/,'de zin over meer/minder windingen staat alleen in beeld als Us niet verborgen is');
});

test('rekenvragen over de transformator herkennen de omgekeerde verhouding (#1574)', () => {
  let gezien = 0;
  for (let i = 0; i < 400; i++) for (const stap of K.maakVraag(6).stappen.filter(s => s.fouten)) {
    gezien++;
    assert.equal(K.rekenfout(stap, stap.antwoord), '', stap.titel);
    for (const [fout, uitleg] of stap.fouten) if (!K.getalGoed(stap, fout)) assert.equal(K.rekenfout(stap, fout).length > 0, true, uitleg);
  }
  assert.ok(gezien > 100);
});
