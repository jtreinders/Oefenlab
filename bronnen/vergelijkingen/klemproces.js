/* Exact intervalproces, los van de bestaande vrije inklemoefeningen.
   BigInt voorkomt afronding in tussenproducten; de rest van de app blijft Q gebruiken. */
function klemQ(n,d){
  if(d===0n)return null;
  if(d<0n){n=-n;d=-d}
  var a=n<0n?-n:n,b=d;while(b){var t=a%b;a=b;b=t}a=a||1n;n/=a;d/=a;
  var max=BigInt(Number.MAX_SAFE_INTEGER);
  return n>max||n< -max||d>max?null:{n:Number(n),d:Number(d)};
}
function klemValid(q){return !!q&&Number.isSafeInteger(q.n)&&Number.isSafeInteger(q.d)&&q.d>0}
function klemCmp(a,b){var v=BigInt(a.n)*BigInt(b.d)-BigInt(b.n)*BigInt(a.d);return v<0n?-1:v>0n?1:0}
function klemValue(side,x){
  var a=side.x,b=side.k;
  return klemQ(BigInt(a.n)*BigInt(x.n)*BigInt(b.d)+BigInt(b.n)*BigInt(a.d)*BigInt(x.d),BigInt(a.d)*BigInt(x.d)*BigInt(b.d));
}
function makeKlemProcess(side,target){
  if(!side||!klemValid(side.x)||!klemValid(side.k)||!klemValid(target)||side.x.n===0)throw new RangeError('Inklemmen vraagt een geldige lineaire formule met een niet-nul stijggetal.');
  // Kopieën: invoer en teruggegeven toestand kunnen de grenzen niet achteraf veranderen.
  side={x:{n:side.x.n,d:side.x.d},k:{n:side.k.n,d:side.k.d}};target={n:target.n,d:target.d};
  var lo=null,hi=null,shrinks=0,solved=false,pending=null,log=[],history=[];
  function copy(v){return JSON.parse(JSON.stringify(v))}
  function state(){return copy({lo:lo,hi:hi,shrinks:shrinks,solved:solved,pending:pending,log:log,ready:!!lo&&!!hi&&shrinks>=2})}
  function reject(reason){return {ok:false,reason:reason}}
  return {
    state:state,
    prepare:function(x){
      if(solved)return reject('Deze oefening is al afgerond.');
      if(pending)return reject('Beoordeel eerst de uitkomst of kies een andere proefwaarde.');
      if(!klemValid(x))return reject('Vul een geldig getal in, bijvoorbeeld −2, 0,5 of 1/2.');
      x=klemQ(BigInt(x.n),BigInt(x.d));
      if(lo&&klemCmp(x,lo)<=0||hi&&klemCmp(x,hi)>=0)return reject('Kies een nieuwe proefwaarde binnen je grenzen. Een herhaalde of ruimere grens helpt niet.');
      var y=klemValue(side,x);if(!y)return reject('Deze proefwaarde is te groot of te precies om veilig door te rekenen. Kies een eenvoudiger getal.');
      var c=klemCmp(y,target);pending={x:x,y:y,verdict:c<0?'low':c>0?'high':'equal'};
      return {ok:true};
    },
    submit:function(verdict){
      if(!pending||solved)return reject('Bereken eerst een proefwaarde.');
      if(verdict!==pending.verdict)return reject('Vergelijk de berekende uitkomst met '+fmt(target)+'. Is de uitkomst kleiner, groter of precies gelijk?');
      history.push(state());var p=pending,bracket=!!lo&&!!hi;pending=null;
      if(verdict==='equal')solved=bracket&&shrinks>=2;
      else {
        var lower=(verdict==='low')===(side.x.n>0);
        if(lower)lo=p.x;else hi=p.x;
        if(bracket)shrinks++;
      }
      log.push(p);
      return {ok:true,complete:solved,early:verdict==='equal'&&!solved};
    },
    cancel:function(){if(!solved)pending=null},
    undo:function(){
      if(solved)return;
      if(pending){pending=null;return}
      var s=history.pop();if(!s)return;
      lo=s.lo;hi=s.hi;shrinks=s.shrinks;log=s.log;pending=null;
    },
    reset:function(){if(!solved){lo=null;hi=null;shrinks=0;pending=null;log=[];history=[]}}
  };
}
function processKlemStep(o){
  var box,done,fail,engine,locked=false;
  var labels={low:'Te laag',high:'Te hoog',equal:'Precies goed'};
  function status(s){
    if(s.ready)return 'De oplossing ligt tussen '+fmt(s.lo)+' en '+fmt(s.hi)+'. Je interval is minstens twee keer kleiner gemaakt. Controleer nu de exacte oplossing.';
    if(s.lo&&s.hi)return 'De oplossing ligt tussen '+fmt(s.lo)+' en '+fmt(s.hi)+'. Verkleind: '+s.shrinks+' van 2 keer. Kies een getal tussen de grenzen.';
    if(s.lo)return 'Ondergrens: '+fmt(s.lo)+'. Zoek ook een bovengrens.';
    if(s.hi)return 'Bovengrens: '+fmt(s.hi)+'. Zoek ook een ondergrens.';
    return 'Zoek een proefwaarde onder en een proefwaarde boven de oplossing.';
  }
  function render(message){
    var s=engine.state();
    box.innerHTML='<div class="klem-process"><p class="process-status" role="status">'+status(s)+'</p>'+
      '<div class="row process-input"><label>'+it(o.v)+' = '+inp('process-x','','Proefwaarde voor '+o.v)+'</label><button type="button" class="btn primary process-calc">Bereken proefwaarde</button></div>'+
      '<div class="process-pending"'+(s.pending?'':' hidden')+'>'+(s.pending?'<p class="math">Bij '+it(o.v)+' = '+fmtH(s.pending.x)+' is de uitkomst '+fmtH(s.pending.y)+'. Doelwaarde: '+fmtH(o.target)+'.</p><p>Beoordeel de <b>uitkomst</b>, niet je proefwaarde.</p>':'')+
      '<div class="row">'+['low','high','equal'].map(function(k){return '<button type="button" class="btn process-verdict" data-verdict="'+k+'">'+labels[k]+'</button>'}).join('')+'</div><button type="button" class="btn process-cancel">Andere proefwaarde</button></div>'+
      '<div class="row"><button type="button" class="btn process-undo">Stap terug</button><button type="button" class="btn process-reset">Opnieuw</button></div>'+
      (s.log.length?'<table class="tbl"><caption>Gecontroleerde proefwaarden</caption><thead><tr><th>'+it(o.v)+'</th><th>Uitkomst</th><th>Beoordeling</th></tr></thead><tbody>'+s.log.map(function(p){return '<tr><td>'+fmtH(p.x)+'</td><td>'+fmtH(p.y)+'</td><td>'+labels[p.verdict]+'</td></tr>'}).join('')+'</tbody></table>':'')+'</div>';
    $('#process-x',box).disabled=!!s.pending;$('.process-calc',box).disabled=!!s.pending;
    $('.process-undo',box).disabled=!s.pending&&!s.log.length;
    $('.process-calc',box).onclick=calculate;
    $$('.process-verdict',box).forEach(function(b){b.onclick=function(){judge(b.dataset.verdict)}});
    $('.process-cancel',box).onclick=function(){engine.cancel();render()};
    $('.process-undo',box).onclick=function(){engine.undo();render();fb('info','Stap teruggenomen. Je vorige grenzen zijn hersteld.')};
    $('.process-reset',box).onclick=function(){engine.reset();render();fb('info','Begin opnieuw met twee grenzen. Eerder behaalde resultaten blijven bewaard.')};
    if(message)fb('info',message);
    if(s.pending)$('.process-verdict',box).focus();else $('#process-x',box).focus();
  }
  function calculate(){
    if(locked)return;
    var r=engine.prepare(parseNum($('#process-x',box).value));
    if(!r.ok)return fb('info',r.reason);
    fb('info','');render();
  }
  function judge(k){
    if(locked)return;
    var r=engine.submit(k);if(!r.ok)return fail(r.reason);
    if(r.complete){locked=true;return done(it(o.v)+' = '+fmtH(o.ans)+'; twee grenzen gevonden en het interval minstens twee keer verkleind.')}
    render(r.early?'✓ Dit getal klopt. Oefen eerst twee grenzen en maak het interval twee keer kleiner. Controleer daarna opnieuw de oplossing.':'✓ De beoordeling klopt. '+status(engine.state()));
  }
  return {kind:'custom',q:'Zoek twee grenzen. Maak het interval daarna twee keer kleiner. Controleer ten slotte de oplossing.',hint:'Vergelijk de uitkomst met de doelwaarde. Bij een dalende formule hoort bij een te hoge uitkomst juist een te kleine proefwaarde.',show:it(o.v)+' = '+fmtH(o.ans)+'. Zoek twee grenzen en probeer daarna getallen daarbinnen.',
    mount:function(b,d,f){box=b;done=d;fail=f;engine=makeKlemProcess(o.side,o.target);locked=false;render();box.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='process-x'){e.preventDefault();calculate()}})},
    auto:function(){
      for(var i=0;i<12&&!locked;i++){
        var s=engine.state();
        if(!s.pending){
          var x=!s.lo?sub(o.ans,Q(4)):!s.hi?add(o.ans,Q(4)):s.shrinks<2?div(add(s.lo,o.ans),Q(2)):o.ans;
          $('#process-x',box).value=fmt(x);$('.process-calc',box).click();s=engine.state();
        }
        if(!s.pending)throw new Error('Geen geldige proefwaarde in proces-test.');
        $('.process-verdict[data-verdict="'+s.pending.verdict+'"]',box).click();
      }
    }
  };
}
