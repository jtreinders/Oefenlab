'use strict';
// Controle van de vragenbanken bij de technieklabs (opdracht C6, 28-12-2026).
// Deze banken zijn nog niet aan Zo leer je dit gekoppeld; daarom staan ze niet in leren-banken.cjs.
// Draai: node --test bronnen/toetslab/tests/techniek-banken.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const BANKEN=['autotechniek','elektrische-auto','fiets','trein-en-spoor','schepen','vliegtuig','bouwtechniek','hijstechniek','installaties-in-huis','gebouwinstallaties','duurzame-energie','procestechniek','mechanismen','pompen','pneumatiek','turbines','verspanen','fabricage','productielijn','robotica','regeltechniek','storingzoeken','meettechniek','vermogenselektronica','elektronica','stroomnet','aandrijftechniek','besturingstechniek','lastechniek','thermische-machines'];
const NIVEAUS=['vmbo-bk','vmbo-gt','havo','mbo-23','mbo-4','hbo'];
const pi=Math.PI,{sqrt,exp,log,sin,cos,hypot,floor}=Math,rad=g=>g*pi/180,omega=n=>n*2*pi/60,cirkel=d=>pi/4*d*d;

/* Elke rekenvraag nog een keer uitgerekend uit de gegevens in de vraag, los van het antwoord in de bank.
   Nieuwe rekenvraag? Zet hier ook de berekening neer. */
