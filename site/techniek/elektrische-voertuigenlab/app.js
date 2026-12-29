import { lessen, standaard, uitlegStand } from './lessen.js';
import { bereken, grafiekMeting, moment, ritmeter, vergelijkHybride } from './meten.js';
import { bmsBeeld, grafiek, grafiekLegenda, pakketBeeld, voertuigBeeld } from './beeld.js';
import { opgaven } from './opgaven.js';
import { modelopgaven } from './oefenbeeld.js';
import { formatteer as n } from './taal.js';
import { maakDetailkaart } from '../machines/detailkaart.js';
import { BREED, HOOG, motortekst, tekenMotor } from '../machines/motordetail.js';
import { klopt, leesGetal } from '../elektromotorlab/model.js';
import '../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const $ = id => document.getElementById(id);
const werk = $('werkblad');
const moduleIds = Object.keys(lessen);
const tabs = ['vrij','uitleg','oefenen'];
const voorkeur = matchMedia('(prefers-reduced-motion: reduce)');
const voortgangSleutel = 'elektrische-voertuigenlab-voortgang';
const startenOp = { aandrijving:8, regen:27, actieradius:20, hybride:22 };
const states = Object.fromEntries(moduleIds.map(id => [id, {
  vrij: { instellingen:standaard(id), tijd:startenOp[id] ?? 0, grafiek:0, tempo:id==='bms'?60:1, meting:null },
  uitleg: { voorbeeld:0, stap:0, grafiek:0 }, oefenen: { ronde:null, variant:0 }
}]));

let progress = {};
try { progress = JSON.parse(localStorage.getItem(voortgangSleutel)) || {}; } catch { /* Opslag kan uitstaan. */ }
let id, tab, model, afspeel = '', raf = 0, eerder = null, uitlegTijd = 0, fase = 0;
let stil = false;
const zicht = new Map();
const zichtbaar = () => [...zicht.values()].some(Boolean);
const les = () => lessen[id];
const vrij = () => states[id].vrij;
const uitleg = () => states[id].uitleg;
const oefeningen = () => states[id].oefenen;
const oefenHulp = ['●●● Met hulp','●●○ Minder hulp','●○○ Zelfstandig'];
const NIVEAUS = [['vmbo','Basis (vmbo)'],['mbo','Gevorderd (mbo)'],['hbo','Verdieping (hbo)']];
let niveau = 'vmbo';
try { niveau = NIVEAUS.some(([k]) => k === localStorage.getItem('elektrische-voertuigenlab-niveau')) ? localStorage.getItem('elektrische-voertuigenlab-niveau') : 'vmbo'; } catch { /* Opslag kan uitstaan. */ }
// Tekenafspraken bij de meetwaarden (staan ook in de Uitleg).
const TEKENAFSPRAAK = 'Tekenafspraak: bij <b>Accu (+ = levert)</b> betekent een plus dat de accu energie afgeeft en een min dat de accu wordt geladen. Bij <b>(+ = aandrijven)</b> betekent een plus dat de motor de auto aandrijft en een min dat hij remt als generator.';

const opties = (items, waarde) => items.map(([v,label]) =>
  `<option value="${v}"${String(v)===String(waarde)?' selected':''}>${label}</option>`).join('');
const knop = (actie, tekst, extra = '', soort = 'sec') =>
  `<button type="button" class="btn ${soort}" data-actie="${actie}" ${extra}>${tekst}</button>`;
const meetlijst = metingen => `<dl class="meetwaarden">${metingen.map(([k,v]) =>
  `<div class="meetwaarde"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
