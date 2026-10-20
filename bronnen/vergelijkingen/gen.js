/* ---------- sommen per les (houden rekening met het niveau LVL) ---------- */
function T(c,x){return {c:Q(c),x:x}}
var G={};
var K=function(){return LVL==='k'};
function dec(n,p){return Q(n,p||1)} /* n/p, bijv. dec(345,100) = 3,45 */
/* les 1 */
G.klopt=function(){
  var v=letter(),a=K()?ri(2,9):pick([-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]),b=K()?ri(1,15):nz(-12,12),sol=K()?ri(1,10):nz(-5,9),good=Math.random()<.5,val=good?sol:sol+pick(K()?[-1,1,2]:[-2,-1,1,2]);
  if(val<0&&K()) val=sol+1;
  var c=a*sol+b,got=a*val+b;
  return {v:v,label:'Vraag',head:'Is '+it(v)+' = '+N(val)+' een oplossing van '+fmtSide(S2(a,b),v)+' = '+N(c)+'?',
   steps:[{kind:'num',q:'Vul '+it(v)+' = '+N(val)+' in aan de linkerkant. Wat komt eruit?',pre:N(a)+' · '+(val<0?'('+N(val)+')':N(val))+(b<0?' − ':' + ')+Math.abs(b)+' = ',ans:Q(got),hint:'Reken eerst de keersom uit, daarna de rest.'},
    {kind:'mc',q:'Rechts staat '+N(c)+'. Is '+it(v)+' = '+N(val)+' dus een oplossing?',opts:[
      {h:'Ja',ok:good,fb:'Links komt er '+N(got)+' uit en rechts staat '+N(c)+'. Dat is niet gelijk.'},
      {h:'Nee',ok:!good,fb:'Links komt er '+N(got)+' uit en rechts staat ook '+N(c)+'. Dat is gelijk.'}]}],
   done:good?it(v)+' = '+N(val)+' is de oplossing: links en rechts komt er '+N(c)+' uit.':it(v)+' = '+N(val)+' is geen oplossing: links komt er '+N(got)+' uit, rechts staat '+N(c)+'.'};
};
G.bedek=function(){
  var v=letter(),a=ri(2,9),x=ri(1,12),b=ri(1,30),c=a*x+b,flip=Math.random()<.4,ax=N(a)+it(v),vak='<span class="vak"></span>';
  return {v:v,head:(flip?N(b)+' + '+ax:ax+' + '+N(b))+' = '+N(c),
   steps:[{kind:'num',q:'Bedek '+ax+'. Er staat dan '+(flip?N(b)+' + '+vak:vak+' + '+N(b))+' = '+N(c)+'. Welk getal hoort in het vakje?',pre:vak+' = ',ans:Q(c-b),hint:'Welk getal plus '+N(b)+' is '+N(c)+'?'},
    {kind:'num',q:'Onder het vakje stond '+ax+'. Dus '+ax+' = '+N(c-b)+'. Welk getal is '+it(v)+'?',pre:it(v)+' = ',ans:Q(x),hint:'Welk getal keer '+N(a)+' is '+N(c-b)+'?'}],
   done:'De oplossing is '+it(v)+' = '+N(x)+', want '+N(a)+' · '+N(x)+' + '+N(b)+' = '+N(c)+'.'};
};
G.zoek=function(){
  var v=letter(),type=ri(0,2),a,x,b,c,head,hint,want;
  if(type===0){a=K()?ri(2,9):pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);x=K()?ri(1,12):nz(-9,12);c=a*x;head=fmtSide(S2(a,0),v)+' = '+N(c);hint='Welk getal keer '+N(a)+' is '+N(c)+'?';want=N(a)+' · '+(x<0?'('+N(x)+')':N(x))+' = '+N(c)}
  else if(type===1){a=ri(2,9);x=ri(1,12);b=ri(1,20);c=a*x+b;head=N(b)+' + '+N(a)+it(v)+' = '+N(c);hint='Bedek '+N(a)+it(v)+'. Welk getal moet daar staan?';want=N(b)+' + '+N(a)+' · '+N(x)+' = '+N(c)}
  else {a=ri(2,9);x=ri(2,12);b=ri(1,Math.min(20,a*x-1));c=a*x-b;head=fmtSide(S2(a,-b),v)+' = '+N(c);hint='Bedek '+N(a)+it(v)+'. Welk getal min '+N(b)+' is '+N(c)+'?';want=N(a)+' · '+N(x)+' − '+N(b)+' = '+N(c)}
  return {v:v,head:head,steps:[{kind:'num',q:'Welk getal moet je voor '+it(v)+' invullen?',pre:it(v)+' = ',ans:Q(x),hint:hint}],done:it(v)+' = '+N(x)+', want '+want+'.'};
};
/* les balans en minnen: losse getal weg, dan delen */
function twoStep(a,b,c,v){
  v=v||letter();
  var x=div(sub(c,b),a), opB=(b.n<0?'+ ':'− ')+fmt(Q(Math.abs(b.n),b.d));
  return {v:v,head:fmtSide({x:a,k:b},v)+' = '+fmt(c),steps:[
    {kind:'eq',q:'Werk het losse getal weg. Doe links en rechts hetzelfde. Wat staat er dan?',L:{x:a,k:Q(0)},R:S2(0,sub(c,b)),hint:'Doe links en rechts '+opB+'.'},
    {kind:'num',q:'Deel links en rechts door het getal voor de '+it(v)+'.',pre:it(v)+' = ',ans:x,hint:'Deel '+fmt(sub(c,b))+' door '+fmt(a)+'.'+(a.d!==1&&div(Q(1),a).d===1?' Keer '+fmt(div(Q(1),a))+' mag ook.':'')}],
   done:'De oplossing is '+it(v)+' = '+fmtH(x)+'.'};
}
G.l2=function(){var a=ri(2,9),x=ri(1,12),b=ri(1,20);return twoStep(Q(a),Q(b),Q(a*x+b))};
G.l3=function(){
  if(K()){ /* KGT: positief getal voor de letter, soms een min-getal erachter of een kommagetal voor de letter */
    if(Math.random()<.65) return tryGen(function(){var a=ri(2,9),b=-ri(1,30),x=ri(2,15),c=a*x+b; if(c<=0)return null; return twoStep(Q(a),Q(b),Q(c))});
    return tryGen(function(){var f=pick([[1,10],[1,2],[1,4],[1,5],[3,2]]),x=f[1]*ri(2,30),aq=Q(f[0],f[1]),bq=Q(ri(1,20)),cq=add(mul(aq,Q(x)),bq);return twoStep(aq,bq,cq)});
  }
  if(Math.random()<.6){return tryGen(function(){var a=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,-1,2,3,4,5,6,7,8]),b=ri(-20,20),x=ri(-12,14);
    if(!b||!x||(a>0&&b>0))return null;return twoStep(Q(a),Q(b),Q(a*x+b))})}
  return tryGen(function(){var f=pick([[1,2],[1,5],[1,4],[1,10],[3,2],[5,2],[1,20],[2,5]]),x=f[1]*ri(1,6),aq=Q(f[0],f[1]),bq=Q(ri(1,12)*pick([1,-1]),2),cq=add(mul(aq,Q(x)),bq);
    if(isZ(cq))return null;return twoStep(aq,bq,cq)});
};
/* x aan beide kanten, drie stappen; vanaf TL soms een kommagetal als antwoord */
G.l4=function(){
  var v=letter(), half=Math.random()<.3;
  var e=tryGen(function(){var a=ri(-4,9),c=nz(-6,8),x,b=nz(-12,15),d,dd=a-c;if(!a||Math.abs(dd)<2)return null;
    if(half){ if(dd%2)return null; x=Q(2*nz(-6,8)+1,2); if(dd%4===0&&Math.random()<.5) x=Q(2*nz(-5,5)+1,4); d=add(mul(Q(dd),x),Q(b)); if(d.d!==1)return null; d=d.n }
    else { x=Q(nz(-6,9)); d=dd*x.n+b }
    if(!d||Math.abs(d)>60)return null;return {a:a,b:b,c:c,d:d,x:x}});
  var dd=e.a-e.c;
  return {v:v,head:fmtSide(S2(e.a,e.b),v)+' = '+fmtSide(S2(e.c,e.d),v),steps:[
    {kind:'eq',q:'Zorg ervoor dat de variabele uit het rechterlid verdwijnt. Wat staat er dan?',L:S2(dd,e.b),R:S2(0,e.d),hint:'Doe links en rechts '+(e.c>0?'− ':'+ ')+(Math.abs(e.c)===1?'':Math.abs(e.c))+it(v)+'.',
     fb:function(L,R){var d=sub(L.x,R.x);if(!isZ(d)&&eq(div(sub(R.k,L.k),d),e.x))return 'Dat mag ook, maar werk hier eerst in het rechterlid de '+v+' weg.';return null}},
    {kind:'eq',q:'Zorg ervoor dat in het linkerlid de losse getallen verdwijnen.',L:S2(dd,0),R:S2(0,e.d-e.b),hint:'Doe links en rechts '+(e.b>0?'− ':'+ ')+Math.abs(e.b)+'.'},
    {kind:'num',q:'Deel door het getal dat voor de variabele staat.'+(half?' Het antwoord is een kommagetal.':''),pre:it(v)+' = ',ans:e.x,ph:half?'bijv. 2,5':'',hint:'Deel '+N(e.d-e.b)+' door '+N(dd)+'.'}],
   done:'De oplossing is '+it(v)+' = '+fmt(e.x)+'.'};
};
/* termen overbrengen */
function genEq(frac){return tryGen(function(){
  var a=nz(-6,14),c=nz(-9,9),b=nz(-20,20),d,x,dd=a-c;
  if(Math.abs(dd)<2||Math.abs(dd)>14) return null;
  if(frac){d=nz(-25,30); if((d-b)%dd===0||!(d-b)) return null; if(Math.abs(dd/gcd(dd,d-b))>12||exact(Q(d-b,dd))) return null}
  else {x=nz(-8,9); d=dd*x+b; if(!d||Math.abs(d)>80) return null}
  return {a:a,b:b,c:c,d:d};
})}
function moveStep(e,v){
  var L=[T(e.a,true),T(e.b,false)], R=[T(e.c,true),T(e.d,false)], sel=null, box, done, fail;
  var fin=function(){return fmtTerms(L,v)+' = '+fmtTerms(R,v)};
  function ready(){return L.every(function(t){return t.x})&&R.every(function(t){return !t.x})}
  function chip(t,i,side,first){return '<button type="button" data-s="'+side+'" data-i="'+i+'" class="'+(sel&&sel.s===side&&sel.i===i?'sel':'')+'">'+term(t.c,t.x,v,first)+'</button>'}
  function draw(){
    var h='<div class="chips">'+L.map(function(t,i){return chip(t,i,'L',i===0)}).join('')+'<span>=</span>'+R.map(function(t,i){return chip(t,i,'R',i===0)}).join('');
    if(sel){
      var t=(sel.s==='L'?L:R)[sel.i], o=[term(Q(-t.c.n,t.c.d),t.x,v,false).trim(),term(t.c,t.x,v,false).trim()], sw=Math.random()<.5;
      h+='<div class="kies"><span>Hoe komt deze term aan de '+(sel.s==='L'?'rechterkant':'linkerkant')+' te staan?</span>'+
         '<button type="button" data-k="'+(sw?0:1)+'">'+o[sw?0:1]+'</button><button type="button" data-k="'+(sw?1:0)+'">'+o[sw?1:0]+'</button></div>';
    }
    box.innerHTML=h+'</div>';
  }
  function move(){
    var from=sel.s==='L'?L:R, to=sel.s==='L'?R:L, t=from.splice(sel.i,1)[0];
    to.push({c:Q(-t.c.n,t.c.d),x:t.x}); sel=null;
    if(ready()) done(fin()); else {fb('','');draw()}
  }
  return {kind:'custom',q:'Breng de termen met '+it(v)+' naar links en de getallen naar rechts. Tik op een term die aan de verkeerde kant staat.',
   show:fmtTerms([T(e.a,true),T(-e.c,true)],v)+' = '+fmtTerms([T(e.d,false),T(-e.b,false)],v),
   hint:'Bij overbrengen verandert het teken: + wordt − en − wordt +.',
   mount:function(b,d,f){box=b;done=d;fail=f;draw();
     box.onclick=function(ev){var bt=ev.target.closest('button');if(!bt)return;
       if(bt.dataset.k!==undefined){ if(bt.dataset.k==='0') move(); else fail('Bij overbrengen verandert het teken. Kijk welk teken de term nu heeft.'); return }
       var s=bt.dataset.s,i=+bt.dataset.i,t=(s==='L'?L:R)[i];
       if((s==='L')===t.x){sel=null;draw();fb('info','Die staat al aan de goede kant.');return}
       sel={s:s,i:i};fb('','');draw();
     }},
   auto:function(){ for(var g=0;g<4&&!ready();g++){ var i; for(i=0;i<L.length;i++)if(!L[i].x){sel={s:'L',i:i};break} if(!sel)for(i=0;i<R.length;i++)if(R[i].x){sel={s:'R',i:i};break} draw(); $('.kies button[data-k="0"]').click() } }
  };
}
G.over=function(frac){
  var v=letter(), e=genEq(frac===true), dd=e.a-e.c, r=e.d-e.b, x=Q(r,dd), fr=frac===true;
  return {v:v,head:fmtSide(S2(e.a,e.b),v)+' = '+fmtSide(S2(e.c,e.d),v),steps:[moveStep(e,v),
    {kind:'eq',q:'Herleid het linkerlid en het rechterlid.',L:S2(dd,0),R:S2(0,r),hint:'Tel links de termen met '+it(v)+' bij elkaar en rechts de getallen.'},
    {kind:'num',q:'Deel door het getal voor de '+it(v)+'.'+(fr?' Laat een breuk staan en vereenvoudig hem.':''),pre:it(v)+' = ',ans:x,ph:fr?'bijv. 7/3':'',hint:'Deel '+N(r)+' door '+N(dd)+'.',show:it(v)+' = '+niceH(x)}],
   done:'De oplossing is '+it(v)+' = '+(!exact(x)&&Math.abs(x.n)>x.d?mixedH(x):fmtH(x))+'.'};
};
G.breuk=function(){return G.over(true)};
G.teken=function(){
  var v=letter(), e=genEq(false), numT=Math.random()<.5, good, bad, q;
  if(numT){q='Je brengt '+term(Q(e.b),false,v,true)+' naar de rechterkant. Wat staat er dan?';
    good=fmtTerms([T(e.a,true)],v)+' = '+fmtTerms([T(e.c,true),T(e.d,false),T(-e.b,false)],v);
    bad=fmtTerms([T(e.a,true)],v)+' = '+fmtTerms([T(e.c,true),T(e.d,false),T(e.b,false)],v)}
  else {q='Je brengt '+term(Q(e.c),true,v,true)+' naar de linkerkant. Wat staat er dan?';
    good=fmtTerms([T(e.a,true),T(-e.c,true),T(e.b,false)],v)+' = '+N(e.d);
    bad=fmtTerms([T(e.a,true),T(e.c,true),T(e.b,false)],v)+' = '+N(e.d)}
  var o=[{h:good,ok:true},{h:bad,ok:false,fb:'Bij overbrengen verandert het teken: + wordt − en − wordt +.'}];
  if(Math.random()<.5) o.reverse();
  return {v:v,head:fmtSide(S2(e.a,e.b),v)+' = '+fmtSide(S2(e.c,e.d),v),steps:[{kind:'mc',q:q,opts:o}],done:'Het teken van de term is veranderd.'};
};
/* haakjes */
function hk(k,a,b,v){return (k===-1?'−':k===1?'':N(k))+'('+fmtSide(S2(a,b),v)+')'}
function hkAdd(k,a,b,v){return (k<0?' − ':' + ')+(Math.abs(k)===1?'':N(Math.abs(k)))+'('+fmtSide(S2(a,b),v)+')'}
G.weg=function(){
  var v=letter(), k=pick([2,3,4,5,6,-2,-3,-4,-5,-1,-1]),a=ri(1,6),b=nz(-9,9);
  return {v:v,label:'Schrijf zonder haakjes',head:hk(k,a,b,v),steps:[{kind:'side',q:'Wat staat er als je de haakjes wegwerkt?',pre:hk(k,a,b,v)+' = ',ans:S2(k*a,k*b),
    hint:(k===-1?'Er staat eigenlijk −1 voor de haakjes. ':'')+'Reken uit: '+N(k)+' · '+fmtSide(S2(a,0),v)+' en '+N(k)+' · '+N(b)+'.',
    fb:function(p){var okx=eq(p.x,Q(k*a));
      if(okx&&eq(p.k,Q(-k*b))) return 'De term met '+v+' klopt. Let op het teken van het getal: '+(k<0&&b<0?'min keer min is plus.':k<0?'min keer plus is min.':'plus keer min is min.');
      if(okx&&eq(p.k,Q(b))) return 'Vermenigvuldig het getal voor de haakjes ook met de tweede term.';
      if(eq(p.x,Q(-k*a))) return 'Let op het teken van de term met '+v+'.'; return null}}],
   done:hk(k,a,b,v)+' = '+fmtSide(S2(k*a,k*b),v)};
};
G.som=function(hard){
  hard=hard===true;
  var v=letter();
  var g=tryGen(function(){
    var k=hard?pick([-5,-4,-3,-2,-2,-1,2,3]):ri(2,6),a=ri(1,5),b=nz(-7,7),e=hard?nz(-9,9):pick([0,0,ri(-9,9)]),o={k:k,a:a,b:b,e:e};
    var Lx=k*a,Lk=k*b+e,Rx,Rk;
    if(hard){o.m=pick([-1,-1,-2,-3,2]);o.g=ri(1,4);o.h=nz(-6,6);o.f=nz(-12,12);Rx=o.m*o.g;Rk=o.m*o.h+o.f}
    else {o.c=nz(-6,9);o.d=nz(-20,30);Rx=o.c;Rk=o.d}
    var dd=Lx-Rx,r=Rk-Lk; if(Math.abs(dd)<2||!r||!Lk) return null;
    if(!hard&&(r%dd!==0&&(2*r)%dd!==0)) return null;
    if(hard&&(r%dd!==0&&(!exact(Q(r,dd))||Q(r,dd).d>4))) return null;
    o.Lx=Lx;o.Lk=Lk;o.Rx=Rx;o.Rk=Rk;o.dd=dd;o.r=r;return o;
  });
  var x=Q(g.r,g.dd);
  var head=hk(g.k,g.a,g.b,v)+(g.e?(g.e<0?' − ':' + ')+Math.abs(g.e):'')+' = '+(hard?N(g.f)+hkAdd(g.m,g.g,g.h,v):fmtSide(S2(g.Rx,g.Rk),v));
  return {v:v,head:head,steps:[
   {kind:'eq',q:'Werk de haakjes weg en herleid het linkerlid en het rechterlid.',L:S2(g.Lx,g.Lk),R:S2(g.Rx,g.Rk),hint:'Vermenigvuldig het getal voor de haakjes met elke term binnen de haakjes. Let op de mintekens.'},
   {kind:'eq',q:'Zorg dat de variabele uit het rechterlid verdwijnt en de losse getallen uit het linkerlid. Herleid.',L:S2(g.dd,0),R:S2(0,g.r),hint:'Doe links en rechts hetzelfde, of breng de termen over. Bij overbrengen verandert het teken.',
    fb:function(a,b){var d=sub(a.x,b.x);if(!isZ(d)&&eq(div(sub(b.k,a.k),d),x))return 'De vergelijking klopt, maar zet alleen termen met '+v+' links en alleen getallen rechts.';return null}},
   {kind:'num',q:'Deel door het getal dat voor de variabele staat.'+(hard?' Het antwoord kan een kommagetal zijn.':''),pre:it(v)+' = ',ans:x,ph:hard?'bijv. 2,5':'',hint:'Deel '+N(g.r)+' door '+N(g.dd)+'.',show:it(v)+' = '+fmt(x)}],
   done:'De oplossing is '+it(v)+' = '+fmt(x)+'.'};
};
G.min=function(){return G.som(true)};