const NAGEREKEND={
  aa01:4*cirkel(8)*9,aa02:180*omega(3000)/1e3,aa04:(1-10**-.4)*100,aa05:1e5/(2e-3*6000/60/2)/1e5,aa07:60/1500*100,aa10:(200-20*.5)/.8*60/2/pi,aa12:(.0008+.02/5**2)*1000,aa13:1500*20/60,aa14:10*4*5*.97**2,aa17:500/(.004*25/2)/1e3,aa19:cirkel(80)*15/1e3,aa20:30e-3/60/50e-4,aa22:60e-3/60*200e5/.85/1e3,aa29:sqrt((10**2+4**2)/2),
  au04:4*2000,au07:2*.4*8000*.12,au11:20*.8,au12:(25-20)/25*100,au13:30**2/(2*.8*9.81),au23:480/30,au28:25*40,au30:sqrt(25000/400)/2/pi,
  bs03:12,bs13:5000/(1024*4),bs16:2**4,bs20:13824/27648*10,bs24:20/(180+20),bs25:4+16*10/16,
  bo05:180e6/450/435,bo11:1920e3/(400*600),bo14:200/2,bo16:cirkel(.4)*10e3+300,bo18:1200/2,bo19:9*2/6,bo20:5*8**2/8,bo25:pi**2*210e3*1e6/3000**2/1e3,bo29:50*400**2/(8*40)/1e3,
  de04:400/2000*100,de06:400*(1-.0035*35),de08:10*400/1e3,de10:4*900,de11:floor(1000/(41*(1+.0028*35))),de15:.5*1.2*5000*8**3*.45/1e3,de17:omega(12)*60/9.4,de21:33.3/55*100,de22:1000*3600/(2*96485)*2.016,de24:90,de26:.65*.9*.5*100,
  ea04:200*9,ea05:150*omega(6000)/1e3,ea09:96*3.7,ea10:400*150/1e3,ea11:380-200*.1,ea21:130/200*100,ea23:.5*1800*(25**2-10**2)*.6/1e3,ea26:50/20*100,ea28:44/11,ea30:500*1e5/3.6e6/.9,
  el02:5/200*1e3,el03:100*100/200,el05:12*1/4,el08:10*5/15,el10:2,el11:1e4*1e-4,el12:1/(2*pi*1600*100e-9),el15:(5-2)/.015,el17:200/100*5,el23:-10*.2,el24:1+47/4.7,el28:6*3/9,el29:12**2/(4*8),
  fa05:200*400*10/1e3,fa11:5/20*100,fa12:(80/40)**2,fa17:40+60-3,fa18:pi*20*3*350/1e3,fa24:30/.2,fa29:12000/(4.5-.5),
  fi02:48/16,fi03:3*2.1*70*60/1e3,fi05:200*.97/omega(80*2.5),fi11:1+30/60,fi15:.5*80*25,fi16:9.81*.65/1.1,fi20:24*6,fi21:85*9.81*.06*3,fi22:.5*1.2*.4*12**2*8,fi24:500/10,
  gi04:90/60,gi05:20*.85,gi06:800*(1200/1500)**3,gi11:6*1,gi15:1.2*3*15,gi16:.12/.03,gi18:1/(4+.33+.17),gi24:13/20,gi27:230*16,gi28:(6-5.96)*1e3,
  hi03:20*30,hi04:900/45,hi06:360*3.5/6,hi10:800/4,hi11:1.5*6,hi12:6000/4/.75,hi16:5000*.2,hi17:2000*9.81*.5/.8/1e3,hi20:100*exp(.2*2.5*2*pi),hi23:800+600/2,hi28:20/2/cos(rad(60)),
  ih10:(30-10)/log(30/10),ih11:50e3/(2000*12.5),ih17:4*700*.6,ih21:3.5+1,ih23:18/20*100,ih24:100*4.2*45,ih25:.05*4200*15,ih26:(150*30-500)/1e3,
  la08:25*200/1e3,la09:.8*25*200/5/1e3,la11:300*sqrt(.6),la12:(6700-5*20)*1.5*(1/480-1/780),la15:.2+1.2/6,la27:7/sqrt(2),la28:150e3/(2*100*5),
  me05:(30/6)**3,me10:2*.35*4000*.1,me13:1000/cos(rad(20)),me17:.5*.5*100**2,me18:2*6000/(120**2-100**2),me21:2*40,me26:5*12,me27:4/200,me30:5000*.01/(2*pi*.9),
  mt06:30e3/(1000*10),mt09:23.1/.385,mt10:100*sqrt(9/25),mt14:2000/500*60,mt17:2.1*500e-6*10*1e3,mt20:(12-4)/16*100,mt22:1e4/2**12,mt27:.016*10,mt29:hypot(.3,.4),
  pn05:700/7,pn09:20*60,pn11:(cirkel(50)-cirkel(20))*.6,pn12:1.1*7*20,pn22:50*6,pn23:12*(9.81+3)*2/60e3*1e4,
  po05:16*1500/1e3*.9,po06:3000/4000*100,po08:60,po11:30*1160/1450,po17:10.3+2-.3-1.5,po19:10/20,po21:1*40/10,po23:1000*1.5*.05/.001,po28:20*(15/10)**2,po29:1000*1200*2/1e5,
  pt05:100/(1+4),pt11:2.5*.4/(1+1.5*.4),pt15:6/2,pt16:.5*4/(1+.5*4)*100,pt18:100-30,pt19:200*.1/.4,pt20:(2*80+3*20)/5,
  pl03:.5*60/60,pl05:1800*(.4+.2)/3600,pl09:.9/.6,pl14:3600/10,pl16:7.5*3600/450,pl17:240/120,pl20:190/200*100,pl22:.9*.8*.95*100,pl23:540*.5/360*100,
  rt04:20-17,rt13:5*4,rt16:1/(1+2*4),rt19:30,rt21:20+60*(1-exp(-1)),rt22:exp(-pi*.5/sqrt(1-.25))*100,rt27:60-5*.1*180/pi,
  ro09:hypot(.5,.4),ro11:.4*cos(rad(30))+.3*cos(rad(90)),ro16:20/(2*.4),ro17:2*(9.81+5)*2/(2*.4),ro24:1.5,ro29:1600*.4+850,
  sc03:5000*1.025,sc05:80/(20*8)*100,sc10:4000e3*9.81*.8*sin(rad(5))/1e6,sc16:60*4/10,sc20:(8-6)/8*100,sc25:20*(6/4)**2,sc28:300*8,sc31:10/sqrt(25),
  sz05:Math.log2(32),sz16:230**2/2300,sz23:900/3,sz24:190/200*100,sz26:(1-.05**2)*100,
  sn02:240*50/1000,sn04:24*5/.96/230,sn06:909/.04/1e3,sn10:10**2*2,sn14:230*sqrt(3),sn15:sqrt(3)*400*10*.8/1e3,sn19:1600/2000,sn20:100*sqrt(1-.8**2)/.8,sn22:11*3,sn23:3*230*16/1e3,
  th01:2*2257,th04:763+.95*2015,th05:2*(3230-440)/.9/38e3,th09:300*.05*.4*2*120/60,th12:5*(1-330/900),th16:3+5,th17:6/(400-250),th19:8/2,th20:8-2,th22:320/50,th23:.4*(35+5+273)/(35+5-(7-5)),
  sp04:100*20,sp05:200*.6+10,sp07:300*1.08*.5,sp11:3e6/1500,sp12:2000*.05,sp19:40/.8,sp20:40**2/(2*.8),sp23:800*.25,sp25:1500*30**2/(9.81*900),
  tu10:(1-15**(-.4/1.4))*100,tu11:300/340*100,tu16:5000*10*20/1e3,tu17:1000*9.81*30*80*.9/1e6,tu18:80/2,tu19:400/1000*100,tu21:600/.4,tu22:(1-300/800)*100,tu23:50*(3400-2300)/1e3,tu28:(.4+.6*.33)*100,
  ve04:12*sqrt(2),ve05:.5/(100*2200e-6),ve09:10**2*.02,ve11:.5*48*10*100e-9*100e3,ve13:3/4*100,ve14:24*.4,ve22:6/24*100,ve23:12/(1-.6),ve24:(24-12)*.5/(60e-6*100e3),ve28:60*40/2,
  vs10:16*(200/160)**4,vs12:1000*157/(pi*50),vs14:.2*800,vs15:4*2000*.05,vs16:3*.3*2100*180/60/1e3,vs20:20+15,vs29:.2**2/(8*.8)*1e3,
  vl04:.5*1.2*50**2*20*.5/1e3,vl05:60*sqrt(1/cos(rad(60))),vl09:60000*10/1e3,vl10:3*16,vl20:70*sqrt(1.5/2.4),vl25:400*(330-230)/1e3,vl29:(75-25)*1e3*.1,
};