// Vrij proberen: vier meetwaarden in beeld, de rest achter Meer meetwaarden. Oefenen: alles, met afgedekte waarden vooraan.
function waardenHtml(m, stand, open = false) {
  if (stand) {
    const dek = new Set(stand.dek ?? []);
    const rijen = [...m.filter(([k]) => dek.has(k)), ...m.filter(([k]) => !dek.has(k))];
    return `<h3 class="small">Meetwaarden</h3><dl class="meetwaarden">${rijen.map(([k,v]) => dek.has(k)
      ? `<div class="meetwaarde oef-dek"><dt>${k}</dt><dd><span aria-hidden="true">?</span><span class="oef-sr">afgedekt</span></dd></div>`
      : `<div class="meetwaarde"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }
  if (m.length <= 5) return meetlijst(m);
  return meetlijst(m.slice(0,4)) + `<details class="meer"${open?' open':''}><summary>Meer meetwaarden (${m.length-4})</summary>${meetlijst(m.slice(4))}</details>`;
}
const tabel = (naam, kolommen, rijen) => `<div class="tabelvak" role="region" aria-label="${naam}" tabindex="0"><table class="metingen">
  <caption>${naam}</caption><thead><tr>${kolommen.map(th=>`<th scope="col">${th}</th>`).join('')}</tr></thead>
  <tbody>${rijen.map(([kop,...cellen])=>`<tr><th scope="row">${kop}</th>${cellen.map(td=>`<td>${td}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const help = (titel, inhoud) => `<details class="info"><summary aria-label="${titel}"><span aria-hidden="true">?</span></summary><div><p>${inhoud}</p></div></details>`;

function routeLezen() {
  const [deel, werkvorm] = location.hash.slice(1).split('/');
  navigeer(moduleIds.includes(deel) ? deel : moduleIds[0], tabs.includes(werkvorm) ? werkvorm : 'vrij', false);
}

function navigeer(deel, werkvorm, geschiedenis = true) {
  stop();
  id=deel;
  tab=werkvorm;
  if (geschiedenis && location.hash !== `#${id}/${tab}`) history.pushState(null,'',`#${id}/${tab}`);
  $('module').value = id;
  for (const t of tabs) {
    const b=$(`tab-${t}`);
    b.setAttribute('aria-selected',String(t===tab));
    b.tabIndex=t===tab?0:-1;
  }
  werk.setAttribute('aria-labelledby',`tab-${tab}`);
  document.body.dataset.werkvorm = tab;
  $('modeltitel').textContent = `Modelgrenzen · ${les().titel}`;
  $('modelgrens').textContent = les().grens;
  verrijk();
  render();
}

// Het beeld bij de huidige oefenvraag. Na het antwoord toont het beeld de situatie na de verandering (voorspel en test).
function oefenStand() {
  const r = oefeningen().ronde;
  const q = r?.vragen[r.index];
  const basis = { instellingen:{}, tijd:startenOp[id] ?? 0, dek:[] };
  if (!q) return basis;
  const beeld = q.beeld ?? basis;
  const klaar = r.feedback==='goed' && r.stap===q.stappen.length-1 || r.pogingen>=2 && r.stap===q.stappen.length-1;
  return klaar ? { ...(q.na ?? beeld), dek:[], klaar:true } : beeld;
}

function tijdNu() {
  if (tab==='oefenen') return oefenStand().tijd;
  if (tab==='uitleg') return les().voorbeelden[uitleg().voorbeeld].stappen[uitleg().stap][0];
  return vrij().tijd;
}

function verrijk() {
  if (tab==='oefenen') {
    model = bereken(id, { ...standaard(id), ...oefenStand().instellingen });
    return;
  }
  const instellingen = tab==='vrij' ? vrij().instellingen : uitlegStand(id,uitleg().voorbeeld,uitleg().stap);
  model = bereken(id, instellingen);
  if (tab==='vrij' && model.frames) vrij().tijd = Math.min(vrij().tijd,model.frames.at(-1).t);
}

function veld(v) {
  const waarde=vrij().instellingen[v.id];
  const control=v.opties
    ? `<select id="veld-${v.id}" data-veld="${v.id}">${opties(v.opties,waarde)}</select>`
    : `<span class="waarde" id="waarde-${v.id}">${n(waarde,3)} ${v.eenheid}</span>
       <input id="veld-${v.id}" data-veld="${v.id}" type="range" min="${v.min}" max="${v.max}" step="${v.stap}" value="${waarde}" aria-valuetext="${n(waarde,3)} ${v.eenheid}">`;
  return `<div class="regel"><label for="veld-${v.id}">${v.label}</label>${control}</div>`;
}

function meetkaart() {
  const index = (tab==='vrij' ? vrij() : uitleg()).grafiek;
  return `<section class="card" aria-labelledby="meettitel">
    <div class="kop"><h2 id="meettitel">Meetwaarden</h2>${['accupakket','bms'].includes(id)?'':help('Tekenafspraken bij de meetwaarden',TEKENAFSPRAAK)}</div><div id="waarden"></div>
    <div class="regel"><label for="grafiekkeuze">Grafiek</label><select id="grafiekkeuze">${opties(model.grafieken.map((g,i)=>[i,g.titel]), index)}</select></div>
    <canvas class="grafiekvlak" id="grafiek" role="img"></canvas><div class="grafiek-legenda" id="grafieklegenda"></div>
    <p class="small" id="grafiekmeting"></p>
    <div id="tabel-detail" ${id==='bms' || id==='hybride'?'':'hidden'}></div>
  </section>`;
}

function renderVrij() {
  werk.innerHTML=`<section class="card">
    <div class="kop"><h2>${les().titel}</h2>${help('Hulp bij deze proef',les().help)}</div>
    <p>${les().intro}</p>
    <div class="instellingen">${les().velden.map(veld).join('')}</div>
    <div class="actions">${knop('standaard','Beginwaarden')}</div>
    <details><summary>Onderzoeksvraag</summary><p>${les().onderzoek}</p></details>
  </section>${meetkaart()}
  ${model.frames && id!=='bms' ? '<section class="card"><h2>Energie tot dit moment</h2><div id="ritwaarden"></div></section>' : ''}
  <section class="card"><h2>Metingen vergelijken</h2>
    <div class="actions">${knop('bewaar','Bewaar huidige meting','','')}${knop('verwijder','Wis bewaarde meting',vrij().meting?'':'hidden')}</div>
    <div id="vergelijk"></div><p class="small" role="status" id="meetstatus"></p>
  </section>`;
}

function renderUitleg() {
  const u = uitleg();
  const voorbeelden = les().voorbeelden;
  const stappen = voorbeelden[u.voorbeeld].stappen;
  const [,titel,tekst] = stappen[u.stap];
  werk.innerHTML = `<section class="card walk" id="uitlegkaart">
    <div class="kop"><h2>${les().titel}</h2>${help('Hulp bij deze uitleg',les().help)}</div>
    <label for="voorbeeld">Voorbeeld</label>
    <select id="voorbeeld">${opties(voorbeelden.map((v,i)=>[i,v.naam]),u.voorbeeld)}</select>
    <div class="wdots" role="group" aria-label="Uitlegstappen">${stappen.map((s,i)=>`<button type="button" class="${i===u.stap?'on':i<u.stap?'done':''}" data-actie="stap" data-stap="${i}" aria-label="Stap ${i+1}, ${s[1]}" ${i===u.stap?'aria-current="step"':''}></button>`).join('')}</div>
    <div class="wstep" id="staptekst" tabindex="-1">
      <p class="small">Stap ${u.stap+1} van ${stappen.length}</p>
      <h3>${titel}</h3>
      <p>${tekst}</p>
    </div>
    ${UitlegHulp.html(voorbeelden[u.voorbeeld].stapIds[u.stap], HULP, { titel, laatste: u.stap === stappen.length-1 && u.voorbeeld === voorbeelden.length-1 })}
    ${['accupakket','bms'].includes(id)?'':`<p class="small">${TEKENAFSPRAAK}</p>`}
    <div class="actions">
      ${knop('vorige','← Vorige',u.stap===0?'disabled':'')}
      ${knop('volgende','Volgende →',u.stap===stappen.length-1?'disabled':'','')}
      ${knop('speel-uitleg',afspeel==='uitleg'?'Pauzeren':'Speel alles af')}
    </div>
  </section>${meetkaart()}`;
  UitlegHulp.koppel({ gaNaar: naarStap });
}

function renderOefenKaart() {
  const oef=oefeningen(), ronde=oef.ronde;
  if (!ronde) {
    const best = progress[id]?.[niveau] ?? (niveau==='vmbo' && progress[id]?.goed != null ? { goed: progress[id].goed } : null);
    werk.innerHTML = `<section class="card"><h2>Leerpad · ${les().titel}</h2>
      <div class="regel"><label for="oef-niveau">Niveau</label><select id="oef-niveau">${opties(NIVEAUS,niveau)}</select></div>
      <p>Maak zes opgaven op het gekozen niveau. Je begint makkelijk en het wordt steeds moeilijker. Bij elke opgave zie je het beeld van die situatie. Bij een voorspelling is de meetwaarde afgedekt; na je antwoord laat het model zien wat er gebeurt.</p>
      <ol class="path"><li class="${niveau==='vmbo'?'next':''}"><div class="lvtxt"><b>Basis (vmbo)</b> · onderdelen, energieroute, voorspellen en aflezen</div></li><li class="${niveau==='mbo'?'next':''}"><div class="lvtxt"><b>Gevorderd (mbo)</b> · meten en rekenen</div></li><li class="${niveau==='hbo'?'next':''}"><div class="lvtxt"><b>Verdieping (hbo)</b> · model en energiebalans</div></li></ol>
      <p>${best?.goed>=5?'✓ Beheerst op dit niveau':best?`Beste ronde op dit niveau: ${best.goed} van 6 foutloos`:'Beheerst bij vijf van de zes foutloze opgaven.'}</p>
      <div class="actions">${knop('start-ronde','Start ronde','','')}</div></section>`;
    return;
  }
  if (ronde.index>=ronde.vragen.length) {
    const goed = ronde.resultaten.filter(Boolean).length;
    werk.innerHTML=`<section class="card"><h2>Resultaat</h2><p><strong>${goed} van 6 foutloos</strong> · ${ronde.hints} hints geopend</p>
      <p class="fb ${goed>=5?'good':'info'}"><b>${goed>=5?'Onderdeel beheerst.':'Oefen het onderdeel nog een keer.'}</b> Je kunt eerst een uitlegvoorbeeld bekijken.</p>
      <ol>${ronde.vragen.map((q,i)=>`<li>${ronde.resultaten[i]?'✓ Foutloos':'✗ Opnieuw proberen'} · ${q.niveau}${ronde.resultaten[i]?'':`<details><summary>Bekijk de uitwerking</summary><p>${q.context}</p><ol>${q.stappen.map(s=>`<li><b>${s.vraag}</b> ${s.opties?s.antwoord:n(s.antwoord,3)+' '+s.eenheid}. ${s.terug}</li>`).join('')}</ol></details>`}</li>`).join('')}</ol>
      <div class="actions">${knop('start-ronde','Nieuwe ronde','','')}${knop('stop-ronde','Naar leerpad')}</div></section>`;
    return;
  }
  const q = ronde.vragen[ronde.index];
  const s = q.stappen[ronde.stap];
  const resultaat = ronde.feedback;
  const eindstap = ronde.stap === q.stappen.length-1;
  const volgorde = s.opties ? s.opties.map((_,i)=>(i+ronde.index+ronde.stap+oef.variant)%s.opties.length) : [];
  const invoer = s.opties
    ? `<div class="oefen-keuze" role="group" aria-labelledby="vraagtekst">${volgorde.map(i=>`<label><input type="radio" name="antwoord" aria-describedby="feedback" value="${i}" ${ronde.invoer===String(i)?'checked':''} ${resultaat==='goed'?'disabled':''}> ${s.opties[i]}</label>`).join('')}</div>`
    : `<div class="actions"><input class="antwoord" aria-labelledby="vraagtekst eenheid" name="antwoord" aria-describedby="feedback" inputmode="decimal" autocomplete="off" ${resultaat==='goed'?'readonly':''}><span id="eenheid">${s.eenheid}</span></div>`;
  werk.innerHTML=`<section class="card step">
    <div class="kaartkop"><p><b>Vraag ${ronde.index+1} van 6</b> · ${q.niveau}</p>${knop('stop-ronde','Stoppen')}</div>
    <p class="small">${oefenHulp[ronde.hulp]}</p><p class="prompt">${q.context}</p>
    <form id="vraagformulier">
      <h3 id="vraagtekst"><span class="num">${ronde.stap+1}</span> ${s.vraag}</h3>
      ${ronde.hulp===0 || ronde.hint ? `<p class="hand">${s.hint}</p>` : ''}
      ${invoer}
      <p class="fb ${resultaat==='goed'?'good':resultaat?'bad':''}" id="feedback" tabindex="-1" role="status">${resultaat==='goed'
        ? `<b>Goed!</b> ${s.terug}`
        : resultaat==='leeg' ? '<b>Vul een antwoord in.</b> Kies een optie of typ een getal.'
        : resultaat==='fout' ? `<b>Nog niet goed.</b> ${s.hint} Probeer opnieuw.` : ''}</p>
      <div class="actions">
        <button class="btn" type="submit" ${resultaat==='goed'?'disabled':''}>Controleer</button>
        ${ronde.hulp>0 && resultaat!=='goed' ? knop('hint','Hint',ronde.hint?'disabled':'') : ''}
        ${resultaat==='fout' ? knop('opnieuw','Opnieuw') : ''}
        ${resultaat==='goed' ? knop('verder-oefen',eindstap?(ronde.index===5?'Bekijk je resultaat':'Volgende vraag →'):'Volgende stap →','','') :
          ronde.pogingen>=2 ? knop('sla-over','Sla de vraag over') : ''}
      </div>
    </form>
  </section>`;
  if (!s.opties) werk.querySelector('input[name=antwoord]').value = ronde.invoer;
}

function render() {
  if (tab==='oefenen') renderOefenKaart();
  else if (tab==='vrij') renderVrij();
  else renderUitleg();
  toonBeeld();
}

// Oefenen: de vraag links en het beeld van die vraag rechts (telefoon: erboven).
function renderOefenen() {
  renderOefenKaart();
  verrijk();
  toonBeeld();
}

function toonBeeld() {
  const naam = { accupakket:'Schema van seriegroepen', bms:'Doorsnede van accu en BMS' }[id] ?? 'Voertuigdoorsnede';
  $('beeldtitel').textContent=naam;
  $('doorsnede').setAttribute('aria-label', {
    accupakket:'Accuschema met parallelle cellen per groep en seriegroepen tussen de aansluitklemmen',
    bms:'Zes seriegroepen met BMS-meetdraden, balanceerweerstanden en hoofdrelais',
    hybride:'Hybride doorsnede met tank, brandstofmotor, accupakket, inverter, motor en reductie'
  }[id] ?? 'Elektrische voertuigdoorsnede met accupakket, inverter, motor, reductie en wielen');
  $('tijdknoppen').hidden = tab!=='vrij' || !model.frames;
  $('beweging').hidden = voorkeur.matches;
  bewegingKnop();
  $('tempo').innerHTML=opties(id==='bms'?[[15,'15×'],[60,'60×'],[120,'120×']]:[[1,'1×'],[4,'4×'],[10,'10×']],vrij().tempo);
  $('beeldlegenda').innerHTML = (id==='accupakket'
    ? [['#0879a7','Stroom'],['#a9470c','Serieverbinding']]
    : id==='bms' ? [['#674899','Meting'],['#0879a7','Laad- of ontlaadstroom'],['#a9470c','Balanceerweerstand']]
    : [['#0879a7','Elektrisch vermogen'],['#a9470c','Mechanisch vermogen'],['#a12b56','Schijfrem actief'],...(id==='hybride'?[['#674899','Brandstof']]:[])])
    .map(([kleur,naam])=>`<span><i style="--serie:${kleur}" aria-hidden="true"></i>${naam}</span>`).join('');
  update();
  if (tab==='vrij' && vrij().meting) toonVergelijking();
  tekenBeeld();
  planFrame();
}

function meetmoment() {
  return model.frames?.[Math.min(model.frames.length-1,Math.round(tijdNu()))];
}

function update() {
  const f = meetmoment();
  const m = moment(id,model,f);
  if (tab==='oefenen') {
    $('beeldwaarden').hidden=false;
    $('beeldwaarden').innerHTML=waardenHtml(m, oefenStand());
  } else {
    $('beeldwaarden').hidden=true;
    $('waarden').innerHTML=waardenHtml(m, null, $('waarden').querySelector('details')?.open);
  }
  if (!$('tabel-detail')) { /* Oefenen: geen tabellen */ }
  else if (id==='bms') $('tabel-detail').innerHTML=tabel('Groepen op het meetmoment',['Groep','SOC','Spanning','Temperatuur','Balanceertak'],
    f.cellen.map((c,i)=>[`G${i+1}`,`${n(c.soc*100,2)}%`,`${n(c.v,3)} V`,`${n(c.temp,1)} °C`,`${n(c.bleed,2)} A`]));
  if (id==='hybride' && $('tabel-detail')) $('tabel-detail').innerHTML=tabel('Drie aandrijvingen op hetzelfde meetmoment',
    ['Aandrijving','Accu','Brandstof','Netto uit accu','Eind-SOC','Afstand'],vergelijkHybride(model,f.t));
  if ($('ritwaarden')) $('ritwaarden').innerHTML=meetlijst(ritmeter(f));
  if (f && tab==='vrij') {
    $('tijd').max=model.frames.at(-1).t;
    $('tijd').value=f.t;
    $('tijdtekst').textContent=id==='bms'?`${n(f.t/60,1)} min / 15 min`:`${f.t} s / ${model.frames.at(-1).t} s`;
    $('tijd').setAttribute('aria-valuetext',`${f.t} seconden`);
    $('speel').textContent=afspeel==='rit'?'Pauzeren':f.t>=model.frames.at(-1).t?'Speel opnieuw':'Afspelen';
  }
  let tekst;
  if (id==='accupakket') tekst=`${model.invoer.serie} seriegroepen, elk met ${model.invoer.parallel} parallelle cellen. ${model.invoer.stroom?'Gesloten kring met belasting.':'Open kring zonder belasting.'}`;
  else if (id==='bms') tekst=f.fout || (f.cellen.some(c=>c.bleed)?'Relais dicht. Een of meer weerstanden voeren balanceerstroom.':'Relais dicht. De meetdraden bewaken de zes groepen.');
  else if (id==='actieradius' && afspeel!=='rit' && model.stationair) tekst=`Proef bij ${model.invoer.snelheid} km/h. De motor moet de luchtweerstand en de rolweerstand samen overwinnen. Verwarming en hulpverbruik komen daar nog bij.`;
  else if (f.remKW>0) tekst=f.regenKW>0
    ? `De wielen drijven de generator. De remschijven ${f.schijfKW>0.02?'vullen aan':'staan vrij'}. Grens: ${f.limiet.toLowerCase()}.`
    : `De remschijven remmen. Geen terugwinning${f.limiet?' ('+f.limiet.toLowerCase()+')':''}.`;
  else if (f.fuelKW>0) tekst=model.invoer?.type!=='serie'&&f.genKW>0.02?'De brandstofmotor drijft via de as ook de elektromotor aan. Die werkt nu als generator en laadt de accu.':f.directKW>0?'De brandstofmotor kan mechanisch de wielen aandrijven.':'De brandstofmotor voedt de elektrische bus via de generator.';
  else tekst=f.wielKW>0 ? 'Vermogen loopt van accu via inverter en motor naar de wielen.'
    : f.snelheid>0 ? 'De auto rolt uit. Lucht en banden remmen af.' : 'De auto staat stil. Hulpverbruik kan doorgaan.';
  if ($('beeldtekst').textContent !== tekst) $('beeldtekst').textContent=tekst;
  tekenGrafiek();
}

function tekenGrafiek() {
  if (tab==='oefenen' || !$('grafiek')) return;
  const q=grafiekMeting(model,(tab==='vrij'?vrij():uitleg()).grafiek,tijdNu());
  grafiek($('grafiek'),q.data,q.x,q.config);
  const x = `${n(Math.round(q.x),0)} ${q.config.as.match(/\(([^)]+)\)/)?.[1] ?? ''}`;
  $('grafiek').setAttribute('aria-label', `${q.config.titel} in ${q.config.eenheid}, uitgezet tegen ${q.config.as.toLowerCase()}`);
  $('grafieklegenda').innerHTML=grafiekLegenda(q.config);
  $('grafiekmeting').textContent=`Bij ${x} · ${q.beschrijving} (${q.config.eenheid}).`;
}

function opname() {
  const f=meetmoment();
  return [...moment(id,model,f), ...(f?.totaal?ritmeter(f):[])];
}

function toonVergelijking() {
  const bewaard=vrij().meting;
  if (!bewaard) {
    $('vergelijk').innerHTML='';
    return;
  }
  $('vergelijk').innerHTML=tabel('Bewaar een beginsituatie en wijzig één instelling',
    ['Grootheid','Bewaard','Nu'],opname().map(([k,v])=>[k,bewaard[k] ?? '—',v]));
}

// Detailkaart onder de doorsnede: wat er in de inverter en de motor gebeurt op dit meetmoment.
function motorNu() {
  if (tab==='oefenen' || id==='accupakket' || id==='bms') return null;
  const f=meetmoment();
  if (!f) return null;
  let kw=f.inverterKW, snelheid=f.snelheid, rpm=f.rpm, torque=f.motorNm;
  if (id==='actieradius' && afspeel!=='rit' && model.stationair) {
    kw=model.stationair.kw-model.stationair.hulp;
    snelheid=model.invoer.snelheid;
    rpm=null;
    torque=null;
  }
  const dieselOfBenzine=id==='hybride' && model.invoer.type!=='serie' && f.genKW>0.02 && !(f.remKW>0) && kw < 0.05;
  if (dieselOfBenzine) {
    kw=-f.genKW;
    rpm=null;
    torque=null;
  }
  const bron = dieselOfBenzine ? 'de elektrische bus' : f.accuKW < -0.05
    ? 'de accu en de aangesloten verbruikers' : 'de aangesloten verbruikers';
  return { stand:kw>0.05?'aandrijven':kw<-0.05?'remmen':'uit', draait:snelheid>0, sterkte:Math.min(1,0.4+Math.abs(kw)/60),
    rpm, torque, kw, rotorClock:rpm == null ? 1 : rpm / 3500,
    bron,
    aandrijver:dieselOfBenzine?'De brandstofmotor draait':'De wielen draaien' };
}
let motorkaart=null, motorsleutel='';
function werkMotorBij() {
  const sleutel=JSON.stringify(motorNu());
  if (motorkaart && sleutel!==motorsleutel) { motorsleutel=sleutel; motorkaart(); }
}

function tekenBeeld() {
  werkMotorBij();
  const canvas=$('doorsnede');
  const f=meetmoment();
  const klok=stil || voorkeur.matches || (id==='accupakket' && tab==='vrij' && afspeel!=='stroom') ? 0 : fase;
  if (id==='accupakket') pakketBeeld(canvas,model.invoer,model.pakket,klok,tab==='uitleg'?uitleg().stap:undefined);
  else if (id==='bms') bmsBeeld(canvas,f,klok);
  else {
    const hoek = stil || voorkeur.matches ? 0 : f.wielhoek + (afspeel==='rit' && !stil ? (tijdNu()-f.t)*f.vGem/0.32 : 0);
    // Actieradius gaat over een constante testsnelheid. Alleen tijdens het afspelen van de rit volgt het beeld de rit.
    if (id==='actieradius' && afspeel!=='rit' && model.stationair) {
      const s=model.stationair, v=model.invoer.snelheid/3.6, wiel=(s.lucht+s.rol)*v/1000;
      const g={...f,snelheid:model.invoer.snelheid,soc:model.invoer.soc,accuKW:s.kw,inverterKW:s.kw-s.hulp,asKW:wiel,directKW:0,genKW:0,hulpKW:s.hulp,remKW:0,schijfKW:0};
      voertuigBeeld(canvas,g,model.invoer,klok,klok*v/2.5,undefined,s);
      return;
    }
    voertuigBeeld(canvas,f,model.invoer,klok,hoek,tab==='uitleg' && id==='aandrijving' && uitleg().stap===0?'accu':undefined);
  }
}

function stop() {
  afspeel='';
  eerder=null;
  if (raf) cancelAnimationFrame(raf);
  raf=0;
}

function planFrame() {
  if (!raf && afspeel && zichtbaar() && !document.hidden) raf=requestAnimationFrame(frame);
}

function frame(nu) {
  raf=0;
  if (!afspeel || document.hidden || !zichtbaar()) { eerder=null; return; }
  const verstreken = eerder===null ? 0 : Math.min((nu-eerder)/1000,0.12);
  eerder=nu;
  fase+=verstreken;
  if (afspeel==='rit') {
    const oude=Math.round(vrij().tijd);
    vrij().tijd=Math.min(model.frames.at(-1).t,vrij().tijd+verstreken*vrij().tempo);
    if (vrij().tijd>=model.frames.at(-1).t) stop();
    if (oude!==Math.round(vrij().tijd) || !afspeel) {
      update();
      if (vrij().meting) toonVergelijking();
    }
  } else if (afspeel==='uitleg') {
    uitlegTijd+=verstreken;
    if (uitlegTijd>=6.5) {
      uitlegTijd=0;
      const u=uitleg();
      if (u.stap+1>=les().voorbeelden[u.voorbeeld].stappen.length) stop();
      else u.stap++;
      const knopHadFocus=werk.querySelector('[data-actie=speel-uitleg]')===document.activeElement;
      verrijk();
      render();
      if (knopHadFocus) werk.querySelector('[data-actie=speel-uitleg]').focus({ preventScroll:true });
    }
  }
  if (zicht.get($('stage'))) tekenBeeld();
  planFrame();
}

function scrub(t) {
  stop();
  vrij().tijd=t;
  update();
  toonVergelijking();
  tekenBeeld();
}

// Naar een stap via zijn vaste id: vanuit een hulptekst, of terug van een ander lab.
function naarStap(stapId) {
  for (const deel of moduleIds) {
    const voorbeeld = lessen[deel].voorbeelden.findIndex(v => v.stapIds.includes(stapId));
    if (voorbeeld < 0) continue;
    navigeer(deel, 'uitleg');
    uitleg().voorbeeld = voorbeeld;
    zetUitlegstap(lessen[deel].voorbeelden[voorbeeld].stapIds.indexOf(stapId));
    return;
  }
}

function zetUitlegstap(stap, focus = true) {
  stop();
  uitleg().stap=Math.max(0,Math.min(stap,les().voorbeelden[uitleg().voorbeeld].stappen.length-1));
  verrijk();
  render();
  if (focus) $('staptekst').focus();
}

// Een ronde: zes opgaven van het gekozen niveau, van makkelijk naar moeilijk. Bij Gevorderd en Verdieping
// komen eerst twee opgaven van het niveau eronder. Elke opgave komt één keer voor; zonder beeld krijgt hij de doorsnede.
function schud(lijst) {
  const a=[...lijst];
  for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function maakRonde(variant) {
  const alle=[...opgaven(id,variant), ...modelopgaven(id)];
  const volgorde=NIVEAUS.map(([k])=>k), plek=volgorde.indexOf(niveau);
  const per=k=>schud(alle.filter(q=>q.niveau===k)).sort((a,b)=>Number(a.stappen.some(s=>!s.opties))-Number(b.stappen.some(s=>!s.opties)));
  const eigen=per(niveau), lager=plek>0?per(volgorde[plek-1]):[], nogLager=plek>1?per(volgorde[plek-2]):[];
  let keus;
  if (plek===0) keus=eigen.slice(0,6);
  else {
    const n=Math.min(eigen.length,4);
    keus=[...lager.slice(0,6-n), ...eigen.slice(0,n)];
    if (keus.length<6) keus=[...nogLager.slice(0,6-keus.length), ...keus];
  }
  return keus.slice(0,6).map(q=>({ ...q, beeld: q.beeld ?? { instellingen:{}, tijd:startenOp[id] ?? 0, dek:[] } }));
}

function startRonde() {
  const oef=oefeningen();
  const vragen=maakRonde(oef.variant++);
  oef.ronde={ vragen, index:0, stap:0, hulp:0, reeks:0, hints:0, hint:false, fout:false, pogingen:0, invoer:'', resultaten:[], feedback:'' };
  renderOefenen();
  werk.querySelector('input[name=antwoord]')?.focus();
}

function volgendeOefen(slaOver = false) {
  const r=oefeningen().ronde;
  if (slaOver || r.stap===r.vragen[r.index].stappen.length-1) {
    const goed=!slaOver && !r.fout;
    r.resultaten.push(goed);
    r.reeks=goed?r.reeks+1:0;
    if (r.hulp<2 && r.reeks>=r.hulp+2) { r.hulp++; r.reeks=0; }
    r.index++;
    r.stap=0;
    r.fout=false;
    if (r.index===6) {
      const score=r.resultaten.filter(Boolean).length;
      const oud = progress[id] && typeof progress[id] === 'object' ? progress[id] : {};
      progress[id]={...oud,[niveau]:{goed:Math.max(score,oud[niveau]?.goed ?? 0)}};
      try { localStorage.setItem(voortgangSleutel,JSON.stringify(progress)); } catch { /* Opslag kan uitstaan. */ }
    }
  } else r.stap++;
  Object.assign(r,{hint:false,pogingen:0,invoer:'',feedback:''});
  renderOefenen();
  const doel=werk.querySelector('input[name=antwoord], [data-actie=start-ronde]');
  doel?.focus();
}

function check() {
  const r=oefeningen().ronde;
  const s=r.vragen[r.index].stappen[r.stap];
  if (r.feedback==='goed') return;
  const invoer = r.invoer.trim();
  const leeg = !invoer || (!s.opties && !Number.isFinite(leesGetal(invoer)));
  if (leeg) r.feedback='leeg';
  else if (s.opties ? s.opties[Number(invoer)]===s.antwoord : klopt(invoer,s.antwoord,s.marge)) r.feedback='goed';
  else {
    r.feedback='fout';
    r.pogingen++;
    if (!r.fout) r.hulp=Math.max(0,r.hulp-1);
    r.fout=true;
    r.reeks=0;
  }
  renderOefenen();
  if (r.feedback==='goed') $('feedback').focus();
  else werk.querySelector('input:checked, input[name=antwoord]').focus();
}

$('module').innerHTML=opties(moduleIds.map(id=>[id,lessen[id].titel]),moduleIds[0]);
$('module').addEventListener('change',e=>navigeer(e.target.value,tab));
for (const t of tabs) $(`tab-${t}`).addEventListener('click',()=>navigeer(id,t));
document.querySelector('.tabs').addEventListener('keydown',e=>{
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
  e.preventDefault();
  const t = e.key==='Home'?tabs[0]:e.key==='End'?tabs.at(-1):tabs[(tabs.indexOf(tab)+(e.key==='ArrowRight'?1:2))%tabs.length];
  navigeer(id,t);
  $(`tab-${t}`).focus();
});
addEventListener('hashchange',routeLezen);
addEventListener('popstate',()=> {
  if (location.hash!==`#${id}/${tab}`) routeLezen();
});

$('speel').addEventListener('click',()=>{
  if (afspeel==='rit') stop();
  else {
    if (vrij().tijd>=model.frames.at(-1).t) vrij().tijd=0;
    afspeel='rit';
    planFrame();
  }
  update();
});
$('tijd').addEventListener('input',e=>scrub(Number(e.target.value)));
$('reset-tijd').addEventListener('click',()=>scrub(0));
$('tempo').addEventListener('change',e=>vrij().tempo=Number(e.target.value));
function bewegingKnop() {
  const pakket = id==='accupakket' && tab==='vrij';
  const aan = pakket ? afspeel==='stroom' : !stil;
  $('beweging').setAttribute('aria-pressed',String(aan));
  $('beweging').textContent = 'Beweging in beeld';
}

$('beweging').addEventListener('click',()=>{
  if (id==='accupakket' && tab==='vrij') {
    if (afspeel==='stroom') stop();
    else {
      stil=false;
      afspeel='stroom';
      planFrame();
    }
  } else stil=!stil;
  bewegingKnop();
  tekenBeeld();
});

werk.addEventListener('input',e=>{
  const veldId=e.target.dataset.veld;
  if (veldId) {
    if (afspeel!=='stroom') stop();
    const veld=les().velden.find(v=>v.id===veldId);
    const waarde=veld.opties?e.target.value:Number(e.target.value);
    vrij().instellingen[veldId]=waarde;
    if (!veld.opties) {
      const tekst=`${n(waarde,3)} ${veld.eenheid}`;
      $(`waarde-${veldId}`).textContent=tekst;
      e.target.setAttribute('aria-valuetext',tekst);
    }
    verrijk();
    update();
    toonVergelijking();
    tekenBeeld();
  } else if (e.target.name==='antwoord' && oefeningen().ronde) oefeningen().ronde.invoer=e.target.value;
});

werk.addEventListener('change',e=>{
  if (e.target.id==='oef-niveau') {
    niveau=e.target.value;
    try { localStorage.setItem('elektrische-voertuigenlab-niveau',niveau); } catch { /* Opslag kan uitstaan. */ }
    renderOefenen();
    $('oef-niveau').focus();
  }
  if (e.target.id==='voorbeeld') {
    uitleg().voorbeeld=Number(e.target.value);
    zetUitlegstap(0,false);
    $('voorbeeld').focus();
  }
  if (e.target.id==='grafiekkeuze') {
    (tab==='vrij'?vrij():uitleg()).grafiek=Number(e.target.value);
    tekenGrafiek();
  }
});

// Wie hulp opent, leest: het automatisch afspelen stopt dan.
werk.addEventListener('click',e=>{
  if (afspeel!=='uitleg' || !e.target.closest('.uh-knop')) return;
  stop();
  werk.querySelector('[data-actie="speel-uitleg"]').textContent='Speel alles af';
});

werk.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-actie]');
  if (!btn) return;
  const actie=btn.dataset.actie;
  const r=oefeningen().ronde;
  if (actie==='standaard') {
    vrij().instellingen=standaard(id);
    vrij().tijd=startenOp[id] ?? 0;
    stop();
    verrijk();
    render();
    werk.querySelector('[data-actie=standaard]').focus();
  } else if (actie==='bewaar' || actie==='verwijder') {
    vrij().meting=actie==='bewaar'?Object.fromEntries(opname()):null;
    const wis=werk.querySelector('[data-actie=verwijder]');
    wis.hidden=!vrij().meting;
    if (actie==='verwijder') werk.querySelector('[data-actie=bewaar]').focus();
    toonVergelijking();
    $('meetstatus').textContent=actie==='bewaar'?'Meting bewaard. Pas een instelling aan om te vergelijken.':'Bewaarde meting gewist.';
  } else if (actie==='stap') zetUitlegstap(Number(btn.dataset.stap));
  else if (actie==='vorige') zetUitlegstap(uitleg().stap-1);
  else if (actie==='volgende') zetUitlegstap(uitleg().stap+1);
  else if (actie==='speel-uitleg') {
    if (afspeel==='uitleg') stop();
    else {
      uitleg().stap=0;
      uitlegTijd=0;
      afspeel='uitleg';
    }
    verrijk();
    render();
    werk.querySelector('[data-actie=speel-uitleg]').focus();
  } else if (actie==='start-ronde') startRonde();
  else if (actie==='stop-ronde') {
    oefeningen().ronde=null;
    renderOefenen();
    werk.querySelector('[data-actie=start-ronde]').focus();
  } else if (actie==='verder-oefen' || actie==='sla-over') volgendeOefen(actie==='sla-over');
  else if (actie==='hint' || actie==='opnieuw') {
    if (actie==='hint') { r.hint=true; r.hints++; }
    else { r.invoer=''; r.feedback=''; }
    renderOefenen();
    werk.querySelector('input[name=antwoord]').focus();
  }
});

