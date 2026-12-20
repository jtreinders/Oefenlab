const worlds=[
['porto','Vonkhaven',15,49,'#ffb347','Onderhoud & bevoorrading'],
['alba','Alba-9',29,19,'#9b8cff','Zwevende stad'],
['neri','Neribol',46,70,'#55e1cf','Bron van zeewier'],
['sol','Zonrak',55,32,'#f97560','Zonnesmelterijen'],
['luna','Maankam',72,17,'#cee675','Kristalgrotten'],
['ves','Vesper',79,61,'#fa90db','Markt van de nacht'],
['klei','Kleiring',91,38,'#9ce0ff','Ringboerderijen']];
export const PLANETS=worlds.map(([id,name,x,y,color,tag])=>({id,name,x,y,color,tag}));
export const GOODS=[
['spore','Neonsporen','✺',56],['veer','Zweefveren','⌁',85],['wier','Maanwier','♒',42],['spiegel','Zonnespiegels','◈',134],['glas','Zingglas','◇',195],['vonk','Vonkbonen','✦',102],['kleimelk','Kleimelk','●',67]
].map(([id,name,icon,base])=>({id,name,icon,base}));
export const SHIPS=[{name:'Brommende Boei',capacity:32,seats:6,tank:85,speed:13,crew:2,wages:80,burn:1,value:0},{name:'Kometenkoerier',capacity:56,seats:12,tank:110,speed:17,crew:4,wages:150,burn:1.13,value:2100},{name:'Nachtwalvis',capacity:90,seats:22,tank:150,speed:19,crew:7,wages:250,burn:1.33,value:4800},{name:'Ringreuzenvracht',capacity:145,seats:40,tank:185,speed:23,crew:10,wages:390,burn:1.55,value:8500}];
const firms=['Sproet & Sons','Bliksemvracht','De Tankende Theepot','Vega Express','Oorwurm Logistics','Hotel op Wielen'];
const clone=o=>JSON.parse(JSON.stringify(o));
const tent=(lo,hi,x)=>Math.min(hi,Math.max(lo,x));
const pick=(s,n)=>Math.floor(rnd(s)*n);
function rnd(s){let x=s.rng|0;x^=x<<13;x^=x>>>17;x^=x<<5;s.rng=x>>>0;return s.rng/4294967296;}
const inventory=()=>Object.fromEntries(GOODS.map(g=>[g.id,{qty:0,avg:0}]));
const index=id=>PLANETS.findIndex(p=>p.id===id);
const distance=(a,b)=>{a=PLANETS[index(a)];b=PLANETS[index(b)];return Math.round(7+Math.hypot((a.x-b.x)*0.63,(a.y-b.y)*0.75));};
const used=o=>Object.values(o).reduce((a,b)=>a+b.qty,0);
const wort=(s,p)=>Math.round(p.cash+p.savings-p.debt-p.privateDebt+Object.values(p.shares).reduce((n,q,i)=>n+q*s.exchange[PLANETS[i].id].price,0));
const num=n=>Math.round(n).toLocaleString('nl-NL');
const difficulty={makkelijk:0,easy:0,normaal:1,normal:1,moeilijk:2,hard:2};
function firm(name,planet){return {name,planet,cash:3250,savings:0,debt:1200,privateDebt:0,fuel:72,ship:0,ticket:38,adsPassengers:0,adsCargo:0,insurance:false,cargo:inventory(),warehouses:{},shares:Object.fromEntries(PLANETS.map(p=>[p.id,0])),shareWeek:0,undo:null,done:false};}
function markets(s,initial=false){
 for(const [i,p] of PLANETS.entries()){
  s.market[p.id]={};
  for(const [j,g] of GOODS.entries()){
   const supply=tent(7,96,(i===j?80:(i+2)%7===j?23:48)+pick(s,25)-12);
   const shift=s.event?.planet===p.id&&s.event?.good===g.id?s.event.shift:0;
   const quantity=Math.max(2,Math.round(supply*.57+pick(s,9)-4-shift*16));
   s.market[p.id][g.id]={available:quantity,supply,price:Math.round(tent(.4,2.7,1.53-supply/83+shift+pick(s,17)/100)*g.base)};
  }
  if(!initial){const e=s.exchange[p.id];if(rnd(s)<.29)e.trend=-e.trend;e.price=tent(9,220,e.price+e.trend*(2+pick(s,8))+pick(s,5)-2);}
 }
}
function offers(s){
 let won=s.auction;
 if(won && !won.resolved && won.type==='facility' && rnd(s)<.7)s.facilities[won.planet]={name:won.name,owner:s.rivals[pick(s,s.rivals.length)].name,fee:won.fee,revenue:0};
 s.auction=null;
 if(s.week%3===0){const planet=PLANETS[pick(s,7)].id;const next=Math.min(SHIPS.length-1,Math.max(...s.players.map(p=>p.ship))+1);if(s.week%6===0&&next>Math.min(...s.players.map(p=>p.ship)))s.auction={type:'ship',ship:next,name:SHIPS[next].name,minimum:SHIPS[next].value};else if(!s.facilities[planet])s.auction={type:'facility',planet,name:['Luchtterminal','Tankdok','Bagagecentrale'][pick(s,3)],minimum:1400+pick(s,900),fee:56+pick(s,27)};}
 s.warehouseOffer=s.week%4===0?{capacity:26+pick(s,15),price:520+pick(s,420)}:null;
}
export function newGame({seed=Date.now(),difficulty:level='normaal',players=1,goal=21000}={}){
 const names=Array.isArray(players)?players.slice(0,4):Array.from({length:tent(1,4,Math.trunc(players)||1)},(_,i)=>'Kapitein '+(i+1));
 const seedNum=Number(seed)||[...String(seed)].reduce((a,b)=>(a*31+b.charCodeAt(0))>>>0,2166136261);
 const s={version:1,rng:(seedNum>>>0)||13845110,goal:Math.max(5000,Number(goal)||21000),difficulty:level,week:1,active:0,players:(names.length?names:['Kapitein 1']).map((n,i)=>firm(String(n||'Kapitein '+(i+1)).slice(0,28),PLANETS[i].id)),rivals:firms.map((n,i)=>({...firm(n,PLANETS[(i+1)%7].id),style:i})),market:{},exchange:Object.fromEntries(PLANETS.map(p=>[p.id,{price:45,trend:1}])),weather:{},event:null,log:['Handelsvergunning binnen. Tijd om je eerste vracht te laden.'],news:['Alle markten zijn open.'],facilities:{},auction:null,warehouseOffer:null,winner:null,ended:false,history:[]};
 for(const p of PLANETS) s.weather[p.id]=pick(s,3);
 markets(s,true);return s;
}
const current=s=>s.players[s.active];
const power=s=>difficulty[s.difficulty]??1;
const fuelPrice=p=>p.planet==='porto'?5:8;
const limits={loan:7200,privateLoan:4100};
const fee=(s,id,p)=>s.facilities[id]&&s.facilities[id].owner!==p.name?s.facilities[id].fee:0;
function route(s,p,id){
 const ship=SHIPS[p.ship],d=distance(p.planet,id),fuel=Math.ceil(d*ship.burn),origin=index(p.planet),dest=index(id);
 const tax=Math.round(used(p.cargo)*(2+(origin%3)+(dest%3)));
 const passengers=tent(0,ship.seats,Math.floor(10+d/9-p.ticket/6+p.adsPassengers/24+((s.week+dest*3)%7)));
 const fare=Math.floor(passengers*p.ticket*(.87+(dest%3)*.035));
 return {id,distance:d,fuel,cost:ship.wages+tax+fee(s,id,p),tax,danger:s.weather[id],passengers,fare,time:Math.round(d/ship.speed*10)/10};
}
function rank(s){return [...s.players.map(p=>({...p,isHuman:true})),...s.rivals].map(p=>({name:p.name,netWorth:wort(s,p),planet:p.planet,isHuman:!!p.isHuman,done:p.done})).sort((a,b)=>b.netWorth-a.netWorth);}
function check(s){
 const r=rank(s);const w=r.find(p=>p.netWorth>=s.goal&&!p.done);
 if(w||s.players.every(p=>p.done)||s.week>84){s.ended=true;s.winner=w?.name??r.find(p=>!p.done)?.name??r[0].name;}
}
function note(s,msg){s.log.unshift(msg);s.log=s.log.slice(0,24);}
function advance(s){
 s.history.push({week:s.week,ranking:rank(s)});
 if(s.history.length>24)s.history.shift();
 s.week++;
 const pl=PLANETS[pick(s,7)],g=GOODS[pick(s,7)],up=rnd(s)>.35;
 s.event={planet:pl.id,good:g.id,shift:up?.64:-.37};
 s.news=[up?pl.name+' zoekt '+g.name+' door een plotselinge vraagpiek.':pl.name+' verkoopt een extra voorraad '+g.name+'.'];
 for(const p of PLANETS){s.weather[p.id]=pick(s,4);if(s.weather[p.id]===3)s.news.push('Sterrenstorm verwacht richting '+p.name+'.');}
 markets(s);offers(s);check(s);
}
function rivalTurn(s,target,pTime){
 let faster=0, first=[];
 for(const a of s.rivals){
  const level=power(s), here=a.planet;
  const opts=PLANETS.filter(p=>p.id!==here).map(p=>({id:p.id,score:GOODS.reduce((n,g)=>n+Math.max(0,s.market[p.id][g.id].price-s.market[here][g.id].price),0)+pick(s,135-level*40)-distance(here,p.id)*2}));
  opts.sort((a,b)=>b.score-a.score);const next=opts[0].id;
  const choices=GOODS.map(g=>({id:g.id,margin:s.market[next][g.id].price-s.market[here][g.id].price})).sort((a,b)=>b.margin-a.margin);
  let earnings=0,left=11+a.ship*7+level*3, purse=Math.max(0,a.cash);
  for(const g of choices){
   if(g.margin<10)break;
   const b=s.market[here][g.id];const q=Math.min(left,b.available,Math.floor(purse/b.price));
   b.available-=q;left-=q;purse-=q*b.price;earnings+=q*g.margin;
  }
  a.planet=next;a.cash+=earnings+pick(s,50)+60-SHIPS[a.ship].wages-distance(here,next)*4;
  if(a.cash>6800&&a.ship<3){a.cash-=SHIPS[a.ship+1].value;a.ship++;}
  if(a.debt>0&&a.cash>4000){a.cash-=100;a.debt=Math.max(0,a.debt-100);}
  const f=s.facilities[next];if(f&&f.owner!==a.name){a.cash-=f.fee;f.revenue+=f.fee;}
  if(next===target&&distance(here,next)/(SHIPS[a.ship].speed+level)<=pTime){faster++;first.push(a.name);}
 }
 return {faster,first};
}
export function view(s){
 const p=current(s),ship=SHIPS[p.ship],warehouse=p.warehouses[p.planet];
 const market=GOODS.map(g=>({...g,...s.market[p.planet][g.id],min:Math.round(g.base*.4),max:Math.round(g.base*2.7),owned:p.cargo[g.id].qty,avg:Math.round(p.cargo[g.id].avg),stored:warehouse?.cargo[g.id].qty||0}));
 return {week:s.week,goal:s.goal,difficulty:s.difficulty,player:{...clone(p),ship:ship.name,shipIndex:p.ship,capacity:ship.capacity,used:used(p.cargo),seats:ship.seats,crew:ship.crew,wages:ship.wages,tank:ship.tank,netWorth:wort(s,p),fuelPrice:fuelPrice(p),insurancePrice:90+ship.crew*18,warehouseUsed:warehouse?used(warehouse.cargo):0,warehouseCapacity:warehouse?.capacity||0},routes:PLANETS.filter(q=>q.id!==p.planet).map(q=>route(s,p,q.id)),market,ranking:rank(s),news:[...s.news],log:[...s.log],auction:s.auction?.resolved?null:s.auction,warehouseOffer:s.warehouseOffer,stock:{...s.exchange[p.planet],shares:p.shares[p.planet]},facilities:clone(s.facilities),limits,winner:s.winner,ended:s.ended,canUndo:!!p.undo,history:clone(s.history),active:s.active,playerCount:s.players.length,supply:PLANETS.map(q=>({id:q.id,prices:GOODS.map(g=>({id:g.id,...s.market[q.id][g.id]}))}))};
}
const fail=message=>({ok:false,message});
function lot(to,from,q){to.avg=(to.qty*to.avg+q*from.avg)/(to.qty+q);to.qty+=q;from.qty-=q;if(!from.qty)from.avg=0;}
export function act(s,a){
 if(!a||s.ended)return fail('Deze partij is voorbij.');
 const p=current(s),ship=SHIPS[p.ship],type=a.type,id=a.id,amount=Number(a.amount),q=Number(a.qty);
 const c=p.cargo[id],m=s.market[p.planet][id];const positive=Number.isSafeInteger(amount)&&amount>0;
 const warehouse=p.warehouses[p.planet],facility=s.facilities[p.planet];
 const canPay=x=>p.cash>=x;
 let msg='';
 if(['buy','sell','store','retrieve'].includes(type)){
  if(!c||!m||!GOODS.some(g=>g.id===id)||!Number.isSafeInteger(q)||q<1)return fail('Kies een geldig aantal.');
  if(type==='buy'){
   if(q>m.available||q+used(p.cargo)>ship.capacity||!canPay(q*m.price))return fail('Niet genoeg voorraad, laadruimte of kasgeld.');
   p.undo={id,cash:p.cash,available:m.available,cargo:{...c}};
   p.cash-=q*m.price;m.available-=q;c.avg=(c.qty*c.avg+q*m.price)/(c.qty+q);c.qty+=q;msg=q+' ton gekocht voor '+num(q*m.price)+'.';
  } else if(type==='sell'){
   if(q>c.qty)return fail('Zo veel heb je niet aan boord.');
   p.undo={id,cash:p.cash,available:m.available,cargo:{...c}};
   p.cash+=q*m.price;m.available+=q;c.qty-=q;if(!c.qty)c.avg=0;msg=q+' ton verkocht voor '+num(q*m.price)+'.';
  } else {
   if(!warehouse)return fail('Je hebt hier geen opslagruimte.');
   if(type==='store'){if(q>c.qty||q+used(warehouse.cargo)>warehouse.capacity)return fail('Niet genoeg vracht of opslagruimte.');lot(warehouse.cargo[id],c,q);msg=q+' ton opgeslagen.';}
   else {if(q>warehouse.cargo[id].qty||q+used(p.cargo)>ship.capacity)return fail('Niet genoeg voorraad of laadruimte.');lot(c,warehouse.cargo[id],q);msg=q+' ton ingeladen.';}
  }
 } else if(type==='undo'){
  if(!p.undo)return fail('Er is geen directe marktkoop of verkoop om terug te draaien.');
  const u=p.undo;p.cash=u.cash;s.market[p.planet][u.id].available=u.available;p.cargo[u.id]=u.cargo;msg='Laatste handel teruggedraaid.';
 } else if(type==='travel'){
  if(index(id)<0||id===p.planet)return fail('Kies een andere bestemming.');
  const r=route(s,p,id);if(p.fuel<r.fuel)return fail('Niet genoeg brandstof. Tank eerst bij.');
  if(!canPay(r.cost))return fail('Niet genoeg kasgeld voor lonen en heffingen.');
  p.fuel-=r.fuel;p.cash+=r.fare-r.cost;p.planet=id;
  p.savings+=Math.floor(p.savings*.012);p.debt+=Math.ceil(p.debt*35/1000);p.privateDebt+=Math.ceil(p.privateDebt*67/1000);
  const own=s.facilities[id];if(own&&own.owner!==p.name)own.revenue+=own.fee;
  const f=PLANETS[index(id)];
  msg='Geland op '+f.name+' · '+r.passengers+' passagiers, '+num(r.fare)+' na belasting, '+num(r.cost)+' reiskosten.';
  if(rnd(s)<.035+r.danger*.075){
   const loss=70+pick(s,240);const paid=p.insurance?Math.floor(loss*.9):0;
   p.cash-=loss-paid;msg+=' Onderweg schade: '+num(loss)+(paid?' (verzekering keert '+num(paid)+' uit).':'.');
  }
  const ad=p.adsCargo;p.adsPassengers=0;p.adsCargo=0;p.insurance=false;p.undo=null;
  if(p.debt>limits.loan||p.privateDebt>limits.privateLoan){p.done=true;msg+=' Kredietlimiet overschreden: failliet.';}
  let next=-1;for(let i=s.active+1;i<s.players.length;i++)if(!s.players[i].done){next=i;break;}
  if(next<0){
   check(s);
   if(!s.ended){
    advance(s);const {faster,first}=rivalTurn(s,id,r.time);
    if(faster){const item=GOODS[pick(s,GOODS.length)].id;const market=s.market[id][item];market.available=Math.max(0,market.available-faster*7);msg+=' '+first.join(', ')+' eerder binnen en kocht vracht.';}
    if(ad>0)for(const item of GOODS)s.market[id][item.id].available+=Math.floor(ad/18);
    s.active=Math.max(0,s.players.findIndex(x=>!x.done));check(s);
   }
  } else {if(ad>0)for(const item of GOODS)s.market[id][item.id].available+=Math.floor(ad/18);s.active=next;}
 } else if(type==='refuel'){
  if(!positive||amount>ship.tank-p.fuel||!canPay(amount*fuelPrice(p)))return fail('Te weinig kasgeld of ruimte in de tank.');
  p.fuel+=amount;p.cash-=amount*fuelPrice(p);msg=amount+' eenheden brandstof getankt.';
 } else if(type==='deposit'||type==='withdraw'){
  if(!positive||amount>(type==='deposit'?p.cash:p.savings))return fail('Dat bedrag is niet beschikbaar.');
  const diff=type==='deposit'?amount:-amount;p.cash-=diff;p.savings+=diff;msg='Spaarsaldo bijgewerkt.';
 } else if(['borrow','repay','privateBorrow','privateRepay'].includes(type)){
  const priv=type.startsWith('private'),key=priv?'privateDebt':'debt',lim=priv?limits.privateLoan:limits.loan,borrow=type.endsWith('orrow');
  if(!positive||(borrow?p[key]+amount>lim:amount>p[key]||!canPay(amount)))return fail('Bedrag past niet binnen je krediet of kasgeld.');
  const diff=borrow?amount:-amount;p[key]+=diff;p.cash+=diff;msg=borrow?'Lening toegevoegd.':'Lening afgelost.';
 } else if(type==='ticket'){
  if(!Number.isSafeInteger(amount)||amount<0||amount>150)return fail('Kies een tarief van 0 tot 150.');
  p.ticket=amount;msg='Nieuw tickettarief ingesteld.';
 } else if(type==='adsPassengers'||type==='adsCargo'){
  if(!positive||!canPay(amount)||p[type]+amount>600)return fail('Ongeldig budget of te weinig kasgeld.');
  p.cash-=amount;p[type]+=amount;msg='Advertentie geboekt voor de volgende vlucht.';
 } else if(type==='insurance'){
  const cost=90+ship.crew*18;if(p.insurance||!canPay(cost))return fail('Verzekering al actief of te weinig kasgeld.');
  p.cash-=cost;p.insurance=true;msg='De volgende vlucht is verzekerd.';
 } else if(type==='buyShares'||type==='sellShares'){
  if(!positive)return fail('Kies een geldig aantal aandelen.');
  const price=s.exchange[p.planet].price;const total=price*amount;const commission=Math.ceil(total*.01);
  if(type==='buyShares'){
   if(p.shareWeek===s.week||total+commission>p.cash/2)return fail('Koop eenmaal per week en gebruik maximaal de helft van je kasgeld.');
   p.cash-=total+commission;p.shares[p.planet]+=amount;p.shareWeek=s.week;
  } else {if(p.shares[p.planet]<amount)return fail('Niet genoeg lokale aandelen.');p.shares[p.planet]-=amount;p.cash+=total-commission;}
  msg='Beursorder uitgevoerd.';
 } else if(type==='buyWarehouse'){
  const w=s.warehouseOffer;if(!w||!canPay(w.price))return fail('Geen aanbod of onvoldoende kasgeld.');
  p.cash-=w.price;p.warehouses[p.planet]=warehouse?{...warehouse,capacity:warehouse.capacity+w.capacity}:{capacity:w.capacity,cargo:inventory()};s.warehouseOffer=null;msg='Opslagruimte uitgebreid.';
 } else if(type==='bid'||type==='passAuction'){
  const v=s.auction;
  if(!v||v.resolved)return fail('Er is geen veiling.');
  if(type==='passAuction'){s.auction.resolved=true;msg='Veiling overgeslagen.';}
  else {
   if(!positive||amount<v.minimum||!canPay(amount)||v.type==='ship'&&v.ship<=p.ship)return fail('Je bod is ongeldig of onbetaalbaar.');
   const rivalBid=Math.round(v.minimum*(1+rnd(s)*(.3+power(s)*.18)));v.resolved=true;
   if(amount>=rivalBid){
    p.cash-=amount;
    if(v.type==='ship'){p.ship=v.ship;p.fuel=Math.min(p.fuel,SHIPS[p.ship].tank);}
    else s.facilities[v.planet]={name:v.name,owner:p.name,fee:v.fee,revenue:0};
    msg='Veiling gewonnen: '+v.name+'.';
   } else {if(v.type==='facility')s.facilities[v.planet]={name:v.name,owner:s.rivals[pick(s,s.rivals.length)].name,fee:v.fee,revenue:0};msg='Overboden: een concurrent bood '+num(rivalBid)+'.';}
  }
 } else if(type==='collect'){
  if(!facility||facility.owner!==p.name||!facility.revenue)return fail('Hier staan geen eigen inkomsten klaar.');
  p.cash+=facility.revenue;msg=num(facility.revenue)+' aan inkomsten geïnd.';facility.revenue=0;
 } else return fail('Onbekende spelactie.');
 if(type!=='buy'&&type!=='sell')p.undo=null;
 note(s,msg);if(!['buy','sell'].includes(type))check(s);return {ok:true,message:msg};
}
