import {componenten, gevalideerd, lijnTijdlijn, station, toestand} from './model.js';
import {stroomlijn} from './beeld.js';

const opdrachten = [
  ['Directe aanvoer','Verbind een bron met een uitvoer. Haal in 60 seconden minstens twintig producten.',(n,s)=>n.length===2&&s.uitvoer>=20],
  ['Transport','Voeg een band toe tussen bron en uitvoer. Houd de gemiddelde doorlooptijd onder 5 s.',(n,s)=>n.some(n=>n.soort==='Transportband')&&s.uitvoer>0&&s.doorlooptijd<5],
  ['Werkvoorraad','Plaats een buffer voor een traag bewerkingsstation. Maak minstens drie bufferplaatsen en vul ze tijdens de proef.',
    (n,s,links)=>s.stations.some(b=>b.soort==='Buffer'&&b.items.length>=3&&links.some(([a,z])=>a===b.id&&n.find(n=>n.id===z)?.soort==='Bewerkingsstation'))],
  ['Twee bestemmingen','Verbind een sorteerder met twee aparte uitvoeren. Stuur blauwe producten naar de eerste uitgang.',
    (n,s,links)=>n.some(b=>b.soort==='Sorteerder'&&links.filter(([a,z])=>a===b.id&&n.find(n=>n.id===z)?.soort==='Productuitvoer').length===2)&&s.uitvoer>10],
  ['Monteren en verpakken','Verbind assemblage met verpakking. Lever in 60 seconden minstens tien producten.',
    (n,s,links)=>links.some(([a,b])=>n.find(n=>n.id===a)?.soort==='Assemblagestation'&&n.find(n=>n.id===b)?.soort==='Verpakkingsstation')&&s.uitvoer>=10],
  ['Controlepoort','Voeg kwaliteitscontrole toe. Kies minimaal 10% afkeur en laat goede én afgekeurde producten zien.',
    (n,s)=>n.some(n=>n.soort==='Kwaliteitscontrole'&&n.afkeur>=10)&&s.afkeur>0&&s.uitvoer>0],
  ['Knelpunt oplossen','Plaats twee verschillende processtations. Stel de tijden zo in dat de lijn minstens 18 goede producten aflevert.',
    (n,s)=>new Set(n.filter(n=>['Assemblagestation','Bewerkingsstation','Verpakkingsstation'].includes(n.soort)).map(n=>n.soort)).size>=2&&s.uitvoer>=18],
  ['Geen opstopping','Bouw een bron, band, buffer, bewerking, controle en uitvoer. Haal minstens 12 goede producten zonder wachtrij vóór de bron.',
    (n,s)=>['Productbron','Transportband','Buffer','Bewerkingsstation','Kwaliteitscontrole','Productuitvoer'].every(soort=>n.some(n=>n.soort===soort))&&s.uitvoer>=12&&s.voorBron===0]
];