/* Vragen die met voeg_vragen_toe.py zijn toegevoegd: de sommen staan per bank in nagerekend.json. */
const SOMMEN=JSON.parse(fs.readFileSync(path.join(__dirname,'nagerekend.json'),'utf8'));
const reken=som=>new Function('log10','pi','sqrt','exp','log','sin','cos','tan','hypot','floor','radians','abs','omega','cirkel','return '+som)(Math.log10,pi,sqrt,exp,log,sin,cos,Math.tan,hypot,floor,rad,Math.abs,omega,cirkel);
for(const [bank,rij] of Object.entries(SOMMEN))for(const [id,som] of Object.entries(rij))NAGEREKEND[bank+'/'+id]=reken(som);

function laad(){
  const element=()=>({value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(){}});
  const el=element();let start;
  const context=vm.createContext({console,URLSearchParams,setTimeout(){},location:{search:'?toets=pompen'},
    window:{addEventListener:(_n,fn)=>{start=fn;},scrollTo(){}},document:{body:{dataset:{}},querySelector:()=>el},localStorage:{getItem:()=>null,setItem(){}}});
  const run=code=>vm.runInContext(code,context);
  for(const [,bestand,script] of lees('toetslab/toetslab.html').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))run(bestand?lees('toetslab/'+bestand):script);
  start();
  return run;
}
const run=laad(),alle=run('TOETSLAB.banken'),score=run('score'),figHTML=run('figHTML');
const kaal=t=>String(t??'').replace(/<[^>]+>/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const sleutel=q=>[q.ctx,q.q,q.type,q.rij,q.paren,q.items,q.opts].map(x=>kaal(typeof x==='string'?x:JSON.stringify(x)??'')).join('|');

function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'woord': return q.a[0];
    case 'getal': return String(q.a);
    case 'volgorde': return q.items.map((_,i)=>i);
    default: throw new Error(q.type);
  }
}