/* ---------- verhaaltjes: van situatie naar vergelijking ---------- */
var NAMEN=['Mads','Noor','Sem','Lina','Daan','Yara','Milan','Sara','Jesse','Fenna','Ilyas','Zoë'];
function eur(q){return q.d===1?fmt(q):(num(q)<0?'−':'')+Math.abs(num(q)).toFixed(2).replace('.',',')}
function money(q){return '€ '+eur(q)}
/* stijgende of dalende formule: grootheid = b + a*v  (a kan negatief zijn) */
var CTX=[
 {id:'werk',v:'t',var:'de tijd in uren',g:'inkomsten (€)',a:function(){return dec(ri(32,64)*10,100)},b:function(){return dec(ri(4,20)*50,100)},x:function(){return ri(6,40)},
  txt:function(n,f,y){return n+' heeft een bijbaantje. Bij de inkomsten hoort de formule '+f+'. '+n+' verdient '+money(y)+'.'},vraag:function(n){return 'Hoeveel uur heeft '+n+' gewerkt?'},eenheid:'uur',eur:true},
 {id:'poster',v:'p',var:'het aantal posters',g:'kosten (€)',a:function(){return Q(ri(2,6))},b:function(){return Q(ri(1,9))},x:function(){return ri(3,25)},first:'a',
  txt:function(n,f,y){return n+' laat posters drukken. Bij de kosten hoort de formule '+f+'. '+n+' betaalt '+money(y)+'.'},vraag:'Hoeveel posters zijn er gedrukt?',eur:true,eenheid:'posters'},
 {id:'zegel',v:'k',var:'het aantal koopzegels',g:'spaarbedrag (€)',a:function(){return dec(10,100)},b:function(){return Q(ri(2,5))},x:function(){return ri(20,60)*10},first:'a',
  txt:function(n,f,y){return 'Bij de supermarkt spaar je koopzegels. Bij een vol boekje hoort de formule '+f+'. Voor een vol boekje krijg je '+money(y)+'.'},vraag:'Hoeveel koopzegels zitten er in een vol boekje?',eur:true,eenheid:'koopzegels'},
 {id:'huis',v:'t',var:'de tijd in dagen',g:'huurprijs (€)',a:function(){return Q(ri(6,12)*10)},b:function(){return Q(ri(3,9)*10)},x:function(){return ri(3,14)},
  txt:function(n,f,y){return 'Familie '+pick(['De Vries','Bakker','Yilmaz','Jansen'])+' huurt een vakantiehuisje. Bij de huurprijs hoort de formule '+f+'. Ze betalen '+money(y)+'.'},vraag:'Hoeveel dagen hebben ze het huisje gehuurd?',eur:true,eenheid:'dagen'},
 {id:'pup',v:'t',var:'de tijd in weken',g:'gewicht (kg)',a:function(){return dec(ri(3,9),10)},b:function(){return dec(ri(30,80),10)},x:function(){return ri(4,20)},
  txt:function(n,f,y){return 'Bij het gewicht van een pup hoort de formule '+f+'. Na een aantal weken weegt de pup '+fmt(y)+' kg.'},vraag:'Hoeveel weken is de pup?',eenheid:'weken'},
 {id:'haar',v:'t',var:'de tijd in weken',g:'lengte (cm)',a:function(){return dec(ri(1,4)*25,100)},b:function(){return Q(ri(10,30))},x:function(){return ri(8,40)},
  txt:function(n,f,y){return 'Bij de lengte van het haar van '+n+' hoort de formule '+f+'. Na een aantal weken is het haar '+fmt(y)+' cm.'},vraag:'Na hoeveel weken is dat?',eenheid:'weken'},
 {id:'zwembad',v:'t',var:'de tijd in uren',g:'waterhoogte (cm)',a:function(){return dec(-ri(40,90),10)},b:function(){return Q(ri(12,18)*10)},x:function(){return ri(3,14)},dal:true,
  txt:function(n,f,y){return 'Een zwembad wordt leeggepompt. Bij de waterhoogte hoort de formule '+f+'. Na een aantal uur is de waterhoogte '+fmt(y)+' cm.'},vraag:'Na hoeveel uur is dat?',eenheid:'uur'},
 {id:'brok',v:'t',var:'de tijd in dagen',g:'voorraad (kg)',a:function(){return dec(-ri(15,35),10)},b:function(){return Q(ri(8,15)*10)},x:function(){return ri(5,30)},dal:true,
  txt:function(n,f,y){return 'Het paard van '+n+' eet elke dag brokken. Bij de voorraad hoort de formule '+f+'. Na een aantal dagen is de voorraad '+fmt(y)+' kg.'},vraag:'Na hoeveel dagen is dat?',eenheid:'dagen'},
 {id:'kaars',v:'t',var:'de tijd in uren',g:'lengte (cm)',a:function(){return dec(-pick([125,150,175,200,225]),100)},b:function(){return Q(ri(20,30))},x:function(){return ri(2,9)},dal:true,
  txt:function(n,f,y){return 'Bij de lengte van een brandende kaars hoort de formule '+f+'. Na een aantal uur is de kaars '+fmt(y)+' cm.'},vraag:'Na hoeveel uur is dat?',eenheid:'uur'}
];
function formuleH(c,a,b){ /* "kosten (€) = 4p + 2" of "inkomsten (€) = 4,70 + 3,90t" */
  var F=c.eur?eur:fmt, at=(isOne(Q(Math.abs(a.n),a.d))?'':F(Q(Math.abs(a.n),a.d)))+it(c.v);
  if(c.first==='a') return c.g+' = '+at+(b.n<0?' − ':' + ')+F(Q(Math.abs(b.n),b.d));
  return c.g+' = '+F(b)+(a.n<0?' − ':' + ')+at;
}
function verhaal(opt){ /* opt: dal (dalend toegestaan), solve: 'balans'|'klem'|'graf' */
  opt=opt||{};
  var c=pick(CTX.filter(function(c){return (opt.dal||!c.dal)&&(!opt.only||opt.only.indexOf(c.id)>=0)})), a=c.a(), b=c.b(), x=Q(c.x()), y=add(b,mul(a,x)), n=pick(NAMEN);
  if(y.n<=0) return verhaal(opt);
  var side={x:a,k:b}, v=c.v, f=formuleH(c,a,b);
  var steps=[{kind:'eq',swapOK:true,q:'Welke vergelijking hoort hierbij? Zet de uitkomst rechts.',L:side,R:S2(0,y),hint:'Vervang in de formule '+c.g+' door '+fmt(y)+'.',
    fb:function(L,R){return isZ(L.x)&&isZ(R.x)?'Er moet een '+v+' in de vergelijking staan.':null}}];
  if(opt.solve==='klem') steps.push(klemStep({v:v,side:side,target:y,ans:x,q:'Los de vergelijking op met inklemmen. Probeer getallen voor '+it(v)+' tot het klopt.'}));
  else steps.push({kind:'eq',q:'Los op met de balansmethode. Werk eerst het losse getal weg.',L:{x:a,k:Q(0)},R:S2(0,sub(y,b)),hint:'Doe links en rechts '+(b.n<0?'+ ':'− ')+fmt(Q(Math.abs(b.n),b.d))+'.'},
                  {kind:'num',q:'Deel door het getal voor de '+it(v)+'.',pre:it(v)+' = ',ans:x,hint:'Deel '+fmt(sub(y,b))+' door '+fmt(a)+'.'});
  return {v:v,label:'Verhaal',head:'<span class="ctx">'+c.txt(n,f,y)+' Hierin is '+it(v)+' '+c.var+'. '+(typeof c.vraag==='function'?c.vraag(n):c.vraag)+'</span>',steps:steps,
    done:it(v)+' = '+fmt(x)+'. Dat is '+fmt(x)+' '+c.eenheid+'.',ctx:c,a:a,b:b,y:y,x:x};
}
G.verhaal2=function(){return verhaal({})};
G.verhaal3=function(){return K()?verhaal({only:['zegel','pup','haar','werk']}):(Math.random()<.5?raadsel(false):verhaal({only:['zegel','pup','haar','werk']}))};
/* getallenraadsels (TL en havo) */
function raadsel(both){
  var v='x', a=ri(2,9), b=nz(-30,40), x=K()?ri(1,12):nz(-8,15), c, said, side, R;
  if(!both){
    c=a*x+b; side=S2(a,b); R=S2(0,c);
    said=pick([
      'Ik neem een getal in gedachten en vermenigvuldig het met '+a+'. '+(b>0?'Daarna tel ik er '+b+' bij op.':'Daarna trek ik er '+(-b)+' van af.')+' Ik krijg dan '+N(c)+'.',
      a===2?'Als ik mijn getal verdubbel en er '+(b>0?b+' bij optel':(-b)+' van aftrek')+', krijg ik '+N(c)+'.':'Als ik mijn getal '+a+' keer zo groot maak en er '+(b>0?b+' bij optel':(-b)+' van aftrek')+', krijg ik '+N(c)+'.']);
  } else {
    var d,e2; do{d=ri(1,8)}while(d===a); e2=(a-d)*x+b; side=S2(a,b); R=S2(d,e2);
    said='Als ik mijn getal met '+a+' vermenigvuldig en er '+(b>0?b+' bij optel':(-b)+' van aftrek')+', krijg ik hetzelfde als wanneer ik het met '+d+' vermenigvuldig en er '+(e2>=0?e2+' bij optel':(-e2)+' van aftrek')+'.';
    if(!e2) said='Als ik mijn getal met '+a+' vermenigvuldig en er '+(b>0?b+' bij optel':(-b)+' van aftrek')+', krijg ik hetzelfde als wanneer ik het met '+d+' vermenigvuldig.';
  }
  var n=pick(NAMEN);
  var steps=[{kind:'eq',swapOK:true,q:'Noem het getal '+it(v)+'. Welke vergelijking hoort bij het raadsel?',L:side,R:R,hint:'Vermenigvuldigen met '+a+' schrijf je als '+a+it(v)+'.'},
    {kind:'num',q:'Los de vergelijking op met de balansmethode. Welk getal had '+n+' in gedachten?',pre:it(v)+' = ',ans:Q(x),hint:both?'Zorg eerst dat de '+v+' uit het rechterlid verdwijnt.':'Werk eerst het losse getal weg en deel dan door '+a+'.'}];
  return {v:v,label:'Raadsel',head:'<span class="ctx">'+n+' heeft een raadsel: ‘'+said+'’</span>',steps:steps,done:n+' had '+N(x)+' in gedachten.'};
}
/* twee abonnementen of tarieven: wanneer even duur? (TL en havo) */
G.evenduur=function(){
  return tryGen(function(){
    var x=ri(2,20)*pick([1,5,10]), a1=dec(ri(2,9)*5,100), a2=add(a1,dec(ri(1,6)*5,100)), b2=dec(ri(1,12)*25,100), b1=add(b2,mul(sub(a2,a1),Q(x)));
    if(num(b1)>40) return null;
    var p=pick([['Always Online','Net Idols','het aantal MB’s','MB’s'],['Belstart','Belkoning','het aantal belminuten','minuten'],['Fietsfix','Trapper','het aantal ritten','ritten']]);
    var steps=[{kind:'eq',swapOK:true,q:'Welke vergelijking hoort bij ‘even duur’?',L:{x:a1,k:b1},R:{x:a2,k:b2},hint:'Zet de twee formules aan elkaar gelijk.'},
      {kind:'num',q:'Los de vergelijking op met de balansmethode.',pre:it('a')+' = ',ans:Q(x),hint:'Zorg eerst dat de a uit het rechterlid verdwijnt.'}];
    return {v:'a',label:'Verhaal',head:'<span class="ctx">Er zijn twee abonnementen.<br>'+p[0]+': kosten (€) = '+eur(b1)+' + '+eur(a1)+it('a')+'<br>'+p[1]+': kosten (€) = '+eur(b2)+' + '+eur(a2)+it('a')+
      '<br>Hierin is '+it('a')+' '+p[2]+'. Bij hoeveel '+p[3]+' zijn de abonnementen even duur?</span>',steps:steps,done:'Bij '+x+' '+p[3]+' zijn ze even duur.'};
  });
};
G.verhaal4=function(){var r=Math.random();return r<.4?raadsel(true):r<.7?G.evenduur():raadsel(false)};