werk.addEventListener('submit',e=>{
  if (e.target.id!=='vraagformulier') return;
  e.preventDefault();
  check();
});

werk.addEventListener('keydown',e=>{
  if (tab!=='uitleg' || !['ArrowLeft','ArrowRight'].includes(e.key) || e.target.closest('input,select')) return;
  e.preventDefault();
  zetUitlegstap(uitleg().stap+(e.key==='ArrowLeft'?-1:1));
});

const zichtObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>zicht.set(entry.target,entry.isIntersecting));
  if (zichtbaar()) planFrame();
}, { threshold:0 });
[$('stage'),$('viewer'),werk].forEach(el=>zichtObserver.observe(el));
document.addEventListener('visibilitychange',()=>{
  eerder=null;
  if (!document.hidden) planFrame();
});
voorkeur.addEventListener('change',()=>{
  $('beweging').hidden=voorkeur.matches;
  tekenBeeld();
});
new ResizeObserver(()=>{
  tekenBeeld();
  if (tab!=='oefenen') tekenGrafiek();
}).observe($('stage'));

routeLezen();
const terugBij = UitlegHulp.hervat();
if (terugBij) naarStap(terugBij);
document.fonts.ready.then(()=>{ tekenBeeld(); tekenGrafiek(); });
let motorTijd = 0;
let vorigeMotorTijd = 0;
motorkaart=maakDetailkaart($('motordetail'),{
  titel:'Kijk in de inverter en de motor', breed:BREED, hoog:HOOG,
  teken(ctx, stand, tijd) {
    motorTijd += (tijd - vorigeMotorTijd) * stand.rotorClock;
    vorigeMotorTijd = tijd;
    tekenMotor(ctx, stand, motorTijd);
  },
  tekst:stand => motortekst(stand) + (stand.rpm == null ? '' :
    ` In de ritmeting: ${n(stand.rpm,0)} omw/min, ${n(stand.torque,1)} N·m en ${n(stand.kw,1)} kW aan de motorzijde van de inverter. De doorsnede draait vertraagd.`),
  haal:motorNu });
const motorKnop = $('motordetail').querySelector('button');
function naamMotorKnop() {
  if (motorKnop.textContent === 'Pauzeren') motorKnop.textContent = 'Motordetail stilzetten';
  if (motorKnop.textContent === 'Afspelen') motorKnop.textContent = 'Motordetail starten';
}
naamMotorKnop();
new MutationObserver(naamMotorKnop).observe(motorKnop,{childList:true});