for(const id of BANKEN){
  const bank=alle.find(b=>b.id===id);
  test(id+': leerdoelen, niveaus en links',()=>{
    assert.ok(bank,'bank geladen');
    assert.ok(bank.vragen.length>=30,'minstens 30 vragen');
    for(const n of bank.niveaus){
      assert.ok(NIVEAUS.includes(n)&&(bank.niveauNamen[n]||Object.fromEntries(run('NIVEAUS'))[n]),'niveau '+n);
      const v=bank.vragen.filter(q=>q.niv.includes(n));
      assert.ok(v.length>=7,`${n}: ${v.length} vragen`);
      assert.ok(new Set(v.map(q=>q.ld)).size>=3,n+': te weinig leerdoelen');
    }
    for(const l of bank.leerdoelen){
      const v=bank.vragen.filter(q=>q.ld===l.id);
      assert.ok(v.length>=3,'te weinig vragen bij '+l.id);
      assert.ok(v.some(q=>q.niv.includes(bank.niveaus[0])),'leerdoel ontbreekt op het laagste niveau: '+l.id);
      const pad=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html').pathname;
      assert.ok(fs.existsSync(path.join(site,pad.endsWith('/')?pad+'index.html':pad)),'lablink bestaat niet: '+l.lab[0]);
    }
  });
  test(id+': geldige vragen, geen dubbele',()=>{
    const ids=new Set(),zelf=new Set(),anderen=new Set(Array.from(alle).filter(b=>b!==bank).flatMap(b=>Array.from(b.vragen,sleutel)));
    for(const q of bank.vragen){
      assert.ok(!ids.has(q.id),'dubbel id '+q.id);ids.add(q.id);
      assert.ok(!zelf.has(sleutel(q))&&!anderen.has(sleutel(q)),'dubbele vraag '+q.id);zelf.add(sleutel(q));
      assert.ok(['R','T1','T2','I'].includes(q.rtti)&&[1,2,3].includes(q.moeilijkheid)&&q.uitleg,q.id);
      assert.ok(bank.leerdoelen.some(l=>l.id===q.ld)&&q.niv.length&&q.niv.every(n=>bank.niveaus.includes(n)),q.id);
      if(q.opts)assert.equal(new Set(q.opts).size,q.opts.length,q.id+': dubbele keuze');
      if(q.type==='mm')assert.ok(q.a.length>1&&q.a.length<q.opts.length,q.id);
      if(q.type==='jo')assert.ok(q.rij.some(r=>r[1])&&q.rij.some(r=>!r[1]),q.id+': alles juist of alles onjuist');
      if(q.type==='koppel')assert.equal(new Set([...q.paren.map(p=>p[1]),...(q.extra||[])]).size,q.paren.length+(q.extra||[]).length,q.id+': rechterkant dubbel');
      if(q.type==='volgorde')assert.equal(new Set(q.items).size,q.items.length,q.id);
      if(q.type==='open'){assert.ok(q.model&&q.punten,q.id+': open vraag zonder nakijkmodel');continue;}
      assert.equal(score(q,goed(q)).pt,q.p??1,q.id+': goed antwoord krijgt niet alle punten');
      assert.equal(score(q,undefined).pt,0,q.id+': leeg antwoord krijgt punten');
    }
  });
  test(id+': berekeningen kloppen',()=>{
    for(const q of bank.vragen.filter(q=>q.type==='getal')){
      const som=q.id.startsWith('bij')?id+'/'+q.id:q.id;
      assert.ok(som in NAGEREKEND,som+': zet de berekening in NAGEREKEND of in nagerekend.json');
      assert.ok(Math.abs(NAGEREKEND[som]-q.a)<=Math.max(q.tol||0,1e-9),`${som}: ${q.a}, nagerekend ${NAGEREKEND[som]}`);
      for(const [fout,uitleg] of q.fouten||[]){
        assert.ok(uitleg,q.id);
        assert.equal(score(q,String(fout)).pt,0,`${q.id}: fout antwoord ${fout} wordt goedgekeurd`);
      }
    }
  });
  test(id+': beelden bestaan en hebben een beschrijving',()=>{
    for(const q of bank.vragen.filter(q=>q.fig)){
      const html=figHTML(q.fig);
      assert.match(html,/(?:alt|aria-label)="[^"]{15,}"/,q.id+': beschrijving');
      assert.doesNotMatch(html,/NaN|undefined|Infinity/,q.id);
      for(const [,src] of html.matchAll(/src="([^"]+)"/g))assert.ok(fs.existsSync(path.join(site,'toetslab',src)),q.id+': '+src);
    }
  });
}

test('kader kiest alleen eigen of gedeelde onderbouwvragen uit gemengde techniekbanken',()=>{
  const kies=run('filterNiveau');
  for(const b of alle){
    for(const [niveau] of run('NIVEAUS')){
      const eigen=b.niveaus.includes(niveau);
      const gedeeld=BANKEN.includes(b.id)&&niveau==='vmbo-kgt'&&b.niveaus.includes('vmbo-bk');
      const code=kies(b,niveau);
      assert.equal(code,eigen?niveau:gedeeld?'vmbo-bk':'',b.id+' '+niveau);
      if(gedeeld) assert.ok(b.vragen.some(q=>q.niv.includes(code)),b.id);
    }
  }
});
