// A2: alleen een beeldadapter; geen eigen weerberekening of toestand in opslag.
import {adapteer, SCENARIOS} from './modeladapter.mjs';
import {LAGEN, WEERASSETS} from './assets.mjs';
import {maakPanorama} from './panorama.mjs';
import {GEMATIGDE_SCENE} from './scenes.mjs';
const $ = s => document.querySelector(s);
const ns = 'http://www.w3.org/2000/svg';
let getekendeHoogte=null, getekendeScene=null, aanvraag=0;
const actief = Object.fromEntries(LAGEN.map(l => [l.id, l.id !== 'processen']));
function element(tag, attrs = {}, tekst = '') {
  const e = document.createElementNS(ns, tag);
  for (const [k,v] of Object.entries(attrs)) e.setAttribute(k,v);
  e.textContent = tekst; return e;
}
export function startProef(kies, render) {
  document.body.classList.add('wl-proef');
  const doorsnede = document.createElement('details');
  doorsnede.id = 'modelweergave';
  const summary = document.createElement('summary');
  summary.textContent = 'Modeldoorsnede bekijken';
  doorsnede.append(summary);
  $('#landschap').before(doorsnede);
  doorsnede.append($('#landschap'));
  const animatie = document.querySelector('.ol-animatie-bediening');
  if (animatie) doorsnede.append(animatie);
  const extra = document.createElement('details'); extra.id = 'modelkeuzes';
  const kop = document.createElement('summary'); kop.textContent = 'Onderdelen en modellagen'; extra.append(kop);
  const bediening = document.querySelector('.wl-bediening');
  bediening.prepend(extra);
  bediening.querySelectorAll('.wl-groep').forEach(g => extra.append(g));
  const beeldkeuzes = document.createElement('div'); beeldkeuzes.id = 'beeldkeuzes';
  for (const e of [document.querySelector('label[for=focus]'), $('#focus'), $('#laagkeuzes')]) beeldkeuzes.append(e);
  $('#scene').after(beeldkeuzes);
  const begroeiing=document.createElement('details');begroeiing.id='begroeiing-info';
  begroeiing.innerHTML='<summary>Begroeiing en hoogte</summary><p>'+GEMATIGDE_SCENE.didactiek.begroeiing+'</p><p>De grenzen lopen geleidelijk in elkaar over. Ze verschillen per klimaat en regio. Een andere temperatuur of luchtvochtigheid van de lucht laat een bos niet meteen veranderen.</p>';
  beeldkeuzes.append(begroeiing);
  document.querySelector('.wl-voet').append($('#proef > p:last-child'));
  $('#proef').hidden = false; $('#illustratie').hidden = false;
  for (const keuze of SCENARIOS) {
    const b = document.createElement('button'); b.type = 'button';
    b.textContent = keuze.naam; b.dataset.scenario = keuze.id;
    b.onclick = () => kies(keuze); $('#scenarios').append(b);
  }
  for (const laag of LAGEN) {
    const label = document.createElement('label'), c = document.createElement('input');
    c.type = 'checkbox'; c.checked = actief[laag.id]; c.dataset.illustratielaag = laag.id;
    c.onchange = () => { actief[laag.id] = c.checked; render(); };
    label.append(c, ' ' + laag.naam); $('#illustratielagen').append(label);
  }
  $('#focus').onchange = render;
}
export function tekenIllustratie(resultaat, lagen, regio = GEMATIGDE_SCENE) {
  const modelPunt = regio.illustratie.geometrie.modelPunt;
  const m = adapteer(resultaat), scene = $('#scene');
  const model = $('#modelweergave');
  scene.hidden=false;scene.style.display='block';
  const melding = $('#illustratie-status');
  // Regionale scène zonder koppeling met de kern: weer is getekend, niet berekend.
  const regionaal = regio.model.koppeling === 'geen';
  scene.dataset.scene = regio.id; scene.classList.toggle('wl-regio', regionaal);
  const begroeiingTekst = $('#begroeiing-info p'); if (begroeiingTekst) begroeiingTekst.textContent = regio.didactiek.begroeiing;
  melding.textContent = `Top volgt de invoer; dalvormen en afstanden zijn schematisch · top ${m.invoer.berghoogte} m. Vegetatie: gematigd klimaatvoorbeeld. Wolkpositie en neerslag: berekend; omvang schematisch. Exacte hoogtes: Modeldoorsnede bekijken.`;
  document.querySelectorAll('[data-scenario]').forEach(b => {
    const keuze = SCENARIOS.find(s => s.id === b.dataset.scenario);
    b.setAttribute('aria-pressed', keuze.invoer.berghoogte === m.invoer.berghoogte && keuze.invoer.rv === m.invoer.rv && m.invoer.wind === 'aanlandig');
  });
  const fmt = n => n.toLocaleString('nl-NL', {maximumFractionDigits:2});
  const s = m.samenvatting;
  if (regionaal) { melding.textContent = regio.didactiek.afbakening; $('#illustratie-waarden').textContent = 'In dit landschap rekent het model niet. Wolken en neerslag zijn getekend (schematisch).'; }
  else $('#illustratie-waarden').textContent = `Invoer: ${m.invoer.berghoogte} m · RV boven zee ${m.invoer.rv}% · ${m.invoer.wind === 'aanlandig' ? 'wind van zee' : 'wind van land'}. Berekend: top ${fmt(s.tempTop)} °C · neerslag ${fmt(s.regenTotaal)} g/kg lucht · einde ${fmt(s.tempEind)} °C.`;
  const boxes = {overzicht:'0 0 1600 900', kust:'0 180 650 720', dal:'340 180 650 720', berg:'850 0 750 820', bodem:'450 180 650 720'};
  const smal = matchMedia('(max-width:600px)').matches;
  scene.setAttribute('viewBox', smal ? boxes[$('#focus').value] : boxes.overzicht);
  scene.classList.toggle('wl-focus', smal && $('#focus').value !== 'overzicht');
  const x=p=>modelPunt(p).x,y=p=>modelPunt(p).y;
  for (const laag of LAGEN) {
    const zichtbaar = actief[laag.id] && (laag.id !== 'weer' || lagen.wolken || regionaal) && (laag.id !== 'processen' || lagen.stromen);
    let g=scene.querySelector(`[data-layer="${laag.id}"]`);
    if(!g){g=element('g',{'data-layer':laag.id});scene.append(g);}
    g.setAttribute('visibility',zichtbaar?'visible':'hidden');
    if(laag.id==='processen')g.replaceChildren();
    if (laag.id === 'weer') {
      const behouden=new Set(),volgorde=[];
      const weerbeeld = (type,p,dy) => {
        const a = WEERASSETS[type];
        const sleutel=type+':'+p.x;
        let img=[...g.children].find(e=>e.dataset.weersleutel===sleutel);
        if(!img){img=element('image',{'data-weersleutel':sleutel,class:'wl-weerbeeld'});g.append(img);}
        behouden.add(img);volgorde.push(img);
        for(const [k,v] of Object.entries({href:a.src,x:x(p)-a.width/2,y:y(p)-dy-a.height,width:a.width,height:a.height,'data-weerasset':type,'data-x':p.x,'data-z':p.z}))img.setAttribute(k,v);
        img.onerror=() => {
          if (!img.isConnected) return;
          img.replaceWith(element('text', {x:x(p), y:y(p)-dy, class:'wl-weer-terugval'}, type === 'wolk' ? 'Wolk' : type === 'sneeuw' ? '×' : '│'));
          melding.textContent = 'Een weerillustratie ontbreekt. Tekens tonen de berekende wolken of neerslag.';
        };
      };
      if (regionaal) {
        // Schematisch weer uit het scèneprofiel; geen modelpunten.
        const schema = (sleutel, href, x, y, b, h, type) => {
          let img=[...g.children].find(e=>e.dataset.weersleutel===sleutel);
          if(!img){img=element('image',{'data-weersleutel':sleutel,class:'wl-weerbeeld','data-schematisch':''});g.append(img);}
          behouden.add(img);volgorde.push(img);
          for(const [k,v] of Object.entries({href,x,y,width:b,height:h,'data-weerasset':type}))img.setAttribute(k,v);
        };
        (regio.animatie.wolken||[]).forEach((w,i)=>schema('schema-wolk:'+i,WEERASSETS.wolk.src,w.x-105*w.schaal,w.y-52*w.schaal,210*w.schaal,105*w.schaal,'wolk'));
        (regio.animatie.buien||[]).forEach((b,i)=>{const a=WEERASSETS[b.soort];for(let k=0;k*a.width<b.breedte;k++)for(let r=0;r<3;r++)schema(`schema-bui:${i}:${k}:${r}`,a.src,b.x-b.breedte/2+k*a.width+(r%2)*a.width/2,b.y+r*a.height*.9,a.width,a.height,b.soort);});
      }
      const wolken = regionaal ? [] : m.punten.filter(p => p.wolk);
      // Sample only actual cloudy model points; retain the cloud-zone endpoints.
      // Spacing controls visual density, never condensation or precipitation.
      const ankers = wolken.filter((p,i) => i === 0 || i === wolken.length - 1 || i % 16 === 0);
      for (const p of ankers) weerbeeld('wolk',p,25);
      if (!regionaal) for (const p of m.punten) if (p.neerslag) weerbeeld(p.neerslag,p,30);
      for(const e of [...g.children])if(!behouden.has(e))e.remove();
      volgorde.forEach((e,i)=>{if(g.children[i]!==e)g.insertBefore(e,g.children[i]||null);});
    }
    if (laag.id === 'processen') g.append(element('text', {x:80,y:840,class:'wl-weer-terugval'},'Rivier → zee · infiltratie ↓ (schematisch)'));
  }
  const hoogte=m.invoer.berghoogte;
  if(getekendeHoogte!==hoogte||getekendeScene!==regio.id){
    getekendeHoogte=hoogte;getekendeScene=regio.id;const nummer=++aanvraag;
    // Oude hoogtebeelden worden nooit onder nieuwe berekende weerankers getoond.
    for(const id of ['lucht','zee','relief','kust','water','vegetatie','bodem'])scene.querySelector(`[data-layer="${id}"]`).replaceChildren();
    scene.dataset.landschap='bezig';
    maakPanorama(hoogte,regio).then(beelden=>{
      if(nummer!==aanvraag)return;
      for(const [id,src] of Object.entries(beelden)){
        const g=scene.querySelector(`[data-layer="${id}"]`);
        g.replaceChildren(element('image',{href:src,width:1600,height:900,'data-variant':hoogte,class:id==='vegetatie'?'wl-begroeiing':''}));
      }
      scene.dataset.landschap='klaar';
    }).catch(()=>{
      if(nummer!==aanvraag)return;
      getekendeHoogte=null;scene.dataset.landschap='fout';model.open=true;
      melding.textContent='Het landschap kon niet worden getekend. De exacte modeldoorsnede blijft beschikbaar.';
    });
  }

}
