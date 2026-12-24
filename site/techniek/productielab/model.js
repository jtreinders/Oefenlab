import {begrens, fase} from '../productietechniek/les.js';

export const componenten = ['Productbron','Transportband','Buffer','Sorteerder','Bewerkingsstation','Assemblagestation','Verpakkingsstation','Kwaliteitscontrole','Productuitvoer'];
const kleuren=['Blauw','Oranje','Groen'];
const productBewerking={Doseren:'gevuld',Sluiten:'gesloten',Etiketteren:'etiket',Handmontage:'basis',Assemblagestation:'gemonteerd'};
export function product(id) {
  return {id,kleur:kleuren[id%3],maat:['Klein','Groot'][Math.floor(id/3)%2],
    massa:['Licht','Zwaar'][Math.floor(id/2)%2],materiaal:['Kunststof','Metaal'][Math.floor(id/4)%2]};
}

export const criteria = {Kleur:['kleur',kleuren],Afmetingen:['maat',['Klein','Groot']],Massa:['massa',['Licht','Zwaar']],Materiaal:['materiaal',['Kunststof','Metaal']]};

export function sorteert(p,regel,doel) {
  const [attribuut] = criteria[regel];
  return p[attribuut]===doel;
}

export function gevalideerd(knopen, verbindingen) {
  if (knopen.filter(n=>n.soort==='Productbron').length!==1) return 'Plaats precies één productbron.';
  if (!knopen.some(n=>n.soort==='Productuitvoer')) return 'Plaats minstens één productuitvoer.';
  const opId=new Map(knopen.map(n=>[n.id,n]));
  for (const [van,naar] of verbindingen) {
    if (!opId.has(van)||!opId.has(naar)||van>=naar||opId.get(van).soort==='Productuitvoer'||opId.get(naar).soort==='Productbron') {
      return 'Verbind onderdelen van links naar rechts, van de bron naar een uitvoer.';
    }
  }
  for(const n of knopen) {
    const uit=verbindingen.filter(([van])=>van===n.id).length;
    const inAantal=verbindingen.filter(([,naar])=>naar===n.id).length;
    if(n.soort!=='Productbron'&&!inAantal) return 'Verbind alle onderdelen met de lijn.';
    if(n.soort!=='Productuitvoer'&&!uit) return 'Verbind elke uitgang met een volgend onderdeel.';
    if(uit>(n.soort==='Sorteerder'?2:1)) return 'Een sorteerder kan twee uitgangen hebben. Andere onderdelen hebben er één.';
  }
  return '';
}