/* ---------- inklemmen ---------- */
G.klemverg=function(){var t=verhaal({dal:true});t.steps=[t.steps[0]];t.done='Goed. Deze vergelijking los je in het volgende onderdeel op.';return t};
G.klem=function(){return verhaal({dal:true,solve:'klem'})};
G.klemProces=function(){
  var t=verhaal({dal:true});
  t.process={side:{x:t.a,k:t.b},target:t.y,ans:t.x};
  t.steps=[t.steps[0],processKlemStep({v:t.v,side:t.process.side,target:t.y,ans:t.x})];
  return t;
};
G.klemkaal=function(){
  var v=letter(), dal=Math.random()<.4, a=dal?dec(-ri(12,60),10):dec(ri(12,70),10), b=dal?Q(ri(60,200)):dec(ri(5,150),10), x=Q(ri(3,40)), y=add(b,mul(a,x));
  if(y.n<=0) return G.klemkaal();
  var side={x:a,k:b};
  return {v:v,head:fmtSide(side,v)+' = '+fmt(y),steps:[klemStep({v:v,side:side,target:y,ans:x})],done:'De oplossing is '+it(v)+' = '+fmt(x)+'.'};
};
G.klemgraf=function(){
  var t=verhaal({dal:true,solve:'klem'}), c=t.ctx, X1=Math.max(10,Math.ceil(num(t.x)*1.6/5)*5), ys=[num(t.b),num(evalSide({x:t.a,k:t.b},Q(X1)))].concat([num(t.y)]), rg=rangeFor(ys,1.08);
  t.label='Met grafiek';
  t.steps=[t.steps[0],{kind:'custom',q:'Schat met de grafiek hoeveel '+c.eenheid+' hoort bij '+fmt(t.y)+'. De stippellijn ligt op hoogte '+fmt(t.y)+'.',
    show:'schatting',hint:'Ga vanaf de stippellijn naar de grafiek en dan recht naar beneden.',
    mount:function(box,done,fail){box.innerHTML='<div class="gbox"></div><div class="row math">'+it(c.v)+' ≈ <input type="text" inputmode="decimal" aria-label="Schatting" autocomplete="off"><button type="button" class="btn primary">Dit is mijn schatting</button></div>';
      var Gr=Graph($('.gbox',box),{x0:0,x1:X1,y0:rg.y0,y1:rg.y1,ys:rg.ys,xl:c.v+' ('+c.eenheid+')',yl:c.g}); Gr.line(num(t.a),num(t.b),'s1'); Gr.hline(num(t.y),'tgt');
      var inp=$('input',box), tol=Math.max(1.5,num(t.x)*.2);
      function go(){var e=parseNum(inp.value); if(!e)return fb('info','Vul een getal in.');
        if(Math.abs(num(e)-num(t.x))<=tol){t.est=e; done(it(c.v)+' ≈ '+fmt(e)+' <span class="muted">(schatting)</span>')} else fail('Die schatting ligt te ver weg. Kijk waar de stippellijn de grafiek raakt.')}
      $('button',box).onclick=go; inp.addEventListener('keydown',function(e){if(e.key==='Enter')go()}); inp.focus();},
    auto:function(){var b=$('#in');$('input',b).value=fmt(t.x);$('button',b).click()}},
    klemStep({v:c.v,side:{x:t.a,k:t.b},target:t.y,ans:t.x,q:'Begin met je schatting en klem de oplossing in.'})];
  return t;
};

/* ---------- door elkaar ---------- */
var LESNAAM={zoek:'Wat is een vergelijking?',klopt:'Wat is een vergelijking?',bedek:'Wat is een vergelijking?',klem:'Inklemmen',klemkaal:'Inklemmen',l2:'De balansmethode',verhaal2:'De balansmethode',
  l3:'Minnen en kommagetallen',verhaal3:'Minnen en kommagetallen',l4:'Aan beide kanten',verhaal4:'Aan beide kanten',over:'Termen overbrengen',teken:'Termen overbrengen',weg:'Haakjes',som:'Haakjes'};
var POOLLV={l4:'th',verhaal4:'th',over:'th',teken:'th',weg:'h',som:'h'};
function mixPart(pool,goal,intro,title){
  var last='';
  pool=pool.filter(function(k){return onLv(POOLLV[k])});
  return {id:'mix',title:title||'Door elkaar',goal:goal||4,intro:intro||'Sommen van dit onderdeel en eerdere onderdelen door elkaar. Bedenk eerst welke aanpak past.',
   make:function(){var k=pick(pool.length>1?pool.filter(function(p){return p!==last}):pool);last=k;var t=G[k]();t.tag='uit ‘'+LESNAAM[k]+'’';return t}};
}
