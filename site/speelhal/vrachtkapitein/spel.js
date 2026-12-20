import {PLANETS,GOODS,newGame,view,act} from './model.js';
import {dock,token} from './beeld.js';

const $=s=>document.querySelector(s), fmt=new Intl.NumberFormat('nl-NL');
const n=v=>fmt.format(v), cr=v=>n(v)+' cr';
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const world=id=>PLANETS.find(p=>p.id===id), cfg={difficulty:'normal',goal:21000,players:1};
const key='speelhal-vrachtkapitein-v1';
function load(){try{const s=JSON.parse(localStorage.getItem(key));if(s?.version===1&&s.players?.length&&s.players.every(p=>world(p.planet))&&view(s).market.length===GOODS.length)return s}catch{}return newGame(cfg)}
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}}
let state=load(), tab='Markt', chosen=null, lastPaint='', itemView='', current=view(state);
const tabs=['Markt','Routes','Schip','Bank','Haven','Stand'];
const button=(type,label,o={})=>`<button data-act="${type}"${o.id?` data-id="${o.id}"`:''}${o.field?` data-field="${o.field}"`:''}${o.amount!==undefined?` data-amount="${o.amount}"`:''}${o.qty!==undefined?` data-qty="${o.qty}"`:''}${o.off?' disabled':''}${o.hot?' class="hot"':''}>${label}</button>`;
const nav=(to,label)=>`<button data-tab="${to}">${label}</button>`;
const input=(id,label,value,min=1,max=1000000)=>`<input class="num" id="${id}" type="number" inputmode="numeric" min="${min}" max="${max}" step="1" value="${value}" aria-label="${label}">`;
function focusToken(el){return el?.getAttribute('id')?`#${el.id}`:el?.dataset.act?`[data-act="${el.dataset.act}"]${el.dataset.id?`[data-id="${el.dataset.id}"]`:''}`:el?.dataset.tab?`#tabs [data-tab="${el.dataset.tab}"]`:null}
function market(v){
 const starter=v.week===1&&!v.log.some(l=>l.includes('Geland op'));
 return `<h2>Vrachtmarkt</h2><p class="muted">Koop waar de voorraad groot is, verkoop waar de vraag hoog is. Prijzen elders zijn een momentopname.</p>${starter?`<div class="box">Eerste vlucht? Kies goedkope vracht, kijk bij <b>Routes</b> waar die meer oplevert en laat genoeg kasgeld over voor de reis.</div>`:''}
 <table class="market"><thead><tr><th>Vracht</th><th>Prijs / ton</th><th>Voorraad</th><th>Handelen</th></tr></thead><tbody>${v.market.map((g,i)=>`<tr><td><span class="goods">${token(i)}<span>${g.name}<small>${g.owned?`Aan boord: ${g.owned} t · gekocht voor ${cr(g.avg)}/t`:'Niet aan boord'}</small></span></span></td><td><strong>${n(g.price)}</strong><small>Normaal ${g.min}–${g.max}</small></td><td>${g.available} t<small>Aanbod ${g.supply}%</small></td><td><div class="trade">${input('q-'+g.id,'Aantal ton '+g.name,1)}${button('buy','Koop',{id:g.id,field:'q-'+g.id,off:g.available<1||v.player.used>=v.player.capacity||v.player.cash<g.price})}${button('sell','Verkoop',{id:g.id,field:'q-'+g.id,off:g.owned<1})}${g.owned>0?button('sell','Alles',{id:g.id,qty:g.owned}):''}</div></td></tr>`).join('')}</tbody></table>
 <div class="line">${button('undo','Laatste handel terugdraaien',{off:!v.canUndo})}${nav('Routes','Kies een route →')}</div>`;
}
function routes(v){
 const p=v.player;
 const inspect=itemView||v.market.find(g=>g.owned)?.id||GOODS[0].id;
 const currentPrice=v.market.find(g=>g.id===inspect)?.price||0;
 return `<h2>Kies je volgende haven</h2><p class="muted">Vertrek kost één beurt. Prijzen en voorraden kunnen onderweg veranderen.</p>
 <div class="line"><label for="compare">Vergelijk per ton</label><select id="compare">${GOODS.map(g=>`<option value="${g.id}"${g.id===inspect?' selected':''}>${g.name}</option>`).join('')}</select><span class="muted">Hier: ${cr(currentPrice)}</span></div>
 ${[...v.routes].sort((a,b)=>a.id===chosen?-1:b.id===chosen?1:a.distance-b.distance).map(r=>{const dest=world(r.id), m=v.supply.find(a=>a.id===r.id).prices.find(a=>a.id===inspect), d=m.price-currentPrice;return `<div class="route ${chosen===r.id?'selected':''}"><div><h3><span style="color:${dest.color}">●</span> ${dest.name}</h3><div>${cr(m.price)}/t <b class="${d>=0?'up':'down'}">(${d>0?'+':''}${n(d)})</b> · ${m.available} t te koop</div><div class="muted">${r.fuel} brandstof · ${cr(r.cost)} kosten · ${r.passengers} passagiers (${cr(r.fare)} netto)<br>Reisduur ${n(r.time)} · ${['rustig','licht risico','onrustig','sterrenstorm'][r.danger]}${r.tax?` · vrachtbelasting ${cr(r.tax)}`:''}</div></div>
 <div>${button('travel','Vertrek →',{id:r.id,hot:chosen===r.id||!chosen&&r.distance===Math.min(...v.routes.map(x=>x.distance)),off:p.fuel<r.fuel||p.cash<r.cost})}${p.fuel<r.fuel?'<small class="bad"> Tank te leeg</small>':''}</div></div>`}).join('')}`;
}
function ship(v){
 const p=v.player, max=Math.max(0,Math.min(p.tank-p.fuel,Math.floor(p.cash/p.fuelPrice)));
 return `<h2>${esc(p.ship)}</h2><p class="muted">${p.crew} bemanningsleden · ${cr(p.wages)} loon per vertrek · ${p.seats} passagiersplaatsen</p>
 <div class="box"><h3>Brandstof</h3><p class="muted">${p.fuel} van ${p.tank} in de tank · hier ${cr(p.fuelPrice)} per eenheid</p><div class="line">${input('fuel','Hoeveel tanken?',Math.min(max,10))}${button('refuel','Tank bij',{field:'fuel',off:!max})}${button('refuel','Vol / maximaal betalen',{amount:max,off:!max})}</div></div>
 <div class="box"><h3>Passagiers</h3><p class="muted">Een duurder ticket levert meer per reiziger op, maar trekt minder passagiers.</p><div class="line">${input('ticket','Ticketprijs',p.ticket,0,150)}${button('ticket','Tarief instellen',{field:'ticket'})}</div></div>
 <div class="box"><h3>Reclame voor één vlucht</h3><p class="muted">Passagiersreclame vult stoelen; vrachtreclame vergroot het aanbod op je bestemming, niet de prijs. Nu ingepland: ${cr(p.adsPassengers)} / ${cr(p.adsCargo)}.</p><div class="line">${input('ads','Budget',100,1,600)}${button('adsPassengers','Passagiers',{field:'ads'})}${button('adsCargo','Vracht',{field:'ads'})}</div></div>
 <div class="box"><h3>Vluchtverzekering</h3><p class="muted">Dekt 90% van de schade, alleen op je volgende vlucht.</p>${button('insurance',p.insurance?'✓ Al verzekerd':`Verzeker voor ${cr(p.insurancePrice)}`,{off:p.insurance||p.cash<p.insurancePrice})}</div>`;
}
function bank(v){
 const p=v.player, s=v.stock;
 return `<h2>Geldzaken</h2><p class="muted">Rente telt pas bij vertrek. Kas + spaargeld + aandelen − schuld = nettovermogen.</p>
 <div class="box"><h3>Spaarrekening · ${cr(p.savings)}</h3><p class="muted">1,2% rente per reis.</p><div class="line">${input('save','Bedrag voor spaargeld',100)}${button('deposit','Stort',{field:'save'})}${button('withdraw','Neem op',{field:'save',off:!p.savings})}</div></div>
 ${[['Handelsbank','loan','debt','borrow','repay','3,5%'],['Particuliere financier','privateLoan','privateDebt','privateBorrow','privateRepay','6,7%']].map(([label,limit,debt,borrow,repay,rate])=>`<div class="box"><h3>${label} · ${cr(p[debt])}</h3><p class="muted">Rente ${rate} per reis. Boven ${cr(v.limits[limit])} volgt faillissement.</p><div class="line">${input(limit,'Bedrag '+label,100)}${button(borrow,'Leen',{field:limit})}${button(repay,'Los af',{field:limit,off:!p[debt]})}${p[debt]&&p.cash>=p[debt]?button(repay,'Los alles af',{amount:p[debt]}):''}</div></div>`).join('')}
 <div class="box"><h3>Lokale beurs · ${world(p.planet).name}</h3><p class="muted">Koers ${cr(s.price)} · trend ${s.trend>0?'stijgend':'dalend'} · in bezit ${s.shares}. Koop eenmaal per week met maximaal de helft van je kasgeld. 1% transactiekosten.</p><div class="line">${input('shares','Aantal aandelen',1)}${button('buyShares','Koop aandelen',{field:'shares'})}${button('sellShares','Verkoop aandelen',{field:'shares',off:!s.shares})}</div></div>`;
}
function harbor(v){
 const p=v.player,a=v.auction,w=v.warehouseOffer, f=v.facilities[p.planet];
 return `<h2>Havenkantoor</h2><p class="muted">${world(p.planet).name} · ${world(p.planet).tag}</p>
 <div class="box"><h3>Veiling</h3>${a?`<p>${esc(a.name)} ${a.planet?`op ${world(a.planet).name} · ${cr(a.fee)} havengeld per bezoek van concurrenten`:'· groter laadruim, meer stoelen en andere reiskosten'}.</p><div class="line">${input('bid','Bod',a.minimum,a.minimum)}${button('bid','Bied',{field:'bid',off:p.cash<a.minimum})}${button('passAuction','Sla over')}</div>`:'<p class="muted">Nu geen veiling. Kijk over enkele beurten opnieuw.</p>'}</div>
 <div class="box"><h3>Havenrechten</h3>${f?`<p>${esc(f.name)} van ${esc(f.owner)} · ${cr(f.fee)} per bezoek.</p>${f.owner===p.name?button('collect',`Innen: ${cr(f.revenue)}`,{off:!f.revenue}):''}`:'<p class="muted">Geen havenrecht op deze locatie.</p>'}${Object.entries(v.facilities).filter(([id,o])=>id!==p.planet&&o.owner===p.name).map(([id,o])=>`<p>${world(id).name}: ${cr(o.revenue)} op te halen.</p>`).join('')}</div>
 <div class="box"><h3>Magazijn · ${p.warehouseUsed}/${p.warehouseCapacity} t</h3>${w?`<p class="muted">Tijdelijk aanbod: koop ${w.capacity} t opslag voor ${cr(w.price)}.</p>${button('buyWarehouse','Koop opslagruimte',{off:p.cash<w.price})}`:'<p class="muted">Er is niet elke week ruimte te koop.</p>'}
 ${p.warehouseCapacity?v.market.filter(g=>g.owned||g.stored).map(g=>`<div class="line"><span>${g.name} (${g.stored} t opgeslagen)</span>${input('w-'+g.id,'Aantal ton '+g.name,1)}${button('store','Sla op',{id:g.id,field:'w-'+g.id,off:!g.owned})}${button('retrieve','Laad in',{id:g.id,field:'w-'+g.id,off:!g.stored})}</div>`).join(''):''}</div>`;
}
function standings(v){
 const rows=v.ranking, hist=v.history.slice(-20), own=v.player.name;
 const vals=hist.map(h=>h.ranking.find(r=>r.name===own)?.netWorth||0).concat(v.player.netWorth);
 const min=Math.min(0,...vals),max=Math.max(1,...vals), scale=Math.max(v.goal,rows[0].netWorth,1);
 return `<h2>Bedrijfsstand</h2><p class="muted">Eerste bedrijf met ${cr(v.goal)} nettovermogen wint. De partij eindigt uiterlijk na 84 weken.</p>
 ${v.ended?`<div class="box end"><h3>Partij afgelopen</h3><p>Winnaar: <strong>${esc(v.winner)}</strong></p><button id="restart-after" class="hot">Nieuw potje</button></div>`:''}
 ${rows.map((r,i)=>`<div class="rank${own===r.name?' active':''}"><b>${i+1}</b><span>${esc(r.name)}<small class="muted"> · ${world(r.planet).name}${r.done?' · failliet':''}</small></span><strong>${cr(r.netWorth)}</strong><i style="width:${Math.max(1,r.netWorth/scale*100)}%" aria-hidden="true"></i></div>`).join('')}
 <details class="box"><summary>Jouw vermogen door de weken heen</summary>
 <svg class="graph" viewBox="0 0 500 122" aria-hidden="true"><path d="M8 106H492M8 65H492M8 24H492" stroke="#3b5663"/><polyline fill="none" stroke="#78e6d3" stroke-width="3" points="${vals.map((val,i)=>`${8+480*i/Math.max(1,vals.length-1)},${112-(val-min)/(max-min)*102}`).join(' ')}"/></svg>
 <p>${hist.map((h,i)=>`Week ${h.week}: ${cr(vals[i])}`).concat(`Nu: ${cr(v.player.netWorth)}`).join(' · ')}</p></details>
 <details class="box"><summary>Scheepslogboek</summary>${v.log.map(m=>`<p>${esc(m)}</p>`).join('')}</details>`;
}
function drawMap(v){
 const xy=p=>[24+p.x*2.9,14+p.y*2.13], from=xy(world(v.player.planet));
 $('#navigation').innerHTML=`<defs><pattern id="grid" width="27" height="27" patternUnits="userSpaceOnUse"><path d="M0 27V0H27" fill="none" stroke="#315361" stroke-width="1"/></pattern></defs><rect width="320" height="198" fill="url(#grid)"/>` + PLANETS.filter(p=>p.id!==v.player.planet).map(p=>{const [x,y]=xy(p);return `<path d="M${from[0]} ${from[1]} Q${(x+from[0])/2} ${(y+from[1])/2-17} ${x} ${y}" stroke="${chosen===p.id?'#ffd18a':'#63a5b279'}" stroke-dasharray="${chosen===p.id?'0':'3 5'}" fill="none"/>`}).join('')+PLANETS.map(p=>{const [x,y]=xy(p),active=p.id===v.player.planet;return `<g><circle cx="${x}" cy="${y}" r="${active?12:8}" fill="${p.color}" fill-opacity="${active?.34:.18}"/><circle cx="${x}" cy="${y}" r="${active?7:5}" fill="${p.color}"/><text x="${x}" y="${y+19}" text-anchor="${p.x>84?'end':'middle'}" fill="#f3f5e4" font-size="9" font-family="monospace">${p.name}</text></g>`}).join('');
 $('#mapbuttons').innerHTML=PLANETS.map(p=>`<button data-map="${p.id}" aria-current="${p.id===v.player.planet}"${p.id===v.player.planet?' disabled':''}>${p.name}</button>`).join('');
}
function render(){
 current=view(state);
 if(current.ended)tab='Stand';
 const v=current,p=v.player,site=world(p.planet);
 if(site.id!==lastPaint){dock($('#scene'),site,PLANETS.indexOf(site));lastPaint=site.id}
 $('#subtitle').textContent=site.name+'  /  '+site.tag+(v.playerCount>1?'  ·  '+p.name:'');
 $('#stats').innerHTML=[['WEEK',v.week],['KASGELD',n(p.cash)+' <small>cr</small>'],['VERMOGEN',n(p.netWorth)+' <small>cr</small>'],['VRACHT',p.used+'/'+p.capacity+' <small>t</small>'],['TANK',p.fuel+'/'+p.tank]].map(([k,val])=>`<div><b>${k}</b><strong>${val}</strong></div>`).join('');
 $('#tabs').innerHTML=tabs.map(t=>`<button data-tab="${t}" aria-current="${t===tab}"${v.ended&&t!=='Stand'?' disabled':''}>${t}${t==='Haven'&&(v.auction||v.warehouseOffer)?' ✦':''}</button>`).join('');
 $('#panel').innerHTML=({Markt:market,Routes:routes,Schip:ship,Bank:bank,Haven:harbor,Stand:standings}[tab])(v);
 drawMap(v);
 $('#news').innerHTML=v.news.map(a=>`<div class="newsline">${esc(a)}</div>`).join('');
}
function status(text,bad=false){$('#notice').textContent=text;$('#notice').classList.toggle('bad',bad)}
document.addEventListener('change',e=>{if(e.target.id==='compare'){itemView=e.target.value;render();$('#compare').focus()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.id==='restart'||b.id==='restart-after'){$('#setup').showModal();return}
 if(b.id==='cancel'){$('#setup').close();return}
 if(b.dataset.tab||b.dataset.map){
  if(view(state).ended)return;
  tab=b.dataset.tab||'Routes';if(b.dataset.map)chosen=b.dataset.map;
  render();if(b.dataset.map){const h=$('#panel h2');h.tabIndex=-1;h.focus()}else $('#tabs [data-tab="'+tab+'"]').focus();return
 }
 const {act:type,id,amount,qty,field}=b.dataset;if(!type)return;
 const currentValue=field?$('#'+field)?.value:undefined;
 const a={type,id,amount:amount??currentValue,qty:qty??currentValue};
 const oldActive=current.active, oldTab=tab, remembered=focusToken(b), inputs=[...$('#panel').querySelectorAll('input')].map(x=>[x.id,x.value]);
 const result=act(state,a);
 if(!result.ok){status(result.message,true);return}
 const saved=save();status(result.message+(saved?'':' (Deze browser kon je spel niet opslaan.)'));
 if(type==='travel'){tab='Markt';chosen=null}
 render();
 if(type==='travel'){
  if(oldActive!==current.active&&current.playerCount>1&&!current.ended)status(result.message+' Geef het scherm aan '+current.player.name+'.');
  const h=$('#panel h2');h.tabIndex=-1;h.focus();return
 }
 if(oldTab===tab){
  for(const [id,value] of inputs)if($('#'+id))$('#'+id).value=value;
  const target=remembered&&$(remembered);
  if(target&&!target.disabled)target.focus();else $('#tabs [data-tab="'+tab+'"]').focus();
 }
});
$('#options').addEventListener('submit',e=>{
 e.preventDefault();state=newGame({difficulty:$('#difficulty').value,goal:Number($('#goal').value),players:Number($('#players').value)});tab='Markt';itemView='';chosen=null;$('#setup').close();save();render();status('Handelsvergunning binnen. Tijd om je eerste vracht te laden.');$('#panel h2').tabIndex=-1;$('#panel h2').focus();
});
render();