// Vaste modelstap van 0,25 s. Elk product bezet een plek totdat de volgende plek vrij is.
export function lijnTijdlijn(knopen,verbindingen,horizon=120) {
  const dt=.25;
  const volgorde=[...knopen].sort((a,b)=>a.id-b.id);
  const routes=new Map(volgorde.map(n=>[n.id,verbindingen.filter(([a])=>a===n.id).map(([,b])=>b)]));
  const toestanden=new Map(volgorde.map(n=>[n.id,{...n,bezet:0,stilstand:0,items:[]}]));
  const bron=volgorde.find(n=>n.soort==='Productbron');
  const snapshots=[];
  const wachtrijBron=[];
  let id=0, volgende=0, uitvoer=0, afkeur=0, geweigerd=0, totaleTijd=0, totaleWacht=0;
  const uitgangen=Object.fromEntries(volgorde.filter(n=>n.soort==='Productuitvoer').map(n=>[n.id,0]));
  const doorgegeven={};
  const past=n=>n&&(n.soort==='Productuitvoer'||n.items.length<(n.capaciteit??1));
  for(let stap=0;stap<=horizon/dt;stap++) {
    const tijd=stap*dt;
    for(const n of [...toestanden.values()].reverse()) {
      if(['Productbron','Productuitvoer'].includes(n.soort)) continue;
      const storing = n.storing && tijd>=n.storing[0] && tijd<n.storing[1];
      if(storing){n.stilstand+=dt;continue;}
      if(n.items.length) n.bezet+=dt;
      for(const item of [...n.items]) {
        if(item.binnen===tijd) continue;
        item.rest=Math.max(0,item.rest-dt);
        if(item.rest>0) continue;
        if(n.soort==='Kwaliteitscontrole'&&(item.id*37+53)%100<(n.afkeur??0)) {
          n.items.splice(n.items.indexOf(item),1);afkeur++;continue;
        }
        const opties=routes.get(n.id);
        const uit=opties.length===2&&!sorteert(item,n.regel??'Kleur',n.doel??'Blauw')?opties[1]:opties[0];
        const doel=toestanden.get(uit);
        if(!past(doel)){item.wacht+=dt;continue;}
        doorgegeven[`${n.id}-${uit}`]=tijd;
        n.items.splice(n.items.indexOf(item),1);
        if(doel.soort==='Productuitvoer'){
          uitvoer++;uitgangen[doel.id]++;totaleTijd+=tijd-item.geboren;totaleWacht+=item.wacht;
        }else {
          const eigenschap=productBewerking[n.soort];
          doel.items.push({...item,...(eigenschap?{[eigenschap]:true}:{}),rest:doel.duur,binnen:tijd});
        }
      }
    }
    if(bron&&tijd>=volgende-1e-8) {
      volgende+=Math.max(dt,bron.duur);
      if(wachtrijBron.length<100)wachtrijBron.push({...product(id++),geboren:tijd});else geweigerd++;
    }
    const eerste=toestanden.get(routes.get(bron?.id)?.[0]);
    if(wachtrijBron.length>0&&past(eerste)) {
      doorgegeven[`${bron.id}-${eerste.id}`]=tijd;
      const item={...wachtrijBron.shift(),wacht:0,binnen:tijd,rest:eerste.duur};
      if(eerste.soort==='Productuitvoer'){uitvoer++;uitgangen[eerste.id]++;totaleTijd+=tijd-item.geboren;}
      else eerste.items.push(item);
    }
    snapshots.push({tijd,uitvoer,afkeur,voorBron:wachtrijBron.length,geweigerd,uitgangen:{...uitgangen},doorgegeven:{...doorgegeven},capaciteit:tijd?60*uitvoer/tijd:0,
      doorlooptijd:uitvoer?totaleTijd/uitvoer:0,wachttijd:uitvoer?totaleWacht/uitvoer:0,
      stations:[...toestanden.values()].map(({items,bezet,stilstand,...n})=>({...n,stilstand:Math.min(tijd,stilstand),
        bezetting:Math.min(1,tijd?bezet/tijd:0),wachtrij:items.filter(i=>i.rest===0).length,
        items:items.map(i=>({...i,voortgang:1-i.rest/n.duur}))}))});
  }
  return snapshots;
}

export function toestand(tijdlijn,tijd) {
  return tijdlijn[Math.min(tijdlijn.length-1,Math.floor(tijd*4))];
}

export function band(p,t) {
  const tijd=fase(t,30)*30;
  const periode=60/p.aanvoer;
  const fysiekeCapaciteit=Math.min(p.capaciteit,60*p.snelheid/p.afstand);
  const invoerPeriode=Math.max(periode,60/fysiekeCapaciteit);
  const looptijd=4/p.snelheid;
  const aantal=Math.floor(tijd/invoerPeriode)+1;
  const producten=Array.from({length:Math.min(40,aantal)},(_,i)=>({id:aantal-1-i,positie:(tijd-(aantal-1-i)*invoerPeriode)*p.snelheid/4})).filter(i=>i.positie<1);
  const uit=Math.max(0,Math.floor((tijd-looptijd)/invoerPeriode)+1);
  return {tijd,uit,producten,invoer:Math.min(p.aanvoer,fysiekeCapaciteit),wachtrij:Math.max(0,Math.floor(tijd/periode)+1-aantal),
    sensor:producten.some(i=>i.positie>.69&&i.positie<.83),stopt: producten.length===0};
}