export function bouwer(panel, wijzig) {
  panel.innerHTML=`<h2>Productielijn bouwen</h2>
    <label for="bouw-opdracht">Bouwopdracht</label>
    <select id="bouw-opdracht"><option>Vrij bouwen</option>${opdrachten.map(([naam])=>`<option>${naam}</option>`).join('')}</select>
    <p id="bouw-uitleg">Plaats onderdelen, verbind ze van links naar rechts en test 60 modelseconden.</p>
    <div class="machine-row"><label>Onderdeel <select id="bouw-soort">${componenten.map(n=>`<option>${n}</option>`).join('')}</select></label>
    <button type="button" class="btn sec" id="bouw-plaats">Plaats</button></div>
    <div id="bouw-knopen"></div>
    <p id="bouw-verbind-uitleg">Verbind twee onderdelen. Kies bij <strong>Van</strong> het onderdeel waar de producten uit komen en bij <strong>Naar</strong> het onderdeel waar ze heen gaan. Het nummer staat ook in de tekening.</p>
    <div class="machine-row"><label>Van <select id="bouw-van" aria-describedby="bouw-verbind-uitleg"></select></label><label>Naar <select id="bouw-naar" aria-describedby="bouw-verbind-uitleg"></select></label>
    <button type="button" class="btn sec" id="bouw-verbind">Verbind</button></div>
    <ul id="bouw-links" aria-label="Verbindingen"></ul>
    <div class="machine-row"><button type="button" class="btn" id="bouw-test">Test 60 s</button>
    <button type="button" class="btn sec" id="bouw-leeg">Maak leeg</button></div>
    <p id="bouw-status" role="status"></p><p id="bouw-waarden"></p>`;
  const $=id=>panel.querySelector('#'+id);
  let knopen=[], links=[], id=0, tijdlijn=null, start=0, laatst=0;
  const status=tekst=>{$('bouw-status').textContent=tekst;};
  const verander=()=>{tijdlijn=null;$('bouw-waarden').textContent='';wijzig();};
  function render() {
    const opties=knopen.length?knopen.map(n=>`<option value="${n.id}">${n.id+1}. ${n.soort}</option>`).join(''):'<option value="">Plaats eerst onderdelen</option>';
    for(const kant of ['van','naar']) {
      const select=$('bouw-'+kant), voor=select.value;
      select.innerHTML=opties;
      if(knopen.some(n=>String(n.id)===voor))select.value=voor;
      else if(kant==='naar'&&knopen.length>1)select.selectedIndex=knopen.length-1;
    }
    $('bouw-knopen').innerHTML=knopen.map(n=>`<details class="bouw-station" ${n.id===knopen.at(-1)?.id?'open':''}>
      <summary>${n.id+1}. ${n.soort}</summary>
      <label>${n.soort==='Productbron'?'Tijd tussen producten':'Bewerkingstijd'} (s)
        <input data-id="${n.id}" data-key="duur" type="number" min=".25" max="30" step=".25" value="${n.duur}"></label>
      ${n.soort==='Buffer'?`<label>Bufferplaatsen <input data-id="${n.id}" data-key="capaciteit" type="number" min="1" max="8" value="${n.capaciteit}"></label>`:''}
      ${n.soort==='Kwaliteitscontrole'?`<label>Afkeur (%) <input data-id="${n.id}" data-key="afkeur" type="number" min="0" max="100" value="${n.afkeur}"></label>`:''}
      ${n.soort==='Sorteerder'?'<p class="small">Blauwe producten volgen de eerste verbinding, andere producten de tweede.</p>':''}
      <button type="button" class="btn sec" data-verwijder="${n.id}">Verwijder ${n.soort.toLowerCase()}</button></details>`).join('');
    $('bouw-links').innerHTML=links.map(([a,b],i)=>`<li>${a+1} → ${b+1} <button type="button" class="btn sec" data-link="${i}" aria-label="Verwijder verbinding ${a+1} naar ${b+1}">Verwijder</button></li>`).join('');
  }
  $('bouw-opdracht').onchange=e=>{$('bouw-uitleg').textContent=opdrachten[e.target.selectedIndex-1]?.[1]??'Plaats onderdelen, verbind ze van links naar rechts en test 60 modelseconden.';};
  $('bouw-plaats').onclick=()=>{
    if(knopen.length>=7) {status('Er passen maximaal zeven onderdelen.');return;}
    const soort=$('bouw-soort').value;
    knopen.push(station(id++,soort,soort==='Buffer'?.25:2,{capaciteit:soort==='Buffer'?3:1,afkeur:10}));
    render();status(`${soort} geplaatst.`);verander();
  };
  $('bouw-verbind').onclick=()=>{
    if(knopen.length<2){status('Plaats eerst twee onderdelen.');return;}
    const a=+$('bouw-van').value,b=+$('bouw-naar').value;
    const van=knopen.find(n=>n.id===a), naar=knopen.find(n=>n.id===b);
    if(a>=b||van.soort==='Productuitvoer'||naar.soort==='Productbron'){status('Kies een stroomrichting van links naar rechts, van de bron naar een uitvoer.');return;}
    if(links.some(([x,y])=>a===x&&b===y)){status('Deze verbinding bestaat al.');return;}
    if(links.filter(([x])=>a===x).length>=(van.soort==='Sorteerder'?2:1)){status('Alle uitgangen van dit onderdeel zijn al verbonden.');return;}
    links.push([a,b]);render();status(`Verbinding ${a+1} naar ${b+1} gemaakt.`);verander();
  };
  $('bouw-knopen').onchange=e=>{
    const veld=e.target,n=knopen.find(n=>n.id===+veld.dataset.id);
    if(!n)return;
    n[veld.dataset.key]=veld.validity.valid&&veld.value!==''?+veld.value:n[veld.dataset.key];
    veld.value=n[veld.dataset.key];status('Instelling aangepast.');verander();
  };
  $('bouw-knopen').onclick=e=>{
    if(!e.target.hasAttribute('data-verwijder'))return;
    const nr=+e.target.dataset.verwijder;
    knopen=knopen.filter(n=>n.id!==nr);links=links.filter(([a,b])=>a!==nr&&b!==nr);
    render();$('bouw-plaats').focus();status('Onderdeel verwijderd.');verander();
  };
  $('bouw-links').onclick=e=>{
    if(!e.target.hasAttribute('data-link'))return;
    links.splice(+e.target.dataset.link,1);render();$('bouw-verbind').focus();status('Verbinding verwijderd.');verander();
  };
  $('bouw-leeg').onclick=()=>{knopen=[];links=[];id=0;render();status('Lege werkplek.');verander();};
  $('bouw-test').onclick=()=>{
    const fout=gevalideerd(knopen,links);
    if(fout){status(fout);return;}
    tijdlijn=lijnTijdlijn(knopen,links,60);
    start=laatst;
    const eind=tijdlijn.at(-1);
    const opdracht=opdrachten[$('bouw-opdracht').selectedIndex-1];
    status(`Na 60 s: ${eind.uitvoer} goed, ${eind.afkeur} afgekeurd.${opdracht?(opdracht[2](knopen,eind,links)?' Opdracht gelukt.':' Pas de lijn aan en test opnieuw.'):''}`);
    wijzig();
  };
  render();
  return {
    draw(t,v) {
      laatst=t;
      const s=tijdlijn?toestand(tijdlijn,Math.max(0,(t-start)*5)):{tijd:0,stations:knopen.map(n=>({...n,items:[],bezetting:0})),uitvoer:0,voorBron:0};
      const ondersteLaan=new Set();
      for(const station of s.stations) {
        const volgende=links.filter(([van])=>van===station.id).map(([,naar])=>naar);
        if(volgende.length===2) ondersteLaan.add(volgende[1]);
        if(ondersteLaan.has(station.id)&&volgende.length===1&&links.filter(([,naar])=>naar===volgende[0]).length===1) {
          ondersteLaan.add(volgende[0]);
        }
      }
      const beeldToestand={...s,stations:s.stations.map(n=>({...n,laan:ondersteLaan.has(n.id)?1:0}))};
      if(tijdlijn){
        const tekst=`Tijd ${Math.floor(s.tijd)} s · ${s.uitvoer} goed · ${s.afkeur} afkeur · ${s.voorBron} wachtend`;
        if($('bouw-waarden').textContent!==tekst)$('bouw-waarden').textContent=tekst;
      }
      return stroomlijn(beeldToestand,links,t,v,{nummers:true});
    },
    reset(){laatst=0;start=0;wijzig();}
  };
}