export function sorteer(p,t) {
  const tijd=fase(t,36)*36;
  const cyclus=60/p.aanvoer;
  const id=Math.floor(tijd/cyclus), voortgang=fase(tijd,cyclus);
  const huidig=product(id);
  const {regel}=p;
  const doel=criteria[regel][1].includes(p.doel)?p.doel:criteria[regel][1][0];
  const geselecteerd=sorteert(huidig,regel,doel);
  const afgebogen=Array.from({length:id},(_,i)=>product(i)).filter(i=>sorteert(i,regel,doel)).length;
  return {huidig,id,voortgang,geselecteerd,afgebogen,rechtdoor:id-afgebogen,doel};
}

export function robot(p,t) {
  const doel = p.volgorde==='Links naar rechts'?1:-1;
  const voortgang = fase(t,p.cyclus);
  const vast = voortgang>=.25&&voortgang<.72;
  const deel = voortgang<.25?0:voortgang<.42?0:voortgang<.65?(voortgang-.42)/.23:voortgang<.84?1:1-(voortgang-.84)/.16;
  const hoogte = voortgang<.25?1-voortgang*4:voortgang<.42?(voortgang-.25)/.17:voortgang<.65?1:voortgang<.72?1-(voortgang-.65)/.07:begrens((voortgang-.72)/.12);
  return {deel:begrens(deel),hoogte:begrens(hoogte),doel,vast,neergelegd:voortgang>=.72,cycles:Math.floor(t/p.cyclus)};
}

export function station(id,soort,duur,extra={}) {return {id,soort,duur,...extra};}
function keten(namen,tijden,extra={}) {
  const knopen=namen.map((soort,id)=>station(id,soort,tijden[id],extra[id]));
  return lijnTijdlijn(knopen,knopen.slice(1).map((n,i)=>[i,n.id]));
}
export function verpakking(p) {
  return keten(['Productbron','Doseren','Sluiten','Etiketteren','Kwaliteitscontrole','Productuitvoer'],
    [60/p.aanvoer,...[1.5,2,2.5,1].map(duur=>duur*100/(p.tempo??100)),1],
    {[['Geen','Doseren','Sluiten','Etiketteren','Controleren'].indexOf(p.storing)]:{storing:[18,34]}});
}
export function assemblage(p) {
  return keten(['Productbron','Handmontage','Buffer','Assemblagestation','Kwaliteitscontrole','Productuitvoer'],
    [60/p.aanvoer,p.hand,.25,p.auto,1.25,1],
    {2:{capaciteit:p.buffer},3:{capaciteit:p.parallel==='Twee stations'?2:1},4:{afkeur:p.afkeur}});
}
export function knelpunt(p) {
  return keten(['Productbron','Bewerkingsstation','Buffer','Assemblagestation','Kwaliteitscontrole','Productuitvoer'],
    [60/p.aanvoer,p.eerste,.25,p.tweede,1,1],
    {2:{capaciteit:p.buffer},3:p.storing==='Aan'?{storing:[20,37]}:{},4:{afkeur:p.afkeur}});
}

export const meting = (p,i)=>20+.21*Math.sin(i*2.39)+.13*Math.cos(i*.83)+(p.drift==='Aan'?i*.037:0);
export function oee(p,t) {
  const beschikbaar=1-p.stil/p.plan;
  const prestatie=p.prestatie/100;
  const kwaliteit=p.kwaliteit/100;
  const bedrijf=p.plan-p.stil;
  const totaal=bedrijf*p.ideaal*prestatie;
  const waarden=Array.from({length:24},(_,i)=>meting(p,i));
  return {beschikbaar,prestatie,kwaliteit,oee:beschikbaar*prestatie*kwaliteit,bedrijf,totaal,
    goed:totaal*kwaliteit,afkeur:totaal*(1-kwaliteit),verlies:bedrijf*(1-prestatie),
    waarden,punt:Math.min(23,Math.floor(t)),uitschieters:waarden.filter(v=>Math.abs(v-20)>.6).length};
}
